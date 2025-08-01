import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white px-6 py-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-3xl font-bold">
          <Link to="/">MyAdmin</Link>
        </div>
        <ul className="flex gap-8 text-lg font-medium">
          <li><Link to="/" className="hover:text-yellow-300">Home</Link></li>
          <li><Link to="/admindashboard" className="hover:text-yellow-300">Admin</Link></li>
          <li><Link to="/welcome" className="hover:text-yellow-300">Welcome</Link></li>
          <li><Link to="/login" className="hover:text-yellow-300">Login</Link></li>
          
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
