import React, { useState } from 'react';
import ToDoForm from './components/ToDoForm.jsx';
import ToDoList from './components/ToDoList.jsx';

function App() {
  const [todos, setTodos] = useState([]);

  const handleAddTodo = (text, priority) => {
    const newTodo = {
      id: Date.now(),
      text,
      priority,
      isCompleted: false,
      editEnabled: false
    };
    setTodos([...todos, newTodo]);
  };

  const handleDelete = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const handleToggleComplete = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
    ));
  };

  const handleToggleEdit = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, editEnabled: !todo.editEnabled } : todo
    ));
  };

  const handleUpdateTodo = (id, updatedText, updatedPriority) => {
    setTodos(todos.map(todo => 
      todo.id === id 
        ? { ...todo, text: updatedText, priority: updatedPriority, editEnabled: false } 
        : todo
    ));
  };

  return (
    <div className="container my-5">
      <header className="mb-4 border-bottom pb-2">
        <h1 className="fw-bold tracking-tight">Very Simple Todo App</h1>
        <p className="text-muted">Track all of the things.</p>
      </header>

      {/* Two-Column Layout Container */}
      <div className="row g-4">
        {/* Left Column: Form Controls (4 units wide) */}
        <div className="col-lg-4 col-md-5">
          <ToDoForm onAddTodo={handleAddTodo} />
        </div>
        
        {/* Right Column: Todo Viewer (8 units wide) */}
        <div className="col-lg-8 col-md-7">
          <ToDoList 
            todos={todos} 
            onDelete={handleDelete}
            onToggleComplete={handleToggleComplete}
            onToggleEdit={handleToggleEdit}
            onUpdate={handleUpdateTodo}
          />
        </div>
      </div>
    </div>
  );
}

export default App;