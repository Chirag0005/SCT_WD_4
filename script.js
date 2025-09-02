const taskTitle = document.getElementById("taskTitle");
const taskDate = document.getElementById("taskDate");
const taskPriority = document.getElementById("taskPriority");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
renderTasks();

// Add new task
addTaskBtn.addEventListener("click", () => {
  const title = taskTitle.value.trim();
  const date = taskDate.value;
  const priority = taskPriority.value;

  if (!title) return alert("Enter task title.");

  const task = { id: Date.now(), title, date, priority, completed: false };
  tasks.push(task);
  saveTasks();
  renderTasks();

  taskTitle.value = "";
  taskDate.value = "";
});

// Save to localStorage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Render task list
function renderTasks() {
  taskList.innerHTML = "";
  const now = new Date();
  tasks.forEach(task => {
    const li = document.createElement("li");
    li.dataset.id = task.id;
    li.dataset.priority = task.priority;
    li.classList.toggle("completed", task.completed);

    // Overdue highlighting
    if (task.date && new Date(task.date) < now && !task.completed) {
      li.classList.add("overdue");
    }

    li.innerHTML = `
      <span>${task.title} ${task.date ? "- " + new Date(task.date).toLocaleString() : ""}</span>
      <div class="task-actions">
        <button class="complete">${task.completed ? "↺" : "✓"}</button>
        <button class="edit">✎</button>
        <button class="delete">🗑️</button>
      </div>
    `;
    taskList.appendChild(li);
  });
}

// Task actions
taskList.addEventListener("click", e => {
  const btn = e.target;
  const li = btn.closest("li");
  const task = tasks.find(t => t.id == li.dataset.id);

  if (btn.classList.contains("complete")) {
    task.completed = !task.completed;
  } else if (btn.classList.contains("edit")) {
    const newTitle = prompt("Edit task:", task.title);
    if (newTitle) task.title = newTitle;
  } else if (btn.classList.contains("delete")) {
    tasks = tasks.filter(t => t.id != task.id);
  }
  saveTasks();
  renderTasks();
});
