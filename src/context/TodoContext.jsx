import React, { createContext, useState, useEffect, useContext } from 'react';

const TodoContext = createContext();

export const TodoProvider = ({ children }) => {
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem('todo-app-tasks');
      return savedTasks ? JSON.parse(savedTasks) : [
        { id: '1', text: 'Do coding challenges', active: true },
        { id: '2', text: 'Do coding challenges', active: true },
        { id: '3', text: 'Do coding challenges', active: false }
      ];
    } catch (e) {
      console.error('Failed to parse tasks from localStorage', e);
      return [];
    }
  });

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('todo-app-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text) => {
    if (!text || text.trim() === '') return;
    const newTask = {
      id: Date.now().toString(),
      text: text.trim(),
      active: true,
    };
    setTasks((prevTasks) => [newTask, ...prevTasks]);
  };

  const toggleTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, active: !task.active } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  const clearCompletedTasks = () => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.active));
  };

  return (
    <TodoContext.Provider
      value={{
        tasks,
        addTask,
        toggleTask,
        deleteTask,
        clearCompletedTasks,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
};

export const useTodo = () => {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error('useTodo must be used within a TodoProvider');
  }
  return context;
};
