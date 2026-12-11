// Interview Intelligence — Questions Data
export const questions = [
  {
    id: "q-1",
    title: "Implement LRU Cache",
    topic: "Trees & Data Structures",
    type: "Coding",
    difficulty: "Hard",
    frequency: 47,
    companies: ["Amazon", "Microsoft", "Google", "Meta"],
    description: "Design a data structure that follows the constraints of a Least Recently Used (LRU) cache with O(1) get and put operations.",
    solutionSnippet: `class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map();
  }
  get(key) {
    if (!this.map.has(key)) return -1;
    const val = this.map.get(key);
    this.map.delete(key);
    this.map.set(key, val);
    return val;
  }
  put(key, value) {
    if (this.map.has(key)) this.map.delete(key);
    this.map.set(key, value);
    if (this.map.size > this.capacity) {
      this.map.delete(this.map.keys().next().value);
    }
  }
}`,
    leetcodeUrl: "https://leetcode.com/problems/lru-cache/"
  },
  {
    id: "q-2",
    title: "Lowest Common Ancestor of a Binary Tree",
    topic: "Trees",
    type: "DSA",
    difficulty: "Medium",
    frequency: 34,
    companies: ["Amazon", "Meta", "Adobe"],
    description: "Given a binary tree, find the lowest common ancestor (LCA) of two given nodes in the tree.",
    solutionSnippet: `function lowestCommonAncestor(root, p, q) {
  if (!root || root === p || root === q) return root;
  const left = lowestCommonAncestor(root.left, p, q);
  const right = lowestCommonAncestor(root.right, p, q);
  if (left && right) return root;
  return left || right;
}`,
    leetcodeUrl: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/"
  },
  {
    id: "q-3",
    title: "Two Sum & 3Sum Variations",
    topic: "Arrays",
    type: "DSA",
    difficulty: "Medium",
    frequency: 31,
    companies: ["Amazon", "Microsoft", "TCS", "Meta"],
    description: "Find all unique triplets in the array that give the sum of zero or target value.",
    solutionSnippet: `// 2-Pointer approach after sorting O(N^2)`,
    leetcodeUrl: "https://leetcode.com/problems/3sum/"
  },
  {
    id: "q-6",
    title: "Alien Dictionary (Topological Sort)",
    topic: "Graphs",
    type: "DSA",
    difficulty: "Hard",
    frequency: 42,
    companies: ["Google", "Amazon", "Meta"],
    description: "Given a sorted dictionary of an alien language, find the order of characters in the alphabet.",
    solutionSnippet: `// Build directed graph of character precedence and perform Kahn's BFS Algorithm`,
    leetcodeUrl: "https://leetcode.com/problems/alien-dictionary/"
  },
  {
    id: "q-13",
    title: "Valid Palindrome II",
    topic: "Arrays & Strings",
    type: "Coding",
    difficulty: "Easy",
    frequency: 45,
    companies: ["Meta", "Amazon"],
    description: "Given a string s, return true if the s can be palindrome after deleting at most one character from it.",
    solutionSnippet: `// Two pointers from outer edges inwards`,
    leetcodeUrl: "https://leetcode.com/problems/valid-palindrome-ii/"
  },
  {
    id: "q-14",
    title: "Minimum Remove to Make Valid Parentheses",
    topic: "Stacks & Strings",
    type: "DSA",
    difficulty: "Medium",
    frequency: 41,
    companies: ["Meta", "Amazon", "Google"],
    description: "Remove the minimum number of parentheses so that the remaining parentheses string is valid.",
    solutionSnippet: `// Stack tracking indices of invalid brackets`,
    leetcodeUrl: "https://leetcode.com/problems/minimum-remove-to-make-valid-parentheses/"
  },
  {
    id: "q-20",
    title: "HTTP Payment Gateway Parser & Retry Engine",
    topic: "System Design",
    type: "System Design",
    difficulty: "Hard",
    frequency: 29,
    companies: ["Stripe", "Razorpay"],
    description: "Build an API handler that parses incoming webhook payloads and guarantees idempotent retry logic.",
    solutionSnippet: `// Uses Distributed Redis locks + DB transaction states`,
    leetcodeUrl: null
  },
  {
    id: "q-23",
    title: "Custom Aligned Malloc & Free",
    topic: "OS & C++",
    type: "OS",
    difficulty: "Hard",
    frequency: 22,
    companies: ["NVIDIA", "Adobe"],
    description: "Implement aligned_malloc(size_t bytes, size_t alignment) and aligned_free(void* ptr) in C++.",
    solutionSnippet: `void* aligned_malloc(size_t bytes, size_t align) {
  void* p1 = malloc(bytes + align - 1 + sizeof(void*));
  if (!p1) return NULL;
  void** p2 = (void**)(((size_t)p1 + sizeof(void*) + align - 1) & ~(align - 1));
  p2[-1] = p1;
  return p2;
}`,
    leetcodeUrl: null
  },
  {
    id: "q-26",
    title: "SQL Joins & N-th Highest Salary",
    topic: "DBMS",
    type: "DBMS",
    difficulty: "Medium",
    frequency: 55,
    companies: ["TCS", "Microsoft", "Amazon"],
    description: "Write an ANSI SQL query to find the N-th highest salary from an Employee table using Window functions.",
    solutionSnippet: `SELECT Salary FROM (
  SELECT Salary, DENSE_RANK() OVER (ORDER BY Salary DESC) as rnk 
  FROM Employee
) WHERE rnk = N;`,
    leetcodeUrl: "https://leetcode.com/problems/nth-highest-salary/"
  },
  {
    id: "q-31",
    title: "Design Digital Wallet Settlement System (LLD)",
    topic: "OOP & Design Patterns",
    type: "OOP",
    difficulty: "Hard",
    frequency: 31,
    companies: ["Razorpay", "Amazon", "Stripe"],
    description: "Model classes for User, Wallet, Currency, Transaction Ledger with Thread Safety and Command Pattern.",
    solutionSnippet: `// Factory + Command + Observer Pattern implementation`,
    leetcodeUrl: null
  }
];
