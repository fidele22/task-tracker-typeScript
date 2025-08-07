import React from 'react';
import { TaskProvider } from './contexts/taskContext';
import TaskForm from './components/addForm';
import TaskList from './components/viewList';
import FilterBar from './components/searchTask';

const App: React.FC = () => {
  return (
    <TaskProvider>
      <div className="min-h-screen bg-gray-100 p-6 md:p-10">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-6 text-center">Task Tracker</h1>
          <TaskForm />
          <FilterBar />
          <TaskList />
        </div>
      </div>
    </TaskProvider>
  );
};

export default App;
