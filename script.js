function addActivity() {
    let name = document.getElementById("name").value;
    let type = document.getElementById("type").value;
    let date = document.getElementById("date").value;
    let coordinator = document.getElementById("coordinator").value;
    let status = document.getElementById("status").value;

    if (!name || !type || !date || !coordinator || !status) {
        alert("Please fill all fields!");
        return;
    }

    let table = document.getElementById("activity-table");

    let row = `
        <tr>
            <td>${name}</td>
            <td>${type}</td>
            <td>${date}</td>
            <td>${coordinator}</td>
            <td>${status}</td>
        </tr>
    `;

    table.innerHTML += row;

    document.getElementById("name").value = "";
    document.getElementById("type").value = "";
    document.getElementById("date").value = "";
    document.getElementById("coordinator").value = "";
    document.getElementById("status").value = "";
}

