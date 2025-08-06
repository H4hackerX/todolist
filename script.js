const todoList = [];

function addTodo() {
  const input = document.querySelector('.todo-input');
  const todoValue = input.value.trim();
  todoList.push(todoValue);
  input.value = '';
  displayTodo();
}

function deleteTodo(index) {
  todoList.splice(index, 1); 
  displayTodo(); 
}

function displayTodo() {
  let todoListHTML = '';

  for (let i = 0; i < todoList.length; i++) {
    const todoItem = todoList[i];

    todoListHTML += `
      <p>
        ${todoItem}
        <button color: red; onclick="deleteTodo(${i})">Delete</button>
      </p>
    `;
  }

  document.querySelector('.todo-list').innerHTML = todoListHTML;
}

displayTodo();
