/* ================= CONFIG ================= */
const API_URL = "https://localhost:7023/api/todo";

/* ================= DOM ================= */
//const input = document.getElementById("todoInput");
const list = document.getElementById("todoList");
const template = document.getElementById("todo-template");

const filterOptions = document.querySelectorAll(".filter-option");
const filterButtonLabel = document.getElementById("currentFilterLabel");

const deleteModal = new bootstrap.Modal(document.getElementById("deleteModal"));
const confirmDeleteBtn = document.getElementById("confirmDeleteBtn");

const editModal = new bootstrap.Modal(document.getElementById("editModal"));
const editInput = document.getElementById("editInput");
const confirmEditBtn = document.getElementById("confirmEditBtn");

const addModal = new bootstrap.Modal(document.getElementById("addModal"));
const addInput = document.getElementById("addInput");
const confirmAddBtn = document.getElementById("confirmAddBtn");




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
/*input.addEventListener("keydown", e => {
    if (e.key === "Enter") addTodo();
});*/

addInput.addEventListener("keydown", e => {
    if (e.key === "Enter") {
        confirmAddBtn.click();   // սեղմում ենք Add կոճակը
    }
});
   

window.addEventListener("DOMContentLoaded", loadTodos);
