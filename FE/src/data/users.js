// Interview Intelligence — Users Data + Store Logic

const DEFAULT_USER = {
  id: "user-101",
  name: "Alex Rivera",
  email: "alex.rivera@stanford.edu",
  college: "Stanford University",
  degree: "B.S. Computer Science",
  graduationYear: 2026,
  branch: "Computer Science & AI",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
  experiencesShared: 3,
  helpfulVotes: 142,
  bookmarks: {
    companies: ["comp-1", "comp-2", "comp-3"],
    experiences: ["exp-1", "exp-4", "exp-7"],
    questions: ["q-1", "q-3", "q-10"]
  },
  prepState: {
    targetCompany: "comp-1",
    targetRole: "SDE Intern",
    prepDays: 14,
    completedDays: [1, 2, 3, 4],
    topicsProgress: {
      "Arrays": 90,
      "Trees": 40,
      "Graphs": 80,
      "OOP": 60,
      "DBMS": 45,
      "OS": 30
    }
  }
};

export const adminQueue = [
  { id: "mod-1", company: "Google", role: "SWE L4", submittedBy: "User #9102", date: "2026-02-16", status: "Pending Review", title: "Detailed 5-round Google Onsite experience" },
  { id: "mod-2", company: "Amazon", role: "SDE-2", submittedBy: "User #4412", date: "2026-02-16", status: "Pending Review", title: "Amazon System Design Loop & LP Questions" },
  { id: "mod-3", company: "Meta", role: "Intern", submittedBy: "User #8821", date: "2026-02-15", status: "Approved", title: "Meta Rotational Engineer screening details" },
  { id: "mod-4", company: "Stripe", role: "Backend", submittedBy: "User #3319", date: "2026-02-14", status: "Approved", title: "Practical Debugging round walkthrough" },
  { id: "mod-5", company: "Apple", role: "iOS Developer", submittedBy: "User #1102", date: "2026-02-13", status: "Flagged", title: "Contains potential non-public NDA question" }
];

// User store with localStorage persistence
export const userStore = {
  getUser() {
    try {
      const local = localStorage.getItem("ii_user");
      return local ? JSON.parse(local) : { ...DEFAULT_USER };
    } catch {
      return { ...DEFAULT_USER };
    }
  },

  saveUser(user) {
    localStorage.setItem("ii_user", JSON.stringify(user));
  },

  toggleBookmark(type, id) {
    const user = this.getUser();
    const list = user.bookmarks[type] || [];
    const idx = list.indexOf(id);
    if (idx > -1) {
      list.splice(idx, 1);
    } else {
      list.push(id);
    }
    user.bookmarks[type] = list;
    this.saveUser(user);
    return idx === -1; // true if added, false if removed
  },

  isBookmarked(type, id) {
    const user = this.getUser();
    return (user.bookmarks[type] || []).includes(id);
  },

  isLoggedIn() {
    const auth = localStorage.getItem("ii_auth");
    return auth === "true";
  },

  login() {
    localStorage.setItem("ii_auth", "true");
  },

  logout() {
    localStorage.removeItem("ii_auth");
  }
};
