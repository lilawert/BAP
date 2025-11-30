function logAction(action) {
    const now = new Date();

    const entry = {
        date: now.toLocaleDateString(),
        time: now.toLocaleTimeString(),
        action: action
    };

    let logs = JSON.parse(localStorage.getItem("logs")) || [];
    logs.push(entry);

    localStorage.setItem("logs", JSON.stringify(logs));

    // Для текстового файла (одна строка на действие)
    let txt = localStorage.getItem("logs_txt") || "";
    txt += `${entry.date} ${entry.time} — ${entry.action}\n`;
    localStorage.setItem("logs_txt", txt);
}


