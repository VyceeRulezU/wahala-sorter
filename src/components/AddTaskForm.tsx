import React, { useState } from 'react';
import { type Column, COLUMNS } from '../types';
import '../styles/add-form.css';

interface AddTaskFormProps {
  onAdd: (title: string, column: Column) => void;
}

const AddTaskForm: React.FC<AddTaskFormProps> = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [column, setColumn] = useState<Column>('now');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAdd(title.trim(), column);
      setTitle('');
    }
  };

  return (
    <form className="add-task-form" onSubmit={handleSubmit}>
      <div className="input-group">
        <label htmlFor="task-title">What's the wahala?</label>
        <input
          id="task-title"
          type="text"
          className="add-input"
          placeholder="Enter task description..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          autoComplete="off"
        />
      </div>
      <div className="select-group">
        <label htmlFor="task-column">Priority</label>
        <select
          id="task-column"
          className="column-select"
          value={column}
          onChange={(e) => setColumn(e.target.value as Column)}
        >
          {COLUMNS.map((col) => (
            <option key={col.id} value={col.id}>
              {col.label}
            </option>
          ))}
        </select>
      </div>
      <button type="submit" className="add-btn">
        ADD
      </button>
    </form>
  );
};

export default AddTaskForm;
