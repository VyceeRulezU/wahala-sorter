import React, { useState } from 'react';
import { type Column as ColumnType, type Task } from '../types';
import TaskCard from './TaskCard';

interface ColumnProps {
  id: ColumnType;
  title: string;
  tasks: Task[];
  onDeleteTask: (id: string) => void;
  onMoveTask: (id: string, targetColumn: ColumnType) => void;
}

const Column: React.FC<ColumnProps> = ({ id, title, tasks, onDeleteTask, onMoveTask }) => {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const taskId = e.dataTransfer.getData('taskId');
    if (taskId) {
      onMoveTask(taskId, id);
    }
  };

  return (
    <div
      className={`column ${isDragOver ? 'drag-over' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="column-header">
        <h2 className="column-title">{title}</h2>
        <span className="column-count">{tasks.length}</span>
      </div>
      <div className="task-list">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onDelete={onDeleteTask} />
        ))}
      </div>
    </div>
  );
};

export default Column;
