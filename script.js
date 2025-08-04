document.addEventListener("DOMContentLoaded"), () => {
  const path = window.location.pathname;

  // Página de login y registro
  if (path.includes("index.html") || path.endsWith("/")) {
    const msg = (text) => (document.getElementById("message").textContent = text);

    document.getElementById("btn-register")?.addEventListener("click", () => {
      const u = document.getElementById("reg-user").value.trim();
      const p = document.getElementById("reg-pass").value.trim();
      if (!u || !p) return msg("Campos obligatorios");

      const users = JSON.parse(localStorage.getItem("users") || "{}");
      if (users[u]) return msg("Usuario ya registrado");

      users[u] = { pass: p, tasks: [] };
      localStorage.setItem("users", JSON.stringify(users));
      msg("Registro exitoso");
    });

    document.getElementById("btn-login")?.addEventListener("click", () => {
      const u = document.getElementById("log-user").value.trim();
      const p = document.getElementById("log-pass").value.trim();
      const users = JSON.parse(localStorage.getItem("users") || "{}");
      if (users[u]?.pass === p) {
        localStorage.setItem("currentUser", u);
        window.location.href = "dashboard.html";
      } else {
        msg("Credenciales incorrectas");
      }
    });
  }

  if (window.location.pathname.includes("dashboard.html")) {
  const user = localStorage.getItem("currentUser");
  const users = JSON.parse(localStorage.getItem("users") || "{}");

  if (!user || !users[user]) {
    window.location.href = "index.html";
    return;
  }

  const logoutBtn = document.getElementById("logout");
  logoutBtn?.addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
  });

  const fileInput = document.getElementById("file-input");
  const addTaskBtn = document.getElementById("add-task");
  const taskList = document.getElementById("task-list");
  const msg = document.getElementById("upload-msg");

  const renderTasks = () => {
    const data = JSON.parse(localStorage.getItem("users") || "{}");
    const tareas = data[user]?.tasks || [];
    taskList.innerHTML = "";
    tareas.forEach((fileName, index) => {
      const li = document.createElement("li");
      li.textContent = `Tarea ${index + 1}: ${fileName}`;
      taskList.appendChild(li);
    });
  };

  addTaskBtn?.addEventListener("click", () => {
    fileInput.click();
  });

  fileInput?.addEventListener("change", () => {
    const file = fileInput.files[0];
    if (!file) return;

    const data = JSON.parse(localStorage.getItem("users") || "{}");
    if (!data[user].tasks) data[user].tasks = [];
    data[user].tasks.push(file.name);

    localStorage.setItem("users", JSON.stringify(data));
    msg.textContent = "¡Se subió correctamente!";
    fileInput.value = ""; // reset input
    renderTasks();
  });

  renderTasks();
}
}