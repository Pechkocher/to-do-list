const todoForm = document.querySelector('form');
const todoInput = document.getElementById('todo-input');
const todoListUL = document.getElementById('todo-list');

let allTodos = getTodos();
updateTodoList();

todoForm.addEventListener('submit', function (e) {
    e.preventDefault();
    addTodo();
})

function addTodo()
{
    const todoText = todoInput.value.trim();
    if (todoText.length > 0)
    {
        const todoObject = {
            text: todoText,
            completed: false
        }
        allTodos.push(todoObject);
        updateTodoList();
        saveTodos();
        todoInput.value = "";
    }

    console.log(allTodos);
}

function updateTodoList()
{
    todoListUL.innerHTML = "";
    allTodos.forEach((todo,todoIndex)=>{
        todoItem = createTodoItem(todo, todoIndex);
        todoListUL.append(todoItem);
    })
}

function handleDragStart(e) {
    e.dataTransfer.setData('text/plain', e.target.dataset.index);
}

function handleDragOver(e) {
    e.preventDefault();
}

function handleDrop(e) {
    e.preventDefault();
    const draggedIndex = e.dataTransfer.getData('text/plain');
    const targetIndex = e.target.closest('li').dataset.index;

    if (draggedIndex !== targetIndex) {
        const draggedItem = allTodos.splice(draggedIndex, 1)[0];
        allTodos.splice(targetIndex, 0, draggedItem);
        saveTodos();
        updateTodoList();
    }
}

function addDragAndDropHandlers(todoLI, todoIndex) {
    todoLI.setAttribute('data-index', todoIndex);
    todoLI.addEventListener('dragstart', handleDragStart);
    todoLI.addEventListener('dragover', handleDragOver);
    todoLI.addEventListener('drop', handleDrop);
}

function createTodoItem(todo, todoIndex)
{
    const todoID = "todo-" + todoIndex;
    const todoLI = document.createElement("li");
    const todoText = todo.text;
    todoLI.className = "todo";
    todoLI.setAttribute('draggable', 'true');
    todoLI.innerHTML = `
           <input type="checkbox" id="${todoID}">
               <label class="custom-checkbox" for="${todoID}">
                   <svg fill="transparent" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px"><path d="m424-296 282-282-56-56-226 226-114-114-56 56 170 170Zm56 216q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z"/></svg>
               </label>
               
               <label for="${todoID}" class="todo-text">
                   ${todoText}
               </label>
               
               <button class="delete-button">
                   <svg fill="var(--secondary-color)" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg>
               </button>
    `
    const deleteButton = todoLI.querySelector(".delete-button");
    deleteButton.addEventListener('click', ()=>{
        deleteTodoItem(todoIndex);
    })
    const checkbox = todoLI.querySelector("input");
    checkbox.addEventListener('change', ()=>{
        allTodos[todoIndex].completed = checkbox.checked;
        saveTodos();
    })
    checkbox.checked = todo.completed;

    addDragAndDropHandlers(todoLI,todoIndex);

    return todoLI;
}

function deleteTodoItem(todoIndex)
{
    allTodos = allTodos.filter((_,i)=>i !== todoIndex);
    saveTodos();
    updateTodoList();
}

function saveTodos()
{
    const todosJSON = JSON.stringify(allTodos);
    localStorage.setItem("todos",todosJSON)
}

function getTodos()
{
    const todos = localStorage.getItem("todos") || "[]";
    return JSON.parse(todos);
}

