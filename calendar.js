const monthYear = document.getElementById("monthYear");
const calendarGrid = document.getElementById("calendarGrid");

let date = new Date();

function renderCalendar() {
    calendarGrid.innerHTML = "";

    let year = date.getFullYear();
    let month = date.getMonth();

    monthYear.innerText = date.toLocaleString("en-US", {
        month: "long",
        year: "numeric"
    });

    let firstDay = new Date(year, month, 1).getDay();
    let daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < firstDay; i++) {
        const empty = document.createElement("div");
        calendarGrid.appendChild(empty);
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const div = document.createElement("div");
        div.classList.add("day");
        div.innerText = day;

        if (
            day === new Date().getDate() &&
            month === new Date().getMonth() &&
            year === new Date().getFullYear()
        ) {
            div.classList.add("today");
        }

        div.onclick = () => alert("Selected date: " + day + "/" + (month + 1));

        calendarGrid.appendChild(div);
    }
}

document.getElementById("prevMonth").onclick = () => {
    date.setMonth(date.getMonth() - 1);
    renderCalendar();
};

document.getElementById("nextMonth").onclick = () => {
    date.setMonth(date.getMonth() + 1);
    renderCalendar();
};

renderCalendar();
