// Interview Intelligence — Companies Data
export const companies = [
  {
    id: "comp-1",
    slug: "amazon",
    name: "Amazon",
    category: "Product",
    logo: "https://cdn.svgporn.com/logos/aws.svg",
    bgGradient: "linear-gradient(135deg, rgba(255,153,0,0.15) 0%, rgba(13,21,36,0.8) 100%)",
    accentColor: "#FF9900",
    experienceCount: 934,
    questionsCount: 2481,
    recentExperiencesCount: 124,
    avgDifficulty: 4.1,
    popularRoles: ["SDE Intern", "SDE-1", "Frontend Engineer", "System Architect"],
    topTopics: ["Trees", "Graphs", "Arrays & Hashing", "System Design", "Leadership Principles"],
    pattern: [
      { label: "DSA", percentage: 91 },
      { label: "Technical", percentage: 84 },
      { label: "Project Discussion", percentage: 67 },
      { label: "OOP & Design", percentage: 54 },
      { label: "DBMS", percentage: 43 },
      { label: "Behavioral (LP)", percentage: 88 }
    ],
    freqQuestions: [
      { id: "q-1", title: "LRU Cache Implementation", reports: 47 },
      { id: "q-2", title: "Lowest Common Ancestor of Binary Tree", reports: 34 },
      { id: "q-3", title: "Two Sum & 3Sum Variations", reports: 31 },
      { id: "q-4", title: "Reorganize String / Top K Elements", reports: 28 },
      { id: "q-5", title: "Word Ladder II (Shortest Path)", reports: 25 }
    ],
    overview: "Amazon interview process focuses heavily on Data Structures & Algorithms, System Scale, and their 16 Leadership Principles (LP). Candidates face an Online Assessment (2 coding + behavioral) followed by 3-4 loop rounds."
  },
  {
    id: "comp-2",
    slug: "google",
    name: "Google",
    category: "Product",
    logo: "https://cdn.svgporn.com/logos/google-icon.svg",
    bgGradient: "linear-gradient(135deg, rgba(66,133,244,0.15) 0%, rgba(13,21,36,0.8) 100%)",
    accentColor: "#4285F4",
    experienceCount: 812,
    questionsCount: 2190,
    recentExperiencesCount: 98,
    avgDifficulty: 4.6,
    popularRoles: ["SWE Intern", "Software Engineer L3", "Research Scientist", "Site Reliability Engineer"],
    topTopics: ["Graphs", "Dynamic Programming", "Trees & Tries", "Math & Geometry"],
    pattern: [
      { label: "DSA", percentage: 96 },
      { label: "Technical", percentage: 90 },
      { label: "Project Discussion", percentage: 45 },
      { label: "OOP & Design", percentage: 38 },
      { label: "DBMS", percentage: 25 },
      { label: "Googliness / HR", percentage: 60 }
    ],
    freqQuestions: [
      { id: "q-6", title: "Alien Dictionary / Topological Sort", reports: 42 },
      { id: "q-7", title: "Text Justification & Parsing", reports: 36 },
      { id: "q-8", title: "Find Median from Data Stream", reports: 30 },
      { id: "q-9", title: "Snapshot Array", reports: 27 },
      { id: "q-10", title: "Evaluate Reverse Polish Notation", reports: 22 }
    ],
    overview: "Google interviews test deep algorithmic problem solving, clean code, optimal time/space complexity, and edge case handling. Minimal weight is given to syntax memorization; maximum weight to algorithmic logic."
  },
  {
    id: "comp-3",
    slug: "microsoft",
    name: "Microsoft",
    category: "Product",
    logo: "https://cdn.svgporn.com/logos/microsoft-icon.svg",
    bgGradient: "linear-gradient(135deg, rgba(0,164,239,0.15) 0%, rgba(13,21,36,0.8) 100%)",
    accentColor: "#00A4EF",
    experienceCount: 745,
    questionsCount: 1890,
    recentExperiencesCount: 86,
    avgDifficulty: 3.8,
    popularRoles: ["SDE Intern", "Software Engineer", "Data Engineer", "PM Intern"],
    topTopics: ["Arrays", "Linked Lists", "Trees", "Operating Systems", "OOP Concepts"],
    pattern: [
      { label: "DSA", percentage: 85 },
      { label: "Technical", percentage: 80 },
      { label: "Project Discussion", percentage: 72 },
      { label: "OOP & Design", percentage: 68 },
      { label: "DBMS", percentage: 55 },
      { label: "HR / Fit", percentage: 50 }
    ],
    freqQuestions: [
      { id: "q-1", title: "LRU Cache Implementation", reports: 39 },
      { id: "q-11", title: "Reverse Linked List in K-Groups", reports: 29 },
      { id: "q-3", title: "Two Sum & 3Sum Variations", reports: 26 },
      { id: "q-12", title: "Serialize and Deserialize Binary Tree", reports: 24 }
    ],
    overview: "Microsoft evaluates core fundamentals in computer science, standard algorithms, object-oriented design, and practical software development skills alongside culture fit."
  },
  {
    id: "comp-4",
    slug: "meta",
    name: "Meta",
    category: "Product",
    logo: "https://cdn.svgporn.com/logos/meta.svg",
    bgGradient: "linear-gradient(135deg, rgba(6,104,224,0.15) 0%, rgba(13,21,36,0.8) 100%)",
    accentColor: "#0668E0",
    experienceCount: 620,
    questionsCount: 1640,
    recentExperiencesCount: 71,
    avgDifficulty: 4.4,
    popularRoles: ["Rotational Software Engineer", "SWE Intern", "Production Engineer"],
    topTopics: ["Binary Trees", "Graphs / BFS", "Dynamic Programming", "System Architecture"],
    pattern: [
      { label: "DSA", percentage: 95 },
      { label: "Speed & Accuracy", percentage: 92 },
      { label: "Technical", percentage: 86 },
      { label: "System Design", percentage: 70 },
      { label: "Behavioral", percentage: 65 }
    ],
    freqQuestions: [
      { id: "q-13", title: "Valid Palindrome II", reports: 45 },
      { id: "q-14", title: "Minimum Remove to Make Valid Parentheses", reports: 41 },
      { id: "q-15", title: "Dot Product of Two Sparse Vectors", reports: 38 },
      { id: "q-16", title: "Subarray Sum Equals K", reports: 32 }
    ],
    overview: "Meta interviews are known for speed. You are typically expected to solve two medium/hard LeetCode-style questions bug-free within 45 minutes."
  },
  {
    id: "comp-5",
    slug: "adobe",
    name: "Adobe",
    category: "Product",
    logo: "https://cdn.svgporn.com/logos/adobe.svg",
    bgGradient: "linear-gradient(135deg, rgba(255,0,0,0.15) 0%, rgba(13,21,36,0.8) 100%)",
    accentColor: "#FF0000",
    experienceCount: 430,
    questionsCount: 1120,
    recentExperiencesCount: 52,
    avgDifficulty: 3.9,
    popularRoles: ["Member of Technical Staff", "Computer Scientist", "UI Engineer"],
    topTopics: ["Arrays", "Pointers", "C++ Fundamentals", "Computer Graphics Basics", "OS"],
    pattern: [
      { label: "DSA", percentage: 82 },
      { label: "CS Fundamentals", percentage: 78 },
      { label: "Project Discussion", percentage: 70 },
      { label: "OOP", percentage: 65 },
      { label: "DBMS", percentage: 50 }
    ],
    freqQuestions: [
      { id: "q-17", title: "Trapping Rain Water", reports: 28 },
      { id: "q-18", title: "Longest Increasing Subsequence", reports: 24 },
      { id: "q-19", title: "Design Hit Counter", reports: 19 }
    ],
    overview: "Adobe values strong fundamentals in memory management, data structures, linear algebra/math for specialized teams, and object-oriented design."
  },
  {
    id: "comp-6",
    slug: "stripe",
    name: "Stripe",
    category: "Fintech",
    logo: "https://cdn.svgporn.com/logos/stripe.svg",
    bgGradient: "linear-gradient(135deg, rgba(99,91,255,0.15) 0%, rgba(13,21,36,0.8) 100%)",
    accentColor: "#635BFF",
    experienceCount: 310,
    questionsCount: 780,
    recentExperiencesCount: 39,
    avgDifficulty: 4.7,
    popularRoles: ["Software Engineer", "Backend Engineer", "Infrastructure Engineer"],
    topTopics: ["Practical Coding", "API Design", "Integration Testing", "System Architecture"],
    pattern: [
      { label: "Practical Coding / Debugging", percentage: 98 },
      { label: "System Design", percentage: 88 },
      { label: "API Design", percentage: 84 },
      { label: "CS Theory", percentage: 40 },
      { label: "Cultural Fit", percentage: 75 }
    ],
    freqQuestions: [
      { id: "q-20", title: "HTTP Payment Gateway Parser & Retry Engine", reports: 29 },
      { id: "q-21", title: "Rate Limiter with Token Bucket", reports: 25 },
      { id: "q-22", title: "Parse and Filter JSON Log Stream", reports: 21 }
    ],
    overview: "Stripe replaces traditional DSA puzzles with real-world engineering tasks: reading complex specs, building unit-tested APIs, refactoring code, and system design."
  },
  {
    id: "comp-7",
    slug: "nvidia",
    name: "NVIDIA",
    category: "AI/ML",
    logo: "https://cdn.svgporn.com/logos/nvidia.svg",
    bgGradient: "linear-gradient(135deg, rgba(118,185,0,0.15) 0%, rgba(13,21,36,0.8) 100%)",
    accentColor: "#76B900",
    experienceCount: 290,
    questionsCount: 640,
    recentExperiencesCount: 34,
    avgDifficulty: 4.3,
    popularRoles: ["Deep Learning Engineer", "CUDA Software Engineer", "GPU Architect"],
    topTopics: ["C++ Bit Manipulation", "Parallel Computing / CUDA", "Computer Architecture", "Linear Algebra"],
    pattern: [
      { label: "C++ & Memory Management", percentage: 92 },
      { label: "Parallel Systems", percentage: 85 },
      { label: "DSA", percentage: 75 },
      { label: "OS & Hardware", percentage: 80 }
    ],
    freqQuestions: [
      { id: "q-23", title: "Custom Aligned Malloc & Free", reports: 22 },
      { id: "q-24", title: "Matrix Multiplication Kernel Optimization", reports: 18 },
      { id: "q-25", title: "Lock-Free Bounded Queue", reports: 16 }
    ],
    overview: "NVIDIA heavily tests C++ mastery, memory layouts, cache coherence, multithreading, system hardware understanding, and GPU programming concepts."
  },
  {
    id: "comp-8",
    slug: "tcs",
    name: "TCS (Tata Consultancy Services)",
    category: "Service",
    logo: "https://cdn.svgporn.com/logos/tata.svg",
    bgGradient: "linear-gradient(135deg, rgba(0,102,204,0.15) 0%, rgba(13,21,36,0.8) 100%)",
    accentColor: "#0066CC",
    experienceCount: 1250,
    questionsCount: 3100,
    recentExperiencesCount: 210,
    avgDifficulty: 2.7,
    popularRoles: ["Digital Developer", "Ninja Developer", "System Engineer"],
    topTopics: ["Aptitude & Reasoning", "Basic C/Java", "SQL Queries", "OOPs Concepts"],
    pattern: [
      { label: "Aptitude & Logical", percentage: 95 },
      { label: "Basic DSA", percentage: 65 },
      { label: "DBMS & SQL", percentage: 75 },
      { label: "OOP Concepts", percentage: 70 },
      { label: "HR & Communication", percentage: 80 }
    ],
    freqQuestions: [
      { id: "q-26", title: "SQL Joins and Aggregations", reports: 55 },
      { id: "q-27", title: "Fibonacci & Prime Number Optimization", reports: 48 },
      { id: "q-28", title: "String Reversal & Anagram Check", reports: 42 }
    ],
    overview: "TCS NQT and Digital hiring focuses on quantitative aptitude, logical reasoning, core programming in C/Java/Python, basic SQL, and communication skills."
  },
  {
    id: "comp-9",
    slug: "openai",
    name: "OpenAI",
    category: "AI/ML",
    logo: "https://cdn.svgporn.com/logos/openai-icon.svg",
    bgGradient: "linear-gradient(135deg, rgba(16,163,127,0.15) 0%, rgba(13,21,36,0.8) 100%)",
    accentColor: "#10A37F",
    experienceCount: 180,
    questionsCount: 420,
    recentExperiencesCount: 28,
    avgDifficulty: 4.9,
    popularRoles: ["Member of Technical Staff", "Research Engineer", "Infrastructure Engineer"],
    topTopics: ["Distributed Systems", "PyTorch Internals", "KV Cache Optimization", "GPU Cluster Scaling"],
    pattern: [
      { label: "System & Infra Scale", percentage: 96 },
      { label: "ML Engineering", percentage: 90 },
      { label: "Algorithmic Efficiency", percentage: 88 },
      { label: "Culture & Mission Alignment", percentage: 85 }
    ],
    freqQuestions: [
      { id: "q-29", title: "Implement Scalable KV-Cache for Transformer Model", reports: 19 },
      { id: "q-30", title: "Distributed All-Reduce Algorithm Simulator", reports: 15 }
    ],
    overview: "OpenAI evaluates deep technical mastery in large scale distributed systems, machine learning infrastructure, systems performance tuning, and high autonomy."
  },
  {
    id: "comp-10",
    slug: "razorpay",
    name: "Razorpay",
    category: "Fintech",
    logo: "https://cdn.svgporn.com/logos/razorpay.svg",
    bgGradient: "linear-gradient(135deg, rgba(11,106,233,0.15) 0%, rgba(13,21,36,0.8) 100%)",
    accentColor: "#0B6AE9",
    experienceCount: 390,
    questionsCount: 940,
    recentExperiencesCount: 48,
    avgDifficulty: 4.0,
    popularRoles: ["SDE Intern", "SDE-1 (Backend)", "Frontend Engineer"],
    topTopics: ["System Design (Low Level)", "Concurrency & Transactions", "REST Architecture", "DSA"],
    pattern: [
      { label: "Machine Coding / LLD", percentage: 94 },
      { label: "DSA", percentage: 80 },
      { label: "Database Transactions", percentage: 76 },
      { label: "Cultural Fit", percentage: 68 }
    ],
    freqQuestions: [
      { id: "q-31", title: "Design a Wallet Payment Settlement System (LLD)", reports: 31 },
      { id: "q-32", title: "Concurrency Handling in Banking Ledger", reports: 26 }
    ],
    overview: "Razorpay places major emphasis on Machine Coding (LLD) where candidates write clean, extensible, working object-oriented code for real payment scenarios."
  }
];

