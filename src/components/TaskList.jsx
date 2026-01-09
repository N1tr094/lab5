import React from 'react';
import Task from './Task';

export default function TaskList({
  tasks,
  onToggleComplete,
  onDelete,
  onEditStart,
  onEditSave,
  onEditCancel
}) {
  return (
    <div className="card">
      <h2>📋 Список задач</h2>
      {tasks.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#777', marginTop: '20px' }}>
          Нет задач. Добавьте первую!
        </p>
      ) : (
        <ul className="task-list">
          {tasks.map(task => (
            <Task
              key={task.id}
              task={task}
              onToggleComplete={onToggleComplete}
              onDelete={onDelete}
              onEditStart={onEditStart}
              onEditSave={onEditSave}
              onEditCancel={onEditCancel}
            />
          ))}
        </ul>
      )}
    </div>
  );
}