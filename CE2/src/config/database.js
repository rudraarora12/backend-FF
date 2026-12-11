import { MongoClient } from 'mongodb';

export async function connectDatabase(uri, name) {
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 8000 });
  try {
    await client.connect();
    const db = client.db(name);
    await Promise.all([
      db.collection('experiences').createIndex({ createdAt: -1, _id: -1 }),
      db.collection('experiences').createIndex({ ownerId: 1, createdAt: -1 }),
      db.collection('votes').createIndex({ experienceId: 1, ownerId: 1 }, { unique: true }),
      db.collection('plans').createIndex({ ownerId: 1, plan: 1 }, { unique: true }),
      db.collection('bookings').createIndex({ candidateId: 1, scheduledFor: 1, time: 1 }, { unique: true }),
      db.collection('bookings').createIndex({ ownerId: 1, createdAt: -1 }),
    ]);
    return { client, db };
  } catch (error) {
    await client.close();
    throw error;
  }
}
