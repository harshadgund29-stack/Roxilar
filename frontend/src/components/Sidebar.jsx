import React from 'react';
import { NavLink } from 'react-router-dom';
import { getStoredUser } from '../api/api.js';

function Sidebar() {
  const user = getStoredUser();

  if (!user) {
    return null;
  }

  return (
    <aside className="sidebar">
      <div className="small text-uppercase text-muted fw-semibold mb-3 px-2">
        Navigation
      </div>

      {user.role === 'SYSTEM_ADMIN' && (
        <nav className="nav flex-column">
          <NavLink to="/admin/dashboard" className="nav-link">
            Dashboard
          </NavLink>
          <NavLink to="/admin/users" className="nav-link">
            Manage Users
          </NavLink>
          <NavLink to="/admin/stores" className="nav-link">
            Manage Stores
          </NavLink>
          <NavLink to="/stores" className="nav-link">
            All Stores View
          </NavLink>
        </nav>
      )}

      {user.role === 'NORMAL_USER' && (
        <nav className="nav flex-column">
          <NavLink to="/user/dashboard" className="nav-link">
            My Dashboard
          </NavLink>
          <NavLink to="/stores" className="nav-link">
            Browse Stores
          </NavLink>
        </nav>
      )}

      {user.role === 'STORE_OWNER' && (
        <nav className="nav flex-column">
          <NavLink to="/owner/dashboard" className="nav-link">
            Owner Dashboard
          </NavLink>
          <NavLink to="/stores" className="nav-link">
            Browse Stores
          </NavLink>
        </nav>
      )}
    </aside>
  );
}

export default Sidebar;