export const globalStats = {
  experiencesCount: 3240,
  companiesCount: 650,
  questionsCount: 8520,
  candidatesCount: 14200,
  pendingReviewsCount: 37
};

// Fallback companies for company detail page (extended list)
export const FALLBACK_COMPANIES = [
  { slug: "amazon", name: "Amazon", category: "Product", roles: 6, topTopic: "Trees & Graphs", reportCount: 3400, questionCount: 210 },
  { slug: "google", name: "Google", category: "Product", roles: 5, topTopic: "Dynamic Programming", reportCount: 2950, questionCount: 185 },
  { slug: "microsoft", name: "Microsoft", category: "Product", roles: 5, topTopic: "System Design", reportCount: 2100, questionCount: 160 },
  { slug: "meta", name: "Meta", category: "Product", roles: 4, topTopic: "Arrays & Hashing", reportCount: 1850, questionCount: 140 },
  { slug: "adobe", name: "Adobe", category: "Product", roles: 4, topTopic: "OOP", reportCount: 980, questionCount: 90 },
  { slug: "tcs", name: "TCS Digital", category: "Service", roles: 3, topTopic: "DBMS", reportCount: 1650, questionCount: 120 },
  { slug: "infosys", name: "Infosys", category: "Service", roles: 3, topTopic: "Operating Systems", reportCount: 1420, questionCount: 105 },
  { slug: "goldman-sachs", name: "Goldman Sachs", category: "Fintech", roles: 4, topTopic: "Arrays & Hashing", reportCount: 870, questionCount: 75 },
  { slug: "razorpay", name: "Razorpay", category: "Fintech", roles: 3, topTopic: "System Design", reportCount: 540, questionCount: 60 },
  { slug: "openai", name: "OpenAI", category: "AI/ML", roles: 3, topTopic: "ML System Design", reportCount: 410, questionCount: 48 },
  { slug: "nvidia", name: "Nvidia", category: "AI/ML", roles: 4, topTopic: "Operating Systems", reportCount: 690, questionCount: 65 },
  { slug: "stripe", name: "Stripe", category: "Fintech", roles: 3, topTopic: "System Design", reportCount: 540, questionCount: 60 }
];
