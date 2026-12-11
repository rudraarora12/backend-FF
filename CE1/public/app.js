const $ = id => document.getElementById(id);
const page = document.body.dataset.page;
const params = new URLSearchParams(location.search);
const backend = "http://127.0.0.1:3002";
const liveServer = /^http:\/\/(localhost|127\.0\.0\.1|\[::1\]):55\d{2}$/.test(location.origin);
let apiOrigin = "";
let data;

const escape = value => String(value ?? "").replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);
const findCompany = id => data.companies.find(company => company.id === id);
const pageLink = (route, query = "") => (apiOrigin ? `./${route}.html` : `/${route}`) + query;
const guideLink = id => apiOrigin
  ? pageLink("company", "?company=" + encodeURIComponent(id))
  : "/companies/" + encodeURIComponent(id);
const option = (value, label) => `<option value="${escape(value)}">${escape(label)}</option>`;
const chips = values => `<div class="chips">${values.map(value => `<span class="chip">${escape(value)}</span>`).join("")}</div>`;
const empty = message => `<p class="card empty">${message}</p>`;
const matches = (query, ...values) => values.flat().join(" ").toLowerCase().includes(query.trim().toLowerCase());
const localDate = date => [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
const progressDate = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" });
const companyOptions = () => data.companies.map(company => option(company.id, company.name)).join("");

async function api(path, method = "GET", body) {
  const response = await fetch(apiOrigin + "/api" + path, {
    method,
    headers: body ? { "Content-Type": "application/json" } : {},
    body: body ? JSON.stringify(body) : undefined
  });
  if (!response.headers.get("Content-Type")?.includes("application/json")) {
    throw new Error("The CE1 API is unavailable. Start the project with npm start.");
  }
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || "The request failed.");
  return result;
}

function status(message = "", error = false) {
  $("status").textContent = message;
  $("status").classList.toggle("error", error);
}

async function save(control, path, method, body, onSuccess, message) {
  control.disabled = true;
  try {
    const result = await api(path, method, body);
    onSuccess(result);
    status(message);
    return true;
  } catch (error) {
    status(error.message, true);
    return false;
  } finally {
    control.disabled = false;
  }
}

function bindPress(container, selector, handler) {
  $(container).addEventListener("click", event => {
    const button = event.target.closest(selector);
    if (button) handler(button);
  });
}

function selectButton(container, selected) {
  $(container).querySelectorAll("button").forEach(button => {
    button.setAttribute("aria-pressed", String(button === selected));
  });
}

function bookmarkButton(company, icon = false) {
  const saved = data.bookmarks.includes(company.id);
  return `<button class="secondary bookmark" data-save="${company.id}" aria-label="${saved ? "Remove bookmark for" : "Bookmark"} ${escape(company.name)}" aria-pressed="${saved}" title="${saved ? "Remove bookmark" : "Bookmark"}">${icon ? (saved ? "★" : "☆") : (saved ? "Saved to shortlist" : "Save to shortlist")}</button>`;
}

function bookmarkHandler(container, render) {
  bindPress(container, "[data-save]", button => {
    const id = button.dataset.save;
    const saved = !data.bookmarks.includes(id);
    save(button, "/bookmarks/" + id, "PUT", { saved }, () => {
      data.bookmarks = saved ? [...data.bookmarks, id] : data.bookmarks.filter(item => item !== id);
      render();
      $(container).querySelector(`[data-save="${id}"]`)?.focus();
    }, saved ? "Company saved." : "Company removed from your shortlist.");
  });
}

