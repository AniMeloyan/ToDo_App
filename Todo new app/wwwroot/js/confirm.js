/* ================= EDIT CONFIRM ================= */
confirmEditBtn.addEventListener("click", async () => {
    if (!currentEditingTodo) return;

    const { todo, titleEl, checkbox } = currentEditingTodo;
    const newText = editInput.value.trim();

    if (!newText || newText === todo.title) {
        editModal.hide();
        return;
    }

    titleEl.textContent = newText;
    toggleDoneUI(titleEl, checkbox.checked);

    const success = await updateTodo(todo.id, newText, checkbox.checked);

    if (!success) {
        titleEl.textContent = todo.title;
        toggleDoneUI(titleEl, checkbox.checked);
        alert("Update failed");
    } else {
        todo.title = newText;
    }

    editModal.hide();
    currentEditingTodo = null;
});

/* ================= DELETE CONFIRM ================= */
confirmDeleteBtn.addEventListener("click", async () => {
    const { id, element } = pendingDelete;
    if (!id) return;

    element.remove();
    todos = todos.filter(t => t.id !== id);
    deleteModal.hide();

    try {
        const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
        if (!res.ok) throw new Error();
    } catch {
        alert("Delete failed");
        loadTodos();
    } finally {
        pendingDelete = { id: null, element: null };
    }
});

/* ================= ADD CONFIRM ================= */
confirmAddBtn.addEventListener("click", async () => {
    const text = addInput.value.trim();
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

        // Եթե ֆիլտրն անցնում է → ավելացրու UI
        if (FILTERS[currentFilter](todo)) {
            list.appendChild(renderTodo(todo));
        }

        addInput.value = "";       // մաքրենք input-ը
        addModal.hide();           // փակ modal
        addModal.hide();           // փակ modal
    } catch {
        alert("Add failed");
    }

});

    