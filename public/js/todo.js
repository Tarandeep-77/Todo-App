document.addEventListener("DOMContentLoaded", () => {
    const name = localStorage.getItem("currentUserName");
    const email = localStorage.getItem("currentUserEmail");

    if (name) {
        document.getElementById("welcome").textContent = "Welcome, " + name;
    }

    const addTaskBtn = document.getElementById("addTaskBtn");
    const taskInput = document.getElementById("taskInput");
    const taskList = document.getElementById("taskList");

    const taskImage = document.getElementById("imgInput");
    let tasks = [];

    // Load tasks from server for this user
    fetch("/getTasks", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email })
        })
        .then(res => res.json())
        .then(data => {
            tasks = data || [];
            renderTasks();
        });

    addTaskBtn.addEventListener("click", () => {
        const taskText = taskInput.value.trim();
        const imageFile = taskImage.files[0];
        const ext = imageFile.name.substring(imageFile.name.lastIndexOf('.'));
        if (taskText !== "" && imageFile) {
            const newTask = {
                id: Date.now().toString(),
                text: taskText,
                completed: false,
                extension: ext
            };

            tasks.push(newTask);
            renderTask(newTask);
            taskInput.value = "";

            const formData = new FormData();
            formData.append("uploading", imageFile);
            formData.append("id", newTask.id);

            fetch("/uploadImage", {
                method: "POST",
                body: formData
            });
            // Save to server
            fetch("/saveTasks", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, tasks })
            });
        }
    });

    function renderTasks() {
        taskList.innerHTML = "";
        tasks.forEach(renderTask);
    }

    function renderTask(task) {
        const taskItem = document.createElement("div");
        taskItem.className = "task-item";
        taskItem.setAttribute("data-id", task.id);

        const taskText = document.createElement("span");
        taskText.textContent = task.text;
        taskText.className = "task-text";
        if (task.completed) taskText.classList.add("completed");

        // Add task image
        const taskImg = document.createElement("img");
        taskImg.src = `/uploads/${task.id}${task.extension}`;
        console.log("Image path:", `/uploads/${task.id}${task.extension}`);

        taskImg.alt = "Task image";
        taskImg.className = "task-img";

        const taskControls = document.createElement("div");
        taskControls.className = "task-controls";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.classList.add("checkbox");
        checkbox.addEventListener("change", () => {
            task.completed = checkbox.checked;
            if (checkbox.checked) {
                taskText.classList.add("completed");
            } else {
                taskText.classList.remove("completed");
            }
            // Save updated tasks
            fetch("/toggleTasks", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, id: task.id })
            });
        });

        const deleteButton = document.createElement("button");
        deleteButton.innerHTML = '<i class="fa-solid fa-xmark"></i>';
        deleteButton.classList.add("delete-btn");
        deleteButton.addEventListener("click", () => {
            tasks = tasks.filter(t => t.id !== task.id);
            taskItem.remove();
            // Save updated tasks
            fetch("/deleteTasks", {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, id: task.id })
            });
        });


        const editButton = document.createElement("button");
        editButton.innerHTML = '<i class="fa-solid fa-pen"></i>';
        editButton.classList.add("edit-btn");
        editButton.addEventListener("click", () => {
            const newText = prompt("Edit Task:", task.text);
            if (newText && newText.trim() !== "") {
                task.text = newText.trim();
                taskText.textContent = task.text;
                fetch("/editTasks", {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ email, id: task.id, newText })
                });
            }
        });

        taskControls.append(checkbox, editButton, deleteButton);
        taskItem.append(taskImg, taskText, taskControls);
        taskList.appendChild(taskItem);
    }
});
