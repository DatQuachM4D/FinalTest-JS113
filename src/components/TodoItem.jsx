import React from 'react';
import { Checkbox, Button, App } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';
import { useTodo } from '../context/TodoContext';

const TodoItem = ({ task, showDelete }) => {
  const { toggleTask, deleteTask } = useTodo();
  const { message } = App.useApp();

  const handleToggle = () => {
    toggleTask(task.id);
    if (task.active) {
      message.info('Đã hoàn thành công việc!');
    } else {
      message.info('Đã mở lại công việc!');
    }
  };

  const handleDelete = () => {
    deleteTask(task.id);
    message.success('Đã xóa công việc thành công!');
  };

  return (
    <div className="flex items-center justify-between w-full py-2.5 transition-all hover:bg-gray-50/50 rounded-lg px-2 group">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <Checkbox
          checked={!task.active}
          onChange={handleToggle}
          className="scale-110 custom-checkbox focus-within:outline-none"
        />
        <span
          onClick={handleToggle}
          className={`text-sm font-medium cursor-pointer break-all select-none transition-all duration-300 ${
            !task.active
              ? 'line-through text-[#A0A0A0] italic decoration-[#A0A0A0]'
              : 'text-[#333333]'
          }`}
        >
          {task.text}
        </span>
      </div>

      {showDelete && (
        <Button
          type="text"
          danger
          icon={<DeleteOutlined className="text-gray-400 group-hover:text-red-500 transition-colors text-lg" />}
          onClick={handleDelete}
          className="flex items-center justify-center p-2 rounded-full hover:bg-red-50 border-none"
        />
      )}
    </div>
  );
};

export default TodoItem;
