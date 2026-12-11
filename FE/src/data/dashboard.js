// Interview Intelligence — Dashboard Track Data

export const DASH_COMPANIES = {
  amazon: {
    name: "Amazon",
    role: "SDE-1 Sprint",
    sub: "14-Day High-Yield Roadmap based on 3,400+ candidate reports",
    progressPct: 74,
    progressText: "74% Completed (10/14 Days)",
    upNextBadge: "TODAY'S MISSION · DAY 11",
    upNextTitle: "Dynamic Programming & State Transitions",
    upNextDesc: "0/1 Knapsack problem variants, Longest Common Subsequence, and 2D-to-1D space optimization.",
    solveUrl: "https://leetcode.com/problems/longest-increasing-subsequence/",
    topics: [90, 85, 75, 60],
    interviewDate: "Sep 07, 2026",
    daysLeft: 12
  },
  google: {
    name: "Google",
    role: "L3 Software Engineer Track",
    sub: "30-Day Comprehensive Track based on 2,950+ candidate reports",
    progressPct: 58,
    progressText: "58% Completed (17/30 Days)",
    upNextBadge: "TODAY'S MISSION · DAY 18",
    upNextTitle: "Advanced Graphs, Tries & Topological Sort",
    upNextDesc: "Kahn's algorithm, Dijkstra shortest path with Min-Heap, and Trie prefix matching.",
    solveUrl: "https://leetcode.com/problems/course-schedule/",
    topics: [95, 80, 85, 45],
    interviewDate: "Sep 18, 2026",
    daysLeft: 23
  },
  microsoft: {
    name: "Microsoft",
    role: "Software Engineer SDE-1",
    sub: "14-Day Sprint focusing on Trees, System Design & OOP",
    progressPct: 86,
    progressText: "86% Completed (12/14 Days)",
    upNextBadge: "TODAY'S MISSION · DAY 13",
    upNextTitle: "Object Oriented Design Patterns & SOLID",
    upNextDesc: "Factory, Singleton, Strategy patterns, and low-level design for Parking Lot.",
    solveUrl: "https://www.geeksforgeeks.org/design-parking-lot-system-using-object-oriented-analysis-and-design-ooad/",
    topics: [85, 95, 70, 80],
    interviewDate: "Sep 02, 2026",
    daysLeft: 7
  },
  meta: {
    name: "Meta",
    role: "Rotational SWE (E3 Track)",
    sub: "14-Day Speed & Binary Search Sprint based on 1,850+ candidate reports",
    progressPct: 64,
    progressText: "64% Completed (9/14 Days)",
    upNextBadge: "TODAY'S MISSION · DAY 10",
    upNextTitle: "Binary Search on Answer Space & Two Pointers",
    upNextDesc: "Koko Eating Bananas, Capacity to Ship Packages, and sub-array window optimization.",
    solveUrl: "https://leetcode.com/problems/trapping-rain-water/",
    topics: [95, 75, 60, 50],
    interviewDate: "Sep 14, 2026",
    daysLeft: 19
  }
};

export const DEFAULT_PRACTICE_PROBLEMS = [
  { id: 1, name: "LRU Cache Implementation", topic: "Linked List & Hash", platform: "LeetCode", diff: "Medium", status: "solved", url: "https://leetcode.com/problems/lru-cache/" },
  { id: 2, name: "Reverse Nodes in k-Group", topic: "Linked List", platform: "LeetCode", diff: "Hard", status: "solved", url: "https://leetcode.com/problems/reverse-nodes-in-k-group/" },
  { id: 3, name: "Number of Islands", topic: "Graphs & BFS", platform: "LeetCode", diff: "Medium", status: "solved", url: "https://leetcode.com/problems/number-of-islands/" },
  { id: 4, name: "Design Distributed Rate Limiter", topic: "System Design", platform: "GeeksforGeeks", diff: "Medium", status: "solved", url: "https://www.geeksforgeeks.org/system-design-rate-limiter/" },
  { id: 5, name: "Trapping Rain Water", topic: "Two Pointers", platform: "LeetCode", diff: "Hard", status: "in-review", url: "https://leetcode.com/problems/trapping-rain-water/" },
  { id: 6, name: "Lowest Common Ancestor in a BST", topic: "Binary Search Tree", platform: "LeetCode", diff: "Medium", status: "solved", url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/" },
  { id: 7, name: "Course Schedule (Topo Sort)", topic: "Graphs & DFS", platform: "LeetCode", diff: "Medium", status: "in-review", url: "https://leetcode.com/problems/course-schedule/" },
  { id: 8, name: "Explain ACID Properties with Examples", topic: "DBMS & SQL", platform: "GeeksforGeeks", diff: "Easy", status: "solved", url: "https://www.geeksforgeeks.org/acid-properties-in-dbms/" },
  { id: 9, name: "0/1 Knapsack Problem Variant", topic: "Dynamic Programming", platform: "GeeksforGeeks", diff: "Medium", status: "solved", url: "https://www.geeksforgeeks.org/0-1-knapsack-problem-dp-10/" },
  { id: 10, name: "Word Ladder (Shortest Transformation)", topic: "Graphs & BFS", platform: "LeetCode", diff: "Hard", status: "in-review", url: "https://leetcode.com/problems/word-ladder/" }
];

export const HEATMAP_ACTIVITY = [
  2, 3, 1, 3, 2, 0, 1,
  2, 3, 3, 2, 1, 2, 3,
  1, 2, 3, 2, 3, 1, 0,
  3, 2, 3, 3, 2, 3, 3
];
