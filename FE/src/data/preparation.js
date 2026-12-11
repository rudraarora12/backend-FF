// Interview Intelligence — Preparation Data (Roadmaps + Topic Bank)

export const PREP_COMPANIES = [
  { slug: "amazon", name: "Amazon", color: "#FF9900", reports: "3,400+", dsaFocus: "Trees, Graphs & System Design" },
  { slug: "google", name: "Google", color: "#4285F4", reports: "2,950+", dsaFocus: "Graphs, DP & Tries" },
  { slug: "microsoft", name: "Microsoft", color: "#00A4EF", reports: "2,100+", dsaFocus: "Trees, OS & System Design" },
  { slug: "meta", name: "Meta", color: "#0668E1", reports: "1,850+", dsaFocus: "Binary Search, Two Pointers & BFS" },
  { slug: "adobe", name: "Adobe", color: "#FF0000", reports: "980+", dsaFocus: "OOP, Trees & DBMS" },
  { slug: "tcs", name: "TCS Digital", color: "#00B4D8", reports: "1,650+", dsaFocus: "DBMS, SQL & Core DSA" },
  { slug: "infosys", name: "Infosys", color: "#007CC3", reports: "1,420+", dsaFocus: "OS, Arrays & OOP" },
  { slug: "goldman-sachs", name: "Goldman Sachs", color: "#D4AF37", reports: "870+", dsaFocus: "Arrays, Hashing & Math" },
  { slug: "razorpay", name: "Razorpay", color: "#0C2340", reports: "540+", dsaFocus: "Machine Coding & System Design" },
  { slug: "nvidia", name: "NVIDIA", color: "#76B900", reports: "690+", dsaFocus: "C++ Memory, OS & Multithreading" },
  { slug: "stripe", name: "Stripe", color: "#635BFF", reports: "540+", dsaFocus: "API Design & System Architecture" },
  { slug: "openai", name: "OpenAI", color: "#10A37F", reports: "410+", dsaFocus: "ML Systems & Distributed Computing" }
];

export const PREP_ROLES = [
  "SDE-1 (Full Time)",
  "SDE Intern",
  "SDE-2 (Experienced)",
  "Frontend Engineer",
  "Backend Developer",
  "ML Engineer"
];

