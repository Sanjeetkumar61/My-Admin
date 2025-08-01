 import React, { useState } from 'react';

const AdminDashboard = () => {
  const [activeSection, setActiveSection] = useState('view');

  const getSectionTitle = () => {
    switch (activeSection) {
      case 'view':
        return 'View Users';
      case 'create':
        return 'Create User';
      case 'delete':
        return 'Delete User';
      default:
        return 'Admin Dashboard';
    }
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'view':
        return <p>Showing list of all users...</p>;
      case 'create':
        return <p>Form to create a new user will appear here.</p>;
      case 'delete':
        return <p>Delete user functionality goes here.</p>;
      default:
        return <p>Select an option from sidebar.</p>;
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-60 bg-gray-100 p-5 border-r">
        <h2 className="text-xl font-semibold mb-6">Admin Menu</h2>
        <ul className="space-y-3">
          <li>
            <button
              onClick={() => setActiveSection('view')}
              className={`w-full text-left px-4 py-2 rounded ${
                activeSection === 'view' ? 'bg-blue-600 text-white' : 'hover:bg-gray-200'
              }`}
            >
              View Users
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveSection('create')}
              className={`w-full text-left px-4 py-2 rounded ${
                activeSection === 'create' ? 'bg-green-600 text-white' : 'hover:bg-gray-200'
              }`}
            >
              Create User
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveSection('delete')}
              className={`w-full text-left px-4 py-2 rounded ${
                activeSection === 'delete' ? 'bg-red-600 text-white' : 'hover:bg-gray-200'
              }`}
            >
              Delete User
            </button>
          </li>
        </ul>
      </aside>

      {/* Content Area */}
      <main className="flex-1 p-10">
        <h1 className="text-2xl font-bold mb-4">{getSectionTitle()}</h1>
        <div className="bg-white p-6 shadow rounded">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;


