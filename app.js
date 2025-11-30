// ---------- SHARED DATA (Activities + Registrations) ----------

let activities = JSON.parse(localStorage.getItem("activities") || "[]");
let registrations = JSON.parse(localStorage.getItem("registrations") || "[]");

// Some sample activities added on first load if none exist
if (activities.length === 0) {
    activities = [
        {
            name: "Football Practice",
            type: "Sports",
            date: "2025-01-15",
            coordinator: "Mr. Rao",
            status: "Planned"
        },
        {
            name: "Music Club Meetup",
            type: "Cultural",
            date: "2025-01-20",
            coordinator: "Ms. Sharma",
            status: "Ongoing"
        },
        {
            name: "Robotics Workshop",
            type: "Technical",
            date: "2025-02-05",
            coordinator: "Dr. Verma",
            status: "Planned"
        }
    ];
    saveActivities();
}

function saveActivities() {
    localStorage.setItem("activities", JSON.stringify(activities));
}

function saveRegistrations() {
    localStorage.setItem("registrations", JSON.stringify(registrations));
}


// ---------- LOGIN PAGE LOGIC (index.html) ----------

const loginBtn = document.getElementById("loginBtn");

if (loginBtn) {
    loginBtn.addEventListener("click", function () {
        const u = document.getElementById("username").value.trim();
        const p = document.getElementById("password").value.trim();

        if (!u || !p) {
            alert("Please enter username and password.");
            return;
        }

        if (u === "admin" && p === "admin123") {
            window.location.href = "admin.html";
        } else if (u === "student" && p === "1234") {
            window.location.href = "student.html";
        } else {
            alert("Incorrect username or password.");
        }
    });
}


// ---------- ADMIN PAGE LOGIC (admin.html) ----------

const activityForm = document.getElementById("activity-form");
const adminActivityBody = document.getElementById("admin-activity-body");
const registrationBody = document.getElementById("registration-body");

let editIndex = -1; // -1 means "add"; any other number means "edit existing"

if (activityForm && adminActivityBody) {
    activityForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("act-name").value.trim();
        const type = document.getElementById("act-type").value.trim();
        const date = document.getElementById("act-date").value;
        const coordinator = document.getElementById("act-coordinator").value.trim();
        const status = document.getElementById("act-status").value.trim();

        if (!name || !type || !date || !coordinator || !status) {
            alert("Please fill all activity fields.");
            return;
        }

        const newActivity = { name, type, date, coordinator, status };

        if (editIndex === -1) {
            activities.push(newActivity);
        } else {
            activities[editIndex] = newActivity;
            editIndex = -1;
        }

        saveActivities();
        activityForm.reset();
        renderAdminActivities();
        alert("Activity saved successfully.");
    });

    renderAdminActivities();
    renderRegistrations();
}

function renderAdminActivities() {
    if (!adminActivityBody) return;

    adminActivityBody.innerHTML = "";

    if (activities.length === 0) {
        adminActivityBody.innerHTML = `<tr><td colspan="6">No activities yet.</td></tr>`;
        return;
    }

    activities.forEach((act, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${act.name}</td>
            <td>${act.type}</td>
            <td>${act.date}</td>
            <td>${act.coordinator}</td>
            <td>${act.status}</td>
            <td>
                <button class="edit-btn" onclick="editActivity(${index})">Edit</button>
                <button class="delete-btn" onclick="deleteActivity(${index})">Delete</button>
            </td>
        `;
        adminActivityBody.appendChild(row);
    });
}

function editActivity(index) {
    const act = activities[index];
    document.getElementById("act-name").value = act.name;
    document.getElementById("act-type").value = act.type;
    document.getElementById("act-date").value = act.date;
    document.getElementById("act-coordinator").value = act.coordinator;
    document.getElementById("act-status").value = act.status;
    editIndex = index;
}

function deleteActivity(index) {
    if (!confirm("Are you sure you want to delete this activity?")) {
        return;
    }
    activities.splice(index, 1);
    saveActivities();
    renderAdminActivities();
}


// ---------- REGISTRATIONS (Admin View) ----------

function renderRegistrations() {
    if (!registrationBody) return;

    registrationBody.innerHTML = "";

    if (registrations.length === 0) {
        registrationBody.innerHTML = `<tr><td colspan="5">No registrations yet.</td></tr>`;
        return;
    }

    registrations.forEach(reg => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${reg.name}</td>
            <td>${reg.roll}</td>
            <td>${reg.dept}</td>
            <td>${reg.year}</td>
            <td>${reg.activity}</td>
        `;
        registrationBody.appendChild(row);
    });
}


// ---------- STUDENT PAGE LOGIC (student.html) ----------

const studentActivityBody = document.getElementById("student-activity-body");
const activitySelect = document.getElementById("activity-select");

if (studentActivityBody && activitySelect) {
    renderStudentActivities();
    populateActivityDropdown();
}

function renderStudentActivities() {
    if (!studentActivityBody) return;

    studentActivityBody.innerHTML = "";

    if (activities.length === 0) {
        studentActivityBody.innerHTML = `<tr><td colspan="5">No activities available.</td></tr>`;
        return;
    }

    activities.forEach(act => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${act.name}</td>
            <td>${act.type}</td>
            <td>${act.date}</td>
            <td>${act.coordinator}</td>
            <td>${act.status}</td>
        `;
        studentActivityBody.appendChild(row);
    });
}

function populateActivityDropdown() {
    if (!activitySelect) return;

    activitySelect.innerHTML = `<option value="">-- Select Activity --</option>`;

    activities.forEach(act => {
        const opt = document.createElement("option");
        opt.value = act.name;
        opt.textContent = act.name;
        activitySelect.appendChild(opt);
    });
}

function submitRegistration() {
    const name = document.getElementById("stu-name").value.trim();
    const roll = document.getElementById("stu-roll").value.trim();
    const dept = document.getElementById("stu-dept").value.trim();
    const year = document.getElementById("stu-year").value.trim();
    const activity = activitySelect ? activitySelect.value : "";

    if (!name || !roll || !dept || !year || !activity) {
        alert("Please fill all student details and choose an activity.");
        return;
    }

    const reg = { name, roll, dept, year, activity };
    registrations.push(reg);
    saveRegistrations();
    alert("Registration submitted successfully!");

    // Clear fields
    document.getElementById("stu-name").value = "";
    document.getElementById("stu-roll").value = "";
    document.getElementById("stu-dept").value = "";
    document.getElementById("stu-year").value = "";
    activitySelect.value = "";

    // Update admin view if admin page is open in another tab
    renderRegistrations();
}
