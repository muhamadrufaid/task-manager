import React, { useState } from 'react';
import { X } from 'lucide-react';  // Import icons
import axios from 'axios';
import { toast } from 'react-toastify'; // Import ToastContainer and toast
import 'react-toastify/dist/ReactToastify.css'; // Import the CSS for the toast


const TaskEdit = ({ task, onClose, onUpdate }) => {
    // States for form fields
    const [title, setTitle] = useState(task.title);
    const [description, setDescription] = useState(task.description);
    const [dueDate, setDueDate] = useState(task.due_date);
    const [completed, setCompleted] = useState(task.completed);
    const [category, setCategory] = useState(task.category); // State for category

    // Categories options (can also be dynamically loaded from the backend if necessary)
    const CATEGORY_CHOICES = [
        { value: 'work', label: 'Work' },
        { value: 'food', label: 'Food' },
        { value: 'music', label: 'Music' },
        { value: 'health', label: 'Health' },
        { value: 'task', label: 'Task' },
        { value: 'others', label: 'Others' },
    ];

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();

        const updatedTask = {
            title,
            description,
            due_date: dueDate,
            completed,
            category,  // Include the selected category
        };

        try {
            // Call the API to update the task
            const response = await axios.patch(`http://127.0.0.1:8000/api/tasks/${task.id}/`, updatedTask, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
            });

            // Pass the updated task back to the parent component
            onUpdate(response.data);
            onClose(); // Close the modal after successful update
        } catch (error) {
            console.error('Error updating task:', error);
        }
    };

    return (
        <div className="fixed inset-0 flex justify-center p-4 items-center z-50 bg-black bg-opacity-50">
            <div className="bg-white text-gray-700 p-8 rounded-lg md:w-1/3 w-full">
                <div className="flex justify-between mb-4">
                    <h2 className="text-xl font-semibold">Edit Task</h2>
                    <button
                        className="text-red-500 text-xl"
                        onClick={onClose} // Close the modal
                    >
                        <X />
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label htmlFor="title" className="block text-sm font-semibold">
                            Title
                        </label>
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
                        <label htmlFor="description" className="block text-sm font-semibold">
                            Description
                        </label>
                        <textarea
                            id="description"
                            className="w-full p-2 border rounded"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                           
                        />
                    </div>

                    <div className="mb-4">
                        <label htmlFor="due_date" className="block text-sm font-semibold">
                            Due Date
                        </label>
                        <input
                            type="date"
                            id="due_date"
                            className="w-full p-2 border rounded"
                            value={dueDate}
                            onChange={(e) => setDueDate(e.target.value)}
                            required
                        />
                    </div>

                    {/* Category field */}
                    <div className="mb-4 flex flex-col">
                        <label htmlFor="category" className="text-sm font-semibold">
                            Category
                        </label>
                        <select
                            id="category"
                            className="md:w-full w-55 p-2 border rounded"  // w-full on mobile, w-2/3 on larger screens
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            required
                        >
                            {CATEGORY_CHOICES.map((cat) => (
                                <option key={cat.value} value={cat.value}>
                                    {cat.label}
                                </option>
                            ))}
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
                        <label htmlFor="completed" className="text-sm font-semibold">
                            Completed
                        </label>
                    </div>

                    <button type="submit" className="bg-purple-500 text-white p-2 rounded-md w-full">
                        Save Changes
                    </button>
                </form>
            </div>
        </div>
    );
};

export default TaskEdit;
