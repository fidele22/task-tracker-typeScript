import React, { useState } from 'react';
import { useTaskContext } from '../contexts/taskContext';

const TaskForm = () => {
  const { dispatch } = useTaskContext();
  const [taskName, setTaskName] = useState('');
  const [priority, setPriority] = useState<'Low' | 'Medium' | 'High'>('Low');
  const [category, setCategory] = useState<'Frontend' | 'Backend' | 'Meeting' | 'Design'>('Frontend');
  const [dueDate, setDueDate] = useState('');
  const [assignedUser, setAssignedUser] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newTask = {
      id: Date.now().toString(),
      taskName,
      priority,
      category,
      dueDate,
      assignedUser,
      assignedOn: new Date().toISOString().split('T')[0],
      status: 'Incomplete' as const,
    };
    dispatch({ type: 'ADD_TASK', payload: newTask });

    setTaskName('');
    setPriority('Low');
    setCategory('Frontend');
    setDueDate('');
    setAssignedUser('');
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 p-6 border rounded-xl bg-white shadow-md grid grid-cols-1 md:grid-cols-2 gap-4">
      <input
        type="text"
        placeholder="Task Name"
        value={taskName}
        onChange={e => setTaskName(e.target.value)}
        className="border p-2 rounded"
        required
      />

      <input
        type="text"
        placeholder="Assigned User"
        value={assignedUser}
        onChange={e => setAssignedUser(e.target.value)}
        className="border p-2 rounded"
        required
      />

      <select value={priority} onChange={e => setPriority(e.target.value as any)} className="border p-2 rounded">
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <select value={category} onChange={e => setCategory(e.target.value as any)} className="border p-2 rounded">
        <option>Frontend</option>
        <option>Backend</option>
        <option>Meeting</option>
        <option>Design</option>
      </select>

      <input
        type="date"
        value={dueDate}
        onChange={e => setDueDate(e.target.value)}
        className="border p-2 rounded col-span-full"
      />

      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
        Add Task
      </button>
    </form>
  );
};

export default TaskForm;
