"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const taskInput = document.getElementById('taskName');
const dateInput = document.getElementById('dueDate');
const addBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
let tasks = [];
/* ===== Local Storage ===== */
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}
function loadTasks() {
    const data = localStorage.getItem('tasks');
    if (data) {
        tasks = JSON.parse(data);
    }
}
/* ===== Render Tasks ===== */
function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach((task) => {
        const li = document.createElement('li');
        const leftDiv = document.createElement('div');
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;
        checkbox.addEventListener('change', () => {
            task.completed = checkbox.checked;
            saveTasks();
            renderTasks();
        });
        const span = document.createElement('span');
        span.textContent = `${task.name} (${task.dueDate})`;
        if (task.completed) {
            span.classList.add('completed');
        }
        leftDiv.appendChild(checkbox);
        leftDiv.appendChild(span);
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.onclick = () => {
            tasks = tasks.filter((t) => t.id !== task.id);
            saveTasks();
            renderTasks();
        };
        li.appendChild(leftDiv);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}
/* ===== Add Task ===== */
addBtn.addEventListener('click', () => {
    const name = taskInput.value.trim();
    const dueDate = dateInput.value;
    if (!name || !dueDate) {
        alert('Please enter task and date');
        return;
    }
    const newTask = {
        id: Date.now(),
        name,
        dueDate,
        completed: false,
    };
    tasks.push(newTask);
    saveTasks();
    renderTasks();
    taskInput.value = '';
    dateInput.value = '';
});
/* ===== Init ===== */
loadTasks();
renderTasks();
//# sourceMappingURL=app.js.map