const ICONS = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  checkSquare: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="m8 12 2.5 2.5L16 9"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5M9 2h6M12 2v3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4 4"/>',
  moon: '<path d="M20.5 14.2A8.6 8.6 0 0 1 9.8 3.5 8.8 8.8 0 1 0 20.5 14.2Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
  chevrons: '<path d="m7 10 5 5 5-5M7 6l5 5 5-5"/>',
  sparkles: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3ZM19 16l.9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16ZM5 2l.7 1.3L7 4l-1.3.7L5 6l-.7-1.3L3 4l1.3-.7L5 2Z"/>',
  arrow: '<path d="M5 12h14m-7-7 7 7-7 7"/>',
  play: '<path d="m8 5 12 7-12 7V5Z"/>',
  pause: '<path d="M8 5h3v14H8zM15 5h3v14h-3z"/>',
  rotate: '<path d="M3 12a9 9 0 1 0 2.6-6.4L3 8"/><path d="M3 3v5h5"/>',
  close: '<path d="m18 6-12 12M6 6l12 12"/>',
  more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5z"/><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20M8 7h8"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  chart: '<path d="M3 3v18h18M8 15l4-4 4 3 5-7"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.5.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.5-.9l-1.7.7-1.4-2.4 1.4-1.1a7 7 0 0 1 0-1.8L6.3 12l1.4-2.4 1.7.7a8 8 0 0 1 1.5-.9l.3-1.8H14l.3 1.8a8 8 0 0 1 1.5.9l1.7-.7 1.4 2.4-1.4 1.1a7 7 0 0 1-.1 1.9Z"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5"/>'
};

const STORAGE_KEY = "studyflow.workspace.v1";
const COLORS = ["#8068e8", "#4b8bd9", "#2daa8b", "#e2a247", "#e16d84", "#48a7b8", "#a46bc7"];
const todayISO = () => {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};
const addDays = (days, from = new Date()) => {
  const date = new Date(from);
  date.setDate(date.getDate() + days);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};
const uid = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
const icon = name => `<svg aria-hidden="true" viewBox="0 0 24 24">${ICONS[name] || ICONS.book}</svg>`;
const colorStyle = color => `color:${color};background:${color}1a`;
const initialState = () => ({
  profile: { name: "Alex Morgan", major: "Computer Science", semester: "Fall 2025", email: "alex.morgan@university.edu" },
  theme: "light",
  notifications: true,
  subjects: [
    { id: "s1", name: "Computer Science", code: "CS 301", color: COLORS[0], goal: 6 },
    { id: "s2", name: "Mathematics", code: "MATH 240", color: COLORS[1], goal: 5 },
    { id: "s3", name: "Psychology", code: "PSY 202", color: COLORS[2], goal: 4 },
    { id: "s4", name: "Creative Writing", code: "ENG 215", color: COLORS[3], goal: 3 }
  ],
  tasks: [
    { id: "t1", title: "Complete data structures problem set", subjectId: "s1", dueDate: addDays(0), dueTime: "23:59", priority: "High", status: "pending", type: "Assignment", notes: "Finish the tree traversal and graph problems." },
    { id: "t2", title: "Review lecture notes: recursion", subjectId: "s1", dueDate: addDays(1), dueTime: "17:00", priority: "Medium", status: "pending", type: "Study", notes: "" },
    { id: "t3", title: "Linear algebra midterm", subjectId: "s2", dueDate: addDays(3), dueTime: "10:00", priority: "High", status: "pending", type: "Exam", notes: "Chapters 4–7, eigenvalues and vector spaces." },
    { id: "t4", title: "Research methods reading", subjectId: "s3", dueDate: addDays(4), dueTime: "20:00", priority: "Low", status: "pending", type: "Reading", notes: "" },
    { id: "t5", title: "Submit short story draft", subjectId: "s4", dueDate: addDays(6), dueTime: "23:59", priority: "Medium", status: "pending", type: "Assignment", notes: "Workshop draft, around 1,500 words." },
    { id: "t6", title: "Python lab: linked lists", subjectId: "s1", dueDate: addDays(-1), dueTime: "18:00", priority: "High", status: "pending", type: "Assignment", notes: "" },
    { id: "t7", title: "Read chapter 3", subjectId: "s2", dueDate: addDays(-2), dueTime: "20:00", priority: "Low", status: "completed", type: "Reading", notes: "" },
    { id: "t8", title: "Journal reflection", subjectId: "s3", dueDate: addDays(2), dueTime: "18:00", priority: "Low", status: "completed", type: "Assignment", notes: "" }
  ],
  schedule: [
    { id: "b1", title: "Data structures lecture", subjectId: "s1", date: todayISO(), start: "09:00", end: "10:30", location: "Science Hall · 204" },
    { id: "b2", title: "Linear algebra study group", subjectId: "s2", date: todayISO(), start: "13:00", end: "14:30", location: "Library · Study Room 3" },
    { id: "b3", title: "Deep work: problem set", subjectId: "s1", date: todayISO(), start: "15:30", end: "16:30", location: "Focus session" },
    { id: "b4", title: "Psychology seminar", subjectId: "s3", date: addDays(1), start: "11:00", end: "12:00", location: "West Hall · 110" }
  ],
  sessions: [
    { id: "f1", taskId: "t7", subjectId: "s2", date: addDays(-1), minutes: 45 },
    { id: "f2", taskId: "t2", subjectId: "s1", date: addDays(-1), minutes: 35 },
    { id: "f3", taskId: "t4", subjectId: "s3", date: addDays(-2), minutes: 50 },
    { id: "f4", taskId: "t5", subjectId: "s4", date: addDays(-3), minutes: 30 },
    { id: "f5", taskId: "t2", subjectId: "s1", date: addDays(-4), minutes: 60 },
    { id: "f6", taskId: "t7", subjectId: "s2", date: addDays(-5), minutes: 40 }
  ],
  activity: [
    { id: "a1", type: "done", text: 'Completed <strong>"Read chapter 3"</strong>', date: new Date(Date.now() - 1000 * 60 * 45).toISOString() },
    { id: "a2", type: "focus", text: "Focused for <strong>45 minutes</strong> on Mathematics", date: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString() },
    { id: "a3", type: "created", text: 'Added <strong>"Linear algebra midterm"</strong>', date: new Date(Date.now() - 1000 * 60 * 60 * 20).toISOString() }
  ]
});

function loadState() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!stored || !Array.isArray(stored.tasks) || !Array.isArray(stored.subjects)) return initialState();
    return { ...initialState(), ...stored, profile: { ...initialState().profile, ...stored.profile } };
  } catch (error) {
    console.warn("StudyFlow could not load saved workspace data.", error);
    return initialState();
  }
}

