// Interview Intelligence — Experience Service (migrated from experienceService.js)
import { experiences as STATIC_EXPERIENCES } from '../data/experiences';

const STORAGE_KEY = "interviewIntelligence_experiences";

const CANONICAL_QUESTION_LINKS = {
  "lru cache": { url: "https://leetcode.com/problems/lru-cache/", platform: "LeetCode", topic: "System Design / Hash", difficulty: "Hard" },
  "lru cache implementation": { url: "https://leetcode.com/problems/lru-cache/", platform: "LeetCode", topic: "System Design / Hash", difficulty: "Hard" },
  "reverse nodes in k group": { url: "https://leetcode.com/problems/reverse-nodes-in-k-group/", platform: "LeetCode", topic: "Linked List", difficulty: "Hard" },
  "detect a cycle in a linked list": { url: "https://leetcode.com/problems/linked-list-cycle/", platform: "LeetCode", topic: "Linked List", difficulty: "Medium" },
  "number of islands": { url: "https://leetcode.com/problems/number-of-islands/", platform: "LeetCode", topic: "Graphs / BFS", difficulty: "Medium" },
  "two sum": { url: "https://leetcode.com/problems/two-sum/", platform: "LeetCode", topic: "Arrays & Hashing", difficulty: "Easy" },
  "two sum 3sum": { url: "https://leetcode.com/problems/two-sum/", platform: "LeetCode", topic: "Arrays & Hashing", difficulty: "Medium" },
  "lowest common ancestor": { url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/", platform: "LeetCode", topic: "Trees", difficulty: "Medium" },
  "longest substring without repeating characters": { url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/", platform: "LeetCode", topic: "Sliding Window", difficulty: "Medium" },
  "trapping rain water": { url: "https://leetcode.com/problems/trapping-rain-water/", platform: "LeetCode", topic: "Two Pointers", difficulty: "Hard" },
  "course schedule": { url: "https://leetcode.com/problems/course-schedule/", platform: "LeetCode", topic: "Graphs / Topo Sort", difficulty: "Medium" },
  "word ladder": { url: "https://leetcode.com/problems/word-ladder/", platform: "LeetCode", topic: "BFS & Graphs", difficulty: "Hard" },
  "design a distributed rate limiter": { url: "https://www.geeksforgeeks.org/system-design-rate-limiter/", platform: "GeeksforGeeks", topic: "System Design", difficulty: "Medium" },
  "explain acid properties": { url: "https://www.geeksforgeeks.org/acid-properties-in-dbms/", platform: "GeeksforGeeks", topic: "DBMS", difficulty: "Easy" },
  "process vs thread": { url: "https://www.geeksforgeeks.org/difference-between-process-and-thread/", platform: "GeeksforGeeks", topic: "Operating Systems", difficulty: "Medium" },
  "0 1 knapsack": { url: "https://www.geeksforgeeks.org/0-1-knapsack-problem-dp-10/", platform: "GeeksforGeeks", topic: "Dynamic Programming", difficulty: "Medium" },
  "second highest salary": { url: "https://leetcode.com/problems/second-highest-salary/", platform: "LeetCode", topic: "SQL", difficulty: "Medium" }
};

function normalizeString(str) {
  return (str || "").toLowerCase().trim().replace(/[^a-z0-9]/g, " ").replace(/\s+/g, " ");
}

function findQuestionLink(rawTitle, defaultTopic) {
  const norm = normalizeString(rawTitle);
  for (const [key, val] of Object.entries(CANONICAL_QUESTION_LINKS)) {
    if (norm.includes(key) || key.includes(norm)) {
      return { url: val.url, platform: val.platform, topic: val.topic || defaultTopic || "General Coding", difficulty: val.difficulty || "Medium" };
    }
  }
  const searchSlug = encodeURIComponent(rawTitle.trim());
  return { url: `https://leetcode.com/problemset/all/?search=${searchSlug}`, platform: "LeetCode", topic: defaultTopic || "General Coding", difficulty: "Medium" };
}

export const experienceService = {
  getSavedExperiences() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch { return []; }
  },

  getAllExperiences() {
    const saved = this.getSavedExperiences();
    return [...saved, ...STATIC_EXPERIENCES];
  },

  saveExperience(rawInput) {
    const existing = this.getSavedExperiences();
    const uniqueId = `exp_${Date.now()}_${Math.random().toString(36).substr(2, 7)}`;
    const companyName = (rawInput.company || "Amazon").trim();
    const companySlug = companyName.toLowerCase().replace(/[^a-z0-9]/g, "-").replace(/-+/g, "-");
    const roleName = (rawInput.role || "SDE Intern").trim();

    const rounds = Array.isArray(rawInput.rounds) && rawInput.rounds.length ? rawInput.rounds : [
      { type: "Technical Round", difficulty: "Medium", duration: "60 min", topics: "DSA, Problem Solving", questions: "Two Sum, Reverse a Linked List" }
    ];

    const extractedQuestions = [];
    const extractedTopics = [];
    rounds.forEach(r => {
      if (r.questions) r.questions.split(/[,;\n]+/).map(q => q.trim()).filter(Boolean).forEach(q => { if (!extractedQuestions.includes(q)) extractedQuestions.push(q); });
      if (r.topics) r.topics.split(/[,;\n]+/).map(t => t.trim()).filter(Boolean).forEach(t => { if (!extractedTopics.includes(t)) extractedTopics.push(t); });
    });

    const newExperience = {
      id: uniqueId,
      company: companyName,
      companySlug,
      companyName,
      role: roleName,
      year: Number(rawInput.year) || new Date().getFullYear(),
      createdAt: new Date().toISOString(),
      userId: "user-101",
      authorName: rawInput.anonymous ? "Anonymous Candidate" : "Alex Rivera",
      anonymous: Boolean(rawInput.anonymous),
      result: rawInput.result || "Selected",
      difficulty: Number(rawInput.difficulty) || 3,
      rounds,
      topics: extractedTopics.length ? extractedTopics : ["Arrays", "Trees", "Graphs"],
      questions: extractedQuestions.length ? extractedQuestions : ["Coding Assessment Question"],
      prepAdvice: rawInput.prepAdvice || "Practice core data structure problems on LeetCode.",
      candidateExperience: rawInput.candidateExperience || rawInput.prepAdvice || "Smooth and structured interview loop.",
      status: "approved",
      helpfulVotes: 0,
      channel: rawInput.channel || "On-Campus Drive",
      location: rawInput.location || "Virtual Video Round",
      ctc: rawInput.ctc || "",
      verified: true
    };

    existing.unshift(newExperience);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(existing)); } catch { }
    return newExperience;
  },

  getExperienceById(id) {
    return this.getAllExperiences().find(e => e.id === id || String(e.id) === String(id));
  },

  getExperiencesByCompany(companySlugOrName, experiences = this.getAllExperiences()) {
    const normTarget = normalizeString(companySlugOrName);
    return experiences.filter(e => {
      const normComp = normalizeString(e.companySlug || e.company || e.companyName);
      return Boolean(normTarget && normComp) && (normComp.includes(normTarget) || normTarget.includes(normComp));
    });
  },

  getExperiencesByCompanyAndRole(companySlugOrName, roleName, experiences) {
    const byCompany = this.getExperiencesByCompany(companySlugOrName, experiences);
    if (!roleName || roleName === "All Roles") return byCompany;
    const normRole = normalizeString(roleName);
    return byCompany.filter(e => {
      const normExpRole = normalizeString(e.role);
      return normExpRole.includes(normRole) || normRole.includes(normExpRole);
    });
  },

  getQuestionsByCompanyAndRole(companySlugOrName, roleName, baselineQuestions, allExperiences) {
    const experiences = this.getExperiencesByCompanyAndRole(companySlugOrName, roleName, allExperiences);
    const questionsMap = new Map();
    if (Array.isArray(baselineQuestions)) {
      baselineQuestions.forEach(q => {
        const normTitle = normalizeString(q.title);
        questionsMap.set(normTitle, { title: q.title, topic: q.topic || "DSA", url: q.url || `https://leetcode.com/problemset/all/?search=${encodeURIComponent(q.title)}`, platform: q.platform || "LeetCode", difficulty: q.difficulty || "Medium", reports: Number(q.reports) || 10, isUserSubmitted: false });
      });
    }
    experiences.forEach(exp => {
      if (Array.isArray(exp.questions)) {
        exp.questions.forEach(rawQ => {
          if (!rawQ) return;
          const normQ = normalizeString(rawQ);
          let matchedKey = null;
          for (const key of questionsMap.keys()) { if (key === normQ || key.includes(normQ) || normQ.includes(key)) { matchedKey = key; break; } }
          if (matchedKey) { questionsMap.get(matchedKey).reports += 1; }
          else {
            const linkInfo = findQuestionLink(rawQ, exp.topics ? exp.topics[0] : "General DSA");
            questionsMap.set(normQ, { title: rawQ.trim(), topic: linkInfo.topic, url: linkInfo.url, platform: linkInfo.platform, difficulty: linkInfo.difficulty, reports: 1, isUserSubmitted: true });
          }
        });
      }
    });
    return Array.from(questionsMap.values()).sort((a, b) => b.reports - a.reports);
  },

  getTopicsByCompanyAndRole(companySlugOrName, roleName, baselineTopics) {
    const experiences = this.getExperiencesByCompanyAndRole(companySlugOrName, roleName);
    const topicScores = new Map();
    const defaultTopicList = ["Arrays & Hashing", "Trees & BST", "Graphs (BFS/DFS)", "Dynamic Programming", "System Design", "OOP & Design Patterns", "DBMS & SQL", "Operating Systems", "Behavioral (STAR)"];
    defaultTopicList.forEach((t, i) => topicScores.set(t, 20 - i * 2));
    if (baselineTopics) {
      (baselineTopics.must || []).forEach(t => topicScores.set(t, (topicScores.get(t) || 10) + 25));
      (baselineTopics.important || []).forEach(t => topicScores.set(t, (topicScores.get(t) || 10) + 15));
      (baselineTopics.low || []).forEach(t => topicScores.set(t, (topicScores.get(t) || 10) + 5));
    }
    experiences.forEach(exp => {
      if (Array.isArray(exp.topics)) {
        exp.topics.forEach(rawT => {
          let foundKey = null;
          const normT = normalizeString(rawT);
          for (const key of topicScores.keys()) { if (normalizeString(key).includes(normT) || normT.includes(normalizeString(key))) { foundKey = key; break; } }
          if (foundKey) topicScores.set(foundKey, topicScores.get(foundKey) + 5);
          else topicScores.set(rawT.trim(), 8);
        });
      }
    });
    const sorted = Array.from(topicScores.entries()).sort((a, b) => b[1] - a[1]);
    const topKeys = sorted.map(e => e[0]);
    return { must: topKeys.slice(0, 3), important: topKeys.slice(3, 6), low: topKeys.slice(6, 9) };
  },

  getUserExperiences(userId) {
    const all = this.getAllExperiences();
    if (!userId) return all.filter(e => e.userId === "user-101" || e.authorName === "Alex Rivera");
    return all.filter(e => e.userId === userId || e.authorName === "Alex Rivera");
  },

  voteHelpful(experienceId) {
    const saved = this.getSavedExperiences();
    const item = saved.find(e => e.id === experienceId);
    if (item) {
      item.helpfulVotes = (item.helpfulVotes || 0) + 1;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
      return item.helpfulVotes;
    }
    return 1;
  }
};
