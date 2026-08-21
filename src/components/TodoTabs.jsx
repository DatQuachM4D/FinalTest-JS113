import React from 'react';
import { NavLink } from 'react-router-dom';

const TodoTabs = () => {
  const tabs = [
    { name: 'All', path: '/all' },
    { name: 'Active', path: '/active' },
    { name: 'Completed', path: '/completed' },
  ];

  return (
    <div className="flex border-b border-[#E0E0E0] w-full justify-between items-center text-center">
      {tabs.map((tab) => (
        <NavLink
          key={tab.path}
          to={tab.path}
          className={({ isActive }) =>
            `flex-1 pb-4 pt-2 text-sm font-semibold tracking-wide border-b-4 transition-all duration-300 relative ${
              isActive
                ? 'text-[#333333] border-[#2F80ED]'
                : 'text-[#555555] border-transparent hover:text-gray-800'
            }`
          }
        >
          {tab.name}
        </NavLink>
      ))}
    </div>
  );
};

export default TodoTabs;
