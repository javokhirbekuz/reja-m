document.body.addEventListener("dblclick", function (event) {
    event.preventDefault();
});

document.addEventListener("focusin", function (e) {
    if (e.target.tagName === "INPUT" && e.target.type !== "text") {
        setTimeout(() => e.target.blur(), 100);
    }
});

const APP_STORAGE_KEY = "todo_list_app_data";
window.APP_STORAGE_KEY = APP_STORAGE_KEY;

let todos = [];
let editingTaskId = null;

const newTaskInput = document.getElementById("newTaskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const todoList = document.getElementById("todoList");

const editModalOverlay = document.getElementById("editModalOverlay");
const editTaskInput = document.getElementById("editTaskInput");
const saveEditBtn = document.getElementById("saveEditBtn");
const cancelEditBtn = document.getElementById("cancelEditBtn");

function saveData() {
    localStorage.setItem(APP_STORAGE_KEY, JSON.stringify(todos));
}

function loadData() {
    const savedTodos = localStorage.getItem(APP_STORAGE_KEY);
    if (savedTodos) {
        todos = JSON.parse(savedTodos);
    }
    renderTodos();
}

function renderTodos() {
    todoList.innerHTML = "";

    if (todos.length === 0) {
        const emptyMessage = document.createElement("li");
        emptyMessage.className = "todo-item";
        emptyMessage.innerHTML = `<span class="todo-item-text" style="text-align: center; font-style: italic; color: #777;">No tasks yet! Add one above.</span>`;
        todoList.appendChild(emptyMessage);
        return;
    }

    todos.forEach((todo) => {
        const listItem = document.createElement("li");
        listItem.className = `todo-item ${todo.completed ? "completed" : ""}`;
        listItem.dataset.id = todo.id;

        listItem.innerHTML = `
                    <button class="action-btn toggle-complete-btn" aria-label="Toggle completion">${
                        todo.completed ? "✅" : "⬜"
                    }</button>
                    <span class="todo-item-text">${todo.text}</span>
                    <button class="action-btn edit-btn" aria-label="Edit task">✏️</button>
                    <button class="action-btn delete-btn" aria-label="Delete task">🗑️</button>
                `;

        listItem
            .querySelector(".toggle-complete-btn")
            .addEventListener("click", () => toggleComplete(todo.id));
        listItem
            .querySelector(".edit-btn")
            .addEventListener("click", () => openEditModal(todo.id, todo.text));
        listItem
            .querySelector(".delete-btn")
            .addEventListener("click", () => deleteTodo(todo.id));

        todoList.appendChild(listItem);
    });
}

function addTodo() {
    const taskText = newTaskInput.value.trim();
    if (taskText === "") {
        alert("Task cannot be empty!");
        return;
    }

    const newTodo = {
        id: Date.now(),
        text: taskText,
        completed: false,
    };

    todos.push(newTodo);
    newTaskInput.value = "";
    saveData();
    renderTodos();
}

function toggleComplete(id) {
    todos = todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    saveData();
    renderTodos();
}

function deleteTodo(id) {
    if (confirm("Are you sure you want to delete this task?")) {
        todos = todos.filter((todo) => todo.id !== id);
        saveData();
        renderTodos();
    }
}

function openEditModal(id, text) {
    editingTaskId = id;
    editTaskInput.value = text;
    editModalOverlay.classList.add("active");
    editTaskInput.focus();
}

function closeEditModal() {
    editModalOverlay.classList.remove("active");
    editingTaskId = null;
    editTaskInput.value = "";
    document.activeElement.blur();
}

function saveEditedTodo() {
    const newText = editTaskInput.value.trim();
    if (newText === "") {
        alert("Task cannot be empty!");
        return;
    }

    todos = todos.map((todo) =>
        todo.id === editingTaskId ? { ...todo, text: newText } : todo
    );

    saveData();
    renderTodos();
    closeEditModal();
}

addTaskBtn.addEventListener("click", addTodo);
newTaskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        addTodo();
    }
});

saveEditBtn.addEventListener("click", saveEditedTodo);
cancelEditBtn.addEventListener("click", closeEditModal);
editModalOverlay.addEventListener("click", (e) => {
    if (e.target === editModalOverlay) {
        closeEditModal();
    }
});
editTaskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        saveEditedTodo();
    }
});

window.addEventListener("load", loadData);
