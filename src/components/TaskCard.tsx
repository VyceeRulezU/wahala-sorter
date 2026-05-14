import React from 'react';
import { type Task } from '../types';
import { formatTimestamp } from '../utils/time';
import '../styles/task-card.css';

interface TaskCardProps {
  task: Task;
  onDelete: (id: string) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onDelete }) => {
  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData('taskId', task.id);
    e.currentTarget.classList.add('dragging');
  };

  const handleDragEnd = (e: React.DragEvent) => {
    e.currentTarget.classList.remove('dragging');
  };

  return (
    <div
      className="task-card"
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      data-column={task.column}
    >
      <div className="task-header">
        <h3 className="task-title">{task.title}</h3>
        <button
          className="delete-btn"
          onClick={() => onDelete(task.id)}
          aria-label="Delete task"
        >
          ✕
        </button>
      </div>
      <div className="task-footer">
        <span className="column-badge">{task.column}</span>
        <span className="task-time">{formatTimestamp(task.createdAt)}</span>
      </div>
    </div>
  );
};

export default TaskCard;
