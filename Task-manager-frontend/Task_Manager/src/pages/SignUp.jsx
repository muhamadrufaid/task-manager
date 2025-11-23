import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // for redirecting to Login page
import axios from 'axios';
import { CircleLoader } from 'react-spinners';  // Import a loader

const SignUp = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [loading, setLoading] = useState(false);  // Loading state
  const navigate = useNavigate(); // Hook to navigate to login page after successful sign up

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== passwordConfirm) {
      setErrorMessage('Passwords do not match.');
      return;
    }

    setLoading(true); // Set loading state to true

    try {
      const response = await axios.post('http://127.0.0.1:8000/api/signup/', {
        username,
        password,
        password_confirm: passwordConfirm,
      });

      setSuccessMessage('Sign up successful! Please log in.');
      setErrorMessage(''); // Clear any previous error messages

      // After successful sign-up, navigate to the login page
      setTimeout(() => {
        navigate('/login');
      }, 2000); // Redirect to login after 2 seconds

    } catch (error) {
      setErrorMessage('An error occurred during sign up.');
      console.error(error);
    } finally {
      setLoading(false);  // Set loading state to false after API call finishes
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 flex justify-center items-center p-6">
      <h1 className='absolute top-15 text-white text-3xl font-semibold' style={{
        fontFamily: "'Lexend Deca', sans-serif",
        fontOpticalSizing: 'auto',
        fontWeight: 500,
        fontStyle: 'normal',
      }}>
        Task<span className='text-yellow-300'>PRO</span>
      </h1>
      <div className="bg-white p-8 rounded-lg shadow-lg w-full sm:w-96">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">Create an Account</h2>

        {errorMessage && (
          <p className="text-red-500 text-center mb-4">{errorMessage}</p>
        )}

        {successMessage && (
          <p className="text-green-500 text-center mb-4">{successMessage}</p>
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

          <div>
            <input
              type="password"
              placeholder="Confirm Password"
              value={passwordConfirm}
              onChange={(e) => setPasswordConfirm(e.target.value)}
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
              'Sign Up'
            )}
          </button>
        </form>

        <div className="text-center mt-4">
          <p className="text-sm text-gray-600">Already have an account? <a href="/login" className="text-purple-600 hover:text-purple-800">Login</a></p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
