console.log("Front JS working");

function listItemTemplate(item) {
    return `            
                <!-- To-do items will be rendered here -->
                <li class="todo-item">
                    <div style="display: flex; margin: 0">
                        <button
                            class="action-btn toggle-complete-btn completed-btn"
                            aria-label="Toggle completion"
                            data-id="${item._id}"
                        >
                            ${item.completed ? "✅" : "⬜"}
                        </button>
                        <p class="todo-item.completed">${item.reja}</p>
                    </div>

                    <div style="display: flex">
                        <button
                            data-id="${item._id}"
                            class="action-btn edit-btn edit-me"
                            aria-label="Edit task"
                        >
                            ✏️
                        </button>
                        <button
                            data-id="${item._id}"
                            class="action-btn delete-btn delete-me"
                            aria-label="Delete task"
                        >
                            🗑️
                        </button>
                    </div>
                </li>
        `;
}

form = document.querySelector(".form-class");
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const newTaskInput = document.getElementById("newTaskInput");
    if (newTaskInput.value.trim()) {
        axios
            .post("/create-plan", { plan: newTaskInput.value })
            .then((response) => {
                const todoList = document.getElementById("todoList");
                todoList.insertAdjacentHTML(
                    "beforeend",
                    listItemTemplate(response.data)
                );
                newTaskInput.value = "";
                newTaskInput.focus();
            })
            .catch((err) => {
                alert("Something went wrong. Please try again!");
            });
    } else alert("Plan must not be empty!");
});
document.addEventListener("click", (e) => {
    if (e.target.classList.contains("edit-me")) {
        const reja =
            e.target.parentElement.parentElement.querySelector(
                "div p"
            ).innerHTML;
        const completed =
            e.target.parentElement.parentElement.querySelector(
                "div button"
            ).innerHTML;
        const newData = prompt("O'zgarishni kiriting", reja);
        if (newData) {
            axios
                .post("/edit-plan", {
                    id: e.target.getAttribute("data-id"),
                    newData: newData,
                    newCompleted: completed.trim() == "⬜" ? false : true,
                })
                .then((response) => {
                    e.target.parentElement.parentElement.querySelector(
                        "div p"
                    ).innerHTML = newData;
                })
                .catch((err) => {
                    alert("Something went wrong. Please try again!");
                });
        }
    }
    if (e.target.classList.contains("delete-me")) {
        if (confirm("Are you sure to delete this?")) {
            const dataId = e.target.getAttribute("data-id");
            console.log(e.target.parentElement.parentElement);
            axios
                .post("/delete-plan", { id: dataId })
                .then((response) => {
                    e.target.parentElement.parentElement.remove();
                    const newTaskInput =
                        document.getElementById("newTaskInput");
                    newTaskInput.focus();
                })
                .catch((err) => {
                    alert("Something went wrong. Please try again!");
                });
        }
    }

    if (e.target.classList.contains("completed-btn")) {
        const completed =
            e.target.parentElement.parentElement.querySelector(
                "div button"
            ).innerHTML;
        const new_completed = completed.trim() == "⬜" ? true : false;

        axios
            .post("/edit-plan", {
                id: e.target.getAttribute("data-id"),

                newCompleted: new_completed,
            })
            .then((response) => {
                e.target.parentElement.parentElement.querySelector(
                    "div button"
                ).innerHTML = new_completed ? "✅" : "⬜";
            })
            .catch((err) => {
                alert("Something went wrong. Please try again!");
            });
    }
});

const deleteAllBtn = document.querySelector(".delete-all");
deleteAllBtn.addEventListener("click", () => {
    if (confirm("Are you sure to delete all plans?")) {
        axios
            .post("/delete-all", { delete_all: true })
            .then((response) => {
                alert(response.data.state);
                document.getElementById("todoList").innerHTML = "";
            })
            .catch((err) => {
                alert("Something went wrong. Please try again!");
            });
    }
});
