const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === "") return;

    const li = document.createElement('li');
    // Thêm nút xóa vào cấu trúc
    li.innerHTML = `
        <span>${taskText}</span>
        <button class="delete-btn" style="background:#dc3545; color:white; border:none; padding:2px 6px; cursor:pointer;">X</button>
    `;

    // Thêm sự kiện xóa khi bấm nút X
    li.querySelector('.delete-btn').addEventListener('click', function() {
        li.remove();
    });

    taskList.appendChild(li);
    taskInput.value = "";
}
addBtn.addEventListener('click', addTask);