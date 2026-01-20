import React from 'react';
import { NavLink } from 'react-router-dom';

const AdminLayout = ({ children }) => {
  const navItems = [
    { path: '/admin', label: '📊 Dashboard Overview', exact: true },
    { path: '/admin/registrations', label: '👥 Registrations' },
    { path: '/admin/donations', label: '💰 Donations' },
    { path: '/admin/users', label: '👤 Users' },
    { path: '/admin/export', label: '📤 Export Data' },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-blue-800 text-white min-h-screen">
          <div className="p-6">
            <h2 className="text-2xl font-bold mb-8">Admin Panel</h2>
            <nav className="space-y-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.exact}
                  className={({ isActive }) =>
                    `block py-2 px-4 rounded transition ${
                      isActive ? 'bg-blue-700' : 'hover:bg-blue-700'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="pt-8 mt-8 border-t border-blue-700">
                <NavLink
                  to="/dashboard"
                  className={({ isActive }) =>
                    `block py-2 px-4 rounded transition ${
                      isActive ? 'bg-blue-700' : 'hover:bg-blue-700'
                    }`
                  }
                >
                  ← Back to User Dashboard
                </NavLink>
              </div>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          <div className="p-8">
            <div className="bg-white rounded-lg shadow">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;