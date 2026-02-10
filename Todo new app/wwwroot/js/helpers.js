/* ================= HELPERS ================= */
function toggleDoneUI(titleEl, isDone) {
    titleEl.style.textDecoration = isDone ? "line-through" : "none";
    titleEl.style.color = isDone ? "gray" : "black";
}

async function updateTodo(id, title, isDone) {
    try {
        const res = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ Title: title, IsDone: isDone })
        });
        return res.ok;
    } catch {
        return false;
    }
}
/* ================= MODAL FOCUS HELPER ================= */
function setModalFocus(modalInstance, focusElement) {
    const onShown = () => {
        focusElement.focus();
        if (focusElement.select) focusElement.select(); // եթե input է, ընտրել տեքստը
        modalInstance._element.removeEventListener('shown.bs.modal', onShown);
    };
    modalInstance._element.addEventListener('shown.bs.modal', onShown);
}