function companyCards() {
  const search = $("company-search");
  const sort = $("company-sort");
  const savedOnly = $("saved-only");
  let category = "";
  search.value = params.get("q") || "";
  $("categories").innerHTML = ["", "AI/ML", "Fintech", "Product", "Service"].map(name =>
    `<button class="secondary" data-category="${name}" aria-pressed="${!name}">${name || "All categories"}</button>`
  ).join("");
  const reportCount = company => data.reports.filter(report => report.company === company.id).length;
  function render() {
    const onlySaved = savedOnly.getAttribute("aria-pressed") === "true";
    const results = data.companies.filter(company =>
      (!category || company.category === category) && (!onlySaved || data.bookmarks.includes(company.id)) &&
      matches(search.value, company.name, company.roles, company.topics)
    );
    if (sort.value === "difficulty") results.sort((a, b) => b.difficulty - a.difficulty);
    if (sort.value === "reports") results.sort((a, b) => reportCount(b) - reportCount(a));
    $("saved-count").textContent = data.bookmarks.length;
    $("company-count").textContent = `${results.length} of ${data.companies.length} companies`;
    $("company-list").innerHTML = results.map(company => `<article class="card company-card">
      <div class="between"><div class="company-id"><span class="company-mark" data-company="${company.id}" aria-hidden="true">${escape(company.name.slice(0, 1))}</span><div><span class="small">${company.category}</span><h3>${company.name}</h3></div></div>${bookmarkButton(company, true)}</div>
      <div class="metrics"><div><span>Candidate reports</span><strong>${reportCount(company)}</strong></div><div><span>Est. difficulty</span><strong>${company.difficulty.toFixed(1)}<small>/5</small></strong></div></div>
      <div><strong class="small">Common topics</strong>${chips(company.topics)}</div>
      <a class="button secondary between" href="${guideLink(company.id)}">Open interview guide <span>→</span></a></article>`
    ).join("") || empty("No companies match your filters.");
  }
  search.addEventListener("input", render);
  sort.addEventListener("change", render);
  savedOnly.addEventListener("click", () => {
    savedOnly.setAttribute("aria-pressed", String(savedOnly.getAttribute("aria-pressed") !== "true"));
    render();
  });
  bindPress("categories", "button", button => {
    category = button.dataset.category;
    selectButton("categories", button);
    render();
  });
  bookmarkHandler("company-list", render);
  render();
}

function companyGuide() {
  const id = params.get("company") || location.pathname.match(/^\/companies\/([^/]+)\/?$/)?.[1];
  const company = findCompany(id);
  function render() {
    $("guide").innerHTML = company ? `<header class="page-heading"><p class="eyebrow">${company.category} · COMPANY GUIDE</p>
      <h1>${company.name}</h1><p>${escape(company.overview)}</p>
      <div class="actions">${bookmarkButton(company)}<a class="button primary" href="${pageLink("preparation", "?company=" + company.id)}">Build a study plan →</a></div></header>
      <div class="grid"><article class="card"><h2>Common topics</h2>${chips(company.topics)}</article>
      <article class="card"><h2>Target roles</h2>${chips(company.roles)}</article></div>
      <div class="grid"><a class="card" href="${pageLink("questions", "?q=" + encodeURIComponent(company.name))}"><h2>Practice questions ↗</h2><p>Explore questions tagged for ${company.name}.</p></a>
      <a class="card" href="${pageLink("experiences", "?company=" + company.id)}"><h2>Candidate reports ↗</h2><p>Read reports from candidates who interviewed here.</p></a></div>` :
      '<header class="page-heading"><h1>Company guide unavailable</h1></header>';
  }
  if (company) document.title = `${company.name} | Interview Intelligence`;
  bookmarkHandler("guide", render);
  render();
}

function questionBank() {
  const search = $("question-search");
  const type = $("question-type");
  const difficulty = $("difficulty");
  search.value = params.get("q") || "";
  function render() {
    const results = data.questions.filter(question =>
      (!type.value || question.type === type.value) && (!difficulty.value || question.difficulty === difficulty.value) &&
      matches(search.value, question.title, question.topic, question.description, question.companies.map(id => findCompany(id)?.name))
    );
    $("question-count").textContent = `${results.length} of ${data.questions.length} questions`;
    $("question-list").innerHTML = results.map(question => `<article class="card question-card">
      <div><span class="small">${escape(question.type)} · ${escape(question.topic)}</span><h3>${escape(question.title)}</h3>
      <p>${escape(question.description)}</p>${chips(question.companies.map(id => findCompany(id)?.name || id))}</div>
      <div class="question-actions"><span class="chip ${question.difficulty.toLowerCase()}">${question.difficulty}</span>
      <a class="button secondary" href="${escape(question.url)}" target="_blank" rel="noopener noreferrer">Open practice ↗</a>
      <label class="check"><input type="checkbox" data-question="${question.id}" aria-label="Mark ${escape(question.title)} solved" ${data.solved[question.id] ? "checked" : ""}> Solved</label></div></article>`
    ).join("") || empty("No questions match your filters.");
  }
  search.addEventListener("input", render);
  [type, difficulty].forEach(control => control.addEventListener("change", render));
  $("question-list").addEventListener("change", async event => {
    const control = event.target;
    const id = control.dataset.question;
    if (!id) return;
    const solved = control.checked;
    if (!await save(control, "/questions/" + id, "PUT", { solved }, () => {
      if (solved) data.solved[id] = new Date().toISOString();
      else delete data.solved[id];
      const current = $("question-list").querySelector(`[data-question="${id}"]`);
      if (current) current.checked = solved;
    }, solved ? "Question marked solved." : "Question marked unsolved.")) control.checked = !solved;
  });
  render();
}

