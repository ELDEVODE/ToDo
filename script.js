// Theme toggle functionality
const themeToggle = document.getElementById("theme-toggle");
const wrapper = document.getElementById("wrapper");

// Check if there's a saved theme preference
const isDarkMode = localStorage.getItem("darkMode") === "true";
if (isDarkMode) {
  wrapper.classList.add("dark-mode");
}

// Toggle theme when button is clicked
themeToggle.addEventListener("click", () => {
  wrapper.classList.toggle("dark-mode");
  // Save theme preference
  localStorage.setItem("darkMode", wrapper.classList.contains("dark-mode"));
});

// Todo functionality
document.addEventListener('DOMContentLoaded', () => {
  const activitiesContainer = document.querySelector('.activities');
  const addTaskButton = document.querySelector('.add-task-btn');
  
  // Load todos from localStorage
  loadTodos();
  
  // Add event listener to the add task button
  addTaskButton.addEventListener('click', () => {
    const todoText = prompt('Enter new task:');
    if (todoText && todoText.trim() !== '') {
      addTodo(todoText.trim());
    }
  });
  
  // Event delegation for handling checkbox changes and delete button clicks
  activitiesContainer.addEventListener('click', (e) => {
    const todoItem = e.target.closest('.todo-item');
    
    // Handle delete button clicks
    if (e.target.classList.contains('delete-todo')) {
      if (todoItem) {
        deleteTodo(todoItem.dataset.id);
      }
      return;
    }
    
    // Handle checkbox clicks
    if (e.target.type === 'checkbox' && todoItem) {
      const todoId = todoItem.dataset.id;
      const isCompleted = e.target.checked;
      updateTodoStatus(todoId, isCompleted);
    }
  });
  
  // Function to add a new todo
  function addTodo(text) {
    const todos = getTodosFromStorage();
    const newTodo = {
      id: Date.now().toString(),
      text: text,
      completed: false
    };
    
    todos.push(newTodo);
    saveTodosToStorage(todos);
    createTodoElement(newTodo);
  }
  
  // Function to create a todo HTML element
  function createTodoElement(todo) {
    const todoItem = document.createElement('div');
    todoItem.classList.add('todo-item');
    todoItem.dataset.id = todo.id;
    
    if (todo.completed) {
      todoItem.classList.add('completed');
    }
    
    todoItem.innerHTML = `
      <input type="checkbox" id="task-${todo.id}" ${todo.completed ? 'checked' : ''} />
      <label for="task-${todo.id}">${todo.text}</label>
      <span class="material-icons delete-todo">cancel</span>
    `;
    
    activitiesContainer.appendChild(todoItem);
  }
  
  // Function to delete a todo
  function deleteTodo(id) {
    const todos = getTodosFromStorage();
    const updatedTodos = todos.filter(todo => todo.id !== id);
    saveTodosToStorage(updatedTodos);
    
    const todoElement = document.querySelector(`.todo-item[data-id="${id}"]`);
    if (todoElement) {
      todoElement.remove();
    }
  }
  
  // Function to update todo status (completed/active)
  function updateTodoStatus(id, isCompleted) {
    const todos = getTodosFromStorage();
    const todoIndex = todos.findIndex(todo => todo.id === id);
    
    if (todoIndex !== -1) {
      todos[todoIndex].completed = isCompleted;
      saveTodosToStorage(todos);
      
      const todoElement = document.querySelector(`.todo-item[data-id="${id}"]`);
      if (todoElement) {
        todoElement.classList.toggle('completed', isCompleted);
      }
    }
  }
  
  // Function to get todos from localStorage
  function getTodosFromStorage() {
    const todosJSON = localStorage.getItem('todos');
    return todosJSON ? JSON.parse(todosJSON) : [];
  }
  
  // Function to save todos to localStorage
  function saveTodosToStorage(todos) {
    localStorage.setItem('todos', JSON.stringify(todos));
  }
  
  // Function to load todos from localStorage and render them
  function loadTodos() {
    // Clear existing todos in the DOM
    activitiesContainer.innerHTML = '';
    
    // Get todos from localStorage
    const todos = getTodosFromStorage();
    
    // Create elements for each todo
    todos.forEach(todo => {
      createTodoElement(todo);
    });
  }
});

