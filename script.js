

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");
const taskCount = document.getElementById("taskCount");
const filterButtons = document.querySelectorAll(".filter-btn");


let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";


function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


function displayTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {
        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    filteredTasks.forEach(task => {

        const li = document.createElement("li");
        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }

        li.dataset.id = task.id;

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.className = "complete-checkbox";
        checkbox.setAttribute("aria-label", "Mark task completed");

        const taskText = document.createElement("span");
        taskText.textContent = task.text;

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.dataset.action = "edit";

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.dataset.action = "delete";

        li.appendChild(checkbox);
        li.appendChild(taskText);
        li.appendChild(editButton);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });

    emptyMessage.style.display =
        filteredTasks.length === 0 ? "block" : "none";

    const remainingTasks = tasks.filter(
        task => !task.completed
    ).length;

    taskCount.textContent =
        `${remainingTasks} tasks remaining`;
}

// Add Task
function addTask() {
    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    const newTask = {
        id: Date.now().toString(),
        text: text,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    displayTasks();

    taskInput.value = "";
    taskInput.focus();
}


addTaskBtn.addEventListener("click", addTask);


taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});


taskList.addEventListener("click", function(event) {

    const li = event.target.closest(".task-item");

    if (!li) return;

    const taskId = li.dataset.id;

    
    if (event.target.dataset.action === "delete") {

        tasks = tasks.filter(task => task.id !== taskId);

        saveTasks();
        displayTasks();
    }

    
    if (event.target.dataset.action === "edit") {

        const task = tasks.find(task => task.id === taskId);

        const updatedText = prompt("Edit your task:", task.text);

        if (updatedText === null) return;

        if (updatedText.trim() === "") {
            alert("Task cannot be empty!");
            return;
        }

        task.text = updatedText.trim();

        saveTasks();
        displayTasks();
    }
});


taskList.addEventListener("change", function(event) {

    if (event.target.classList.contains("complete-checkbox")) {

        const li = event.target.closest(".task-item");
        const taskId = li.dataset.id;

        const task = tasks.find(task => task.id === taskId);

        task.completed = event.target.checked;

        saveTasks();
        displayTasks();
    }
});


filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        currentFilter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        displayTasks();
    });
});


displayTasks();
