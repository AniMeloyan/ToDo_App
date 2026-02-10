
/* ================= HANDLERS ================= */
async function handleToggleDone(todo, li, titleEl, checkbox) {
    const oldValue = !checkbox.checked;
    toggleDoneUI(titleEl, checkbox.checked);

    const success = await updateTodo(todo.id, titleEl.textContent, checkbox.checked);

    if (!success) {
        checkbox.checked = oldValue;
        toggleDoneUI(titleEl, oldValue);
        return alert("Update failed");
    }

    todo.isDone = checkbox.checked;

    if (!FILTERS[currentFilter](todo)) {
        li.remove();
    }
}

/* ================= EDIT ================= */
function handleEdit(todo, titleEl, checkbox) {
    currentEditingTodo = { todo, titleEl, checkbox };
    editInput.value = todo.title;

    editModal.show();
    setModalFocus(editModal, editInput);
}

/* ================= DELETE ================= */
function handleDelete(id, li) {
    pendingDelete = { id, element: li };
    deleteModal.show();

    setModalFocus(deleteModal, confirmDeleteBtn);
}