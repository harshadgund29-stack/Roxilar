import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Footer from '../components/Footer.jsx';
import api from '../api/api.js';

function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // Filters
  const [filterName, setFilterName] = useState('');
  const [filterEmail, setFilterEmail] = useState('');
  const [filterAddress, setFilterAddress] = useState('');
  const [filterRole, setFilterRole] = useState('');

  // Add User Form
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [address, setAddress] = useState('');
  const [role, setRole] = useState('NORMAL_USER');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async (paramsOverride) => {
    try {
      const params = paramsOverride || {
        name: filterName,
        email: filterEmail,
        address: filterAddress,
        role: filterRole
      };
      const response = await api.get('/admin/users', { params });
      setUsers(response.data);
    } catch (err) {
      setError('Failed to fetch users.');
    }
  };

  const handleFilter = (e) => {
    e.preventDefault();
    fetchUsers();
  };

  const handleClearFilters = () => {
    setFilterName('');
    setFilterEmail('');
    setFilterAddress('');
    setFilterRole('');
    fetchUsers({ name: '', email: '', address: '', role: '' });
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    try {
      await api.post('/admin/users', { name, email, password, address, role });
      setMessage('User added successfully.');
      setName('');
      setEmail('');
      setPassword('');
      setAddress('');
      setRole('NORMAL_USER');
      fetchUsers();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not add user.');
    }
  };

  const handleViewDetails = async (userId) => {
    setError('');
    try {
      const response = await api.get(`/admin/users/${userId}`);
      setSelectedUser(response.data);
    } catch (err) {
      setError('Failed to load user details.');
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) {
      return;
    }
    setMessage('');
    setError('');
    try {
      await api.delete(`/admin/users/${userId}`);
      setMessage('User deleted successfully.');
      if (selectedUser && selectedUser.id === userId) {
        setSelectedUser(null);
      }
      fetchUsers();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not delete user.');
    }
  };

  return (
    <div className="app-wrapper">
      <Navbar />
      <div className="app-body">
        <Sidebar />
        <main className="main-content">
          <h4 className="fw-bold mb-4">Manage Users</h4>

          {message && <div className="alert alert-success py-2 small">{message}</div>}
          {error && <div className="alert alert-danger py-2 small">{error}</div>}

          {/* Add New User Form */}
          <div className="content-card">
            <h6 className="fw-bold mb-3">Add New User / Admin / Store Owner</h6>
            <form onSubmit={handleAddUser}>
              <div className="row g-3">
                <div className="col-md-4">
                  <label className="form-label small">Name</label>
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label small">Email</label>
                  <input
                    type="email"
                    className="form-control form-control-sm"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label small">Password</label>
                  <input
                    type="password"
                    className="form-control form-control-sm"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    minLength={6}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label small">Address</label>
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                  />
                </div>
                <div className="col-md-3">
                  <label className="form-label small">Role</label>
                  <select
                    className="form-select form-select-sm"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                  >
                    <option value="NORMAL_USER">NORMAL_USER</option>
                    <option value="SYSTEM_ADMIN">SYSTEM_ADMIN</option>
                    <option value="STORE_OWNER">STORE_OWNER</option>
                  </select>
                </div>
                <div className="col-md-3 d-flex align-items-end">
                  <button type="submit" className="btn btn-primary btn-sm w-100">
                    Add User
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Search and Filter Form */}
          <div className="content-card">
            <h6 className="fw-bold mb-3">Search &amp; Filter Users</h6>
            <form onSubmit={handleFilter}>
              <div className="row g-2">
                <div className="col-md-3">
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="Search by name"
                    value={filterName}
                    onChange={(e) => setFilterName(e.target.value)}
                  />
                </div>
                <div className="col-md-3">
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="Filter by email"
                    value={filterEmail}
                    onChange={(e) => setFilterEmail(e.target.value)}
                  />
                </div>
                <div className="col-md-2">
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="Filter by address"
                    value={filterAddress}
                    onChange={(e) => setFilterAddress(e.target.value)}
                  />
                </div>
                <div className="col-md-2">
                  <select
                    className="form-select form-select-sm"
                    value={filterRole}
                    onChange={(e) => setFilterRole(e.target.value)}
                  >
                    <option value="">All Roles</option>
                    <option value="SYSTEM_ADMIN">SYSTEM_ADMIN</option>
                    <option value="NORMAL_USER">NORMAL_USER</option>
                    <option value="STORE_OWNER">STORE_OWNER</option>
                  </select>
                </div>
                <div className="col-md-2 d-flex gap-1">
                  <button type="submit" className="btn btn-primary btn-sm flex-fill">
                    Apply
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-secondary btn-sm"
                    onClick={handleClearFilters}
                  >
                    Clear
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Selected User Details Card */}
          {selectedUser && (
            <div className="content-card border-primary">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <h6 className="fw-bold mb-0">User Details</h6>
                <button
                  className="btn btn-outline-secondary btn-sm"
                  onClick={() => setSelectedUser(null)}
                >
                  Close
                </button>
              </div>
              <div className="row small">
                <div className="col-md-4"><strong>Name:</strong> {selectedUser.name}</div>
                <div className="col-md-4"><strong>Email:</strong> {selectedUser.email}</div>
                <div className="col-md-4"><strong>Role:</strong> {selectedUser.role}</div>
                <div className="col-md-8 mt-2"><strong>Address:</strong> {selectedUser.address}</div>
                {selectedUser.role === 'STORE_OWNER' && (
                  <div className="col-md-4 mt-2">
                    <strong>Avg Store Rating:</strong>{' '}
                    {selectedUser.averageStoreRating != null ? selectedUser.averageStoreRating.toFixed(2) : '0.00'}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Users Table */}
          <div className="content-card">
            <h6 className="fw-bold mb-3">All Users ({users.length})</h6>
            <div className="table-responsive">
              <table className="table table-bordered table-hover table-sm align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Address</th>
                    <th>Role</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="text-center text-muted py-3">
                        No users found.
                      </td>
                    </tr>
                  ) : (
                    users.map((user) => (
                      <tr key={user.id}>
                        <td>{user.id}</td>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>{user.address}</td>
                        <td>
                          <span className="badge bg-secondary">{user.role}</span>
                        </td>
                        <td>
                          <button
                            className="btn btn-outline-primary btn-sm me-2"
                            onClick={() => handleViewDetails(user.id)}
                          >
                            View
                          </button>
                          <button
                            className="btn btn-outline-danger btn-sm"
                            onClick={() => handleDeleteUser(user.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default ManageUsers;
