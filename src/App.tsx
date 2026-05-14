import React from 'react';
import Header from './components/Header';
import AddTaskForm from './components/AddTaskForm';
import Column from './components/Column';
import { useTasks } from './hooks/useTasks';
import { COLUMNS } from './types';
import './styles/global.css';
import './styles/board.css';

const App: React.FC = () => {
  const { tasks, addTask, deleteTask, moveTask } = useTasks();

  return (
    <main className="board-container">
      <Header />
      <AddTaskForm onAdd={addTask} />
      <div className="board">
        {COLUMNS.map((col) => (
          <Column
            key={col.id}
            id={col.id}
            title={col.label}
            tasks={tasks.filter((t) => t.column === col.id)}
            onDeleteTask={deleteTask}
            onMoveTask={moveTask}
          />
        ))}
      </div>
    </main>
  );
};

export default App;
