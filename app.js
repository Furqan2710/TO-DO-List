var list = document.getElementById("list");

function addTodo() {
  var todo = document.getElementById("todo");

  list.innerHTML += `
  <li> 
    <input type='text' value='${todo.value}' disabled class='js-input'/>
    <i class="fa-solid fa-trash btn-d" onclick="deleteTodo(event)"></i>
    <i class="fa-solid fa-pen btn-e" onclick="editTodo(event)"></i>
  </li>`;


  todo.value = "";
}

function addTodoEnter(event) {
  if (event.keyCode === 13) {
    addTodo();
  }
}

function deleteTodo(event) {
  event.target.parentNode.remove();
}

function editTodo(event) {
  var input = event.target.parentNode.childNodes[1];
  input.setAttribute("class", "focus-input");
  input.disabled = false;
  input.focus();
  event.target.innerHTML = "Update";
  event.target.setAttribute("onclick", "updateTodo(event)");
}

function updateTodo(event) {
  var input = event.target.parentNode.childNodes[1];
  input.setAttribute("class", "js-input");
  input.disabled = true;
  event.target.innerHTML = "Edit";
  event.target.setAttribute("onclick", "editTodo(event)");
}

function deleteAll() {
  list.innerHTML = "";
}