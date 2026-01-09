import React from 'react';

export default function Filter({ filters, onFilterChange }) {
  const handleChange = (field) => {
    onFilterChange({
      ...filters,
      [field]: !filters[field]
    });
  };

  return (
    <div className="card">
      <h2>⚙️ Фильтры</h2>
      <div className="filter-section">
        <label className="filter-option">
          <input
            type="checkbox"
            checked={filters.showCompleted}
            onChange={() => handleChange('showCompleted')}
          />
          Показать выполненные
        </label>
        <label className="filter-option">
          <input
            type="checkbox"
            checked={filters.showIncomplete}
            onChange={() => handleChange('showIncomplete')}
          />
          Показать невыполненные
        </label>
      </div>
      <p style={{ fontSize: '14px', color: '#777', marginTop: '12px' }}>
        Подсказка: можно включить оба фильтра или только один.
      </p>
    </div>
  );
}