import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { MongoClient } from "mongodb";

const student = { _id: "demo-student" };

export async function openStorage(sampleReports, file) {
  if (process.env.CE1_STORAGE === "mongo") {
    if (!process.env.MONGODB_URI) throw new Error("Set MONGODB_URI for MongoDB storage.");
    const client = new MongoClient(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
    await client.connect();
    const db = client.db(process.env.MONGODB_DB_NAME || "interview_intelligence_ce1");
    const reports = db.collection("experiences");
    const settings = db.collection("settings");
    const bookings = db.collection("bookings");
    await reports.bulkWrite(sampleReports.map(report => ({
      updateOne: { filter: { _id: report._id }, update: { $setOnInsert: report }, upsert: true }
    })));

    return {
      mode: "mongo",
      ping: () => db.command({ ping: 1 }),
      async snapshot() {
        const [experiences, profile, reservations] = await Promise.all([
          reports.find().sort({ createdAt: -1, _id: 1 }).toArray(),
          settings.findOne(student),
          bookings.find().sort({ createdAt: -1 }).toArray()
        ]);
        return { ...profile, reports: experiences, bookings: reservations };
      },
      addReport: report => reports.insertOne(report),
      addBooking: booking => bookings.insertOne(booking),
      setValue: (field, value) => settings.updateOne(student, { $set: { [field]: value } }, { upsert: true }),
      setMember: (field, value, enabled) => settings.updateOne(student,
        enabled ? { $addToSet: { [field]: value } } : { $pull: { [field]: value } }, { upsert: enabled }),
      unsetValue: field => settings.updateOne(student, { $unset: { [field]: "" } })
    };
  }

  await mkdir(dirname(file), { recursive: true });
  let state;
  let queue = Promise.resolve();

  async function persist(next) {
    await writeFile(file + ".tmp", JSON.stringify(next, null, 2) + "\n", "utf8");
    await rename(file + ".tmp", file);
    state = next;
  }

  try {
    state = JSON.parse(await readFile(file, "utf8"));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    await persist({ reports: sampleReports, bookings: [], bookmarks: [], plans: {}, solved: {} });
  }

  function change(mutate) {
    const operation = queue.then(async () => {
      const next = structuredClone(state);
      mutate(next);
      await persist(next);
    });
    queue = operation.catch(() => {});
    return operation;
  }

  function property(object, field) {
    const [key, child] = field.split(".");
    if (!child) return [object, key];
    return [object[key] ??= {}, child];
  }

  return {
    mode: "file",
    ping: () => readFile(file),
    snapshot: () => state,
    addReport: report => change(next => next.reports.unshift(report)),
    addBooking: booking => change(next => {
      if (next.bookings.some(saved => saved._id === booking._id)) {
        throw Object.assign(new Error("Slot already booked"), { code: 11000 });
      }
      next.bookings.unshift(booking);
    }),
    setValue: (field, value) => change(next => {
      const [object, key] = property(next, field);
      object[key] = value;
    }),
    unsetValue: field => change(next => {
      const [object, key] = property(next, field);
      delete object[key];
    }),
    setMember: (field, value, enabled) => change(next => {
      const [object, key] = property(next, field);
      const items = new Set(object[key]);
      if (enabled) items.add(value);
      else items.delete(value);
      object[key] = [...items];
    })
  };
}
