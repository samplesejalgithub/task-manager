const API = "http://localhost:4000/tasks";

const title = document.getElementById("title");
const desc = document.getElementById("desc");
const status = document.getElementById("status");
const filter = document.getElementById("filter");
const list = document.getElementById("taskList");
const addBtn = document.getElementById("addBtn");

// ADD TASK
addBtn.addEventListener("click", async () => {
  if (!title.value) return alert("Title required");

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: title.value,
      description: desc.value,
      status: status.value
    })
  });

  title.value = "";
  desc.value = "";
  status.value = "Pending";

  loadTasks();
});

// LOAD TASKS WITH FILTER
async function loadTasks() {
  const res = await fetch(API);
  let tasks = await res.json();

  if (filter.value !== "All") {
    tasks = tasks.filter(t => t.status === filter.value);
  }

  list.innerHTML = "";

  tasks.forEach(task => {
    const li = document.createElement("li");
    li.className = task.status === "Completed" ? "completed" : "";

    li.innerHTML = `
      <strong>${task.title}</strong><br>
      ${task.description || ""}<br>
      Status: ${task.status}
      <div class="actions">
        <button onclick="toggleStatus('${task._id}', '${task.status}')">
          ${task.status === "Pending" ? "Mark Completed" : "Mark Pending"}
        </button>
        <button onclick="deleteTask('${task._id}')">Delete</button>
      </div>
    `;

    list.appendChild(li);
  });
}

// FILTER CHANGE
filter.addEventListener("change", loadTasks);

// TOGGLE STATUS
async function toggleStatus(id, currentStatus) {
  await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      status: currentStatus === "Pending" ? "Completed" : "Pending"
    })
  });
  loadTasks();
}

// DELETE TASK
async function deleteTask(id) {
  await fetch(`${API}/${id}`, { method: "DELETE" });
  loadTasks();
}

loadTasks();