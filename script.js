// Load today's overview data from LocalStorage

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let today = new Date().toISOString().split("T")[0];

// Tasks due today
let tasksToday = tasks.filter(t => t.dueDate === today);
document.getElementById("tasks-today").innerText = tasksToday.length;

// Completed tasks
let completed = tasks.filter(t => t.status === "completed");
document.getElementById("completed-tasks").innerText = completed.length;

// Next deadline
if (tasks.length > 0) {
    let sorted = tasks.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
    document.getElementById("next-deadline").innerText = sorted[0].dueDate;
}
