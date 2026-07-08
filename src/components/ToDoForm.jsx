import React, { useState } from 'react';

function ToDoForm({ onAddTodo }) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('1');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    
    onAddTodo(text, priority);
    setText('');
    setPriority('1');
  };

  return (
    <div className="card">
      <div className="card-header fw-bold">Add New Todo</div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label small fw-bold">I want to..</label>
            <textarea
              data-testid="create-todo-text"
              className="form-control"
              rows="3"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          </div>
          <div className="mb-3">
            <label className="form-label small fw-bold">How much of a priority is this?</label>
            <select
              data-testid="create-todo-priority"
              className="form-select"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="1">High Priority</option>
              <option value="2">Medium Priority</option>
              <option value="3">Low Priority</option>
            </select>
          </div>
          <button type="submit" data-testid="create-todo" className="btn btn-primary w-100 fw-bold">Add</button>
        </form>
      </div>
    </div>
  );
}

export default ToDoForm;