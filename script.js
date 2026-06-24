const list = document.getElementById("packageList");
const modal = document.getElementById("inputModal");

// Modal Handlers
document.getElementById("openModalBtn").onclick = () => modal.style.display = "flex";
document.getElementById("closeModalBtn").onclick = () => modal.style.display = "none";
document.getElementById("themeToggle").onclick = () => document.body.classList.toggle("dark-mode");

function updateStats() {
    const total = list.rows.length;
    const done = document.querySelectorAll(".done").length;
    document.getElementById("stats").innerText = `Total: ${total} | Selesai: ${done} | Sisa: ${total - done}`;
}

document.getElementById("addBtn").addEventListener("click", () => {
    const name = document.getElementById("name").value;
    const qty = document.getElementById("qty").value;
    const note = document.getElementById("note").value;
    if (!name) return;
    addTask({ name, qty, note, checked: false });
    saveData();
    modal.style.display = "none";
    document.querySelectorAll("input").forEach(i => i.value = "");
});

function addTask(task) {
    const row = document.createElement("tr");
    if (task.checked) row.classList.add("done");
    row.innerHTML = `<td>${list.children.length + 1}</td><td>${task.name}</td><td>${task.qty}</td><td>${task.note}</td>
        <td><input type="checkbox" ${task.checked ? 'checked' : ''} onchange="toggle(this)"></td>
        <td class="del-btn" onclick="del(this)">×</td>`;
    list.appendChild(row);
    updateStats();
}

function toggle(cb) {
    cb.closest("tr").classList.toggle("done");
    saveData();
    updateStats();
}

function del(el) {
    el.closest("tr").remove();
    saveData();
    updateStats();
    // Re-index
    document.querySelectorAll("#packageList tr").forEach((tr, i) => tr.cells[0].innerText = i + 1);
}

function copyLaporan() {
    let teks = "--- Laporan Pickup ---\n";
    document.querySelectorAll("#packageList tr").forEach((tr, i) => {
        const d = tr.querySelectorAll("td");
        teks += `${i+1}. ${d[1].innerText} (${d[2].innerText}) ${tr.classList.contains("done") ? "✓" : ""}\n`;
    });
    navigator.clipboard.writeText(teks).then(() => alert("Laporan disalin!"));
}

function saveData() {
    const data = [];
    document.querySelectorAll("#packageList tr").forEach(tr => {
        const d = tr.querySelectorAll("td");
        data.push({ name: d[1].innerText, qty: d[2].innerText, note: d[3].innerText, checked: tr.classList.contains("done") });
    });
    localStorage.setItem("pickupData", JSON.stringify(data));
}

window.onload = () => {
    const data = JSON.parse(localStorage.getItem("pickupData")) || [];
    data.forEach(d => addTask(d));
};