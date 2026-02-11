/* ================= LOAD ================= */
async function loadTodos() {
    console.log("load");
    try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error();

        //Server-ից ստացած տվյալները JSON-ից վերածվում են JS օբյեկտների
        const raw = await res.json();
        todos = raw.map(t => ({
            id: t.id ?? t.Id,
            title: t.title ?? t.Title,
            isDone: t.isDone ?? t.IsDone
        }));

        renderList();
    } catch {
        alert("Failed to load todos");
    }
}

/* ================= RENDER ================= */
function renderList() {
    list.innerHTML = "";

    const fragment = document.createDocumentFragment();
    todos
        .filter(FILTERS[currentFilter])
        .forEach(todo => fragment.appendChild(renderTodo(todo)));

    list.appendChild(fragment);
}

function renderTodo(todo) {
    const clone = template.content.cloneNode(true);
    const li = clone.querySelector("li");

    const checkbox = li.querySelector(".todo-check");
    const title = li.querySelector(".todo-title");
    const editBtn = li.querySelector(".edit-btn");
    const deleteBtn = li.querySelector(".delete-btn");

    title.textContent = todo.title;
    checkbox.checked = todo.isDone;
    toggleDoneUI(title, todo.isDone);

    checkbox.addEventListener("change", () =>
        handleToggleDone(todo, li, title, checkbox)
    );

    editBtn.addEventListener("click", () =>
        handleEdit(todo, title, checkbox)
    );

    deleteBtn.addEventListener("click", () =>
        handleDelete(todo.id, li)
    );

    return li;
}

/* ================= ADD ================= */
/*async function addTodo() {
    const text = input.value.trim();
    if (!text) return alert("Write new task!");

    try {
        const res = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ Title: text, IsDone: false })
        });

        if (!res.ok) throw new Error();

        const data = await res.json();
        const todo = {
            id: data.id ?? data.Id,
            title: data.title ?? data.Title,
            isDone: data.isDone ?? data.IsDone
        };

        todos.push(todo);

        if (FILTERS[currentFilter](todo)) {
            list.appendChild(renderTodo(todo));
        }

        input.value = "";
    } catch {
        alert("Add failed");
    }
}*/