import React from 'react';
import ToDoItem from './ToDoItem.jsx';

function ToDoList({ todos, onDelete, onToggleComplete, onToggleEdit, onUpdate }) {
  return (
    <div className="card">
      <div className="card-header fw-bold">View Todos</div>
      <div className="card-body p-0">
        {todos.length === 0 ? (
          <div className="alert alert-success m-3 text-center">
            <p className="mb-0 fw-bold">Welcome to Very Simple Todo App!</p>
            <small>Get started by adding a new todo on the left.</small>
          </div>
        ) : (
          <ul className="list-group list-group-flush">
            {todos.map(todo => (
              <ToDoItem
                key={todo.id}
                todo={todo}
                onDelete={onDelete}
                onToggleComplete={onToggleComplete}
                onToggleEdit={onToggleEdit}
                onUpdate={onUpdate}
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default ToDoList;