let state = loadState();
let route = location.hash.slice(1) || "dashboard";
let taskFilter = "all";
let taskSubjectFilter = "all";
let taskSearch = "";
let calendarDate = new Date();
let analyticsPeriod = 7;
let timer = { duration: 25 * 60, remaining: 25 * 60, running: false, taskId: "", subjectId: "", interval: null };
let deletedTask = null;
let confirmAction = null;

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  catch (error) { console.error("StudyFlow could not save workspace data.", error); toast("Couldn't save changes. Check your browser storage."); }
}
function subjectById(id) { return state.subjects.find(subject => subject.id === id); }
function taskById(id) { return state.tasks.find(task => task.id === id); }
function dateLabel(date, options = { month: "short", day: "numeric" }) {
  if (!date) return "No due date";
  return new Date(`${date}T12:00:00`).toLocaleDateString(undefined, options);
}
function timeLabel(value) {
  if (!value) return "";
  const [hour, minute] = value.split(":").map(Number);
  return new Date(2000, 0, 1, hour, minute).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
}
function relativeTime(value) {
  const elapsed = Math.max(0, Date.now() - new Date(value).getTime());
  const minutes = Math.floor(elapsed / 60000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} min ago`;
  if (minutes < 1440) return `${Math.floor(minutes / 60)} hr ago`;
  if (minutes < 10080) return `${Math.floor(minutes / 1440)} days ago`;
  return dateLabel(value.slice(0, 10));
}
function addActivity(type, text) {
  state.activity.unshift({ id: uid(), type, text, date: new Date().toISOString() });
  state.activity = state.activity.slice(0, 30);
}
function toast(message, actionLabel, action) {
  const node = document.createElement("div");
  node.className = "toast";
  node.innerHTML = `${icon("check")}<span>${escapeHTML(message)}</span>${actionLabel ? `<button>${escapeHTML(actionLabel)}</button>` : ""}`;
  if (actionLabel && action) node.querySelector("button").addEventListener("click", () => { action(); node.remove(); });
  document.querySelector("#toast-region").append(node);
  window.setTimeout(() => { node.classList.add("removing"); window.setTimeout(() => node.remove(), 220); }, 4200);
}
function emptyState(title, message, actionLabel, action) {
  return `<div class="empty-state"><span class="empty-icon">${icon("sparkles")}</span><strong>${escapeHTML(title)}</strong>${escapeHTML(message)}${actionLabel ? `<div style="margin-top:12px"><button class="button button-soft" data-action="${action}">${escapeHTML(actionLabel)}</button></div>` : ""}</div>`;
}
function subjectDot(subjectId) {
  const subject = subjectById(subjectId);
  return `<span class="subject-dot" style="background:${subject?.color || "#aaa"}"></span>`;
}
function pendingTasks() { return state.tasks.filter(task => task.status !== "completed"); }
function taskIsOverdue(task) {
  if (task.status === "completed" || !task.dueDate) return false;
  const [year, month, day] = task.dueDate.split("-").map(Number);
  const [hour, minute] = (task.dueTime || "23:59").split(":").map(Number);
  return new Date(year, month - 1, day, hour, minute).getTime() < Date.now();
}
function dueUrgency(task) {
  if (taskIsOverdue(task)) return { text: "Overdue", cls: "overdue" };
  const days = Math.round((new Date(`${task.dueDate}T12:00:00`) - new Date(`${todayISO()}T12:00:00`)) / 86400000);
  if (days === 0) return { text: "Due today", cls: "today" };
  if (days === 1) return { text: "Tomorrow", cls: "soon" };
  if (days <= 3) return { text: `In ${days} days`, cls: "soon" };
  return { text: dateLabel(task.dueDate), cls: "later" };
}
function taskActivity(task, completed) {
  addActivity(completed ? "done" : "created", `${completed ? "Completed" : "Reopened"} <strong>"${escapeHTML(task.title)}"</strong>`);
  saveState();
}
function setTheme(theme) {
  state.theme = theme;
  document.body.classList.toggle("dark", theme === "dark");
  document.querySelector(".theme-button").innerHTML = icon(theme === "dark" ? "sun" : "moon");
  saveState();
}
function renderSidebar() {
  document.querySelector("#sidebar-name").textContent = state.profile.name;
  document.querySelector("#sidebar-major").textContent = state.profile.major;
  document.querySelector("#sidebar-avatar").textContent = (state.profile.name || "A").trim().charAt(0).toUpperCase();
  document.querySelector("#sidebar-task-count").textContent = pendingTasks().length;
  document.querySelector("#sidebar-subjects").innerHTML = state.subjects.map(subject => {
    const count = pendingTasks().filter(task => task.subjectId === subject.id).length;
    return `<a class="sidebar-subject" href="#tasks" data-route="tasks" data-subject="${escapeHTML(subject.id)}">${subjectDot(subject.id)}<span>${escapeHTML(subject.name)}</span><span class="subject-task-count">${count}</span></a>`;
  }).join("") || `<div class="sidebar-subject" style="color:var(--muted)">No subjects yet</div>`;
  document.querySelectorAll(".primary-nav a").forEach(link => link.classList.toggle("active", link.dataset.route === route));
  const titles = { dashboard: "Overview", tasks: "My tasks", calendar: "Calendar", focus: "Focus room", subjects: "My subjects", analytics: "Insights", settings: "Settings" };
  document.querySelector("#page-title").textContent = titles[route] || "Overview";
  document.querySelector(".notification-button i").hidden = !state.notifications;
}
function pageHeader(title, subtitle, actions = "") {
  return `<div class="page-heading"><div><div class="eyebrow">StudyFlow workspace</div><h1>${title}</h1><p class="page-subtitle">${subtitle}</p></div>${actions ? `<div class="heading-actions">${actions}</div>` : ""}</div>`;
}
function render() {
  if (!["dashboard", "tasks", "calendar", "focus", "subjects", "analytics", "settings"].includes(route)) route = "dashboard";
  renderSidebar();
  const target = document.querySelector("#page-content");
  const renderers = { dashboard: renderDashboard, tasks: renderTasks, calendar: renderCalendar, focus: renderFocus, subjects: renderSubjects, analytics: renderAnalytics, settings: renderSettings };
  target.innerHTML = renderers[route]();
  if (route === "focus") updateTimerDisplay();
}
function renderDashboard() {
  const completed = state.tasks.filter(task => task.status === "completed").length;
  const pending = pendingTasks().length;
  const overdue = pendingTasks().filter(taskIsOverdue).length;
  const completion = state.tasks.length ? Math.round(completed / state.tasks.length * 100) : 0;
  const firstName = escapeHTML(state.profile.name.trim().split(/\s+/)[0] || "there");
  const subjectProgress = state.subjects.slice(0, 4).map(subject => {
    const tasks = state.tasks.filter(task => task.subjectId === subject.id);
    const done = tasks.filter(task => task.status === "completed").length;
    const pct = tasks.length ? Math.round(done / tasks.length * 100) : 0;
    return `<div class="subject-progress-row"><span class="subject-progress-name">${subjectDot(subject.id)}${escapeHTML(subject.name)}</span><span class="progress-track"><span class="progress-fill" style="display:block;width:${pct}%;background:${subject.color}"></span></span><span class="subject-progress-value">${pct}%</span></div>`;
  }).join("");
  const todayBlocks = state.schedule.filter(block => block.date === todayISO()).sort((a, b) => a.start.localeCompare(b.start));
  const deadlines = pendingTasks().sort((a, b) => (a.dueDate || "9999").localeCompare(b.dueDate || "9999") || (a.dueTime || "").localeCompare(b.dueTime || "")).slice(0, 5);
  const actions = `<button class="button button-secondary" data-action="new-task">${icon("plus")} New task</button><button class="button button-focus" data-route="focus">${icon("play")} Start focus session</button>`;
  return `<div class="welcome-row"><div><div class="eyebrow">Your academic workspace</div><h1>Good ${greeting()}, ${firstName} <span aria-hidden="true">✦</span></h1><p class="page-subtitle">A little progress today goes a long way. <span class="semester-badge">${icon("book")}${escapeHTML(state.profile.semester || "Your semester")}</span></p></div><div class="quick-actions">${actions}</div></div>
    <div class="kpi-grid">
      ${kpi("layers", "Total tasks", state.tasks.length, "Across all your subjects")}
      ${kpi("check", "Completed", completed, `${completion}% of all tasks`)}
      ${kpi("clock", "In progress", pending, "Ready when you are")}
      ${kpi("target", "Overdue", overdue, overdue ? "Give these a little attention" : "You're all caught up")}
    </div>
    <div class="dashboard-grid">
      <div class="dashboard-column">
        <section class="card progress-card"><div class="card-heading"><div><h2 class="section-title">Your academic progress</h2><p class="section-subtitle">A snapshot of your semester so far</p></div><a class="text-link" href="#analytics" data-route="analytics">View insights ${icon("arrow")}</a></div>
          <div class="progress-overview"><div class="progress-ring" style="--progress:${completion}"><svg viewBox="0 0 100 100"><circle class="ring-bg" cx="50" cy="50" r="44"></circle><circle class="ring-value" cx="50" cy="50" r="44"></circle></svg><div class="ring-center"><strong>${completion}%</strong><small>completed</small></div></div><div class="progress-copy"><strong>You're making great progress</strong><p>${completed} of ${state.tasks.length} tasks completed. Keep your momentum going — every focused session counts.</p></div></div>
          <div class="subject-progress-list">${subjectProgress || `<p class="section-subtitle">Add a subject to start tracking progress.</p>`}</div>
        </section>
        <section class="card schedule-card"><div class="card-heading"><div><h2 class="section-title">Today's schedule</h2><p class="section-subtitle">${new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}</p></div><a class="text-link" href="#calendar" data-route="calendar">Open calendar ${icon("arrow")}</a></div>
          <div class="schedule-list">${todayBlocks.length ? todayBlocks.map(block => {
            const subject = subjectById(block.subjectId);
            return `<div class="schedule-item"><div class="schedule-time"><strong>${timeLabel(block.start)}</strong>${timeLabel(block.end)}</div><span class="schedule-line" style="background:${subject?.color || COLORS[0]}"></span><div class="schedule-main"><strong>${escapeHTML(block.title)}</strong><small>${escapeHTML(subject?.name || "Study block")} · ${escapeHTML(block.location || "Personal study")}</small></div><button class="schedule-start" data-action="start-session" data-subject="${escapeHTML(block.subjectId || "")}" aria-label="Start focus session">${icon("play")}</button></div>`;
          }).join("") : `<div class="schedule-empty">No study blocks today. Take a well-earned breather or add a session in your calendar.</div>`}</div>
        </section>
      </div>
      <div class="dashboard-column">
        <section class="card deadlines-card"><div class="card-heading"><div><h2 class="section-title">Coming up</h2><p class="section-subtitle">Your nearest deadlines</p></div><a class="text-link" href="#tasks" data-route="tasks">See all ${icon("arrow")}</a></div>
          <div class="deadline-list">${deadlines.length ? deadlines.map(task => `<div class="deadline-item"><button class="check-button" data-action="toggle-task" data-id="${escapeHTML(task.id)}" aria-label="Complete ${escapeHTML(task.title)}">${icon("check")}</button><div class="deadline-main"><strong>${escapeHTML(task.title)}</strong><small>${subjectDot(task.subjectId)}${escapeHTML(subjectById(task.subjectId)?.name || "No subject")}</small></div><span class="urgency ${dueUrgency(task).cls}">${dueUrgency(task).text}</span></div>`).join("") : emptyState("All caught up", "No pending deadlines right now.")}</div>
        </section>
        ${renderChartCard("Your study week", "Hours focused · last 7 days")}
        <section class="card activity-card"><div class="card-heading"><div><h2 class="section-title">Recent activity</h2><p class="section-subtitle">Your latest workspace updates</p></div></div>${renderActivity(4)}</section>
      </div>
    </div>`;
}
function greeting() {
  const hour = new Date().getHours();
  return hour < 12 ? "morning" : hour < 17 ? "afternoon" : "evening";
}
function kpi(symbol, label, value, caption) {
  return `<article class="card kpi-card"><div class="kpi-label"><span class="kpi-icon">${icon(symbol)}</span>${label}</div><div class="kpi-value">${value}</div><div class="kpi-caption">${caption}</div></article>`;
}
function getDailyHours(days = 7) {
  const today = new Date();
  return Array.from({ length: days }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() - (days - index - 1));
    const iso = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    const minutes = state.sessions.filter(session => session.date === iso).reduce((sum, session) => sum + session.minutes, 0);
    return { date: iso, label: date.toLocaleDateString(undefined, { weekday: "short" }), hours: minutes / 60, minutes, isToday: iso === todayISO() };
  });
}
function renderChartCard(title, subtitle, large = false, period = 7) {
  const days = getDailyHours(period);
  const max = Math.max(1, ...days.map(day => day.hours));
  const dateLabels = period === 30 ? days.map((day, index) => index % 5 === 0 || day.isToday ? Number(day.date.slice(-2)) : "") : days.map(day => day.label);
  return `<section class="card ${large ? "analytics-card" : "chart-card"}"><div class="card-heading"><div><h2 class="section-title">${title}</h2><p class="section-subtitle">${subtitle}</p></div><span class="chart-legend"><i></i>Study time</span></div><div class="${large ? "analytics-chart" : "chart-wrap"}"><div class="bar-chart ${period === 30 ? "month-chart" : ""}">${days.map(day => `<div class="bar-column ${day.isToday ? "today" : ""}" tabindex="0" aria-label="${day.date}: ${day.hours.toFixed(1)} study hours"><span class="bar-tooltip">${day.date} · ${day.hours.toFixed(1)} hrs</span><span class="bar-value" style="height:${Math.max(day.hours ? 6 : 2, day.hours / max * 100)}%"></span></div>`).join("")}</div><div class="chart-days ${period === 30 ? "month-chart-days" : ""}">${dateLabels.map((label, index) => `<span class="${days[index].isToday ? "today" : ""}">${label}</span>`).join("")}</div></div></section>`;
}
function renderActivity(limit = 8) {
  if (!state.activity.length) return emptyState("Your story starts here", "Complete a task or focus session and your activity will show up here.");
  return `<div class="activity-list">${state.activity.slice(0, limit).map(item => {
    const type = item.type === "done" ? "done" : item.type === "focus" ? "focus" : "";
    const symbol = item.type === "done" ? "check" : item.type === "focus" ? "timer" : "plus";
    return `<div class="activity-item"><span class="activity-icon ${type}">${icon(symbol)}</span><div class="activity-copy">${item.text}<small>${relativeTime(item.date)}</small></div></div>`;
  }).join("")}</div>`;
}
function renderTasks() {
  const actions = `<button class="button button-primary" data-action="new-task">${icon("plus")} New task</button>`;
  const filtered = state.tasks.filter(task => {
    if (taskFilter === "pending" && task.status === "completed") return false;
    if (taskFilter === "completed" && task.status !== "completed") return false;
    if (taskSubjectFilter !== "all" && task.subjectId !== taskSubjectFilter) return false;
    const subject = subjectById(task.subjectId);
    return `${task.title} ${task.notes} ${subject?.name || ""}`.toLowerCase().includes(taskSearch.toLowerCase());
  }).sort((a, b) => Number(a.status === "completed") - Number(b.status === "completed") || (a.dueDate || "9999").localeCompare(b.dueDate || "9999"));
  const rows = filtered.map(task => {
    const subject = subjectById(task.subjectId);
    return `<div class="task-row ${task.status === "completed" ? "completed" : ""}"><div class="task-name-cell"><button class="check-button ${task.status === "completed" ? "is-complete" : ""}" data-action="toggle-task" data-id="${escapeHTML(task.id)}" aria-label="${task.status === "completed" ? "Reopen" : "Complete"} ${escapeHTML(task.title)}">${icon("check")}</button><div class="task-title-copy"><strong>${escapeHTML(task.title)}</strong><small>${escapeHTML(task.type || "Task")}${task.notes ? ` · ${escapeHTML(task.notes)}` : ""}</small></div></div><div class="task-subject-cell">${subjectDot(task.subjectId)}${escapeHTML(subject?.name || "No subject")}</div><div class="task-due-cell">${task.dueDate ? dateLabel(task.dueDate) : "No date"}${task.dueTime ? ` · ${timeLabel(task.dueTime)}` : ""}</div><div class="task-priority"><i class="priority-dot ${task.priority.toLowerCase()}"></i>${escapeHTML(task.priority)}</div><button class="icon-button row-menu" data-action="task-menu" data-id="${escapeHTML(task.id)}" aria-label="Task actions">${icon("more")}</button></div>`;
  }).join("");
  return `${pageHeader("My tasks", `${pendingTasks().length} tasks to keep your semester moving.`, actions)}
    <div class="toolbar"><div class="toolbar-left"><div class="filter-tabs" role="tablist"><button class="filter-tab ${taskFilter === "all" ? "active" : ""}" data-filter="all">All (${state.tasks.length})</button><button class="filter-tab ${taskFilter === "pending" ? "active" : ""}" data-filter="pending">To do (${pendingTasks().length})</button><button class="filter-tab ${taskFilter === "completed" ? "active" : ""}" data-filter="completed">Completed (${state.tasks.length - pendingTasks().length})</button></div></div><div class="toolbar-right"><input class="input-control" id="task-search" placeholder="Filter tasks..." value="${escapeHTML(taskSearch)}" aria-label="Filter tasks"><select class="select-control" id="task-subject-filter" aria-label="Filter by subject"><option value="all">All subjects</option>${state.subjects.map(subject => `<option value="${escapeHTML(subject.id)}" ${taskSubjectFilter === subject.id ? "selected" : ""}>${escapeHTML(subject.name)}</option>`).join("")}</select></div></div>
    <section class="card task-list"><div class="task-table-head"><span>Task</span><span>Subject</span><span>Due date</span><span>Priority</span><span></span></div>${rows || emptyState("Nothing on this list", "Try changing your filters or add a task to get started.", "Create a task", "new-task")}</section>`;
}
function calendarMonthTitle(date) { return date.toLocaleDateString(undefined, { month: "long", year: "numeric" }); }
function renderCalendar() {
  const year = calendarDate.getFullYear(), month = calendarDate.getMonth();
  const firstWeekday = new Date(year, month, 1).getDay();
  const mondayOffset = (firstWeekday + 6) % 7;
  const gridStart = new Date(year, month, 1 - mondayOffset);
  const cells = Array.from({ length: 42 }, (_, index) => {
    const date = new Date(gridStart);
    date.setDate(gridStart.getDate() + index);
    const iso = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    const entries = [
      ...state.schedule.filter(block => block.date === iso).map(block => ({ ...block, sortTime: block.start, display: `${timeLabel(block.start)} ${block.title}` })),
      ...state.tasks.filter(task => task.dueDate === iso).map(task => ({ ...task, sortTime: task.dueTime || "23:59", display: task.title, isTask: true }))
    ].sort((a, b) => a.sortTime.localeCompare(b.sortTime));
    const visibleEntries = entries.slice(0, 3);
    return `<div class="calendar-day ${date.getMonth() !== month ? "muted-day" : ""} ${iso === todayISO() ? "today" : ""}" data-date="${iso}"><span class="calendar-date">${date.getDate()}</span>${visibleEntries.map(entry => {
      const subject = subjectById(entry.subjectId);
      return `<div class="calendar-task" title="${escapeHTML(entry.display)}" style="color:${subject?.color || COLORS[0]};background:${subject?.color || COLORS[0]}1a;border-color:${subject?.color || COLORS[0]}" ${entry.isTask ? `data-action="edit-task" data-id="${escapeHTML(entry.id)}"` : ""}>${escapeHTML(entry.display)}</div>`;
    }).join("")}${entries.length > 3 ? `<span class="calendar-more" title="${entries.slice(3).map(entry => escapeHTML(entry.display)).join(" · ")}">+${entries.length - 3} more</span>` : ""}${entries.length === 0 ? `<button class="calendar-add" data-action="quick-add-date" data-date="${iso}" aria-label="Add task on ${iso}">+</button>` : ""}</div>`;
  }).join("");
  return `${pageHeader("Calendar", "A clear view of your deadlines and study blocks.", `<button class="button button-primary" data-action="new-task">${icon("plus")} New task</button>`)}
    <div class="calendar-toolbar"><div class="calendar-nav"><button class="icon-button" data-action="calendar-prev" aria-label="Previous month">${icon("arrow")}</button><strong>${calendarMonthTitle(calendarDate)}</strong><button class="icon-button" data-action="calendar-next" aria-label="Next month">${icon("arrow")}</button><button class="button button-secondary" data-action="calendar-today">Today</button></div><button class="button button-secondary" data-action="new-block">${icon("plus")} Study block</button></div>
    <section class="card calendar-grid"><div class="calendar-weekdays">${["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(day => `<span>${day}</span>`).join("")}</div><div class="calendar-days">${cells}</div></section>
    <p class="section-subtitle" style="margin-top:12px">Select an empty day to add a task. Add study blocks to plan focused time.</p>`;
}
function renderFocus() {
  const todayMinutes = state.sessions.filter(session => session.date === todayISO()).reduce((sum, session) => sum + session.minutes, 0);
  const weekMinutes = getDailyHours(7).reduce((sum, day) => sum + day.minutes, 0);
  const streakDays = calculateStreak();
  const selectedTask = taskById(timer.taskId);
  return `${pageHeader("Focus room", "Make space for deep work, one session at a time.")}
    <div class="focus-layout"><section class="card focus-card"><div class="focus-label">${icon("sparkles")} ${timer.running ? "Stay in your flow" : "Your focus space"}</div><div class="timer-ring" style="--timer-progress:${timer.duration ? (timer.duration - timer.remaining) / timer.duration * 100 : 0}"><svg viewBox="0 0 220 220"><circle class="timer-track" cx="110" cy="110" r="100"></circle><circle class="timer-progress" cx="110" cy="110" r="100"></circle></svg><div class="timer-center"><strong class="timer-display" id="timer-display">25:00</strong><span class="timer-status" id="timer-status">Ready when you are</span></div></div>
      <select class="select-control timer-task-select" id="timer-task"><option value="">Choose a task to focus on (optional)</option>${pendingTasks().map(task => `<option value="${escapeHTML(task.id)}" ${timer.taskId === task.id ? "selected" : ""}>${escapeHTML(task.title)}</option>`).join("")}</select>
      <div class="timer-controls"><button class="button button-primary" data-action="timer-toggle">${icon(timer.running ? "pause" : "play")} ${timer.running ? "Pause session" : "Start focusing"}</button><button class="button button-secondary" data-action="timer-reset" aria-label="Reset timer">${icon("rotate")} Reset</button></div>
      <button class="button button-secondary timer-finish" data-action="timer-finish" hidden>Finish & save session</button>
      <div class="timer-presets">${[25, 45, 60].map(minutes => `<button class="preset-button ${timer.duration === minutes * 60 ? "active" : ""}" data-action="timer-preset" data-minutes="${minutes}">${minutes} min</button>`).join("")}</div>
    </section>
    <div class="focus-side"><section class="card focus-stats"><div class="focus-stat"><strong>${Math.floor(todayMinutes / 60)}h ${todayMinutes % 60}m</strong><span>Focused today</span></div><div class="focus-stat"><strong>${streakDays} days</strong><span>Current streak</span></div><div class="focus-stat"><strong>${Math.floor(weekMinutes / 60)}h ${weekMinutes % 60}m</strong><span>This week</span></div><div class="focus-stat"><strong>${state.sessions.length}</strong><span>Sessions logged</span></div></section>
    <section class="card session-list-card"><div class="card-heading"><div><h2 class="section-title">Recent sessions</h2><p class="section-subtitle">Your focus history</p></div></div>${state.sessions.slice().sort((a,b) => b.date.localeCompare(a.date)).slice(0,5).map(session => `<div class="session-row"><div><strong>${escapeHTML(taskById(session.taskId)?.title || subjectById(session.subjectId)?.name || "Focus session")}</strong><small>${dateLabel(session.date, {month:"short",day:"numeric"})} · ${escapeHTML(subjectById(session.subjectId)?.name || "Study")}</small></div><span class="session-duration">${session.minutes} min</span></div>`).join("") || `<div class="schedule-empty">Complete your first focus session and it'll show up here.</div>`}</section></div></div>`;
}
function calculateStreak() {
  const dates = new Set(state.sessions.map(session => session.date));
  let date = new Date();
  if (!dates.has(todayISO())) date.setDate(date.getDate() - 1);
  let streak = 0;
  while (dates.has(`${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`)) {
    streak++;
    date.setDate(date.getDate() - 1);
  }
  return streak;
}
function renderSubjects() {
  const cards = state.subjects.map(subject => {
    const tasks = state.tasks.filter(task => task.subjectId === subject.id);
    const done = tasks.filter(task => task.status === "completed").length;
    const pct = tasks.length ? Math.round(done / tasks.length * 100) : 0;
    const study = state.sessions.filter(session => session.subjectId === subject.id).reduce((sum, session) => sum + session.minutes, 0);
    return `<article class="card subject-card"><div class="subject-card-top"><span class="subject-card-icon" style="${colorStyle(subject.color)}">${icon("book")}</span><button class="icon-button row-menu" data-action="subject-menu" data-id="${escapeHTML(subject.id)}" aria-label="Subject actions">${icon("more")}</button></div><h3>${escapeHTML(subject.name)}</h3><span class="subject-code">${escapeHTML(subject.code || "Course")}</span><div class="subject-card-stats"><span>Task progress</span><strong>${done}/${tasks.length} done · ${pct}%</strong></div><div class="progress-track"><span class="progress-fill" style="display:block;width:${pct}%;background:${subject.color}"></span></div><div class="subject-card-footer"><span>${Math.floor(study / 60)}h ${study % 60}m studied</span><span>${subject.goal || 0}h weekly goal</span></div></article>`;
  }).join("");
  return `${pageHeader("My subjects", "Keep each class organized and track your progress.", `<button class="button button-primary" data-action="new-subject">${icon("plus")} Add subject</button>`)}<div class="subjects-grid">${cards || emptyState("Create your first subject", "Organize coursework and study time by class.", "Add a subject", "new-subject")}</div>`;
}
function renderAnalytics() {
  const totalMinutes = getDailyHours(7).reduce((sum, day) => sum + day.minutes, 0);
  const completed = state.tasks.filter(task => task.status === "completed").length;
  const completion = state.tasks.length ? Math.round(completed / state.tasks.length * 100) : 0;
  const perSubject = state.subjects.map(subject => {
    const minutes = state.sessions.filter(session => session.subjectId === subject.id).reduce((sum, session) => sum + session.minutes, 0);
    return `<div class="subject-analytics-row"><span>${subjectDot(subject.id)} ${escapeHTML(subject.name)}</span><span class="progress-track"><span class="progress-fill" style="display:block;width:${Math.min(100, minutes / Math.max(1, ...state.subjects.map(s => state.sessions.filter(session => session.subjectId === s.id).reduce((sum, session) => sum + session.minutes, 0))) * 100)}%;background:${subject.color}"></span></span><span>${Math.floor(minutes / 60)}h ${minutes % 60}m</span></div>`;
  }).join("");
  return `${pageHeader("Your insights", "A clearer picture of how you learn and make progress.", `<select class="select-control" id="analytics-period" aria-label="Analytics period"><option value="7" ${analyticsPeriod === 7 ? "selected" : ""}>Last 7 days</option><option value="30" ${analyticsPeriod === 30 ? "selected" : ""}>Last 30 days</option></select>`)}
    <div class="analytics-grid">${renderChartCard("Study time", `Daily focused hours · last ${analyticsPeriod} days`, true, analyticsPeriod)}<div class="analytics-summary"><article class="card analytics-stat"><div class="analytics-stat-label">Focused this week</div><div class="analytics-stat-value">${(totalMinutes / 60).toFixed(1)} hrs</div><div class="analytics-stat-note">${state.sessions.filter(session => session.date >= addDays(-6)).length} sessions logged</div></article><article class="card analytics-stat"><div class="analytics-stat-label">Tasks completed</div><div class="analytics-stat-value">${completed} <small style="font-size:12px;color:var(--muted)">/ ${state.tasks.length}</small></div><div class="analytics-stat-note">${completion}% overall completion</div></article><article class="card analytics-stat"><div class="analytics-stat-label">Current focus streak</div><div class="analytics-stat-value">${calculateStreak()} days</div><div class="analytics-stat-note">Consistency is your superpower</div></article></div></div>
    <section class="card subject-analytics"><div class="card-heading"><div><h2 class="section-title">Study time by subject</h2><p class="section-subtitle">Total time spent in focus sessions</p></div></div>${perSubject || `<p class="section-subtitle">Add a subject to see your breakdown.</p>`}</section>
    <section class="card activity-card" style="margin-top:14px"><div class="card-heading"><div><h2 class="section-title">Activity timeline</h2><p class="section-subtitle">Recent progress across your workspace</p></div></div>${renderActivity(8)}</section>`;
}
function renderSettings() {
  return `${pageHeader("Settings", "Make StudyFlow feel like your own workspace.")}
    <div class="settings-layout"><nav class="card settings-nav" aria-label="Settings sections"><button class="active" data-settings-tab="profile">${icon("user")} Profile</button><button data-settings-tab="preferences">${icon("settings")} Preferences</button><button data-settings-tab="data">${icon("layers")} Your data</button></nav>
      <section class="card settings-card" id="settings-panel"><div class="card-heading"><div><h2 class="section-title" id="settings-profile">Profile details</h2><p class="section-subtitle">This helps personalize your study workspace.</p></div></div>
        <form id="profile-form" class="form-grid"><div class="form-field"><label for="profile-name">Your name</label><input class="form-control" id="profile-name" name="name" required maxlength="60" value="${escapeHTML(state.profile.name)}"></div><div class="form-field"><label for="profile-email">Email address</label><input class="form-control" id="profile-email" name="email" type="email" value="${escapeHTML(state.profile.email)}"></div><div class="form-field"><label for="profile-major">Major / program</label><input class="form-control" id="profile-major" name="major" maxlength="60" value="${escapeHTML(state.profile.major)}"></div><div class="form-field"><label for="profile-semester">Current semester</label><input class="form-control" id="profile-semester" name="semester" maxlength="40" value="${escapeHTML(state.profile.semester)}"></div><div class="form-field full"><span class="form-help">Your details are saved only in this browser.</span></div><div class="form-field full form-actions"><button class="button button-primary" type="submit">Save profile</button></div></form>
        <div class="settings-divider"></div><div class="card-heading"><div><h2 class="section-title" id="settings-preferences">Appearance & notifications</h2><p class="section-subtitle">Choose how StudyFlow works for you.</p></div></div>
        <div class="setting-row"><div><strong>Dark appearance</strong><small>Switch to a comfortable low-light theme.</small></div><label class="toggle-switch"><input type="checkbox" data-setting="theme" ${state.theme === "dark" ? "checked" : ""}><span></span></label></div>
        <div class="setting-row"><div><strong>Deadline notifications</strong><small>Show a reminder badge for upcoming work.</small></div><label class="toggle-switch"><input type="checkbox" data-setting="notifications" ${state.notifications ? "checked" : ""}><span></span></label></div>
        <div class="settings-divider"></div><div class="card-heading"><div><h2 class="section-title" id="settings-data">Workspace data</h2><p class="section-subtitle">Your tasks, classes, and sessions stay on this device.</p></div><button class="button button-secondary" data-action="export-data">Export data</button></div>
        <div class="setting-row"><div><strong>Reset sample workspace</strong><small>Restore the example tasks and subjects.</small></div><button class="button button-danger" data-action="reset-data">Reset data</button></div>
      </section>
    </div>`;
}
function showTaskDialog(task = null, defaults = {}) {
  const dialog = document.querySelector("#task-dialog");
  const editing = Boolean(task);
  dialog.innerHTML = `<form id="task-form" class="modal-inner"><div class="modal-heading"><div><h2>${editing ? "Edit task" : "Create a task"}</h2><p>Keep the next step clear and manageable.</p></div><button type="button" class="icon-button" data-action="close-task" aria-label="Close">${icon("close")}</button></div>
    <input type="hidden" name="id" value="${escapeHTML(task?.id || "")}"><div class="form-grid"><div class="form-field full"><label for="task-title">Task name</label><input class="form-control" name="title" id="task-title" required maxlength="120" placeholder="e.g. Finish biology lab report" value="${escapeHTML(task?.title || "")}"></div>
    <div class="form-field"><label for="task-subject">Subject</label><select class="form-control" name="subjectId" id="task-subject"><option value="">No subject</option>${state.subjects.map(subject => `<option value="${escapeHTML(subject.id)}" ${(task?.subjectId || defaults.subjectId) === subject.id ? "selected" : ""}>${escapeHTML(subject.name)}</option>`).join("")}</select></div>
    <div class="form-field"><label for="task-type">Type</label><select class="form-control" name="type" id="task-type">${["Assignment","Exam","Study","Reading","Project","Other"].map(type => `<option ${task?.type === type ? "selected" : ""}>${type}</option>`).join("")}</select></div>
    <div class="form-field"><label for="task-due">Due date</label><input class="form-control" type="date" name="dueDate" id="task-due" value="${escapeHTML(task?.dueDate || defaults.date || todayISO())}"></div>
    <div class="form-field"><label for="task-time">Due time</label><input class="form-control" type="time" name="dueTime" id="task-time" value="${escapeHTML(task?.dueTime || "23:59")}"></div>
    <div class="form-field"><label for="task-priority">Priority</label><select class="form-control" name="priority" id="task-priority">${["Low","Medium","High"].map(priority => `<option ${task?.priority === priority ? "selected" : priority === "Medium" && !task ? "selected" : ""}>${priority}</option>`).join("")}</select></div>
    <div class="form-field full"><label for="task-notes">Notes (optional)</label><textarea class="form-control" name="notes" id="task-notes" maxlength="500" placeholder="Add helpful details or context...">${escapeHTML(task?.notes || "")}</textarea></div></div>
    <div class="form-actions"><button type="button" class="button button-secondary" data-action="close-task">Cancel</button><button class="button button-primary" type="submit">${editing ? "Save changes" : "Create task"}</button></div></form>`;
  dialog.showModal();
  dialog.querySelector("#task-title").focus();
}
function showSubjectDialog(subject = null) {
  const dialog = document.querySelector("#subject-dialog");
  const editing = Boolean(subject);
  dialog.innerHTML = `<form id="subject-form" class="modal-inner"><div class="modal-heading"><div><h2>${editing ? "Edit subject" : "Add a subject"}</h2><p>Keep your courses and study time organized.</p></div><button type="button" class="icon-button" data-action="close-subject" aria-label="Close">${icon("close")}</button></div><input type="hidden" name="id" value="${escapeHTML(subject?.id || "")}"><div class="form-grid"><div class="form-field full"><label for="subject-name">Subject name</label><input class="form-control" id="subject-name" name="name" required maxlength="60" value="${escapeHTML(subject?.name || "")}" placeholder="e.g. Organic Chemistry"></div><div class="form-field"><label for="subject-code">Course code</label><input class="form-control" id="subject-code" name="code" maxlength="24" value="${escapeHTML(subject?.code || "")}" placeholder="e.g. CHEM 201"></div><div class="form-field"><label for="subject-goal">Weekly study goal (hours)</label><input class="form-control" id="subject-goal" name="goal" type="number" min="0" max="60" value="${escapeHTML(subject?.goal ?? 4)}"></div><div class="form-field full"><label for="subject-color">Class color</label><select class="form-control" id="subject-color" name="color">${COLORS.map((color, index) => `<option value="${color}" ${(subject?.color || COLORS[state.subjects.length % COLORS.length]) === color ? "selected" : ""}>Color ${index + 1}</option>`).join("")}</select></div></div><div class="form-actions"><button type="button" class="button button-secondary" data-action="close-subject">Cancel</button><button class="button button-primary" type="submit">${editing ? "Save subject" : "Add subject"}</button></div></form>`;
  dialog.showModal();
  dialog.querySelector("#subject-name").focus();
}
function confirm(message, label, callback, danger = false) {
  const dialog = document.querySelector("#confirm-dialog");
  confirmAction = callback;
  dialog.innerHTML = `<div class="modal-inner"><div class="modal-heading"><div><h2>Are you sure?</h2></div><button type="button" class="icon-button" data-action="close-confirm" aria-label="Close">${icon("close")}</button></div><p class="confirm-copy">${escapeHTML(message)}</p><div class="confirm-actions"><button class="button button-secondary" data-action="close-confirm">Cancel</button><button class="button ${danger ? "button-danger" : "button-primary"}" data-action="confirm-action">${escapeHTML(label)}</button></div></div>`;
  dialog.showModal();
}
function taskMenu(task) {
  const dialog = document.querySelector("#confirm-dialog");
  confirmAction = null;
  dialog.innerHTML = `<div class="modal-inner"><div class="modal-heading"><div><h2>Task actions</h2><p>${escapeHTML(task.title)}</p></div><button type="button" class="icon-button" data-action="close-confirm">${icon("close")}</button></div><div style="display:grid;gap:8px"><button class="button button-secondary" data-action="edit-task" data-id="${escapeHTML(task.id)}">${icon("book")} Edit task</button><button class="button button-secondary" data-action="duplicate-task" data-id="${escapeHTML(task.id)}">${icon("layers")} Duplicate task</button><button class="button button-danger" data-action="delete-task" data-id="${escapeHTML(task.id)}">${icon("close")} Delete task</button></div></div>`;
  dialog.showModal();
}
function subjectMenu(subject) {
  const dialog = document.querySelector("#confirm-dialog");
  confirmAction = null;
  dialog.innerHTML = `<div class="modal-inner"><div class="modal-heading"><div><h2>Subject actions</h2><p>${escapeHTML(subject.name)}</p></div><button type="button" class="icon-button" data-action="close-confirm">${icon("close")}</button></div><div style="display:grid;gap:8px"><button class="button button-secondary" data-action="edit-subject" data-id="${escapeHTML(subject.id)}">${icon("book")} Edit subject</button><button class="button button-danger" data-action="delete-subject" data-id="${escapeHTML(subject.id)}">${icon("close")} Delete subject</button></div></div>`;
  dialog.showModal();
}
function openBlockDialog(date = todayISO()) {
  const dialog = document.querySelector("#subject-dialog");
  dialog.innerHTML = `<form id="block-form" class="modal-inner"><div class="modal-heading"><div><h2>Plan a study block</h2><p>Put some focused time on your calendar.</p></div><button type="button" class="icon-button" data-action="close-subject">${icon("close")}</button></div><div class="form-grid"><div class="form-field full"><label for="block-title">What are you working on?</label><input class="form-control" name="title" id="block-title" required maxlength="100" placeholder="e.g. Review chemistry notes"></div><div class="form-field"><label for="block-subject">Subject</label><select class="form-control" id="block-subject" name="subjectId">${state.subjects.map(subject => `<option value="${escapeHTML(subject.id)}">${escapeHTML(subject.name)}</option>`).join("")}</select></div><div class="form-field"><label for="block-date">Date</label><input class="form-control" type="date" id="block-date" name="date" value="${escapeHTML(date)}" required></div><div class="form-field"><label for="block-start">Starts</label><input class="form-control" type="time" id="block-start" name="start" value="15:00" required></div><div class="form-field"><label for="block-end">Ends</label><input class="form-control" type="time" id="block-end" name="end" value="16:00" required></div><div class="form-field full"><label for="block-location">Location (optional)</label><input class="form-control" id="block-location" name="location" maxlength="80" placeholder="Library, study room..."></div></div><div class="form-actions"><button type="button" class="button button-secondary" data-action="close-subject">Cancel</button><button class="button button-primary" type="submit">Add study block</button></div></form>`;
  dialog.showModal();
}
function updateTimerDisplay() {
  const display = document.querySelector("#timer-display");
  if (display) display.textContent = `${String(Math.floor(timer.remaining / 60)).padStart(2,"0")}:${String(timer.remaining % 60).padStart(2,"0")}`;
  const status = document.querySelector("#timer-status");
  if (status) status.textContent = timer.running ? "Focus in progress" : timer.remaining < timer.duration ? "Session paused" : "Ready when you are";
  const ring = document.querySelector(".timer-ring");
  if (ring) ring.style.setProperty("--timer-progress", String((timer.duration - timer.remaining) / timer.duration * 100));
  const finish = document.querySelector(".timer-finish");
  if (finish) finish.hidden = timer.remaining >= timer.duration || timer.remaining <= 0;
}
function stopTimer() {
  if (timer.interval) window.clearInterval(timer.interval);
  timer.interval = null;
  timer.running = false;
}
function finishSession(completed = true) {
  stopTimer();
  const task = taskById(timer.taskId);
  const minutes = Math.max(1, Math.floor((timer.duration - timer.remaining) / 60));
  state.sessions.unshift({ id: uid(), taskId: task?.id || "", subjectId: task?.subjectId || timer.subjectId || "", date: todayISO(), minutes });
  addActivity("focus", `Focused for <strong>${minutes} minutes</strong>${task ? ` on ${escapeHTML(task.title)}` : subjectById(timer.subjectId) ? ` on ${escapeHTML(subjectById(timer.subjectId).name)}` : ""}`);
  saveState();
  timer.remaining = completed ? 0 : timer.duration;
  if (route === "focus") { updateTimerDisplay(); renderSidebar(); }
  toast("Focus session complete — nicely done!");
}
function toggleTimer() {
  if (timer.running) {
    stopTimer();
    updateTimerDisplay();
    return;
  }
  if (timer.remaining <= 0) timer.remaining = timer.duration;
  timer.running = true;
  timer.interval = window.setInterval(() => {
    timer.remaining--;
    if (route === "focus") updateTimerDisplay();
    if (timer.remaining <= 0) finishSession();
  }, 1000);
  updateTimerDisplay();
}
function handleAction(target) {
  const action = target.dataset.action;
  if (!action) return;
  const id = target.dataset.id;
  const task = taskById(id);
  if (action === "search-toggle") {
    const search = document.querySelector("#global-search");
    const box = search.parentElement;
    if (window.innerWidth <= 760) box.classList.toggle("search-expanded");
    if (window.innerWidth > 760 || box.classList.contains("search-expanded")) search.focus();
  } else if (action === "menu") {
    document.querySelector("#sidebar").classList.add("open");
    document.querySelector("#mobile-backdrop").classList.add("show");
  } else if (action === "theme") setTheme(state.theme === "dark" ? "light" : "dark");
  else if (action === "new-task") showTaskDialog();
  else if (action === "close-task") document.querySelector("#task-dialog").close();
  else if (action === "new-subject") showSubjectDialog();
  else if (action === "close-subject") document.querySelector("#subject-dialog").close();
  else if (action === "close-confirm") { confirmAction = null; document.querySelector("#confirm-dialog").close(); }
  else if (action === "confirm-action") {
    const callback = confirmAction;
    confirmAction = null;
    document.querySelector("#confirm-dialog").close();
    if (callback) callback();
  } else if (action === "toggle-task" && task) {
    task.status = task.status === "completed" ? "pending" : "completed";
    taskActivity(task, task.status === "completed");
    render();
  } else if (action === "task-menu" && task) taskMenu(task);
  else if (action === "edit-task" && task) {
    document.querySelector("#confirm-dialog").close();
    showTaskDialog(task);
  } else if (action === "duplicate-task" && task) {
    document.querySelector("#confirm-dialog").close();
    const copy = { ...task, id: uid(), title: `${task.title} (copy)`, status: "pending" };
    state.tasks.push(copy);
    addActivity("created", `Duplicated <strong>"${escapeHTML(task.title)}"</strong>`);
    saveState(); render(); toast("Task duplicated");
  } else if (action === "delete-task" && task) {
    document.querySelector("#confirm-dialog").close();
    confirm(`Delete "${task.title}"? This can't be undone.`, "Delete task", () => {
      deletedTask = { ...task, index: state.tasks.findIndex(item => item.id === task.id) };
      state.tasks = state.tasks.filter(item => item.id !== task.id);
      addActivity("created", `Deleted <strong>"${escapeHTML(task.title)}"</strong>`);
      saveState(); render();
      toast("Task deleted", "Undo", () => { state.tasks.splice(deletedTask.index, 0, { ...deletedTask }); deletedTask = null; saveState(); render(); });
    }, true);
  } else if (action === "subject-menu") {
    const subject = subjectById(id);
    if (subject) subjectMenu(subject);
  } else if (action === "edit-subject") {
    const subject = subjectById(id);
    document.querySelector("#confirm-dialog").close();
    if (subject) showSubjectDialog(subject);
  } else if (action === "delete-subject") {
    const subject = subjectById(id);
    document.querySelector("#confirm-dialog").close();
    if (!subject) return;
    confirm(`Delete "${subject.name}"? Its tasks and study blocks will become unassigned.`, "Delete subject", () => {
      state.subjects = state.subjects.filter(item => item.id !== subject.id);
      state.tasks.forEach(item => { if (item.subjectId === subject.id) item.subjectId = ""; });
      state.schedule = state.schedule.filter(item => item.subjectId !== subject.id);
      saveState(); render(); toast("Subject deleted");
    }, true);
  } else if (action === "calendar-prev") { calendarDate.setMonth(calendarDate.getMonth() - 1); render(); }
  else if (action === "calendar-next") { calendarDate.setMonth(calendarDate.getMonth() + 1); render(); }
  else if (action === "calendar-today") { calendarDate = new Date(); render(); }
  else if (action === "quick-add-date") showTaskDialog(null, { date: target.dataset.date });
  else if (action === "new-block") openBlockDialog();
  else if (action === "start-session") {
    timer.taskId = "";
    timer.subjectId = target.dataset.subject || "";
    timer.duration = 25 * 60;
    timer.remaining = timer.duration;
    location.hash = "focus";
    setTimeout(() => toggleTimer(), 50);
  } else if (action === "timer-toggle") toggleTimer();
  else if (action === "timer-finish") finishSession(false);
  else if (action === "timer-reset") { stopTimer(); timer.remaining = timer.duration; updateTimerDisplay(); }
  else if (action === "timer-preset") { stopTimer(); timer.duration = Number(target.dataset.minutes) * 60; timer.remaining = timer.duration; render(); }
  else if (action === "notifications") showNotifications();
  else if (action === "export-data") exportData();
  else if (action === "reset-data") confirm("Reset the workspace to its original sample data? Your current tasks, subjects, and sessions will be replaced.", "Reset workspace", () => { stopTimer(); state = initialState(); saveState(); setTheme(state.theme); render(); toast("Sample workspace restored"); }, true);
}
function showNotifications() {
  const existing = document.querySelector(".notification-panel");
  if (existing) { existing.remove(); return; }
  const items = pendingTasks().filter(task => {
    const days = Math.round((new Date(`${task.dueDate}T12:00:00`) - new Date(`${todayISO()}T12:00:00`)) / 86400000);
    return days <= 1;
  }).sort((a, b) => (a.dueDate || "").localeCompare(b.dueDate || "")).slice(0, 4);
  const panel = document.createElement("section");
  panel.className = "notification-panel";
  panel.innerHTML = `<div class="card-heading"><div><h3>Notifications</h3><p class="section-subtitle">Upcoming work that may need attention</p></div><button class="icon-button tiny" aria-label="Close notifications">${icon("close")}</button></div>${items.length ? `<div class="activity-list">${items.map(task => `<div class="activity-item"><span class="activity-icon ${taskIsOverdue(task) ? "" : "focus"}">${icon(taskIsOverdue(task) ? "clock" : "calendar")}</span><div class="activity-copy"><strong>${escapeHTML(task.title)}</strong><small>${dueUrgency(task).text} · ${escapeHTML(subjectById(task.subjectId)?.name || "No subject")}</small></div></div>`).join("")}</div>` : `<div class="schedule-empty">You're all caught up — no urgent deadlines.</div>`}`;
  panel.querySelector("button").addEventListener("click", () => panel.remove());
  document.body.append(panel);
}
function exportData() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `studyflow-${todayISO()}.json`;
  link.click();
  URL.revokeObjectURL(url);
  toast("Workspace data exported");
}

