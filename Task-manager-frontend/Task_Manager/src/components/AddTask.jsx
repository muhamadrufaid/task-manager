import React, { useState } from 'react';
import { createTask } from '../services/Api';  // Import the createTask function
import { toast } from 'react-toastify'; // Import ToastContainer and toast
import 'react-toastify/dist/ReactToastify.css'; // Import the CSS for the toast


const AddTask = ({ closepopup, onAddNewTask }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [category, setCategory] = useState('task');
  const [completed, setCompleted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const taskData = {
      title,
      description,
      due_date: dueDate,
      category,
      completed,
    };

    const newTask = await createTask(taskData);

    if (newTask) {
      closepopup();
      onAddNewTask(newTask);
      setTitle('');
      setDescription('');
      setDueDate('');
      setCategory('task');
      setCompleted(false);
    } else {
      toast.error('Failed to create task. Please try again.');
    }
  };

  return (
    <div className='text-gray-700'>
      <form onSubmit={handleSubmit}>
        <div className="mb-4 ">
          <label htmlFor="title" className="block text-sm font-semibold">Title</label>
          <input
            type="text"
            id="title"
            className="w-full p-2 border rounded"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="mb-4">
          <label htmlFor="description" className="block text-sm font-semibold">Description</label>
          <textarea
            id="description"
            className="w-full p-2 border rounded"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="mb-4">
          <label htmlFor="due_date" className="block text-sm font-semibold">Due Date</label>
          <input
            type="date"
            id="due_date"
            className="w-full p-2 border rounded"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            required
          />
        </div>

        <div className="mb-4">
          <label htmlFor="category" className="block text-sm font-semibold">Category</label>
          <select
            id="category"
            className="w-full p-2 border rounded"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          >
            <option value="work">Work</option>
            <option value="food">Food</option>
            <option value="music">Music</option>
            <option value="health">Health</option>
            <option value="task">Task</option>
            <option value="others">Others</option>
          </select>
        </div>

        <div className="mb-4 flex items-center">
          <input
            type="checkbox"
            id="completed"
            checked={completed}
            onChange={() => setCompleted(!completed)}
            className="mr-2"
          />
          <label htmlFor="completed" className="text-sm font-semibold">Completed</label>
        </div>

        <button type="submit" className="bg-purple-500 text-white p-2 rounded-md w-full">
          Add Task
        </button>
      </form>
    </div>
  );
};

export default AddTask;
