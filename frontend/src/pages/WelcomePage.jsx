 import React from 'react';
import { Link } from 'react-router-dom';

const WelcomePage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50 px-4">
      <div className="bg-white shadow-md rounded-lg p-8 w-full max-w-md text-center">
        <h1 className="text-3xl font-bold text-blue-700 mb-4">Welcome!</h1>
        <p className="text-gray-700 mb-6">
          You have successfully logged in as a student. This is your welcome page.
        </p>

        <div className="flex flex-col gap-3">
          <Link
            to="/"
            className="bg-gray-200 text-gray-800 py-2 rounded hover:bg-gray-300 transition"
          >
            Go to Home
          </Link>

          <Link
            to="/login"
            className="bg-red-500 text-white py-2 rounded hover:bg-red-600 transition"
          >
            Logout
          </Link>
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;
