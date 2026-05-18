const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === "") {
        alert("Vui lòng nhập công việc!");
        return;
    }
    const li = document.createElement('li');
    li.innerHTML = `<span>${taskText}</span>`;
    taskList.appendChild(li);
    taskInput.value = "";
}
addBtn.addEventListener('click', addTask);