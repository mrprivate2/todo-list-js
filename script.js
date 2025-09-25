document.addEventListener('DOMContentLoaded', function () {
    const todoInput = document.getElementById("todo-input");
    const todoList = document.getElementById("todo-list");
    const addTaskButton = document.getElementById("add-task-btn");

    // Load saved tasks or empty array
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    // Render saved tasks
    tasks.forEach(task => renderTask(task));

    // Add task
    addTaskButton.addEventListener("click", () => {
        const taskText = todoInput.value.trim();
        if (taskText === "") return;

        const newTask = {
            id: Date.now(),
            text: taskText,
            completed: false
        };

        tasks.push(newTask);
        saveTasks();
        renderTask(newTask);
        todoInput.value = ""; // clear input field
    });

    // Render a single task
    function renderTask(task) {
        const li = document.createElement("li");
        li.textContent = task.text;

        // If completed, strike it out
        if (task.completed) {
            li.classList.add("completed");
        }

        // Toggle completion on click
        li.addEventListener("click", () => {
            task.completed = !task.completed;
            saveTasks();
            li.classList.toggle("completed");
        });

        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "✖";
        deleteBtn.classList.add("delete-btn");
        deleteBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            tasks = tasks.filter(t => t.id !== task.id);
            saveTasks();
            li.remove();
        });

        li.appendChild(deleteBtn);
        todoList.appendChild(li);
    }

    // Save tasks to localStorage
    function saveTasks() {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }
});
