
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Load saved tasks
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Display tasks
function displayTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = task.text;

        if (task.completed) {
            span.classList.add("completed");
        }

        // Toggle completed status
        span.addEventListener("click", function() {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
        });

        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("deleteBtn");

        deleteBtn.addEventListener("click", function() {
            tasks.splice(index, 1);
            saveTasks();
        });

        li.appendChild(span);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);
    });
}

// Add a new task
function addTask() {
    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: text,
        completed: false
    });

    taskInput.value = "";
    saveTasks();
}

// Save tasks in LocalStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
}

// Button event
addBtn.addEventListener("click", addTask);

// Enter key event
taskInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});
.stats {
    display: flex;
    gap: 10px;
    margin: 25px 0;
}

.stat-box {
    flex: 1;
    text-align: center;
    background: #eef2ff;
    padding: 12px 5px;
    border-radius: 10px;
}

.stat-box h2 {
    color: #4338ca;
}

.stat-box p {
    color: #666;
}

.subtitle {
    color: #777;
}

.task-date {
    display: block;
    font-size: 11px;
    color: #888;
    margin-top: 5px;
}

.task-info {
    flex: 1;
}

.footer {
    text-align: center;
    color: #888;
    font-size: 12px;
    margin-top: 30px;
}
// Show saved tasks when page loads
displayTasks();
