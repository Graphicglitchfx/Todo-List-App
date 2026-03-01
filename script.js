// From todo.js logic above – paste here or <script src="todo.js"></script> in HTML

document.addEventListener('DOMContentLoaded', () => {
  loadTodos();
  renderTodos();

  const form = document.getElementById('todo-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const task = document.getElementById('task').value.trim();
    const priority = document.getElementById('priority').value;
    const due = document.getElementById('due').value;

    addTodo(task, priority, due);
    renderTodos();
    form.reset();
  });

  document.getElementById('clear-all').addEventListener('click', () => {
    if (confirm('Clear all todos?')) {
      todos = [];
      saveTodos();
      renderTodos();
    }
  });
});

// Render function (updates UI from array)
function renderTodos() {
  const list = document.getElementById('todo-list');
  list.innerHTML = '';  // Clear existing

  todos.forEach((todo, index) => {
    const li = document.createElement('li');
    li.classList.add(`priority-${todo.priority}`);
    if (todo.done) li.classList.add('done');
    
    li.innerHTML = `
      <span>${todo.task} ${todo.due ? `(Due: ${todo.due})` : ''}</span>
      <div>
        <button onclick="toggleDone(${index}); renderTodos();">Toggle Done</button>
        <button onclick="removeTodo(${index}); renderTodos();">Remove</button>
      </div>
    `;
    list.appendChild(li);
  });
}