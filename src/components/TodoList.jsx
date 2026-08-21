import React from 'react';
import { useTodo } from '../context/TodoContext';
import TodoItem from './TodoItem';
import { Button, App } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';

const TodoList = ({ filter }) => {
  const { tasks, clearCompletedTasks } = useTodo();
  const { message } = App.useApp();

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return task.active;
    if (filter === 'completed') return !task.active;
    return true; // 'all'
  });

  const hasCompletedTasks = tasks.some((task) => !task.active);

  const handleClearAll = () => {
    clearCompletedTasks();
    message.success('Đã xóa tất cả công việc đã hoàn thành!');
  };

  return (
    <div className="w-full flex flex-col gap-4">
      <div className="flex flex-col gap-2 max-h-[400px] overflow-y-auto pr-1">
        {filteredTasks.length === 0 ? (
          <div className="text-center py-10 text-gray-400 text-sm font-normal italic select-none">
            Không có công việc nào ở mục này.
          </div>
        ) : (
          filteredTasks.map((task) => (
            <TodoItem
              key={task.id}
              task={task}
              showDelete={filter === 'completed'}
            />
          ))
        )}
      </div>

      {filter === 'completed' && hasCompletedTasks && (
        <div className="flex justify-end mt-4">
          <Button
            type="primary"
            danger
            icon={<DeleteOutlined className="text-sm" />}
            onClick={handleClearAll}
            className="bg-[#EB5757] hover:bg-red-600 border-none font-semibold text-xs px-6 py-5 flex items-center gap-2 h-10 rounded-xl transition-all shadow-md hover:shadow-red-200 active:scale-[0.98]"
          >
            delete all
          </Button>
        </div>
      )}
    </div>
  );
};

export default TodoList;
