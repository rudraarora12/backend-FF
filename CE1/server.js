import express from "express";
import { openStorage } from "./storage.js";
import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const app = express();
const port = Number(process.env.PORT || 3002);

const companies = [
  {
    id: "amazon",
    name: "Amazon",
    overview: "Prepare for coding rounds and behavioral questions about leadership principles.",
    roles: ["SDE Intern", "Software Engineer"],
    topics: ["Arrays", "Trees", "Leadership principles"]
  },
  {
    id: "google",
    name: "Google",
    overview: "Practice algorithmic reasoning and explaining time and space complexity.",
    roles: ["SWE Intern", "Software Engineer"],
    topics: ["Graphs", "Dynamic programming", "Binary search"]
  },
  {
    id: "microsoft",
    name: "Microsoft",
    overview: "Practice coding and be ready to discuss your projects and design choices.",
    roles: ["Software Engineer Intern", "Software Engineer"],
    topics: ["Trees", "Object-oriented design", "Project discussion"]
  }
];

const questions = [
  {
    title: "Two Sum",
    topic: "Arrays and hashing",
    difficulty: "Easy",
    url: "https://leetcode.com/problems/two-sum/"
  },
  {
    title: "Number of Islands",
    topic: "Graphs",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/number-of-islands/"
  },
  {
    title: "LRU Cache",
    topic: "Data structure design",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/lru-cache/"
  },
  {
    title: "Trapping Rain Water",
    topic: "Two pointers",
    difficulty: "Hard",
    url: "https://leetcode.com/problems/trapping-rain-water/"
  }
];

const companyProfiles = [
  ["adobe", "Adobe", "Product", 3.9, ["Arrays", "Pointers", "C++"], ["Software Engineer Intern", "Software Engineer"]],
  ["amazon", "Amazon", "Product", 4.1],
  ["google", "Google", "Product", 4.6],
  ["infosys", "Infosys", "Service", 3.1, ["SQL", "OOP", "Aptitude"], ["Systems Engineer", "Specialist Programmer"]],
  ["meta", "Meta", "Product", 4.5, ["Graphs", "Hash maps", "System design"], ["SWE Intern", "Software Engineer"]],
  ["microsoft", "Microsoft", "Product", 4.2],
  ["nvidia", "NVIDIA", "AI/ML", 4.5, ["C++", "Parallel computing", "Memory"], ["Software Engineer Intern", "Software Engineer"]],
  ["openai", "OpenAI", "AI/ML", 4.8, ["Machine learning", "Python", "Systems"], ["Software Engineer", "Research Engineer"]],
  ["razorpay", "Razorpay", "Fintech", 4, ["APIs", "SQL", "Concurrency"], ["SDE Intern", "Software Engineer"]],
  ["tcs", "TCS", "Service", 3, ["Aptitude", "SQL", "OOP"], ["Systems Engineer", "Software Engineer"]]
];

const companyCatalog = companyProfiles.map(([id, name, category, difficulty, topics, roles]) => ({
  id, name, category, difficulty, topics, roles,
  overview: `Review ${topics?.join(", ")} and prepare to explain how you applied these concepts in your projects.`,
  ...companies.find(company => company.id === id)
}));

const questionProfiles = [
  ["two-sum", ["amazon", "google"], "Find two indices whose values add up to a target."],
  ["number-of-islands", ["google", "meta"], "Count connected groups of land cells in a grid."],
  ["lru-cache", ["amazon", "microsoft", "google", "meta"], "Implement constant-time get and put operations for a least recently used cache."],
  ["trapping-rain-water", ["amazon", "adobe"], "Compute how much water is trapped between bars after rainfall."],
  ["nth-highest-salary", ["tcs", "microsoft", "amazon"], "Return the Nth highest distinct salary from an employee table.", "Nth Highest Salary", "SQL window functions", "DBMS"],
  ["longest-substring-without-repeating-characters", ["google", "meta"], "Find the longest substring without any repeated character.", "Longest Substring Without Repeating Characters", "Sliding window"],
  ["course-schedule", ["google", "meta"], "Determine whether all courses can be finished given their prerequisites.", "Course Schedule", "Topological sorting"],
  ["merge-intervals", ["amazon", "microsoft"], "Merge every pair of overlapping intervals.", "Merge Intervals", "Sorting"],
  ["binary-tree-level-order-traversal", ["amazon", "microsoft"], "Return the values of a binary tree level by level.", "Binary Tree Level Order Traversal", "Trees"],
  ["coin-change", ["google", "nvidia"], "Find the minimum number of coins needed to make a target amount.", "Coin Change", "Dynamic programming"]
];

