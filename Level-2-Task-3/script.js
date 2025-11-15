// Data Management
let tasks = [];
let filter = 'all';
let sort = 'date';

// Load tasks from localStorage on page load
window.addEventListener('load', () => {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
        renderTasks();
        updateStats();
    }
});

// Add Task
function addTask() {
    const input = document.getElementById('taskInput');
    const priority = document.getElementById('priority').value;
    const taskText = input.value.trim();

    if (taskText === '') {
        alert('Please enter a task');
        return;
    }

    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false,
        priority: priority,
        date: new Date().toLocaleDateString()
    };

    tasks.push(newTask);
    saveTasks();
    renderTasks();
    updateStats();

    input.value = '';
    input.focus();
}

// Delete Task
function deleteTask(id) {
    if (confirm('Are you sure you want to delete this task?')) {
        tasks = tasks.filter(task => task.id !== id);
        saveTasks();
        renderTasks();
        updateStats();
    }
}

// Toggle Task Complete
function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        saveTasks();
        renderTasks();
        updateStats();
    }
}

// Edit Task
function editTask(id) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    const newText = prompt('Edit task:', task.text);
    if (newText !== null && newText.trim() !== '') {
        task.text = newText.trim();
        saveTasks();
        renderTasks();
    }
}

// Filter Tasks
function filterTasks(type) {
    filter = type;
    
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    renderTasks();
}

// Sort Tasks
function sortTasks(type) {
    sort = type;
    
    // Update active button
    document.querySelectorAll('.sort-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    renderTasks();
}

// Get Filtered and Sorted Tasks
function getDisplayTasks() {
    let displayTasks = tasks;

    // Filter
    if (filter === 'active') {
        displayTasks = displayTasks.filter(t => !t.completed);
    } else if (filter === 'completed') {
        displayTasks = displayTasks.filter(t => t.completed);
    }

    // Sort
    if (sort === 'priority') {
        const priorityOrder = { high: 1, medium: 2, low: 3 };
        displayTasks.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
    } else if (sort === 'date') {
        displayTasks.sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    return displayTasks;
}

// Render Tasks
function renderTasks() {
    const container = document.getElementById('tasksContainer');
    const displayTasks = getDisplayTasks();

    if (displayTasks.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <p class="empty-icon">📭</p>
                <p class="empty-text">No tasks. ${filter !== 'all' ? 'Try changing the filter!' : 'Add one to get started!'}</p>
            </div>
        `;
        return;
    }

    container.innerHTML = displayTasks.map(task => `
        <div class="task-item ${task.completed ? 'completed' : ''} ${task.priority}-priority">
            <input 
                type="checkbox" 
                class="task-checkbox" 
                ${task.completed ? 'checked' : ''} 
                onchange="toggleTask(${task.id})"
            >
            <div class="task-text">
                <div class="task-title" ondblclick="editTask(${task.id})">
                    ${escapeHtml(task.text)}
                </div>
                <div class="task-meta">
                    <span class="priority-badge priority-${task.priority}">${task.priority}</span>
                    <span style="margin-left: 0.5rem;">📅 ${task.date}</span>
                </div>
            </div>
            <div class="task-actions">
                <button class="btn-edit" onclick="editTask(${task.id})" title="Edit">✏️</button>
                <button class="btn-delete" onclick="deleteTask(${task.id})" title="Delete">🗑️</button>
            </div>
        </div>
    `).join('');
}

// Update Statistics
function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const active = total - completed;

    document.getElementById('totalTasks').textContent = total;
    document.getElementById('activeTasks').textContent = active;
    document.getElementById('completedTasks').textContent = completed;

    // Update progress
    const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
    document.getElementById('progressFill').style.width = percentage + '%';
    document.getElementById('completionPercentage').textContent = percentage;
}

// Clear Completed Tasks
function clearCompleted() {
    if (tasks.filter(t => t.completed).length === 0) {
        alert('No completed tasks to clear');
        return;
    }

    if (confirm('Delete all completed tasks?')) {
        tasks = tasks.filter(t => !t.completed);
        saveTasks();
        renderTasks();
        updateStats();
    }
}

// Clear All Tasks
function clearAll() {
    if (tasks.length === 0) {
        alert('No tasks to clear');
        return;
    }

    if (confirm('Delete ALL tasks? This cannot be undone.')) {
        tasks = [];
        localStorage.removeItem('tasks');
        renderTasks();
        updateStats();
    }
}

// Save Tasks to localStorage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// Keyboard Support
document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    if (taskInput) {
        taskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                addTask();
            }
        });
    }
});
