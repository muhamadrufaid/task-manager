// src/App.jsx
import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom'; // Importing Routes and Route from react-router-dom
import { ToastContainer } from 'react-toastify'; // Import ToastContainer and toast
import 'react-toastify/dist/ReactToastify.css'; // Import the CSS for the toast
import Home from './pages/Home'; // Importing the Home page
import Login from './pages/Login'; // Login page
import SignUp from './pages/SignUp'; // Sign-up page

const App = () => {
  return (
    <BrowserRouter>
      <Routes>  {/* Replaced Switch with Routes */}
        <Route path="/" element={<Home />} />  {/* Using `element` to pass the component */}
        <Route path="/login" element={<Login />} />  {/* Same for other routes */}
        <Route path="/signup" element={<SignUp />} />
      </Routes>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </BrowserRouter>
  );
};

export default App;
