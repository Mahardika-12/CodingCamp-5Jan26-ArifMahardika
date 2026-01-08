const taskInput = document.getElementById('taskInput');
const dateInput = document.getElementById('dateInput');
const addBtn = document.getElementById('addBtn');
const todoListBody = document.getElementById('todoListBody');
const deleteAllBtn = document.getElementById('deleteAllBtn');
const filterSelect = document.getElementById('filterSelect');
const emptyMessage = document.getElementById('emptyMessage');

let todos = [];

addBtn.addEventListener('click', () => {
    const taskText = taskInput.value.trim();
    const taskDate = dateInput.value;

    if (taskText === '' || taskDate === '') {
        alert('Please fill in both Task and Date!');
        return;
    }

    const newTodo = {
        id: Date.now(), 
        text: taskText,
        date: taskDate,
        completed: false
    };

    todos.push(newTodo);
    renderTodos(); 
    
    taskInput.value = '';
    dateInput.value = '';
});

function renderTodos() {
    todoListBody.innerHTML = ''; 
    const filterValue = filterSelect.value;

    const filteredTodos = todos.filter(todo => {
        if (filterValue === 'completed') return todo.completed;
        if (filterValue === 'pending') return !todo.completed;
        return true; 
    });

    if (filteredTodos.length === 0) {
        todoListBody.appendChild(emptyMessage);
        emptyMessage.style.display = 'table-row';
    } else {
        emptyMessage.style.display = 'none'; 
        
        filteredTodos.forEach(todo => {
            const row = document.createElement('tr');

            row.innerHTML = `
                <td class="${todo.completed ? 'task-completed' : ''}">${todo.text}</td>
                <td>${todo.date}</td>
                <td class="${todo.completed ? 'status-completed' : 'status-pending'}">
                    ${todo.completed ? 'Completed' : 'Pending'}
                </td>
                <td>
                    <button class="btn-action-check" onclick="toggleStatus(${todo.id})">
                        ${todo.completed ? '↩' : '✓'}
                    </button>
                    <button class="btn-action-delete" onclick="deleteTodo(${todo.id})">
                        🗑
                    </button>
                </td>
            `;
            todoListBody.appendChild(row);
        });
    }
}

window.toggleStatus = (id) => {
    const todoIndex = todos.findIndex(t => t.id === id);
    if (todoIndex > -1) {
        todos[todoIndex].completed = !todos[todoIndex].completed;
        renderTodos();
    }
};

window.deleteTodo = (id) => {
    const confirmDelete = confirm("Are you sure you want to delete this task?");
    if (confirmDelete) {
        todos = todos.filter(t => t.id !== id);
        renderTodos();
    }
};

deleteAllBtn.addEventListener('click', () => {
    if (todos.length > 0) {
        if(confirm("Delete ALL tasks?")) {
            todos = [];
            renderTodos();
        }
    } else {
        alert("Nothing to delete!");
    }
});

filterSelect.addEventListener('change', renderTodos);