const questionCatalog = questionProfiles.map(([id, companies, description, title, topic, type = "Coding"], index) => ({
  title, topic, difficulty: "Medium",
  url: `https://leetcode.com/problems/${id}/`,
  ...questions[index],
  id, companies, description, type
}));

const mentors = [
  { id: "mentor-1", name: "Demo mentor A", specialty: "Coding and data structures", slots: ["2:00 PM", "4:00 PM"] },
  { id: "mentor-2", name: "Demo mentor B", specialty: "System design and projects", slots: ["3:00 PM", "5:00 PM"] }
];

const sampleReports = [
  {
    _id: "sample-1",
    company: "amazon",
    role: "SDE Intern",
    outcome: "Selected",
    details: "Sample report: An online coding assessment followed by a tree traversal question and a behavioral round.",
    advice: "Practice explaining your approach before writing code."
  },
  {
    _id: "sample-2",
    company: "google",
    role: "SWE Intern",
    outcome: "On Hold",
    details: "Sample report: A graph search problem with follow-up questions about time complexity.",
    advice: "Test your solution against disconnected graphs."
  }
];

const additionalReports = [
  [
    "microsoft",
    "Software Engineer Intern",
    "Rejected",
    "A technical round covered data structures and object-oriented design, followed by a project discussion.",
    "Review design trade-offs in a project you have built."
  ],
  [
    "meta",
    "SWE Intern",
    "Selected",
    "Two coding rounds covered hash maps and breadth-first search.",
    "Explain the complexity of each approach before coding."
  ],
  [
    "infosys",
    "Systems Engineer",
    "Selected",
    "The assessment covered aptitude, SQL, and object-oriented fundamentals.",
    "Practice joins and review your resume projects."
  ],
  [
    "nvidia",
    "Software Engineer Intern",
    "On Hold",
    "The interviewer asked about memory management in C++ and parallel execution.",
    "Review the difference between stack and heap allocation."
  ],
  [
    "razorpay",
    "SDE Intern",
    "Selected",
    "The technical round focused on API design and transactional data.",
    "Discuss what happens when requests are retried."
  ],
  [
    "tcs",
    "Systems Engineer",
    "Selected",
    "The interview included a SQL exercise and questions about a coursework project.",
    "Practice describing your individual contribution."
  ]
];
const seededReports = [...sampleReports, ...additionalReports.map(([company, role, outcome, details, advice], index) => ({
  _id: `sample-${index + 3}`, company, role, outcome, details: `Sample report: ${details}`, advice
}))];
const storageFile = process.env.CE1_DATA_FILE || fileURLToPath(new URL("./data/ce1.json", import.meta.url));
const storage = await openStorage(seededReports, storageFile);

