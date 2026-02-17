// Load tasks from LocalStorage or start with an empty array
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Function to save tasks to LocalStorage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Function to add a new task
function addTask() {
    const textInput = document.getElementById('task-text').value;
    const listInput = document.getElementById('task-list').value || 'General';
    const dateInput = document.getElementById('task-date').value;
    const timeInput = document.getElementById('task-time').value;

    if (textInput.trim() === '') {
        alert('Please enter a task description.');
        return;
    }

    const newTask = {
        id: Date.now(), // Unique ID based on timestamp
        text: textInput,
        list: listInput,
        date: dateInput,
        time: timeInput,
        completed: false
    };

    tasks.push(newTask);
    saveTasks();
    renderTasks();

    // Clear main input
    document.getElementById('task-text').value = '';
}

// Function to toggle completion status
function toggleComplete(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return { ...task, completed: !task.completed };
        }
        return task;
    });
    saveTasks();
    renderTasks();
}

// Function to delete a task
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}

// Function to edit a task
function editTask(id) {
    const taskToEdit = tasks.find(task => task.id === id);
    const newText = prompt("Edit task description:", taskToEdit.text);
    
    if (newText !== null && newText.trim() !== '') {
        tasks = tasks.map(task => {
            if (task.id === id) {
                return { ...task, text: newText };
            }
            return task;
        });
        saveTasks();
        renderTasks();
    }
}

// Function to render tasks to the screen
function renderTasks() {
    const container = document.getElementById('task-container');
    container.innerHTML = ''; // Clear current tasks

    // Group tasks by their 'list' property
    const groupedTasks = tasks.reduce((acc, task) => {
        if (!acc[task.list]) acc[task.list] = [];
        acc[task.list].push(task);
        return acc;
    }, {});

    // Loop through each list category and render
    for (const [listName, listTasks] of Object.entries(groupedTasks)) {
        // Create List Header
        const listDiv = document.createElement('div');
        listDiv.className = 'list-group';
        listDiv.innerHTML = `<h2>${listName}</h2>`;

        // Create Task Items
        listTasks.forEach(task => {
            const taskDiv = document.createElement('div');
            taskDiv.className = `task-item ${task.completed ? 'completed' : ''}`;
            
            // Format Date/Time for display
            const dateTimeStr = [task.date, task.time].filter(Boolean).join(' at ');

            taskDiv.innerHTML = `
                <div class="task-details">
                    <span><strong>${task.text}</strong></span>
                    ${dateTimeStr ? `<div class="task-meta">🕒 Due: ${dateTimeStr}</div>` : ''}
                </div>
                <div class="task-actions">
                    <button class="btn-complete" onclick="toggleComplete(${task.id})">✔</button>
                    <button class="btn-edit" onclick="editTask(${task.id})">✏️</button>
                    <button class="btn-delete" onclick="deleteTask(${task.id})">🗑️</button>
                </div>
            `;
            listDiv.appendChild(taskDiv);
        });

        container.appendChild(listDiv);
    }
}

// Initial render when the page loads
renderTasks();