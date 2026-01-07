const input = document.getElementById("todoInput");
const list = document.getElementById("todoList");

const filterAll = document.getElementById("filterAll");
const filterDone = document.getElementById("filterDone");
const filterNotDone = document.getElementById("filterNotDone");

const API_URL = "https://localhost:7023/api/todo";

let currentFilter = "all"; // all | done | notdone

function setActiveBadge(filter) {
    // Հանենք բոլորից active
    [filterAll, filterDone, filterNotDone].forEach(b => b.classList.remove("active"));

    // Ավելացնենք active միայն այն badge-ին, որը սեղմվել է
    if (filter === "all") filterAll.classList.add("active");
    else if (filter === "done") filterDone.classList.add("active");
    else if (filter === "notdone") filterNotDone.classList.add("active");
}

filterAll.addEventListener("click", () => {
    currentFilter = "all";
    setActiveBadge("all");
    loadTodos();
});

filterDone.addEventListener("click", () => {
    currentFilter = "done";
    setActiveBadge("done");
    loadTodos();
});

filterNotDone.addEventListener("click", () => {
    currentFilter = "notdone";
    setActiveBadge("notdone");
    loadTodos();
});

setActiveBadge("all");


// 🔹 Բեռնում todos և փաթեթավորում ըստ filter
async function loadTodos() {
    const response = await fetch(API_URL);
    const todos = await response.json();

    list.innerHTML = "";

    let filtered = todos;

    if (currentFilter === "done") {
        filtered = todos.filter(t => t.isDone);
    } else if (currentFilter === "notdone") {
        filtered = todos.filter(t => !t.isDone);
    }

    filtered.forEach(todo => renderTodo(todo));
}

// 🔹 Ավելացնել նոր todo
async function addTodo() {
    const text = input.value.trim();
    if (!text) {
        alert("Write new task!");
        return;
    }

    await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ Title: text, IsDone: false })
    });

    input.value = "";
    loadTodos();
}

// 🔹 Render todo UI
function renderTodo(todo) {
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";

    const left = document.createElement("div");
    left.className = "d-flex align-items-center";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "form-check-input me-2";
    checkbox.checked = todo.isDone;

    const span = document.createElement("span");
    span.innerText = todo.title;
    if (todo.isDone) {
        span.style.textDecoration = "line-through";
        span.style.color = "gray";
    }

    checkbox.addEventListener("change", () => {
        span.style.textDecoration = checkbox.checked ? "line-through" : "none";
        span.style.color = checkbox.checked ? "gray" : "black";

        // Update backend
        fetch(`${API_URL}/${todo.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ Title: span.innerText, IsDone: checkbox.checked })
        });
    });

    left.appendChild(checkbox);
    left.appendChild(span);

    const right = document.createElement("div");
    right.className = "d-flex gap-3";

    // Edit button
    const editBtn = document.createElement("i");
    editBtn.className = "bi bi-pencil-square text-secondary";
    editBtn.style.cursor = "pointer";
    editBtn.addEventListener("click", () => {
        const editInput = document.createElement("input");
        editInput.type = "text";
        editInput.className = "form-control form-control-sm";
        editInput.value = span.innerText;

        left.replaceChild(editInput, span);
        editInput.focus();

        editInput.addEventListener("blur", saveEdit);
        editInput.addEventListener("keydown", (e) => { if (e.key === "Enter") saveEdit(); });

        function saveEdit() {
            const newText = editInput.value.trim();
            if (newText !== "") {
                fetch(`${API_URL}/${todo.id}`, {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ Title: newText, IsDone: checkbox.checked })
                }).then(() => { span.innerText = newText; left.replaceChild(span, editInput); });
            } else {
                left.replaceChild(span, editInput);
            }
        }
    });

    // Delete button
    const deleteBtn = document.createElement("i");
    deleteBtn.className = "bi bi-trash text-danger";
    deleteBtn.style.cursor = "pointer";
    deleteBtn.addEventListener("click", async () => {
        await fetch(`${API_URL}/${todo.id}`, { method: "DELETE" });
        loadTodos();
    });

    right.appendChild(editBtn);
    right.appendChild(deleteBtn);

    li.appendChild(left);
    li.appendChild(right);
    list.appendChild(li);
}

// 🔹 Enter press
input.addEventListener("keypress", (e) => { if (e.key === "Enter") addTodo(); });

// 🔹 Filter click listeners
filterAll.addEventListener("click", () => { currentFilter = "all"; loadTodos(); });
filterDone.addEventListener("click", () => { currentFilter = "done"; loadTodos(); });
filterNotDone.addEventListener("click", () => { currentFilter = "notdone"; loadTodos(); });

// 🔹 Initial load
loadTodos();
