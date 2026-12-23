import React from 'react';
import { useNavigate } from 'react-router-dom';
import { clearAuthData, getStoredUser } from '../api/api.js';

function Navbar() {
  const navigate = useNavigate();
  const user = getStoredUser();

  const handleLogout = () => {
    clearAuthData();
    navigate('/login');
  };

  const getRoleLabel = (role) => {
    if (role === 'SYSTEM_ADMIN') {
      return 'Admin';
    }
    if (role === 'STORE_OWNER') {
      return 'Store Owner';
    }
    return 'User';
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-3">
      <span
        className="navbar-brand fw-bold mb-0 h1"
        style={{ cursor: 'pointer' }}
        onClick={() => navigate('/')}
      >
        StoreRate
      </span>

      <div className="ms-auto d-flex align-items-center gap-3">
        {user && (
          <>
            <span className="text-white small">
              {user.name} <span className="badge bg-light text-primary ms-1">{getRoleLabel(user.role)}</span>
            </span>
            <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
