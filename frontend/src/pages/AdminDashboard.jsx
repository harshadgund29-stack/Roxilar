import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Footer from '../components/Footer.jsx';
import api from '../api/api.js';

function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalStores: 0,
    totalRatings: 0,
    totalAdmins: 0,
    totalNormalUsers: 0,
    totalStoreOwners: 0
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await api.get('/admin/dashboard');
      setStats(response.data);
    } catch (err) {
      setError('Failed to load dashboard statistics.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-wrapper">
      <Navbar />
      <div className="app-body">
        <Sidebar />
        <main className="main-content">
          <h4 className="fw-bold mb-4">Admin Dashboard</h4>

          {error && <div className="alert alert-danger">{error}</div>}

          {loading ? (
            <p className="text-muted">Loading statistics...</p>
          ) : (
            <>
              <div className="row g-3 mb-4">
                <div className="col-md-4">
                  <div className="stat-card">
                    <div className="stat-label">Total Users</div>
                    <p className="stat-value text-primary">{stats.totalUsers}</p>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="stat-card">
                    <div className="stat-label">Total Stores</div>
                    <p className="stat-value text-success">{stats.totalStores}</p>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="stat-card">
                    <div className="stat-label">Total Submitted Ratings</div>
                    <p className="stat-value text-warning">{stats.totalRatings}</p>
                  </div>
                </div>
              </div>

              <div className="row g-3 mb-4">
                <div className="col-md-4">
                  <div className="stat-card">
                    <div className="stat-label">System Admins</div>
                    <p className="stat-value">{stats.totalAdmins}</p>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="stat-card">
                    <div className="stat-label">Normal Users</div>
                    <p className="stat-value">{stats.totalNormalUsers}</p>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="stat-card">
                    <div className="stat-label">Store Owners</div>
                    <p className="stat-value">{stats.totalStoreOwners}</p>
                  </div>
                </div>
              </div>

              <div className="content-card">
                <h6 className="fw-bold mb-3">Quick Actions</h6>
                <div className="d-flex flex-wrap gap-2">
                  <Link to="/admin/users" className="btn btn-primary btn-sm">
                    Manage Users
                  </Link>
                  <Link to="/admin/stores" className="btn btn-success btn-sm">
                    Manage Stores
                  </Link>
                  <Link to="/stores" className="btn btn-outline-secondary btn-sm">
                    View All Stores
                  </Link>
                </div>
              </div>
            </>
          )}
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default AdminDashboard;
