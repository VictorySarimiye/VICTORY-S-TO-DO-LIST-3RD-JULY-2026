const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const message = document.getElementById("message");

// Load saved tasks or start with an empty array
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Display saved tasks when the page loads
renderTasks();

// Add task when button is clicked
addBtn.addEventListener("click", addTask);

// Add task when Enter key is pressed
taskInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// Function to add a task
function addTask() {

    const text = taskInput.value.trim();

    // Reject empty task
    if (text === "") {
        message.textContent = "Please enter a task!";
        return;
    }

    // Clear message
    message.textContent = "";

    // Create task object
    tasks.push({
        text: text,
        completed: false
    });

    // Save tasks
    saveTasks();

    // Clear input
    taskInput.value = "";

    // Display tasks
    renderTasks();
}

// Display all tasks
function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <input
                type="checkbox"
                ${task.completed ? "checked" : ""}
                onchange="toggleTask(${index})">

            <span>${task.text}</span>

            <button
                class="editBtn"
                onclick="editTask(${index})">

                <i class="fa-solid fa-pen"></i>

            </button>

            <button
                class="deleteBtn"
                onclick="deleteTask(${index})">

                <i class="fa-solid fa-trash"></i>

            </button>
        `;

        taskList.appendChild(li);

    });

}

// Mark complete / uncomplete
function toggleTask(index) {

    tasks[index].completed = !tasks[index].completed;

    saveTasks();

    renderTasks();

}

// Delete task
function deleteTask(index) {

    tasks.splice(index, 1);

    saveTasks();

    renderTasks();

}

// Edit task
function editTask(index) {

    let newTask = prompt("Edit your task:", tasks[index].text);

    if (newTask === null) {
        return;
    }

    newTask = newTask.trim();

    if (newTask === "") {
        alert("Task cannot be empty.");
        return;
    }

    tasks[index].text = newTask;

    saveTasks();

    renderTasks();

}

// Save to Local Storage
function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}