function reportCards(reports) {
  return reports.map(report => {
    const sample = report._id?.startsWith("sample-");
    const company = findCompany(report.company);
    const year = report.createdAt ? new Date(report.createdAt).getFullYear() : "";
    const tone = { Selected: "easy", Rejected: "hard", "On Hold": "medium" }[report.outcome] || "";
    return `<article class="card report-card"><div class="between"><span class="small">${escape(company?.name || report.company)}${sample ? " · Sample report" : (year ? " · " + year : "")}</span>
      <span class="chip ${tone}">${escape(report.outcome)}</span></div><h3>${escape(report.role)}</h3>
      <p>${escape(sample ? report.details.replace(/^Sample report:\s*/, "") : report.details)}</p>
      ${report.advice ? `<details><summary>Preparation advice</summary><p>${escape(report.advice)}</p></details>` : ""}</article>`;
  }).join("") || empty("No reports match your filters.");
}

function experiences() {
  const search = $("report-search");
  const company = $("report-filter");
  const outcome = $("outcome");
  company.innerHTML = option("", "All companies") + companyOptions();
  if (findCompany(params.get("company"))) company.value = params.get("company");
  function render() {
    const reports = data.reports.filter(report =>
      (!company.value || report.company === company.value) && (!outcome.value || report.outcome === outcome.value) &&
      matches(search.value, findCompany(report.company)?.name, report.role, report.details, report.advice)
    );
    $("report-count").textContent = `${reports.length} of ${data.reports.length} reports`;
    $("report-list").innerHTML = reportCards(reports);
  }
  search.addEventListener("input", render);
  [company, outcome].forEach(control => control.addEventListener("change", render));
  if (params.get("published") === "1") status("Interview report published.");
  render();
}

function share() {
  $("report-company").innerHTML = companyOptions();
  $("report-form").addEventListener("submit", event => {
    event.preventDefault();
    const form = event.currentTarget;
    const body = Object.fromEntries(new FormData(form));
    save(form.querySelector("button[type=submit]"), "/experiences", "POST", body,
      () => location.assign(pageLink("experiences", "?published=1")), "Interview report published.");
  });
}

function home() {
  const brief = $("company-brief");
  brief.innerHTML = `<label>Company interview brief<select id="brief-company">${companyOptions()}</select></label><div id="brief-detail"></div>`;
  const input = $("brief-company");
  input.value = "amazon";
  function renderBrief() {
    const company = findCompany(input.value);
    $("brief-detail").innerHTML = `<h2>${company.name}</h2><p>${escape(company.roles.join(" · "))}</p>
      <strong class="small">Common topics</strong>${chips(company.topics)}<a href="${guideLink(company.id)}">Open interview guide ↗</a>`;
  }
  input.addEventListener("change", renderBrief);
  renderBrief();
  $("report-list").innerHTML = reportCards(data.reports.slice(0, 3));
}

