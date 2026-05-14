import { useState } from 'react';
import { type Task, type Column } from '../types';

const INITIAL_TASKS: Task[] = [
  {
    id: 'task-1',
    title: 'Fix the leaking pipe in the kitchen',
    column: 'now',
    createdAt: new Date(Date.now() - 1000 * 60 * 10), // 10 mins ago
  },
  {
    id: 'task-2',
    title: 'Reply to client regarding the site plan',
    column: 'now',
    createdAt: new Date(Date.now() - 1000 * 60 * 30), // 30 mins ago
  },
  {
    id: 'task-3',
    title: 'Pick up building materials at the park',
    column: 'soon',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
  },
  {
    id: 'task-4',
    title: 'Review the electrical wiring diagram',
    column: 'later',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5), // 5 hours ago
  },
];

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);

  const addTask = (title: string, column: Column) => {
    const newTask: Task = {
      id: `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      title,
      column,
      createdAt: new Date(),
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const moveTask = (id: string, targetColumn: Column) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, column: targetColumn } : t))
    );
  };

  return {
    tasks,
    addTask,
    deleteTask,
    moveTask,
  };
}
