// Get elements from HTML
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');

// Array to store todos
let todos = [];

// Function to add a new todo
function addTodo() {
    const todoText = todoInput.value.trim();
    
    // Check if input is empty
    if (todoText === '') {
        alert('Please enter a todo!');
        return;
    }
    
    // Create a new todo object
    const todo = {
        id: Date.now(), // Unique ID using timestamp
        text: todoText,
        completed: false
    };
    
    // Add to todos array
    todos.push(todo);
    
    // Clear input field
    todoInput.value = '';
    
    // Update display
    displayTodos();
}

// Function to display all todos
function displayTodos() {
    // Clear the list
    todoList.innerHTML = '';
    
    // Loop through each todo and create HTML
    todos.forEach(todo => {
        const li = document.createElement('li');
        li.className = 'todo-item';
        
        if (todo.completed) {
            li.classList.add('completed');
        }
        
        li.innerHTML = `
            <span class="todo-text">${todo.text}</span>
            <button class="delete-btn">Delete</button>
        `;
        
        // Add click event to text (to mark as completed)
        li.querySelector('.todo-text').addEventListener('click', () => {
            toggleComplete(todo.id);
        });
        
        // Add click event to delete button
        li.querySelector('.delete-btn').addEventListener('click', () => {
            deleteTodo(todo.id);
        });
        
        todoList.appendChild(li);
    });
}

// Function to toggle todo completion
function toggleComplete(id) {
    todos = todos.map(todo => {
        if (todo.id === id) {
            return { ...todo, completed: !todo.completed };
        }
        return todo;
    });
    
    displayTodos();
}

// Function to delete a todo
function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    displayTodos();
}

// Event listeners
addBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});

// Display initial todos (empty at first)
displayTodos();