app.use("/api", (req, res, next) => {
  const origin = req.get("Origin");
  res.vary("Origin");
  // VS Code Live Server uses ports starting at 5500 for local previews.
  if (origin && /^http:\/\/(localhost|127\.0\.0\.1|\[::1\]):55\d{2}$/.test(origin)) {
    res.set({
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "GET, HEAD, POST, PUT, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    });
    if (req.method === "OPTIONS") return res.sendStatus(204);
  }
  next();
});
app.use("/api", express.json({ limit: "24kb" }));

function servePage(route, page) {
  // The HTML files use relative links for static previews. The app's
  // canonical routes use root-relative links, including nested guides.
  const file = new URL(`./public/${page}.html`, import.meta.url);
  app.get(route, (_req, res) => {
    const html = readFileSync(file, "utf8")
      .replaceAll(/href="\.\/([\w-]+)\.html"/g, (_, name) => `href="/${name === "index" ? "" : name}"`)
      .replaceAll(/(href|src)="\.\/(style\.css|app\.js)"/g, '$1="/$2"');
    res.type("html").send(html);
  });
}

servePage("/", "index");
for (const page of ["companies", "experiences", "share", "questions", "preparation", "dashboard", "connect", "mock-interview"]) {
  servePage(`/${page}`, page);
}
servePage("/companies/:companyId", "company");
app.use(express.static(fileURLToPath(new URL("./public/", import.meta.url))));

function cleanText(value, maxLength) {
  return typeof value === "string" && value.length <= maxLength
    ? value.trim()
    : "";
}

app.get("/api/health", async (_req, res) => {
  await storage.ping();
  res.json({ status: "ok", storage: storage.mode });
});

app.get("/api/bootstrap", async (_req, res) => {
  const profile = await storage.snapshot();
  res.json({
    companies: companyCatalog,
    questions: questionCatalog,
    mentors,
    reports: profile.reports,
    bookmarks: profile.bookmarks || [],
    plans: profile.plans || {},
    preferences: profile.preferences || {},
    solved: profile.solved || {},
    bookings: profile.bookings.map(({ _id, ...booking }) => booking)
  });
});

app.post("/api/experiences", async (req, res) => {
  const { company, role, outcome, details, advice } = req.body || {};
  const validCompany = companyCatalog.some(item => item.id === company);
  const validOutcome = ["Selected", "Rejected", "On Hold"].includes(outcome);

  const report = {
    _id: randomUUID(),
    company,
    role: cleanText(role, 100),
    outcome,
    details: cleanText(details, 2000),
    advice: cleanText(advice, 1000),
    createdAt: new Date()
  };

  if (!validCompany || !validOutcome || !report.role || !report.details) {
    return res.status(400).json({ error: "Enter a company, role, outcome, and report details." });
  }

  await storage.addReport(report);
  res.status(201).json({ id: report._id });
});

app.put("/api/bookmarks/:companyId", async (req, res) => {
  const { companyId } = req.params;
  const { saved } = req.body || {};

  if (!companyCatalog.some(company => company.id === companyId) || typeof saved !== "boolean") {
    return res.status(400).json({ error: "Invalid bookmark request." });
  }

  await storage.setMember("bookmarks", companyId, saved);
  res.json({ saved });
});

app.put("/api/plans/:length/days/:day", async (req, res) => {
  const length = Number(req.params.length);
  const day = Number(req.params.day);
  const { completed } = req.body || {};

  if (![7, 14, 30].includes(length) || !Number.isInteger(day) ||
      day < 1 || day > length || typeof completed !== "boolean") {
    return res.status(400).json({ error: "Invalid plan or day." });
  }

  const field = `plans.${length}`;
  await storage.setMember(field, day, completed);
  res.json({ length, day, completed });
});

app.put("/api/plan-preferences", async (req, res) => {
  const { company, role, length, pace, date } = req.body || {};
  const target = companyCatalog.find(item => item.id === company);
  const parsedDate = typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date)
    ? new Date(date + "T00:00:00Z")
    : null;
  const validDate = date === "" || (parsedDate && Number.isFinite(+parsedDate) &&
    parsedDate.toISOString().slice(0, 10) === date);
  if (!target?.roles.includes(role) || ![7, 14, 30].includes(length) ||
      ![1, 2.5, 4].includes(pace) || !validDate) {
    return res.status(400).json({ error: "Choose valid study plan settings." });
  }
  const preferences = { company, role, length, pace, date };
  await storage.setValue("preferences", preferences);
  res.json(preferences);
});

app.put("/api/questions/:id", async (req, res) => {
  const { id } = req.params;
  const { solved } = req.body || {};
  if (!questionCatalog.some(question => question.id === id) || typeof solved !== "boolean") {
    return res.status(400).json({ error: "Invalid question progress." });
  }
  const field = `solved.${id}`;
  if (solved) await storage.setValue(field, new Date().toISOString());
  else await storage.unsetValue(field);
  res.json({ solved });
});

app.post("/api/bookings", async (req, res) => {
  const { mentorId, slot } = req.body || {};
  const mentor = mentors.find(item => item.id === mentorId);

  if (!mentor || !mentor.slots.includes(slot)) {
    return res.status(400).json({ error: "Choose a valid mentor slot." });
  }

  const booking = {
    _id: `${mentorId}:${slot}`,
    mentorId,
    mentorName: mentor.name,
    slot,
    createdAt: new Date()
  };

  try {
    await storage.addBooking(booking);
    return res.status(201).json({ id: booking._id });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ error: "This demo slot is already booked." });
    }
    throw error;
  }
});

app.use("/api", (_req, res) => {
  res.status(404).json({ error: "API endpoint not found." });
});

app.use((error, _req, res, next) => {
  if (res.headersSent) return next(error);
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON." });
  }
  if (error.type === "entity.too.large") {
    return res.status(413).json({ error: "Request is too large." });
  }
  console.error(error.name);
  return res.status(500).json({ error: "The server could not complete the request." });
});

app.listen(port, "127.0.0.1", () => {
  console.log(`Interview Intelligence CE1 is running at http://localhost:${port}`);
});
