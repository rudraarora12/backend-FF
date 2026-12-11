// Interview Intelligence — Experiences Data
export const experiences = [
  {
    id: "exp-1",
    companyId: "comp-1",
    companySlug: "amazon",
    companyName: "Amazon",
    companyLogo: "https://cdn.svgporn.com/logos/aws.svg",
    role: "SDE Intern",
    year: 2026,
    result: "Selected",
    difficulty: 4,
    roundsCount: 3,
    topTopics: ["Trees", "Graphs", "System Design"],
    summary: "Interview focused heavily on tree traversals, graph shortest path algorithms, and deep dive into my resume project.",
    fullStory: `Applied via campus placement program.

**Round 1: Online Assessment (90 mins)**
- Two coding questions: One medium array dynamic programming, one hard graph traversal. Passed all test cases.
- Work Style Simulation (20 scenarios testing Amazon Leadership Principles).

**Round 2: Technical Interview 1 (60 mins)**
- Interviewer was a Senior SDE. Asked to implement a custom LRU Cache with O(1) ops.
- Follow up: How would you handle multithreaded access? Discussed mutexes and ReadWrite locks.
- LP Question: Tell me about a time you faced an unclear requirement.

**Round 3: Technical + Bar Raiser (60 mins)**
- System design question: Design a URL Shortener service focusing on hash collision and rate limiting.
- Coding: Binary Tree Zigzag Level Order Traversal.
- Deep dive into Leadership Principles (Customer Obsession & Bias for Action).`,
    rounds: [
      { name: "Online Assessment", difficulty: "Medium", duration: "90 min", topics: ["Arrays", "Graphs"], questions: ["Two Sum Variation", "Graph Traversal"] },
      { name: "Technical Round 1", difficulty: "Hard", duration: "60 min", topics: ["Trees", "OOP", "DBMS"], questions: ["LRU Cache Implementation", "Thread Safety"] },
      { name: "Bar Raiser & System Design", difficulty: "Hard", duration: "60 min", topics: ["System Design", "LP"], questions: ["URL Shortener Architecture", "Zigzag Tree Traversal"] }
    ],
    prepAdvice: "Focus heavily on Amazon's 16 Leadership Principles. Frame every answer in STAR method. Master Trees and Graphs.",
    helpfulVotes: 89,
    authorName: "Rohan Verma",
    authorCollege: "IIT Delhi",
    datePosted: "2026-02-10"
  },
  {
    id: "exp-2",
    companyId: "comp-2",
    companySlug: "google",
    companyName: "Google",
    companyLogo: "https://cdn.svgporn.com/logos/google-icon.svg",
    role: "SWE Intern",
    year: 2026,
    result: "Selected",
    difficulty: 5,
    roundsCount: 4,
    topTopics: ["Graphs", "DP", "Tries"],
    summary: "Extremely rigorous algorithmic rounds. Handled topological sorting, graph BFS/DFS, and dynamic programming.",
    fullStory: `Google process was smooth but challenging.

**Round 1 & 2: Technical Telephonic Loops**
- Q1: Topological sort on custom dependent task graph. Clean code with detailed time complexity proof.
- Q2: Trie-based autocomplete with frequency weights. Optimized memory usage.

**Round 3 & 4: Onsite Loops**
- Q3: DP problem involving string transformation with wildcards.
- Q4: Matrix distance transformed using Multi-Source BFS.

Tips: Communicate your thoughts aloud continuously! Google interviewers love seeing how you iterate on hints.`,
    rounds: [
      { name: "Telephonic Screen 1", difficulty: "Hard", duration: "45 min", topics: ["Graphs", "Topological Sort"], questions: ["Alien Dictionary Variant"] },
      { name: "Telephonic Screen 2", difficulty: "Hard", duration: "45 min", topics: ["Tries", "Heaps"], questions: ["Weighted Autocomplete Trie"] },
      { name: "Onsite Round 1", difficulty: "Hard", duration: "45 min", topics: ["Dynamic Programming"], questions: ["Wildcard String Matching"] },
      { name: "Onsite Round 2", difficulty: "Hard", duration: "45 min", topics: ["Graphs / BFS"], questions: ["Multi-source Grid Shortest Path"] }
    ],
    prepAdvice: "Do LeetCode Medium/Hard consistently. Practice explaining code while writing without an IDE autocomplete.",
    helpfulVotes: 124,
    authorName: "Priya Sharma",
    authorCollege: "BITS Pilani",
    datePosted: "2026-01-28"
  },
  {
    id: "exp-3",
    companyId: "comp-3",
    companySlug: "microsoft",
    companyName: "Microsoft",
    companyLogo: "https://cdn.svgporn.com/logos/microsoft-icon.svg",
    role: "SDE Intern",
    year: 2026,
    result: "Rejected",
    difficulty: 3,
    roundsCount: 3,
    topTopics: ["DSA", "OOP", "OS"],
    summary: "Technical round focused heavily on DSA, OOP design patterns, and OS memory management.",
    fullStory: `OA was easy, but Round 2 technical had unexpected operating system questions.

**Round 1: OA**
- 2 coding questions on Arrays & HashMaps. Easy-Medium.

**Round 2: Technical 1**
- Reverse Linked List in K Groups. Solved cleanly.
- OS Questions: Page faults, Virtual memory allocation, Process vs Thread memory stack. Stumbled slightly on page replacement algorithms.

**Round 3: Technical 2**
- Low Level Design: Design an Elevator Control System using SOLID principles.

Outcome: Rejected after round 3 due to OS fundamentals gap.`,
    rounds: [
      { name: "Online Assessment", difficulty: "Easy", duration: "60 min", topics: ["Arrays"], questions: ["HashMap Lookup"] },
      { name: "Technical Round 1", difficulty: "Medium", duration: "45 min", topics: ["Linked List", "OS"], questions: ["Reverse List in K-Groups", "Virtual Memory"] },
      { name: "Technical Round 2 (LLD)", difficulty: "Medium", duration: "45 min", topics: ["OOP Design"], questions: ["Elevator System LLD"] }
    ],
    prepAdvice: "Do NOT neglect Computer Science core subjects like OS, DBMS, and Networking for Microsoft!",
    helpfulVotes: 45,
    authorName: "Arjun Patel",
    authorCollege: "NIT Trichy",
    datePosted: "2026-02-05"
  },
  {
    id: "exp-4",
    companyId: "comp-4",
    companySlug: "meta",
    companyName: "Meta",
    companyLogo: "https://cdn.svgporn.com/logos/meta.svg",
    role: "Rotational Engineer",
    year: 2026,
    result: "Selected",
    difficulty: 4,
    roundsCount: 3,
    topTopics: ["Binary Search", "Graphs", "Subarrays"],
    summary: "Fast-paced interview environment. Expected to write 2 optimal solutions per round cleanly.",
    fullStory: `Meta interviews are all about speed and accuracy.

**Screening (45 min):**
- Valid Palindrome II
- Subarray Sum Equals K.

**Loop 1 (Coding - 45 min):**
- Dot Product of Two Sparse Vectors (Optimized with Binary Search for mismatched lengths).
- Minimum Remove to Make Valid Parentheses.

**Loop 2 (Behavioral - 45 min):**
- Deep dive into past conflict resolution and technical trade-offs.`,
    rounds: [
      { name: "Technical Screen", difficulty: "Medium", duration: "45 min", topics: ["Strings", "HashMaps"], questions: ["Valid Palindrome II", "Subarray Sum K"] },
      { name: "Coding Loop", difficulty: "Hard", duration: "45 min", topics: ["Arrays", "Stacks"], questions: ["Sparse Vectors Dot Product", "Min Remove Parentheses"] },
      { name: "Behavioral Loop", difficulty: "Medium", duration: "45 min", topics: ["Leadership"], questions: ["Conflict Management & Project Trade-offs"] }
    ],
    prepAdvice: "Practice tagged Meta questions on LeetCode under strict time pressure (15 mins per problem).",
    helpfulVotes: 98,
    authorName: "Sarah Jenkins",
    authorCollege: "CMU",
    datePosted: "2026-02-12"
  },
  {
    id: "exp-5",
    companyId: "comp-6",
    companySlug: "stripe",
    companyName: "Stripe",
    companyLogo: "https://cdn.svgporn.com/logos/stripe.svg",
    role: "Backend Engineer",
    year: 2026,
    result: "Selected",
    difficulty: 5,
    roundsCount: 4,
    topTopics: ["API Design", "Refactoring", "System Scale"],
    summary: "Best interview experience! Real-world tasks: fixing unit tests, building JSON parser, designing rate limiters.",
    fullStory: `Unlike traditional DSA interviews, Stripe felt like a real day at work.

**Round 1: Integration / Bug Fixing (60 mins)**
- Given a existing repository with failing edge-case integration tests for currency conversion. Had to read the codebase, identify bugs, and pass tests.

**Round 2: API & System Design (60 mins)**
- Design an Idempotent API for payment processing with Redis locks and database state machines.

**Round 3: Technical Communications (45 mins)**
- Explaining a complex technical project to an engineer from another domain.`,
    rounds: [
      { name: "Practical Coding & Debugging", difficulty: "Hard", duration: "60 min", topics: ["Refactoring", "Testing"], questions: ["Currency Converter Debugging"] },
      { name: "System & API Architecture", difficulty: "Hard", duration: "60 min", topics: ["Distributed Systems", "Idempotency"], questions: ["Payment Gateway API Design"] },
      { name: "Technical Communication", difficulty: "Medium", duration: "45 min", topics: ["System Architecture"], questions: ["Project Deep Dive Presentation"] }
    ],
    prepAdvice: "Get comfortable writing unit tests, structuring clean modular code, and explaining architectural trade-offs.",
    helpfulVotes: 110,
    authorName: "Vikramaditya Das",
    authorCollege: "IIT Bombay",
    datePosted: "2026-01-15"
  },
  {
    id: "exp-6",
    companyId: "comp-7",
    companySlug: "nvidia",
    companyName: "NVIDIA",
    companyLogo: "https://cdn.svgporn.com/logos/nvidia.svg",
    role: "CUDA Software Engineer",
    year: 2026,
    result: "Selected",
    difficulty: 4,
    roundsCount: 3,
    topTopics: ["C++ Memory", "Multithreading", "Bitwise"],
    summary: "Deep dive into C++ pointers, custom memory allocators, virtual tables, and multithreaded queues.",
    fullStory: `NVIDIA technical rounds test fundamental understanding of hardware execution models.

**Round 1:**
- Custom aligned_malloc and aligned_free in raw C++.
- Explained cache line bouncing and false sharing in CPU architectures.

**Round 2:**
- Implement a thread-safe Lock-Free Bounded Queue using std::atomic and CAS operations.
- Deep dive into C++ Memory Barriers and memory ordering.`,
    rounds: [
      { name: "C++ Low Level Fundamentals", difficulty: "Hard", duration: "60 min", topics: ["Memory Management", "Pointers"], questions: ["Custom Aligned Malloc"] },
      { name: "Concurrency & Lock-Free", difficulty: "Hard", duration: "60 min", topics: ["Multithreading", "Atomics"], questions: ["Lock-Free Queue Implementation"] }
    ],
    prepAdvice: "Read 'Effective Modern C++' by Scott Meyers and understand memory alignment, cache lines, and atomics.",
    helpfulVotes: 67,
    authorName: "David Zhang",
    authorCollege: "UC Berkeley",
    datePosted: "2026-02-01"
  },
  {
    id: "exp-7",
    companyId: "comp-8",
    companySlug: "tcs",
    companyName: "TCS",
    companyLogo: "https://cdn.svgporn.com/logos/tata.svg",
    role: "Digital Developer",
    year: 2026,
    result: "Selected",
    difficulty: 3,
    roundsCount: 2,
    topTopics: ["SQL", "Aptitude", "Java"],
    summary: "NQT cleared with high score. Technical round asked basic SQL joins, string manipulation, and OOP principles.",
    fullStory: `Smooth process for TCS Digital.

**NQT Exam:**
- Quantitative Aptitude (30 mins)
- Logical Reasoning & Verbal (30 mins)
- Advanced Coding (2 problems: Fibonacci sequence variation & String Palindrome).

**Interview Round:**
- Technical questions on SQL: Write query for 2nd highest salary, Difference between WHERE and HAVING.
- Java OOP: Abstraction vs Encapsulation with real-world code snippets.`,
    rounds: [
      { name: "NQT Test", difficulty: "Medium", duration: "120 min", topics: ["Aptitude", "Basic Coding"], questions: ["NQT Aptitude & String Coding"] },
      { name: "Technical + HR Combo", difficulty: "Easy", duration: "30 min", topics: ["SQL", "OOP", "HR"], questions: ["2nd Highest Salary Query", "OOP Concepts"] }
    ],
    prepAdvice: "Prepare IndiaBIX for aptitude and practice basic SQL queries on LeetCode Database section.",
    helpfulVotes: 53,
    authorName: "Ananya Roy",
    authorCollege: "VIT Vellore",
    datePosted: "2026-01-20"
  },
  {
    id: "exp-8",
    companyId: "comp-10",
    companySlug: "razorpay",
    companyName: "Razorpay",
    companyLogo: "https://cdn.svgporn.com/logos/razorpay.svg",
    role: "SDE-1 (Backend)",
    year: 2026,
    result: "Selected",
    difficulty: 4,
    roundsCount: 3,
    topTopics: ["Machine Coding", "LLD", "DBMS Transactions"],
    summary: "Machine coding round required building an in-memory payment settlement system in 90 minutes.",
    fullStory: `Great experience overall!

**Round 1: Machine Coding (90 mins)**
- Problem statement: Build an in-memory Digital Wallet System supporting multi-currency accounts, instant transfers, and transaction history.
- Requirements: Clean OOP structure, design patterns (Strategy, Factory), unit tests.

**Round 2: Problem Solving & DB (60 mins)**
- Concurrency control in banking transactions: Optimistic vs Pessimistic locking.
- Coding: Find maximum subsegment sum with dynamic updates.`,
    rounds: [
      { name: "Machine Coding Round", difficulty: "Hard", duration: "90 min", topics: ["LLD", "OOP Design"], questions: ["Digital Wallet Settlement Engine"] },
      { name: "Problem Solving & DB Deep Dive", difficulty: "Hard", duration: "60 min", topics: ["DBMS", "Concurrency"], questions: ["Banking Ledger Locking Mechanism"] }
    ],
    prepAdvice: "Practice machine coding rounds on platforms like Workat.tech. Write clean modular design pattern implementations.",
    helpfulVotes: 76,
    authorName: "Karthik Nair",
    authorCollege: "IIT Madras",
    datePosted: "2026-02-14"
  }
];
