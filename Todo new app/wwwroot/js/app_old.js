/*const input = document.getElementById("todoInput");
const list = document.getElementById("todoList");

function addTodo() {
    const text = input.value.trim();
    if (!text) {
        alert("Write new task!");
        return;
    }

    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";

    // LEFT: checkbox + text
    const left = document.createElement("div");
    left.className = "d-flex align-items-center";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "form-check-input me-2";

    const span = document.createElement("span");
    span.innerText = text;

    checkbox.addEventListener("change", () => {
        span.style.textDecoration = checkbox.checked ? "line-through" : "none";
        span.style.color = checkbox.checked ? "gray" : "black";
    });

    left.appendChild(checkbox);
    left.appendChild(span);

    // RIGHT: Edit + Delete
    const right = document.createElement("div");
    right.className = "d-flex gap-3";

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
        editInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") saveEdit();
        });

        function saveEdit() {
            const newText = editInput.value.trim();
            if (newText !== "") span.innerText = newText;
            left.replaceChild(span, editInput);
        }
    });

    const deleteBtn = document.createElement("i");
    deleteBtn.className = "bi bi-trash text-danger";
    deleteBtn.style.cursor = "pointer";
    deleteBtn.addEventListener("click", () => li.remove());

    right.appendChild(editBtn);
    right.appendChild(deleteBtn);

    li.appendChild(left);
    li.appendChild(right);

    list.appendChild(li);
    input.value = "";
}

// ✅ Modern event listener instead of inline "onkeypress"
input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addTodo();
});*/

const input = document.getElementById("todoInput");
const list = document.getElementById("todoList");

const filterAll = document.getElementById("filterAll");
const filterDone = document.getElementById("filterDone");
const filterNotDone = document.getElementById("filterNotDone");

const API_URL = "https://localhost:7023/api/todo";

let currentFilter = "all"; // all | done | notdone

// 🔹 Բեռնում ենք todo-ները backend-ից
async function loadTodos() {
    const response = await fetch(API_URL);
    const todos = await response.json();

    list.innerHTML = "";


    todos.forEach(todo => renderTodo(todo));
}

// 🔹 Ավելացնում ենք նոր todo (POST)
async function addTodo() {
    const text = input.value.trim();
    if (!text) {
        alert("Write new task!");
        return;
    }

    await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            Title: text,
            IsDone: false
        })
    });

    input.value = "";
    loadTodos();
}

// 🔹 Նկարում ենք մեկ todo UI-ում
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

    /*checkbox.addEventListener("change", () => {
        span.style.textDecoration = checkbox.checked ? "line-through" : "none";
        span.style.color = checkbox.checked ? "gray" : "black";
        // (հետագայում սա backend կուղարկենք)
    }); */

    checkbox.addEventListener("change", () => {
        span.style.textDecoration = checkbox.checked ? "line-through" : "none";
        span.style.color = checkbox.checked ? "gray" : "black";

        // ✅ update backend
        fetch(`${API_URL}/${todo.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                Title: span.innerText,       // հենց ներկայիս տեքստը
                IsDone: checkbox.checked     // նոր checked կարգավիճակը
            })
        });
    });

    left.appendChild(checkbox);
    left.appendChild(span);

    /*const deleteBtn = document.createElement("i");
    deleteBtn.className = "bi bi-trash text-danger";
    deleteBtn.style.cursor = "pointer";

    deleteBtn.addEventListener("click", async () => {
        await fetch(`${API_URL}/${todo.id}`, {
            method: "DELETE"
        });
        loadTodos();
    }); */
    const right = document.createElement("div");
    right.className = "d-flex gap-3";

    // ✏️ Edit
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
        editInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") saveEdit();
        });

        /*function saveEdit() {
            const newText = editInput.value.trim();
            if (newText !== "") {
                span.innerText = newText;
            }
            left.replaceChild(span, editInput);
        }*/

        function saveEdit() {
            const newText = editInput.value.trim();
            if (newText !== "") {
                // UPDATE backend
                fetch(`${API_URL}/${todo.id}`, {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        Title: newText,
                        IsDone: checkbox.checked
                    })
                })
                    .then(() => {
                        span.innerText = newText;
                        left.replaceChild(span, editInput);
                    });
            } else {
                left.replaceChild(span, editInput);
            }
        }

    });

    // 🗑 Delete
    const deleteBtn = document.createElement("i");
    deleteBtn.className = "bi bi-trash text-danger";
    deleteBtn.style.cursor = "pointer";

    deleteBtn.addEventListener("click", async () => {
        await fetch(`${API_URL}/${todo.id}`, {
            method: "DELETE"
        });
        loadTodos();
    });

    right.appendChild(editBtn);
    right.appendChild(deleteBtn);


    li.appendChild(left);
    // li.appendChild(deleteBtn);
    li.appendChild(right);

    list.appendChild(li);
}

// 🔹 Enter սեղմելու event
input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addTodo();
});

// 🔹 Էջը բացվելիս բեռնում ենք todo-ները
loadTodos();

