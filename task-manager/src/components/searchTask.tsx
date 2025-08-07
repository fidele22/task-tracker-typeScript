import React, { useState } from 'react';
import { useTaskContext } from '../contexts/taskContext';

const FilterBar = () => {
  const { tasks } = useTaskContext();
  const [status, setStatus] = useState('All');
  const [priority, setPriority] = useState('All');
  const [category, setCategory] = useState('All');
  const [assignedUser, setAssignedUser] = useState('');

  const filteredTasks = tasks.filter(task => {
    const matchesStatus = status === 'All' || task.status === status;
    const matchesPriority = priority === 'All' || task.priority === priority;
    const matchesCategory = category === 'All' || task.category === category;
    const matchesUser = !assignedUser || task.assignedUser.toLowerCase().includes(assignedUser.toLowerCase());
    return matchesStatus && matchesPriority && matchesCategory && matchesUser;
  });

  return (
    <div className="mb-6 p-6 border rounded-xl bg-white shadow-md grid grid-cols-1 md:grid-cols-4 gap-4">
      <select value={status} onChange={e => setStatus(e.target.value)} className="border p-2 rounded">
        <option>All</option>
        <option>Completed</option>
        <option>Incomplete</option>
      </select>

      <select value={priority} onChange={e => setPriority(e.target.value)} className="border p-2 rounded">
        <option>All</option>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <select value={category} onChange={e => setCategory(e.target.value)} className="border p-2 rounded">
        <option>All</option>
        <option>Frontend</option>
        <option>Backend</option>
        <option>Meeting</option>
        <option>Design</option>
      </select>

      <input
        type="text"
        placeholder="Filter by user"
        value={assignedUser}
        onChange={e => setAssignedUser(e.target.value)}
        className="border p-2 rounded"
      />

      <p className="col-span-full text-sm text-gray-500">
        Showing <span className="font-semibold">{filteredTasks.length}</span> task(s) matching filters.
      </p>
    </div>
  );
};

export default FilterBar;
