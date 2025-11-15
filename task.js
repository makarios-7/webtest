let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filterMode = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    let name = document.getElementById("taskName").value;
    let date = document.getElementById("taskDate").value;
    let priority = document.getElementById("taskPriority").value;

    if (name === "" || date === "") {
        alert("Please fill all fields");
        return;
    }

    tasks.push({
        id: Date.now(),
        name,
        date,
        priority,
        status: "pending"
    });

    saveTasks();
    displayTasks();
}

function displayTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    let filtered = tasks.filter(task => {
        if (filterMode === "all") return true;
        return task.status === filterMode;
    });

    filtered.forEach(task => {
        let card = document.createElement("div");
        card.className = "task-card";

        card.innerHTML = `
            <div class="task-info">
                <h3>${task.name}</h3>
                <p>Deadline: ${task.date}</p>
                <p class="priority-${task.priority.toLowerCase()}">${task.priority} Priority</p>
            </div>

            <div class="task-actions">
                <button class="btn-complete" onclick="completeTask(${task.id})">✔</button>
                <button class="btn-edit" onclick="editTask(${task.id})">✏️</button>
                <button class="btn-delete" onclick="deleteTask(${task.id})">🗑</button>
            </div>
        `;

        list.appendChild(card);
    });
}

function completeTask(id) {
    tasks = tasks.map(t => t.id === id ? { ...t, status: "completed" } : t);
    saveTasks();
    displayTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    displayTasks();
}

function editTask(id) {
    let task = tasks.find(t => t.id === id);

    let newName = prompt("Edit task name", task.name);
    if (!newName) return;

    task.name = newName;
    saveTasks();
    displayTasks();
}

function filterTasks(mode) {
    filterMode = mode;
    displayTasks();
}

displayTasks();
