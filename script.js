let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
  const taskList = document.getElementById('taskList');
  taskList.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = task.completed ? 'completed' : '';
    li.innerHTML = `
      <span onclick="toggleTask(${index})">${task.text}</span>
      <div class="task-buttons">
        <button onclick="editTask(${index})"><i class="fa fa-pen"></i></button>
        <button onclick="deleteTask(${index})"><i class="fa fa-trash"></i></button>
      </div>
    `;
    taskList.appendChild(li);
  });
  updateProgress();
}

function addTask() {
  const input = document.getElementById('taskInput');
  const text = input.value.trim();
  if (text) {
    tasks.push({ text, completed: false });
    input.value = '';
    saveTasks();
    renderTasks();
  }
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

function editTask(index) {
  const newText = prompt("Edit task:", tasks[index].text);
  if (newText !== null && newText.trim() !== '') {
    tasks[index].text = newText.trim();
    saveTasks();
    renderTasks();
  }
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

function updateProgress() {
  const completedTasks = tasks.filter(task => task.completed).length;
  const totalTasks = tasks.length;
  const percent = totalTasks ? Math.round((completedTasks / totalTasks) * 100) : 0;

  document.getElementById('progressPercent').textContent = percent + '%';
  document.querySelector('.progress-circle').style.background = 
    `conic-gradient(#00ff99 ${percent}%, #555 ${percent}%)`;
}

renderTasks();