export const MASTER_TOPIC_BANK = {
  "Arrays & Two Pointers": {
    priority: "high",
    tip: "Use Left/Right 2-pointer or Sliding Window technique. Watch out for zero/negative values and subarray edge cases.",
    problems: [
      { title: "Two Sum & 3Sum", platform: "LeetCode", url: "https://leetcode.com/problems/two-sum/" },
      { title: "Trapping Rain Water", platform: "LeetCode", url: "https://leetcode.com/problems/trapping-rain-water/" },
      { title: "Longest Substring Without Repeating Characters", platform: "LeetCode", url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" }
    ]
  },
  "Trees & Binary Search Trees": {
    priority: "high",
    tip: "Most tree problems reduce to DFS (Pre/In/Post order) or BFS (Level order with Queue). Always check if node is null first.",
    problems: [
      { title: "Lowest Common Ancestor in a BST", platform: "LeetCode", url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/" },
      { title: "Binary Tree Zigzag Level Order Traversal", platform: "LeetCode", url: "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/" },
      { title: "Serialize and Deserialize Binary Tree", platform: "LeetCode", url: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/" }
    ]
  },
  "Graphs & Shortest Path": {
    priority: "high",
    tip: "Use BFS for shortest unweighted paths, Dijkstra for weighted paths, and Kahn's algorithm for Topological Sort.",
    problems: [
      { title: "Number of Islands", platform: "LeetCode", url: "https://leetcode.com/problems/number-of-islands/" },
      { title: "Course Schedule (Cycle Detection / Topo Sort)", platform: "LeetCode", url: "https://leetcode.com/problems/course-schedule/" },
      { title: "Word Ladder (Shortest Transformation)", platform: "LeetCode", url: "https://leetcode.com/problems/word-ladder/" }
    ]
  },
  "Dynamic Programming & State Transitions": {
    priority: "high",
    tip: "Define dp[i] clearly before coding. Write recurrence relation on paper first, then optimize from 2D matrix to 1D array.",
    problems: [
      { title: "0/1 Knapsack Problem Variant", platform: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/0-1-knapsack-problem-dp-10/" },
      { title: "Longest Increasing Subsequence (LIS)", platform: "LeetCode", url: "https://leetcode.com/problems/longest-increasing-subsequence/" },
      { title: "Coin Change (Min Coins Formulation)", platform: "LeetCode", url: "https://leetcode.com/problems/coin-change/" }
    ]
  },
  "Linked Lists & Fast/Slow Pointers": {
    priority: "medium",
    tip: "Always use a Dummy Head node to simplify edge cases. Floyd's Tortoise and Hare detects cycle start in O(1) space.",
    problems: [
      { title: "Reverse Nodes in k-Group", platform: "LeetCode", url: "https://leetcode.com/problems/reverse-nodes-in-k-group/" },
      { title: "Detect Cycle in a Linked List", platform: "LeetCode", url: "https://leetcode.com/problems/linked-list-cycle/" },
      { title: "LRU Cache Implementation", platform: "LeetCode", url: "https://leetcode.com/problems/lru-cache/" }
    ]
  },
  "System Design & Microservices": {
    priority: "medium",
    tip: "Structure: Requirements -> API Design -> Data Model -> Scale Bottlenecks -> Caching (Redis) -> Load Balancing.",
    problems: [
      { title: "Design a Distributed Rate Limiter", platform: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/system-design-rate-limiter/" },
      { title: "Design a URL Shortener (TinyURL)", platform: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/system-design-url-shortening-service/" },
      { title: "Design WhatsApp / Messenger Chat Service", platform: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/design-whatsapp-system-design/" }
    ]
  },
  "Database Management & SQL": {
    priority: "medium",
    tip: "Master ACID properties, Indexing (B-Tree vs Hash), Isolation levels (Dirty Read vs Phantom Read), and Complex Joins.",
    problems: [
      { title: "Explain ACID Properties with Anomaly Examples", platform: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/acid-properties-in-dbms/" },
      { title: "Second Highest Salary in SQL Query", platform: "LeetCode", url: "https://leetcode.com/problems/second-highest-salary/" },
      { title: "Database Indexing & B-Trees Under the Hood", platform: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/b-tree-set-1-introduction-2/" }
    ]
  },
  "Operating Systems & Multithreading": {
    priority: "low",
    tip: "Differentiate Process vs Thread, Virtual Memory Paging, Deadlock 4 Coffman conditions, and Mutex vs Semaphore.",
    problems: [
      { title: "Process vs Thread Scheduling & Context Switching", platform: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/difference-between-process-and-thread/" },
      { title: "Virtual Memory & Page Replacement Algorithms", platform: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/page-replacement-algorithms-in-operating-systems/" },
      { title: "Producer-Consumer Multi-threading Pattern", platform: "LeetCode", url: "https://leetcode.com/problems/the-dining-philosophers/" }
    ]
  },
  "Object Oriented Design & SOLID Principles": {
    priority: "low",
    tip: "Know Factory, Singleton, Strategy, and Observer patterns. Explain Single Responsibility and Open/Closed principles clearly.",
    problems: [
      { title: "Diamond Problem in Multiple Inheritance (Vtables)", platform: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/multiple-inheritance-in-c/" },
      { title: "Design Parking Lot System (LLD)", platform: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/design-parking-lot-system-using-object-oriented-analysis-and-design-ooad/" },
      { title: "Design an Elevator Control System", platform: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/design-an-elevator-system-using-object-oriented-analysis-and-design/" }
    ]
  },
  "Behavioral & Leadership Principles": {
    priority: "high",
    tip: "Use the STAR method (Situation, Task, Action, Result). Quantify your impact with metrics (e.g., 'reduced latency by 35%').",
    problems: [
      { title: "Amazon 16 Leadership Principles Deep-Dive", platform: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/amazon-leadership-principles-interview-questions/" },
      { title: "Tell Me About a Time You Had a Disagreement", platform: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/how-to-answer-tell-me-about-a-time-you-had-a-conflict-with-a-coworker/" }
    ]
  }
};

export const PREP_SCHEDULE_SEQUENCE = [
  "Arrays & Two Pointers",
  "Trees & Binary Search Trees",
  "Graphs & Shortest Path",
  "Linked Lists & Fast/Slow Pointers",
  "Dynamic Programming & State Transitions",
  "Trees & Binary Search Trees",
  "System Design & Microservices",
  "Graphs & Shortest Path",
  "Dynamic Programming & State Transitions",
  "Database Management & SQL",
  "Operating Systems & Multithreading",
  "Object Oriented Design & SOLID Principles",
  "Arrays & Two Pointers",
  "Behavioral & Leadership Principles"
];

export function generateSchedule(days, level) {
  const missions = [];
  for (let day = 1; day <= days; day++) {
    const topicKey = PREP_SCHEDULE_SEQUENCE[(day - 1) % PREP_SCHEDULE_SEQUENCE.length];
    const topicData = MASTER_TOPIC_BANK[topicKey] || MASTER_TOPIC_BANK["Arrays & Two Pointers"];
    missions.push({
      day,
      topic: topicKey,
      priority: topicData.priority,
      tip: topicData.tip,
      problems: topicData.problems,
      estTime: level === "advanced" ? "3.5 hrs" : level === "beginner" ? "2.0 hrs" : "2.5 hrs"
    });
  }
  return missions;
}

// Static roadmap for Amazon (from data.js)
export const prepRoadmaps = {
  "comp-1": {
    companyName: "Amazon",
    role: "SDE Intern",
    days: 14,
    readinessPct: 72,
    priorities: {
      high: ["Trees & Binary Search Trees", "Arrays & Hashing", "Graphs (BFS/DFS)", "Leadership Principles"],
      medium: ["Object Oriented Programming (OOP)", "Database Management Systems (DBMS)", "System Design"],
      low: ["Operating Systems Fundamentals", "Behavioral General Questions"]
    },
    roadmap: [
      { day: 1, topic: "Arrays & Sliding Window", description: "Solve Two Sum, 3Sum, Container With Most Water, Trapping Rain Water.", completed: true },
      { day: 2, topic: "Arrays & Hashing", description: "Solve Group Anagrams, Top K Frequent Elements, Longest Consecutive Sequence.", completed: true },
      { day: 3, topic: "Trees Fundamentals", description: "Binary Tree Traversals (Inorder, Preorder, Postorder, Level Order), Max Depth.", completed: true },
      { day: 4, topic: "Trees Advanced", description: "LCA of Binary Tree, Serialize & Deserialize, Validate BST, Path Sum III.", completed: true },
      { day: 5, topic: "Graphs (BFS/DFS)", description: "Number of Islands, Rotting Oranges, Clone Graph, Course Schedule.", completed: false },
      { day: 6, topic: "Graphs Shortest Path", description: "Dijkstra's Algorithm, Word Ladder, Network Delay Time.", completed: false },
      { day: 7, topic: "Weekly Review & Speed Drill", description: "Timed mock test on Trees and Graphs under 45 minutes.", completed: false },
      { day: 8, topic: "OOP & Design Patterns", description: "SOLID Principles, Factory, Strategy, Singleton, Observer pattern in Java/C++.", completed: false },
      { day: 9, topic: "DBMS & SQL", description: "Indexes, B-Trees, Acid Properties, Transactions, SQL Join queries.", completed: false },
      { day: 10, topic: "System Design Basics", description: "High Level Design of URL Shortener & Rate Limiter.", completed: false },
      { day: 11, topic: "Amazon Leadership Principles 1-8", description: "Prepare 2 STAR stories for Customer Obsession, Ownership, Bias for Action.", completed: false },
      { day: 12, topic: "Amazon Leadership Principles 9-16", description: "Prepare STAR stories for Have Backbone; Disagree & Commit, Deliver Results.", completed: false },
      { day: 13, topic: "Full Mock Interview 1", description: "Peer or AI mock technical loop simulation.", completed: false },
      { day: 14, topic: "Final Readiness Check", description: "Review saved key questions, formulas, and Amazon leadership scenarios.", completed: false }
    ]
  }
};
