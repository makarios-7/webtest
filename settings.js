// Theme color
const themeColorInput = document.getElementById("themeColor");
themeColorInput.addEventListener("input", function () {
    document.documentElement.style.setProperty("--main-color", this.value);
    document.body.style.setProperty("--main-color", this.value); // optional
    localStorage.setItem("themeColor", this.value);
});

// Load saved theme color
let savedColor = localStorage.getItem("themeColor");
if (savedColor) themeColorInput.value = savedColor;
document.documentElement.style.setProperty("--main-color", savedColor);

// Font size
const fontSizeInput = document.getElementById("fontSize");
const fontSizeValue = document.getElementById("fontSizeValue");

fontSizeInput.addEventListener("input", function () {
    document.body.style.fontSize = `${this.value}px`;
    fontSizeValue.textContent = `${this.value}px`;
    localStorage.setItem("fontSize", this.value);
});

// Load saved font size
let savedFontSize = localStorage.getItem("fontSize");
if (savedFontSize) {
    document.body.style.fontSize = `${savedFontSize}px`;
    fontSizeValue.textContent = `${savedFontSize}px`;
}

// Notifications toggle
const notificationsToggle = document.getElementById("notificationsToggle");
notificationsToggle.addEventListener("change", function () {
    localStorage.setItem("notificationsEnabled", this.checked);
});

// Load saved notifications toggle
let savedNotifications = localStorage.getItem("notificationsEnabled");
if (savedNotifications === "true") notificationsToggle.checked = true;

// Reset all data
const resetBtn = document.getElementById("resetDataBtn");
resetBtn.addEventListener("click", function () {
    if (confirm("Are you sure you want to reset all data? This cannot be undone.")) {
        localStorage.clear();
        alert("All data has been reset.");
        location.reload();
    }
});
