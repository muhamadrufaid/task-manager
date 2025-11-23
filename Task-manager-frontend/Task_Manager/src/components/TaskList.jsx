import React, { useEffect } from 'react';
import { Trash2, PenLine } from 'lucide-react';  // Import icons

const TaskList = ({ tasks, onEditTask, onDeleteTask }) => {


  useEffect(() => {
    onEditTask();
  }, [])
  // Function to format the date as DD-MM-YYYY
  const formatDate = (date) => {
    const d = new Date(date); // Convert the date string into a Date object
    const day = d.getDate().toString().padStart(2, '0'); // Get day and add leading zero if necessary
    const month = (d.getMonth() + 1).toString().padStart(2, '0'); // Get month and add leading zero if necessary
    const year = d.getFullYear(); // Get the full year

    return `${day}-${month}-${year}`; // Return the formatted date as DD-MM-YYYY
  };

  return (
    <div>
      {/* Task List */}
      <div className='p-2 space-y-6 h-[450px] overflow-x-auto scroll'>
        {tasks.map((task) => (
          <div key={task.id} className="flex items-center justify-between bg-gray-100 rounded-lg gap-2 p-4">
            <div>
              <h3 className="font-semibold md:text-lg md:w-full sm:w-55 sm:text-sm">{task.title}</h3>
              <p className='text-sm md:w-full sm:w-40'>{task.description}</p>
              <div className='flex gap-6 items-center justify-between '>
                <p className="text-sm text-green-600"> {formatDate(task.due_date)}</p>
                <span className={`status font-semibold ${task.completed ? 'text-green-500' : 'text-red-500'}`}>
                  {task.completed ? 'Completed' : 'Pending'}
                </span>
              </div>
            </div>

            <div className="md:flex items-center gap-6 text-white justify-between">
              <div className='gap-4 mt-2 md:flex'>
                <button
                  className="bg-purple-500 rounded-md p-2 flex mb-2 " // Add margin bottom on small screens
                  onClick={() => onEditTask(task)} // Pass task to the onEditTask function
                >
                  <PenLine className="h-6 w-6" />
                </button>
                <button
                  onClick={() => onDeleteTask(task.id)}
                  className="bg-purple-500 rounded-md p-2 flex mb-2">
                  <Trash2 />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskList;
