const STORAGE_KEY = "taskflow_pinkman_v1";

const DEFAULT_TASKS = [
  {
    id: "seed-1",
    title: "Push pembaruan portofolio ke repository GitHub",
    category: "Koding",
    priority: "Tinggi",
    done: true,
    createdAt: Date.now() - 3600000 * 3
  },
  {
    id: "seed-2",
    title: "Latihan praktikum Algoritma & Struktur Data",
    category: "Kuliah",
    priority: "Tinggi",
    done: false,
    createdAt: Date.now() - 3600000 * 2
  },
  {
    id: "seed-3",
    title: "Rapikan komponen UI responsif HTML & CSS",
    category: "Koding",
    priority: "Sedang",
    done: false,
    createdAt: Date.now() - 3600000
  }
];

let currentFilter = "all";
let searchQuery = "";
let tasks = loadTasks();

const taskForm = document.getElementById("task-form");
const taskTitleInput = document.getElementById("task-title");
const taskCategorySelect = document.getElementById("task-category");
const taskPrioritySelect = document.getElementById("task-priority");
const taskListEl = document.getElementById("task-list");
const emptyStateEl = document.getElementById("empty-state");
const emptyMessageEl = document.getElementById("empty-message");
const searchInput = document.getElementById("task-search");
const clearDoneBtn = document.getElementById("clear-done-btn");
const resetDemoBtn = document.getElementById("reset-demo-btn");
const filterButtons = document.querySelectorAll(".filter-tab");

const statTotalEl = document.getElementById("stat-total");
const statActiveEl = document.getElementById("stat-active");
const statDoneEl = document.getElementById("stat-done");
const progressPercentEl = document.getElementById("progress-percent");
const progressFillEl = document.getElementById("progress-fill");
const progressTrackEl = document.getElementById("progress-track");

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_TASKS));
      return [...DEFAULT_TASKS];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...DEFAULT_TASKS];
  } catch {
    return [...DEFAULT_TASKS];
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

function updateStats() {
  const total = tasks.length;
  const done = tasks.filter((task) => task.done).length;
  const active = total - done;
  const percent = total > 0 ? Math.round((done / total) * 100) : 0;

  statTotalEl.textContent = String(total);
  statActiveEl.textContent = String(active);
  statDoneEl.textContent = String(done);
  progressPercentEl.textContent = `${percent}%`;
  progressFillEl.style.width = `${percent}%`;
  progressTrackEl.setAttribute("aria-valuenow", String(percent));
}

function getFilteredTasks() {
  const query = searchQuery.trim().toLowerCase();
  return tasks.filter((task) => {
    if (currentFilter === "active" && task.done) return false;
    if (currentFilter === "done" && !task.done) return false;
    if (query) {
      const text = `${task.title} ${task.category} ${task.priority}`.toLowerCase();
      if (!text.includes(query)) return false;
    }
    return true;
  });
}

function render() {
  updateStats();
  const visibleTasks = getFilteredTasks();
  taskListEl.innerHTML = "";

  if (visibleTasks.length === 0) {
    emptyStateEl.hidden = false;
    emptyMessageEl.textContent = tasks.length === 0
      ? "Daftar tugas kosong. Tambahkan tugas baru atau muat contoh."
      : "Tidak ada tugas yang cocok dengan filter saat ini.";
    resetDemoBtn.hidden = tasks.length > 0;
    return;
  }

  emptyStateEl.hidden = true;

  for (const task of visibleTasks) {
    const li = document.createElement("li");
    li.className = `task-item${task.done ? " is-done" : ""}`;

    const checkBtn = document.createElement("button");
    checkBtn.type = "button";
    checkBtn.className = "check-btn";
    checkBtn.setAttribute("aria-label", task.done ? `Batalkan selesai: ${task.title}` : `Tandai selesai: ${task.title}`);
    checkBtn.innerHTML = task.done
      ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`
      : "";
    checkBtn.addEventListener("click", () => toggleTask(task.id));

    const content = document.createElement("div");
    content.className = "task-content";

    const titleEl = document.createElement("span");
    titleEl.className = "task-title-text";
    titleEl.textContent = task.title;

    const metaEl = document.createElement("div");
    metaEl.className = "task-meta";

    const categoryBadge = document.createElement("span");
    categoryBadge.className = "badge";
    categoryBadge.textContent = task.category;

    const priorityBadge = document.createElement("span");
    priorityBadge.className = `badge badge-priority-${task.priority.toLowerCase()}`;
    priorityBadge.textContent = `Prioritas ${task.priority}`;

    metaEl.append(categoryBadge, priorityBadge);
    content.append(titleEl, metaEl);

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "delete-btn";
    deleteBtn.setAttribute("aria-label", `Hapus tugas: ${task.title}`);
    deleteBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path></svg>`;
    deleteBtn.addEventListener("click", () => deleteTask(task.id));

    li.append(checkBtn, content, deleteBtn);
    taskListEl.appendChild(li);
  }
}

function toggleTask(id) {
  tasks = tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task));
  saveTasks();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
  render();
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = taskTitleInput.value.trim();
  if (!title) return;

  const newTask = {
    id: `task-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
    title,
    category: taskCategorySelect.value,
    priority: taskPrioritySelect.value,
    done: false,
    createdAt: Date.now()
  };

  tasks = [newTask, ...tasks];
  saveTasks();
  taskTitleInput.value = "";
  taskTitleInput.focus();
  render();
});

for (const btn of filterButtons) {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter || "all";
    filterButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
    render();
  });
}

searchInput.addEventListener("input", (event) => {
  searchQuery = event.target.value || "";
  render();
});

clearDoneBtn.addEventListener("click", () => {
  const hasDone = tasks.some((task) => task.done);
  if (!hasDone) return;
  tasks = tasks.filter((task) => !task.done);
  saveTasks();
  render();
});

resetDemoBtn.addEventListener("click", () => {
  tasks = [...DEFAULT_TASKS];
  saveTasks();
  render();
});

render();
