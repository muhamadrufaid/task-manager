import React, { useState, useEffect } from 'react';
import { fetchTasks, fetchTasksDueTodayCount } from '../services/Api'; // Assuming you have this API function
import { useNavigate } from 'react-router-dom'; // for redirecting to Home page
import TaskList from '../components/TaskList'; // Assuming you have this component
import Header from '../components/Header';
import TaskEdit from '../components/TaskEdit';
import { deleteTask } from '../services/Api';
import { toast } from 'react-toastify'; // Import ToastContainer and toast
import 'react-toastify/dist/ReactToastify.css'; // Import the CSS for the toast
import { BriefcaseBusiness, ChefHat, Headphones, BicepsFlexed, ListTodo, Ellipsis, RefreshCw, X } from 'lucide-react';
import AddTask from '../components/AddTask';

const Home = () => {
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [loading, setLoading] = useState(true); // State for loading status
  const [error, setError] = useState(null); // State for error handling
  const [selectedTask, setSelectedTask] = useState(null); // State to hold the task being edited
  const [isModalOpen, setIsModalOpen] = useState(false);  // State to control modal visibility
  const [taskCount, setTaskCount] = useState(0);  // State to store the task count
  const [selectedCategory, setSelectedCategory] = useState('all'); // State to store selected category
  const navigate = useNavigate(); // Get navigate function

  const categoryIcons = {
    all: <RefreshCw />,
    work: <BriefcaseBusiness />,
    food: <ChefHat />,
    music: <Headphones />,
    health: <BicepsFlexed />,
    task: <ListTodo />,
    others: <Ellipsis />,
  };

  const categories = ['all', 'work', 'food', 'music', 'health', 'task', 'others']; // Categories available for filtering

  // Function to open the modal
  const openModal = () => {
    setIsModalOpen(true);
  };

  // Function to close the modal
  const closeModal = () => {
    setIsModalOpen(false);
  };

  // Fetch tasks from API and task count on component mount
  useEffect(() => {
    const getTasksAndCount = async () => {
      try {
        const data = await fetchTasks();
        setTasks(data); // Set tasks state with fetched data
        setFilteredTasks(data); // Initially, show all tasks

        const count = await fetchTasksDueTodayCount();  // Fetch the count of tasks due today
        setTaskCount(count);  // Update the state with the fetched count
      } catch (error) {
        setError('Error fetching tasks. Please try again later.');
        console.error('Error fetching tasks:', error);
      } finally {
        setLoading(false); // Stop loading once the API call finishes
      }
    };
    getTasksAndCount();
  }, [navigate]); // Empty dependency array ensures it runs only once when the component mounts

  const handleCategoryChange = (category) => {
    setSelectedCategory(category); // Set the selected category

    if (category === 'all') {
      setFilteredTasks(tasks); // Show all tasks if 'all' is selected
    } else {
      // Filter tasks based on category (case-insensitive)
      const filtered = tasks.filter((task) => task.category.toLowerCase() === category.toLowerCase());
      setFilteredTasks(filtered);
    }
  };

  const handleUpdateTask = async (updatedTask) => {
    try {
      // Optimistically update the task in the UI
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === updatedTask.id ? { ...task, ...updatedTask } : task
        )
      );

      // Refetch tasks from the API to get the latest list
      const updatedTasks = await fetchTasks();
      setTasks(updatedTasks);

      // Fetch the updated task count
      const count = await fetchTasksDueTodayCount();
      setTaskCount(count);

      toast.success('Task updated successfully!');
    } catch (error) {
      console.error('Error updating task:', error);
      toast.error('Failed to update task.');
    }
  };

  const handleEditTask = (task) => {
    setSelectedTask(task); // Set the task to be edited
  };

  const handleCloseModal = () => {
    setSelectedTask(null); // Close the modal by resetting the selected task
  };

  const handleDeleteTask = async (taskId) => {
    try {
      // Optimistically remove the task from the UI
      setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));

      // Delete task from the backend
      await deleteTask(taskId);

      // Refetch tasks to get the latest list
      const updatedTasks = await fetchTasks();
      setTasks(updatedTasks);

      // Refetch the task count
      const count = await fetchTasksDueTodayCount();
      setTaskCount(count);

      toast.success('Task deleted successfully!');
    } catch (error) {
      console.error('Error deleting task:', error);
      toast.error('Failed to delete task.');
    }
  };

  const handleAddNewTask = async (newTask) => {
    try {
      // Optimistically add the new task to the list
      setTasks((prevTasks) => [...prevTasks, newTask]);

      // Refetch tasks from the API
      const updatedTasks = await fetchTasks();
      setTasks(updatedTasks); // Update the tasks state

      // Fetch the updated task count
      const count = await fetchTasksDueTodayCount();
      setTaskCount(count);

      toast.success('Task created successfully!');
    } catch (error) {
      console.error('Error fetching updated tasks:', error);
      toast.error('Failed to load updated tasks.');
    }
  };

  if (loading) {
    return <div>Loading tasks...</div>; // Loading state
  }

  if (error) {
    return <div>{error}</div>; // Error state
  }

  return (
    <>
      <div className='bg-purple-500 opacity-90'>
        <Header openModal={openModal} setTaskCount={setTaskCount} taskCount={taskCount} />
        <div className="bg-white p-6 rounded-tl-4xl ">
          <h1 className="text-2xl font-semibold mb-4">My Tasks</h1>

          {/* Category Filter */}
          <div className="flex gap-4 mb-4 overflow-y-hidden pb-4 scroll">
            {categories.map((category) => (
              <button
                key={category}
                className={`bg-gray-200 rounded-lg px-4 py-2 flex items-center gap-2 ${selectedCategory === category ? 'bg-purple-500 text-white' : ''}`}
                onClick={() => handleCategoryChange(category)}
              >
                <span className="text-xl">{categoryIcons[category]}</span>
                <span className="hidden md:block text-sm ml-2">{category.charAt(0).toUpperCase() + category.slice(1)}</span>
              </button>
            ))}
          </div>

          {filteredTasks.length === 0 ? (
            <p>No tasks found.</p>
          ) : (
            <TaskList tasks={filteredTasks} onEditTask={handleEditTask} onDeleteTask={handleDeleteTask} />
          )}
        </div>

        {selectedTask && (
          <TaskEdit task={selectedTask} onClose={handleCloseModal} onUpdate={handleUpdateTask} />
        )}

        {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white p-8 m-2 rounded-lg w-full md:w-1/3">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-black">Add New Task</h2>
                <button onClick={closeModal} className="text-red-500 text-xl">
                  <X />
                </button>
              </div>

              <AddTask closepopup={closeModal} onAddNewTask={handleAddNewTask} />
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Home;
