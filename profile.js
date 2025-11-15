// Load profile data from localStorage
let profile = JSON.parse(localStorage.getItem("profile")) || {
    name: "",
    email: "",
    image: "",
    darkMode: false
};

// Set elements
const userName = document.getElementById("userName");
const userEmail = document.getElementById("userEmail");
const userImage = document.getElementById("userImage");
const imageInput = document.getElementById("imageInput");
const saveProfileBtn = document.getElementById("saveProfile");
const darkModeToggle = document.getElementById("darkModeToggle");
const completedTasksList = document.getElementById("completedTasksList");

// Initialize profile values
userName.value = profile.name;
userEmail.value = profile.email;
if (profile.image) userImage.src = profile.image;
if (profile.darkMode) document.body.classList.add("dark-mode");
darkModeToggle.checked = profile.darkMode;

// Save profile function
saveProfileBtn.onclick = () => {
    profile.name = userName.value;
    profile.email = userEmail.value;
    localStorage.setItem("profile", JSON.stringify(profile));
    alert("Profile saved!");
};

// Image preview
imageInput.addEventListener("change", function () {
    const file = this.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
            userImage.src = e.target.result;
            profile.image = e.target.result;
            localStorage.setItem("profile", JSON.stringify(profile));
        }
        reader.readAsDataURL(file);
    }
});

// Dark Mode toggle
darkModeToggle.addEventListener("change", function () {
    document.body.classList.toggle("dark-mode");
    profile.darkMode = this.checked;
    localStorage.setItem("profile", JSON.stringify(profile));
});

// Display completed tasks from localStorage (from Tasks page)
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let completedTasks = tasks.filter(t => t.status === "completed");

completedTasks.forEach(t => {
    const li = document.createElement("li");
    li.textContent = `${t.name} (Due: ${t.date})`;
    completedTasksList.appendChild(li);
});
