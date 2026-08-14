const STORAGE_KEY = "tasks";

let tasks = [];
let currentFilter = "all";

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const filtersEl = document.getElementById("filters");
const listEl = document.getElementById("task-list");
const emptyStateEl = document.getElementById("empty-state");
const counterEl = document.getElementById("task-counter");

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function addTask(text) {
  const trimmed = text.trim();
  if (!trimmed) return;
  tasks.push({
    id: Date.now().toString(36) + Math.random().toString(36).slice(2),
    text: trimmed,
    completed: false,
  });
  saveTasks();
  render();
}

function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (task) {
    task.completed = !task.completed;
    saveTasks();
    render();
  }
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  saveTasks();
  render();
}

function setFilter(filter) {
  currentFilter = filter;
  [...filtersEl.children].forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.filter === filter);
  });
  render();
}

function getFilteredTasks() {
  if (currentFilter === "active") return tasks.filter((t) => !t.completed);
  if (currentFilter === "completed") return tasks.filter((t) => t.completed);
  return tasks;
}

function render() {
  const filtered = getFilteredTasks();
  listEl.innerHTML = "";

  filtered.forEach((task) => {
    const li = document.createElement("li");
    li.className = "task-item" + (task.completed ? " completed" : "");
    li.dataset.id = task.id;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;

    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = task.text;

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "✕";
    deleteBtn.setAttribute("aria-label", "Delete task");

    li.append(checkbox, span, deleteBtn);
    listEl.appendChild(li);
  });

  emptyStateEl.classList.toggle("visible", filtered.length === 0);

  const remaining = tasks.filter((t) => !t.completed).length;
  counterEl.textContent = `${remaining} task${remaining === 1 ? "" : "s"} remaining`;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  addTask(input.value);
  input.value = "";
  input.focus();
});

filtersEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (btn) setFilter(btn.dataset.filter);
});

listEl.addEventListener("click", (e) => {
  const li = e.target.closest(".task-item");
  if (!li) return;
  const id = li.dataset.id;

  if (e.target.matches("input[type='checkbox']")) {
    toggleTask(id);
  } else if (e.target.closest(".delete-btn")) {
    deleteTask(id);
  }
});

document.addEventListener("DOMContentLoaded", () => {
  tasks = loadTasks();
  render();
});
