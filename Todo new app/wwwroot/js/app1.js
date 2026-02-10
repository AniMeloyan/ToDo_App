/* ================= CONFIG ================= */
const API_URL = "https://localhost:7023/api/todo";

/* ================= DOM ================= */
const input = document.getElementById("todoInput");
const list = document.getElementById("todoList");
const template = document.getElementById("todo-template");

const filterOptions = document.querySelectorAll(".filter-option");
const filterButtonLabel = document.getElementById("currentFilterLabel");

const deleteModal = new bootstrap.Modal(document.getElementById("deleteModal"));
const confirmDeleteBtn = document.getElementById("confirmDeleteBtn");

const editModal = new bootstrap.Modal(document.getElementById("editModal"));
const editInput = document.getElementById("editInput");
const confirmEditBtn = document.getElementById("confirmEditBtn");

/* ================= STATE ================= */
let todos = [];
let pendingDelete = { id: null, element: null };
let currentEditingTodo = null;
let currentFilter = "notdone";

const FILTERS = {
    all: () => true,
    done: t => t.isDone,
    notdone: t => !t.isDone
};


/* ================= FILTER ================= */
filterOptions.forEach(btn => {
    btn.addEventListener("click", () => {
        currentFilter = btn.dataset.filter;
        filterButtonLabel.textContent = btn.textContent;
        renderList();
    });
});

/* ================= INIT ================= */
input.addEventListener("keydown", e => {
    if (e.key === "Enter") addTodo();
});

window.addEventListener("DOMContentLoaded", loadTodos);