function drawOrb() {
  const canvas = $("orb");
  if (!canvas) return;
  const context = canvas.getContext("2d");
  context.translate(280, 245);
  context.rotate(-0.26);
  context.lineWidth = 1;
  for (let band = 0; band < 20; band++) {
    context.beginPath();
    context.strokeStyle = `rgba(108, 232, 222, ${0.14 + band * 0.012})`;
    for (let step = 0; step <= 480; step++) {
      const angle = step / 480 * Math.PI * 2;
      const phase = band * 0.024;
      const radius = 121 + 57 * Math.cos(3 * angle + phase) + band * 1.65;
      const x = radius * Math.cos(angle + phase);
      const y = radius * Math.sin(angle) * 0.94;
      if (step === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
    context.closePath();
    context.stroke();
  }
  context.strokeStyle = "#7c729bb0";
  context.beginPath();
  context.ellipse(0, 0, 224, 174, 0.4, 0, Math.PI * 2);
  context.stroke();
  for (const angle of [0.75, 2.75, 4.2]) {
    const x = 224 * Math.cos(angle);
    const y = 174 * Math.sin(angle);
    context.save();
    context.rotate(0.4);
    context.fillStyle = "#ded3ff";
    context.shadowColor = "#ded3ff";
    context.shadowBlur = 12;
    context.beginPath();
    context.arc(x, y, 3, 0, Math.PI * 2);
    context.fill();
    context.restore();
  }
}

const studyTopics = [
  ["Arrays & Two Pointers", "two-sum", "Compare hashing and two-pointer approaches. Test duplicate values and empty inputs."],
  ["Graphs & Traversals", "number-of-islands", "Trace DFS and BFS on a small example and review their complexity."],
  ["Sorting & Intervals", "merge-intervals", "Decide what to sort by and test touching interval boundaries."],
  ["Trees & Queues", "binary-tree-level-order-traversal", "Track which nodes belong to each level with a queue."],
  ["Dynamic Programming", "coin-change", "Define the state, base case, and transition before coding."],
  ["Data Structure Design", "lru-cache", "Explain how both access and eviction can take constant time."],
  ["Review & Mock Interview", "", "Revisit mistakes, explain your reasoning aloud, and write down what to practice next."]
];

function planner() {
  const company = $("plan-company");
  const role = $("plan-role");
  const length = $("plan-length");
  const pace = $("plan-pace");
  const date = $("interview-date");
  const preferences = data.preferences;
  let filter = "all";
  let preferencesQueue = Promise.resolve();
  const expanded = new Set(["1"]);
  company.innerHTML = companyOptions();
  company.value = findCompany(params.get("company"))?.id || preferences.company || "amazon";
  function setRoles(preferred) {
    const roles = findCompany(company.value).roles;
    role.innerHTML = roles.map(name => option(name, name)).join("");
    if (roles.includes(preferred)) role.value = preferred;
  }
  setRoles(preferences.role);
  length.value = preferences.length || 14;
  pace.value = preferences.pace || 2.5;
  date.value = preferences.date || "";

  function render() {
    const days = Number(length.value);
    const completed = data.plans[days] || [];
    const target = findCompany(company.value);
    $("plan-title").textContent = `${days}-day ${target.name} plan`;
    const rows = Array.from({ length: days }, (_, index) => {
      const day = index + 1;
      const [baseTitle, questionId, tip] = studyTopics[index % studyTopics.length];
      const question = data.questions.find(item => item.id === questionId);
      const title = index % studyTopics.length === 6 ? `Review · ${target.topics[Math.floor(index / 7) % target.topics.length]}` : baseTitle;
      const priority = index % 7 === 0 || index % 7 === 4;
      const done = completed.includes(day);
      return { day, title, tip, question, priority, done };
    }).filter(row => filter === "all" || (filter === "priority" && row.priority) ||
      (filter === "completed" && row.done) || (filter === "pending" && !row.done));
    $("plan-caption").textContent = `${role.value} · ${rows.length} of ${days} days shown`;
    $("progress").max = days;
    $("progress").value = completed.length;
    $("progress-text").textContent = `${completed.length} of ${days} days completed`;
    const remaining = date.value ? Math.round((Date.parse(date.value) - Date.parse(localDate(new Date()))) / 86400000) : null;
    $("countdown").textContent = remaining === null ? "Add an interview date to see your countdown." :
      remaining === 0 ? "Your interview is today." : remaining < 0 ? "Your interview date has passed." :
      `${remaining} ${remaining === 1 ? "day" : "days"} until your interview.`;
    $("plan-list").innerHTML = rows.map(({ day, title, tip, question, priority, done }) => `<article class="card day-card">
      <div class="between"><label class="check"><input type="checkbox" data-complete="${day}" ${done ? "checked" : ""}><span>
      <span class="small">Day ${day} · ${pace.value} h</span><strong>${escape(title)}</strong></span></label>
      ${priority ? '<span class="chip medium">High priority</span>' : ""}</div>
      <details data-day="${day}" ${expanded.has(String(day)) ? "open" : ""}><summary>Study tasks</summary>
      <p>${escape(tip)}</p>${question ? `<a href="${escape(question.url)}" target="_blank" rel="noopener noreferrer">${escape(question.title)} ↗</a>` : `<a href="${pageLink("mock-interview")}">Open mock interview room →</a>`}
      </details></article>`).join("") || empty("No study days match this filter.");
  }

  for (const input of [company, role, length, pace, date]) {
    input.addEventListener("change", () => {
      if (input === company) setRoles(role.value);
      render();
      const body = { company: company.value, role: role.value, length: +length.value, pace: +pace.value, date: date.value };
      preferencesQueue = preferencesQueue.then(async () => {
        try {
          await api("/plan-preferences", "PUT", body);
          status("Study plan settings saved.");
        } catch (error) {
          status(error.message, true);
        }
      });
    });
  }
  bindPress("plan-filters", "button", button => {
    filter = button.dataset.filter;
    selectButton("plan-filters", button);
    render();
  });
  $("plan-list").addEventListener("toggle", event => {
    const detail = event.target;
    if (!detail.dataset.day || !detail.isConnected) return;
    if (detail.open) expanded.add(detail.dataset.day);
    else expanded.delete(detail.dataset.day);
  }, true);
  $("plan-list").addEventListener("change", async event => {
    const control = event.target;
    const day = +control.dataset.complete;
    if (!day) return;
    const days = +length.value;
    const completed = control.checked;
    if (!await save(control, `/plans/${days}/days/${day}`, "PUT", { completed }, () => {
      const saved = new Set(data.plans[days]);
      if (completed) saved.add(day);
      else saved.delete(day);
      data.plans[days] = [...saved];
      if (+length.value === days) {
        render();
        $("plan-list").querySelector(`[data-complete="${day}"]`)?.focus();
      }
    }, "Study progress saved.")) control.checked = !completed;
  });
  render();
  focusTimer();
}

function focusTimer() {
  let focus = true;
  let seconds = 1500;
  let deadline = 0;
  let interval;
  const toggle = $("timer-toggle");
  function render() {
    $("timer").textContent = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
    $("timer-mode").textContent = focus ? "Focus · 25 minutes" : "Break · 5 minutes";
    toggle.textContent = interval ? "Pause" : "Start";
  }
  function stop() {
    clearInterval(interval);
    interval = undefined;
  }
  function tick() {
    seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    if (!seconds) {
      stop();
      focus = !focus;
      seconds = focus ? 1500 : 300;
    }
    render();
  }
  toggle.addEventListener("click", () => {
    if (interval) {
      tick();
      stop();
    } else {
      deadline = Date.now() + seconds * 1000;
      interval = setInterval(tick, 250);
    }
    render();
  });
  $("timer-reset").addEventListener("click", () => {
    stop();
    focus = true;
    seconds = 1500;
    render();
  });
}

function dashboard() {
  const days = data.preferences.length || 14;
  const completed = (data.plans[days] || []).length;
  $("stats").innerHTML = [
    ["Practice solved", Object.keys(data.solved).length, "/" + data.questions.length],
    ["Saved companies", data.bookmarks.length, ""],
    ["Study plan progress", Math.round(completed / days * 100), "%"]
  ].map(([label, value, suffix]) => `<article class="card stat"><span>${label}</span><strong>${value}<small>${suffix}</small></strong></article>`).join("");
  const ids = ["amazon", "google", "microsoft", "meta", data.preferences.company].filter(Boolean);
  const selected = data.preferences.company || "amazon";
  $("tracks").innerHTML = [...new Set(ids)].map(id =>
    `<button data-track="${id}" aria-pressed="${id === selected}">${escape(findCompany(id).name)}</button>`
  ).join("");
  function renderTrack(id) {
    const company = findCompany(id);
    const questions = data.questions.filter(question => question.companies.includes(id));
    const solved = questions.filter(question => data.solved[question.id]).length;
    const next = questions.find(question => !data.solved[question.id]);
    $("track-detail").innerHTML = `<div class="between"><h3>${company.name}</h3><a href="${guideLink(id)}">Company guide ↗</a></div>
      <p>${solved} of ${questions.length} practice questions solved</p><progress aria-label="${company.name} practice progress" value="${solved}" max="${questions.length || 1}"></progress>
      ${next ? `<div class="inset"><span class="small">Up next</span><h3>${escape(next.title)}</h3><p>${escape(next.description)}</p><a href="${pageLink("questions", "?q=" + encodeURIComponent(next.title))}">Find in question bank →</a></div>` :
      '<p class="inset">Browse the question bank for more practice.</p>'}`;
  }
  bindPress("tracks", "button", button => {
    selectButton("tracks", button);
    renderTrack(button.dataset.track);
  });
  renderTrack(selected);
  const counts = Object.values(data.solved).reduce((days, instant) => {
    const day = progressDate.format(new Date(instant));
    days[day] = (days[day] || 0) + 1;
    return days;
  }, {});
  const today = Date.parse(progressDate.format(new Date()));
  $("activity").innerHTML = Array.from({ length: 28 }, (_, index) => {
    const day = new Date(today - (27 - index) * 86400000).toISOString().slice(0, 10);
    const count = counts[day] || 0;
    const label = `${day} · ${count} solved`;
    return `<div class="heat-cell level-${Math.min(count, 3)}" title="${label}" aria-label="${label}" role="img"></div>`;
  }).join("");
}

function connect() {
  function render() {
    $("mentor-list").innerHTML = data.mentors.map(mentor => `<article class="card"><h3>${escape(mentor.name)}</h3><p>${escape(mentor.specialty)}</p>
      <div class="actions">${mentor.slots.map(slot => {
        const booked = data.bookings.some(item => item.mentorId === mentor.id && item.slot === slot);
        return `<button class="secondary" data-mentor="${mentor.id}" data-slot="${escape(slot)}" ${booked ? "disabled" : ""}>${booked ? "Booked" : "Book"} · ${escape(slot)}</button>`;
      }).join("")}</div></article>`).join("");
    $("booking-list").innerHTML = data.bookings.map(item => `<article class="card between"><strong>${escape(item.mentorName)}</strong><span class="chip easy">${escape(item.slot)}</span></article>`).join("") || empty("No demo bookings yet.");
  }
  bindPress("mentor-list", "[data-mentor]", button => {
    const mentorId = button.dataset.mentor;
    const slot = button.dataset.slot;
    save(button, "/bookings", "POST", { mentorId, slot }, () => {
      data.bookings.unshift({ mentorId, slot, mentorName: data.mentors.find(item => item.id === mentorId).name });
      render();
    }, "Mock interview slot booked.");
  });
  render();
}

function mockInterview() {
  let index = 0;
  const notes = $("mock-notes");
  try {
    notes.value = localStorage.getItem("ce1-mock-notes") || "";
  } catch {
    status("Browser storage is unavailable for session notes.", true);
  }
  notes.addEventListener("input", () => {
    try {
      localStorage.setItem("ce1-mock-notes", notes.value);
    } catch {
      status("Browser storage is unavailable for session notes.", true);
    }
  });
  function render() {
    const question = data.questions[index];
    $("mock-title").textContent = question.title;
    $("mock-prompt").textContent = question.description + " Explain your approach, time and space complexity, and how you would test it.";
  }
  $("mock-next").addEventListener("click", () => {
    index = (index + 1) % data.questions.length;
    render();
  });
  render();
}

async function init() {
  drawOrb();
  const pages = { index: home, companies: companyCards, company: companyGuide,
    experiences, share, questions: questionBank, preparation: planner, dashboard, connect,
    "mock-interview": mockInterview };
  try {
    try {
      data = await api("/bootstrap");
    } catch (error) {
      if (!liveServer) throw error;
      apiOrigin = backend;
      data = await api("/bootstrap");
    }
  } catch (error) {
    console.error(error);
    status("CE1 data could not load. Run npm start in the CE1 folder, then refresh this page.", true);
    if (liveServer) {
      const link = document.createElement("a");
      link.href = backend;
      link.textContent = "Open the CE1 app on port 3002 →";
      $("status").append(" ", link);
    }
    return;
  }
  pages[page]();
}

init();
