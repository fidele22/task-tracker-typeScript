import React from 'react';
import { useTaskContext } from '../contexts/taskContext';

const TaskList = () => {
  const { tasks, dispatch } = useTaskContext();
  


  if (tasks.length === 0)
    return <p className="text-center text-gray-500">No tasks found.</p>;

  return (
    <ul className="grid gap-4">
      {tasks.map(task => (
        <li key={task.id} className="p-4 border rounded-xl bg-white shadow-sm hover:shadow-md transition">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-lg font-semibold">{task.taskName}</p>
              <p className="text-sm text-gray-500">
                {task.priority} | {task.category} | Assigned to: {task.assignedUser}
              </p>
              <p className="text-sm text-gray-400">Due: {task.dueDate || 'No due date'} | Status: {task.status}</p>
            </div>
            <div className="space-x-2">
              <button
                onClick={() => dispatch({ type: 'TOGGLE_TASK', payload: task.id })}
                className="text-sm bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition"
              >
                Toggle
              </button>
              
              <button
                onClick={() => dispatch({ type: 'DELETE_TASK', payload: task.id })}
                className="text-sm bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default TaskList;
