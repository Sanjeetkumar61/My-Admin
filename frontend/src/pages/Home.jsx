import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center px-4 text-center">
      <h1 className="text-4xl md:text-5xl font-bold text-blue-700 mb-4">
        Welcome to Role-Based App
      </h1>
      <p className="text-gray-600 text-lg mb-8 max-w-xl">
        This is a simple web application demonstrating user authentication, admin access, and student roles. Start by logging in or registering as a student!
      </p>
      <div className="flex gap-6">
        <Link
          to="/login"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow transition-all"
        >
          Login
        </Link>
        <Link
          to="/register"
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg shadow transition-all"
        >
          Register
        </Link>
      </div>
    </div>
  );
};

export default Home;
