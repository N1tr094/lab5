import React, { useState, useEffect } from 'react';
import TaskList from './components/TaskList';
import AddTaskForm from './components/AddTaskForm';
import Filter from './components/Filter';

function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('tasks');
    if (saved) {
      try {
        setTasks(JSON.parse(saved));
      } catch (e) {
        console.warn('Ошибка при загрузке задач');
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (title) => {
    if (!title.trim()) return;
    setTasks(prev => [...prev, {
      id: Date.now(),
      title: title.trim(),
      completed: false,
      isEditing: false
    }]);
  };

  const toggleComplete = (id) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const startEditing = (id) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, isEditing: true } : task
      )
    );
  };

  const saveEdit = (id, newTitle) => {
    if (!newTitle.trim()) return;
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? { ...task, title: newTitle.trim(), isEditing: false }
          : task
      )
    );
  };

  const cancelEdit = (id) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, isEditing: false } : task
      )
    );
  };

  const [filters, setFilters] = useState({
    showCompleted: true,
    showIncomplete: true
  });

  const filteredTasks = tasks.filter(task => {
    if (filters.showCompleted && task.completed) return true;
    if (filters.showIncomplete && !task.completed) return true;
    return false;
  });

  return (
    <div className="container">
      <h1>📝 Список задач</h1>
      <AddTaskForm onAdd={addTask} />
      <Filter
        filters={filters}
        onFilterChange={(newFilters) => setFilters(newFilters)}
      />
      <TaskList
        tasks={filteredTasks}
        onToggleComplete={toggleComplete}
        onDelete={deleteTask}
        onEditStart={startEditing}
        onEditSave={saveEdit}
        onEditCancel={cancelEdit}
      />
    </div>
  );
}

export default App;