import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import TodoTabs from './components/TodoTabs';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';

function App() {
  const location = useLocation();
  
  // Decide whether to show the TodoInput based on the current path
  const showInput = location.pathname === '/all' || location.pathname === '/active' || location.pathname === '/';

  return (
    <div className="min-h-screen bg-white py-14 px-4 sm:px-6">
      <div className="max-w-[600px] mx-auto flex flex-col items-center">
        {/* Header Title */}
        <h1 className="text-[36px] font-bold text-[#333333] font-sans tracking-tight mb-8 select-none">
          #todo
        </h1>

        {/* Tab Navigation */}
        <TodoTabs />

        {/* Todo List and Inputs Content Area */}
        <div className="w-full mt-6">
          {/* Add task form (Only rendered in All and Active tabs) */}
          {showInput && <TodoInput />}

          {/* Route Config */}
          <Routes>
            <Route path="/all" element={<TodoList filter="all" />} />
            <Route path="/active" element={<TodoList filter="active" />} />
            <Route path="/completed" element={<TodoList filter="completed" />} />
            {/* Redirect root or unknown routes to All */}
            <Route path="/" element={<Navigate to="/all" replace />} />
            <Route path="*" element={<Navigate to="/all" replace />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default App;
