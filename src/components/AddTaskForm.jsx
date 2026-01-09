import React, { useState } from 'react';

export default function AddTaskForm({ onAdd }) {
  const [title, setTitle] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(title);
    setTitle('');
  };

  return (
    <div className="card">
      <h2>➕ Добавить задачу</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="taskInput">Название задачи</label>
          <input
            type="text"
            id="taskInput"
            className="form-control"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Например: Купить кофе"
            required
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Добавить
        </button>
      </form>
    </div>
  );
}