import React, { useState } from 'react';

function ToDoItem({ todo, onDelete, onToggleComplete, onToggleEdit, onUpdate }) {
  const [editText, setEditText] = useState(todo.text);
  const [editPriority, setEditPriority] = useState(todo.priority);

  const getPriorityClass = (level) => {
    if (level == 1) return 'priority-high list-group-item-danger';
    if (level == 2) return 'priority-medium list-group-item-warning';
    return 'priority-low list-group-item-success';
  };

  const handleSave = () => {
    onUpdate(todo.id, editText, editPriority);
  };

  // Editing Layout
  if (todo.editEnabled) {
    return (
      <li 
        data-testid="todo-item" 
        className={`list-group-item ${getPriorityClass(todo.priority)}`}
      >
        <div className="mb-2">
          <label className="form-label small fw-bold">Description</label>
          <textarea
            data-testid="update-todo-text"
            className="form-control"
            rows="2"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
          />
        </div>
        <div className="row g-2 align-items-end">
          <div className="col-sm-6">
            <label className="form-label small fw-bold">Priority</label>
            <select
              data-testid="update-todo-priority"
              className="form-select"
              value={editPriority}
              onChange={(e) => setEditPriority(e.target.value)}
            >
              <option value="1">High Priority</option>
              <option value="2">Medium Priority</option>
              <option value="3">Low Priority</option>
            </select>
          </div>
          <div className="col-sm-6 text-end">
            <button
              data-testid="update-todo"
              className="btn btn-success fw-bold w-100"
              onClick={handleSave}
            >
              Save
            </button>
          </div>
        </div>
      </li>
    );
  }

  // Standard Display Layout
  return (
    <li 
      data-testid="todo-item"
      className={`list-group-item d-flex align-items-center justify-content-between ${getPriorityClass(todo.priority)}`}
    >
      <div className="d-flex align-items-center gap-3">
        <input
          type="checkbox"
          className="form-check-input my-0"
          checked={todo.isCompleted}
          onChange={() => onToggleComplete(todo.id)}
        />
        <span className={todo.isCompleted ? 'text-decoration-line-through text-muted' : 'fw-bold'}>
          {todo.text}
        </span>
      </div>
      <div className="d-flex gap-3">
        <button
          data-testid="edit-todo"
          className="btn btn-link btn-sm text-primary p-0 fw-bold text-decoration-none"
          onClick={() => onToggleEdit(todo.id)}
        >
          Edit
        </button>
        <button
          data-testid="delete-todo"
          className="btn btn-link btn-sm text-danger p-0 fw-bold text-decoration-none"
          onClick={() => onDelete(todo.id)}
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default ToDoItem;