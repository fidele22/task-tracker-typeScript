import React, { createContext, useReducer, useContext } from 'react';
import type { Task } from '../types/type';
import { taskReducer} from './taskReducer';
import type { TaskAction } from './taskReducer';

const TaskContext = createContext<{
  tasks: Task[];
  dispatch: React.Dispatch<TaskAction>;
}>({ tasks: [], dispatch: () => {} });

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tasks, dispatch] = useReducer(taskReducer, []);
  return <TaskContext.Provider value={{ tasks, dispatch }}>{children}</TaskContext.Provider>;
};

export const useTaskContext = () => useContext(TaskContext);
