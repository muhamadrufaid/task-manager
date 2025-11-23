import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // for redirecting to Home page
import axios from 'axios';
import { CircleLoader } from 'react-spinners';  // Import a loader

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);  // Loading state
  const [timerStarted, setTimerStarted] = useState(false);  // Timer state to ensure 3 seconds loading
  const navigate = useNavigate(); // Hook to navigate after successful login

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setErrorMessage('');
    setTimerStarted(false);

    const timer = setTimeout(() => {
      setTimerStarted(true);  // Make sure loader is shown for at least 3 seconds
    }, 3000);

    try {
      const response = await axios.post('http://127.0.0.1:8000/api/token/', {
        username: username,
        password: password,
      });

      // Store the JWT token in localStorage
      localStorage.setItem('token', response.data.access);

      // Redirect to the Home page after login
      navigate('/');
    } catch (error) {
      setErrorMessage('Invalid username or password');
      console.error(error);
    } finally {
      clearTimeout(timer);  // Clear the timeout when the request finishes
      if (!timerStarted) {
        setTimerStarted(true);  // If the timer hasn't started (in case of quick response), force the spinner to show for 3 seconds
      }
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 flex justify-center items-center p-6">
      <h1 className='absolute top-15 text-3xl text-white font-semibold' style={{
        fontFamily: "'Lexend Deca', sans-serif",
        fontOpticalSizing: 'auto',
        fontWeight: 500,
        fontStyle: 'normal',
      }}>
        Task<span className='text-yellow-300'>PRO</span>
      </h1>
      <div className="bg-white p-8 rounded-lg shadow-lg w-full sm:w-96">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">Welcome Back</h2>

        {errorMessage && (
          <p className="text-red-500 text-center mb-4">{errorMessage}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-purple-600 text-white font-semibold rounded-md hover:bg-purple-700 transition duration-200"
            disabled={loading}  // Disable the button while loading
          >
            {loading ? (
              <div className="flex justify-center items-center">
                <CircleLoader color="#ffffff" loading={loading} size={24} />  {/* Spinner while loading */}
              </div>
            ) : (
              'Login'
            )}
          </button>
        </form>

        <div className="text-center mt-4">
          <p className="text-sm text-gray-600">Don't have an account? <a href="/signup" className="text-purple-600 hover:text-purple-800">Sign Up</a></p>
        </div>
      </div>
    </div>
  );
};

export default Login;
