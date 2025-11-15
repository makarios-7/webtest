let projects = JSON.parse(localStorage.getItem("projects")) || [];

function saveProjects() {
    localStorage.setItem("projects", JSON.stringify(projects));
}

function openModal() {
    document.getElementById("projectModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("projectModal").style.display = "none";
}

function addProject() {
    let name = document.getElementById("projectName").value;
    let desc = document.getElementById("projectDescription").value;
    let deadline = document.getElementById("projectDeadline").value;

    if (!name || !deadline) {
        alert("Please fill all fields.");
        return;
    }

    let newProject = {
        id: Date.now(),
        name,
        desc,
        deadline,
        progress: 0 // default value
    };

    projects.push(newProject);
    saveProjects();
    closeModal();
    displayProjects();
}

function deleteProject(id) {
    projects = projects.filter(p => p.id !== id);
    saveProjects();
    displayProjects();
}

function editProject(id) {
    let p = projects.find(p => p.id === id);

    let newName = prompt("Edit Project Name:", p.name);
    if (newName) p.name = newName;

    saveProjects();
    displayProjects();
}

function displayProjects() {
    let list = document.getElementById("projectsList");
    list.innerHTML = "";

    projects.forEach(p => {
        let card = document.createElement("div");
        card.className = "project-card";

        card.innerHTML = `
            <h3>${p.name}</h3>
            <p>${p.desc || "No description"}</p>
            <p>Deadline: ${p.deadline}</p>

            <div class="progress-bar">
                <div class="progress" style="width:${p.progress}%"></div>
            </div>

            <div class="actions">
                <button class="btn-edit" onclick="editProject(${p.id})">Edit</button>
                <button class="btn-delete" onclick="deleteProject(${p.id})">Delete</button>
            </div>
        `;

        list.appendChild(card);
    });
}

displayProjects();