document.addEventListener("click", event => {
  const actionTarget = event.target.closest("[data-action]");
  if (actionTarget) {
    if (actionTarget.dataset.action === "search-toggle" && event.target.closest("#global-search")) return;
    handleAction(actionTarget);
    return;
  }
  const routeTarget = event.target.closest("[data-route]");
  if (routeTarget) {
    if (routeTarget.classList.contains("sidebar-subject")) {
      taskSubjectFilter = routeTarget.dataset.subject;
      taskFilter = "all";
      location.hash = "tasks";
      if (route === "tasks") render();
    } else if (routeTarget.dataset.route) location.hash = routeTarget.dataset.route;
  }
  const filter = event.target.closest("[data-filter]");
  if (filter) { taskFilter = filter.dataset.filter; render(); }
  const tab = event.target.closest("[data-settings-tab]");
  if (tab) {
    document.querySelectorAll("[data-settings-tab]").forEach(item => item.classList.toggle("active", item === tab));
    document.querySelector(`#settings-${tab.dataset.settingsTab}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  if (event.target.id === "mobile-backdrop") {
    document.querySelector("#sidebar").classList.remove("open");
    document.querySelector("#mobile-backdrop").classList.remove("show");
  }
});
document.addEventListener("submit", event => {
  const formId = event.target.getAttribute("id");
  if (formId === "task-form") {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.target));
    const existing = taskById(data.id);
    const value = { id: existing?.id || uid(), title: data.title.trim(), subjectId: data.subjectId, dueDate: data.dueDate, dueTime: data.dueTime, priority: data.priority, type: data.type, notes: data.notes.trim(), status: existing?.status || "pending" };
    if (existing) Object.assign(existing, value);
    else { state.tasks.push(value); addActivity("created", `Added <strong>"${escapeHTML(value.title)}"</strong>`); }
    saveState(); document.querySelector("#task-dialog").close(); render(); toast(existing ? "Task updated" : "Task created");
  } else if (formId === "subject-form") {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.target));
    const existing = subjectById(data.id);
    const value = { id: existing?.id || uid(), name: data.name.trim(), code: data.code.trim(), goal: Math.max(0, Math.min(60, Number(data.goal) || 0)), color: data.color };
    if (existing) Object.assign(existing, value);
    else state.subjects.push(value);
    saveState(); document.querySelector("#subject-dialog").close(); render(); toast(existing ? "Subject updated" : "Subject added");
  } else if (formId === "block-form") {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.target));
    if (data.end <= data.start) { toast("The end time must be after the start time."); return; }
    state.schedule.push({ id: uid(), ...data });
    addActivity("created", `Scheduled <strong>"${escapeHTML(data.title)}"</strong>`);
    saveState(); document.querySelector("#subject-dialog").close(); render(); toast("Study block added");
  } else if (formId === "profile-form") {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.target));
    state.profile = { ...state.profile, name: data.name.trim(), email: data.email.trim(), major: data.major.trim(), semester: data.semester.trim() };
    saveState(); render(); toast("Profile saved");
  }
});
document.addEventListener("change", event => {
  if (event.target.id === "task-subject-filter") { taskSubjectFilter = event.target.value; render(); }
  else if (event.target.id === "timer-task") timer.taskId = event.target.value;
  else if (event.target.dataset.setting === "theme") setTheme(event.target.checked ? "dark" : "light");
  else if (event.target.dataset.setting === "notifications") { state.notifications = event.target.checked; saveState(); renderSidebar(); toast(`Notifications ${state.notifications ? "enabled" : "disabled"}`); }
  else if (event.target.id === "analytics-period") { analyticsPeriod = Number(event.target.value); render(); }
});
document.addEventListener("input", event => {
  if (event.target.id === "task-search") {
    const position = event.target.selectionStart;
    taskSearch = event.target.value;
    const list = document.querySelector(".task-list");
    const target = document.querySelector("#page-content");
    const scrollY = window.scrollY;
    target.innerHTML = renderTasks();
    window.scrollTo(0, scrollY);
    const input = document.querySelector("#task-search");
    input.focus();
    input.setSelectionRange(position, position);
    if (list) list.scrollTop = 0;
  } else if (event.target.id === "global-search") {
    taskSearch = event.target.value.trim();
    if (route !== "tasks") location.hash = "tasks";
    else render();
  }
});
window.addEventListener("hashchange", () => {
  route = location.hash.slice(1) || "dashboard";
  document.querySelector("#sidebar").classList.remove("open");
  document.querySelector("#mobile-backdrop").classList.remove("show");
  render();
  window.scrollTo(0, 0);
});
document.addEventListener("keydown", event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    const search = document.querySelector("#global-search");
    if (window.innerWidth <= 760) search.parentElement.classList.add("search-expanded");
    search.focus();
  }
  if (event.key === "Escape") document.querySelector(".notification-panel")?.remove();
});

setTheme(state.theme);
render();
