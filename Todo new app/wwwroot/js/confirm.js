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
