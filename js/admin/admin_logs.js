let logs = JSON.parse(localStorage.getItem("logs")) || [];
const tbody = document.querySelector("#logs-table tbody");

function renderLogs() {
    tbody.innerHTML = "";

    if (logs.length === 0) {
        tbody.innerHTML =
            `<tr><td colspan="3" style="padding:20px;">Логов нет</td></tr>`;
        return;
    }

    logs.forEach(log => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${log.date}</td>
            <td>${log.time}</td>
            <td>${log.action}</td>
        `;
        tbody.appendChild(tr);
    });
}

document.getElementById("clear-logs").onclick = () => {
    if (confirm("Очистить журнал логов?")) {
        logs = [];
        localStorage.removeItem("logs");
        localStorage.removeItem("logs_txt");
        renderLogs();
    }
};

document.getElementById("download-txt").onclick = () => {
    const txt = localStorage.getItem("logs_txt") || "";
    downloadFile("logs.txt", txt, "text/plain");
};

document.getElementById("download-json").onclick = () => {
    const json = JSON.stringify(logs, null, 2);
    downloadFile("logs.json", json, "application/json");
};

function downloadFile(filename, content, type) {
    const file = new Blob([content], { type });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(file);
    a.download = filename;
    a.click();
}

renderLogs();


