import React, { useState } from 'react';

export default function Task({
  task,
  onToggleComplete,
  onDelete,
  onEditStart,
  onEditSave,
  onEditCancel
}) {
  const [editTitle, setEditTitle] = useState(task.title);

  const handleEditSave = () => {
    onEditSave(task.id, editTitle);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleEditSave();
    } else if (e.key === 'Escape') {
      onEditCancel(task.id);
    }
  };

  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        className="task-checkbox"
        checked={task.completed}
        onChange={() => onToggleComplete(task.id)}
      />
      
      {task.isEditing ? (
        <>
          <input
            type="text"
            className="form-control"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            style={{ flex: 1, marginRight: '16px' }}
          />
          <div className="task-actions">
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={handleEditSave}
            >
              Сохранить
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onEditCancel(task.id)}
            >
              Отмена
            </button>
          </div>
        </>
      ) : (
        <>
          <span
            className={`task-text ${task.completed ? 'completed' : ''}`}
            onClick={() => onToggleComplete(task.id)}
            style={{ cursor: 'pointer' }}
          >
            {task.title}
          </span>
          <div className="task-actions">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onEditStart(task.id)}
            >
              Редактировать
            </button>
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={() => onDelete(task.id)}
            >
              Удалить
            </button>
          </div>
        </>
      )}
    </li>
  );
}