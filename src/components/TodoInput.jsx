import React, { useState } from 'react';
import { Input, Button, App } from 'antd';
import { useTodo } from '../context/TodoContext';

const TodoInput = () => {
  const [text, setText] = useState('');
  const { addTask } = useTodo();
  const { message } = App.useApp();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) {
      message.warning('Vui lòng nhập nội dung công việc!');
      return;
    }
    addTask(text);
    setText('');
    message.success('Đã thêm công việc thành công!');
  };

  return (
    <form onSubmit={handleSubmit} className="flex w-full gap-4 mb-6">
      <Input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="add details"
        className="flex-1 h-12 px-4 text-sm font-normal border border-[#C8C8C8] rounded-xl hover:border-blue-400 focus:border-[#2F80ED] transition-all"
      />
      <Button
        type="primary"
        htmlType="submit"
        className="h-12 px-10 text-sm font-semibold text-white bg-[#2F80ED] hover:bg-blue-600 rounded-xl border-none shadow-md transition-all active:scale-[0.98]"
      >
        Add
      </Button>
    </form>
  );
};

export default TodoInput;
