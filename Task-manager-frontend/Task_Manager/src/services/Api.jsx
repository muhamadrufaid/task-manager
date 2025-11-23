import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000/api/tasks/'; // Your API endpoint

// Create an Axios instance
const axiosInstance = axios.create({
  baseURL: API_URL,
});

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  if (token) {
    // Check if the token has expired (you can decode the token to check expiration)
    const decodedToken = JSON.parse(atob(token.split('.')[1])); // Decode the JWT token
    if (decodedToken.exp < Date.now() / 1000) {
      localStorage.removeItem('token'); // Remove expired token
      return {}; // Return an empty header to signify expired token
    }
    return { Authorization: `Bearer ${token}` }; // Attach token if valid
  }
  return {}; // Return an empty object if no token exists
};

// Add an interceptor to handle 401 errors globally for axiosInstance
axiosInstance.interceptors.response.use(
  response => response, // If the request is successful, return the response
  (error) => {
    if (error.response && error.response.status === 401) {
      // If the response is a 401, it means the token has expired or is invalid
      localStorage.removeItem('token'); // Clear token from localStorage
      // Navigate to the login page
      if (error.config && error.config.navigate) {
        error.config.navigate('/login'); // Redirect to login
      } else {
        window.location.href = '/login'; // Fallback to regular window redirection
      }
    }
    return Promise.reject(error); // Reject the error for further handling
  }
);

// Fetch tasks from the backend
export const fetchTasks = async () => {
  try {
    const response = await axios.get(API_URL, {
      headers: getAuthHeader(), // Automatically include token if available
    });
    return response.data; // Return tasks data
  } catch (error) {
    console.error('Error fetching tasks:', error);
    return []; // Return an empty array in case of error
  }
};

// Update task completion status (completed = true or false)
export const updateTaskCompletion = async (taskId, completedStatus) => {
  try {
    const response = await axios.put(
      `${API_URL}${taskId}/`,
      { completed: completedStatus },  // Send the updated status
      {
        headers: getAuthHeader(),  // Include authorization header
      }
    );
    return response.data;  // Return the updated task data
  } catch (error) {
    console.error('Error updating task status:', error);
    return null; // Return null in case of error
  }
};

// Create a new task
export const createTask = async (taskData) => {
  try {
    const response = await axios.post(API_URL, taskData, {
      headers: getAuthHeader(),  // Include authorization header
    });
    return response.data;  // Return the newly created task data
  } catch (error) {
    console.error('Error creating task:', error);
    return null;  // Return null in case of error
  }
};

// delete a existing task
export const deleteTask = async (taskId) => {
  try {
    await axios.delete(`${API_URL}${taskId}/`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`, // Add token if necessary
      },
    });
  } catch (error) {
    console.error('Error deleting task:', error);
    throw error;
  }
};

// Get count of tasks due today
export const fetchTasksDueTodayCount = async () => {
  try {
    const response = await axios.get('http://127.0.0.1:8000/api/tasks_due_today_count/', {
      headers: getAuthHeader(), // Automatically include token if available
    });
    return response.data.task_count; // Return task count for today
  } catch (error) {
    console.error('Error fetching task count due today:', error);
    return 0; // Return 0 if error
  }
};