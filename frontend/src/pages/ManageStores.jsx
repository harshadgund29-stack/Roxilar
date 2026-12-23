import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Footer from '../components/Footer.jsx';
import RatingStars from '../components/RatingStars.jsx';
import api from '../api/api.js';

function ManageStores() {
  const [stores, setStores] = useState([]);
  const [owners, setOwners] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // Add Store Form
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [ownerId, setOwnerId] = useState('');

  // Filters
  const [filterName, setFilterName] = useState('');
  const [filterEmail, setFilterEmail] = useState('');
  const [filterAddress, setFilterAddress] = useState('');

  useEffect(() => {
    fetchStores();
    fetchOwners();
  }, []);

  const fetchStores = async (paramsOverride) => {
    try {
      const params = paramsOverride || {
        name: filterName,
        email: filterEmail,
        address: filterAddress
      };
      const response = await api.get('/admin/stores', { params });
      setStores(response.data);
    } catch (err) {
      setError('Failed to fetch stores.');
    }
  };

  const fetchOwners = async () => {
    try {
      const response = await api.get('/admin/users', { params: { role: 'STORE_OWNER' } });
      setOwners(response.data);
    } catch (err) {
      // Optional list for dropdown
    }
  };

  const handleAddStore = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    try {
      await api.post('/admin/stores', {
        name,
        email,
        address,
        ownerId: ownerId ? Number(ownerId) : null
      });
      setMessage('Store added successfully.');
      setName('');
      setEmail('');
      setAddress('');
      setOwnerId('');
      fetchStores();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not add store.');
    }
  };

  const handleFilter = (e) => {
    e.preventDefault();
    fetchStores();
  };

  const handleClearFilters = () => {
    setFilterName('');
    setFilterEmail('');
    setFilterAddress('');
    fetchStores({ name: '', email: '', address: '' });
  };

  const handleDeleteStore = async (storeId) => {
    if (!window.confirm('Are you sure you want to delete this store and its ratings?')) {
      return;
    }
    setMessage('');
    setError('');
    try {
      await api.delete(`/admin/stores/${storeId}`);
      setMessage('Store deleted successfully.');
      fetchStores();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not delete store.');
    }
  };

  return (
    <div className="app-wrapper">
      <Navbar />
      <div className="app-body">
        <Sidebar />
        <main className="main-content">
          <h4 className="fw-bold mb-4">Manage Stores</h4>

          {message && <div className="alert alert-success py-2 small">{message}</div>}
          {error && <div className="alert alert-danger py-2 small">{error}</div>}

          {/* Add Store Form */}
          <div className="content-card">
            <h6 className="fw-bold mb-3">Add New Store</h6>
            <form onSubmit={handleAddStore}>
              <div className="row g-3">
                <div className="col-md-4">
                  <label className="form-label small">Store Name</label>
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label small">Store Email</label>
                  <input
                    type="email"
                    className="form-control form-control-sm"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label small">Assign Owner (Optional)</label>
                  <select
                    className="form-select form-select-sm"
                    value={ownerId}
                    onChange={(e) => setOwnerId(e.target.value)}
                  >
                    <option value="">-- Select Store Owner --</option>
                    {owners.map((owner) => (
                      <option key={owner.id} value={owner.id}>
                        {owner.name} ({owner.email})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-md-9">
                  <label className="form-label small">Address</label>
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                  />
                </div>
                <div className="col-md-3 d-flex align-items-end">
                  <button type="submit" className="btn btn-success btn-sm w-100">
                    Add Store
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Search & Filter Stores */}
          <div className="content-card">
            <h6 className="fw-bold mb-3">Search &amp; Filter Stores</h6>
            <form onSubmit={handleFilter}>
              <div className="row g-2">
                <div className="col-md-4">
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="Search by store name"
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
                <div className="col-md-3">
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="Filter by address"
                    value={filterAddress}
                    onChange={(e) => setFilterAddress(e.target.value)}
                  />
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

          {/* Stores Table */}
          <div className="content-card">
            <h6 className="fw-bold mb-3">All Stores ({stores.length})</h6>
            <div className="table-responsive">
              <table className="table table-bordered table-hover table-sm align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>ID</th>
                    <th>Store Name</th>
                    <th>Email</th>
                    <th>Address</th>
                    <th>Owner</th>
                    <th>Average Rating</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {stores.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="text-center text-muted py-3">
                        No stores found.
                      </td>
                    </tr>
                  ) : (
                    stores.map((store) => (
                      <tr key={store.id}>
                        <td>{store.id}</td>
                        <td>{store.name}</td>
                        <td>{store.email}</td>
                        <td>{store.address}</td>
                        <td>{store.ownerName}</td>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            <RatingStars value={store.averageRating} />
                            <span className="small text-muted">
                              {store.averageRating.toFixed(2)} ({store.totalRatings})
                            </span>
                          </div>
                        </td>
                        <td>
                          <button
                            className="btn btn-outline-danger btn-sm"
                            onClick={() => handleDeleteStore(store.id)}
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

export default ManageStores;
