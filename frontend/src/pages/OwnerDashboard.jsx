import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Footer from '../components/Footer.jsx';
import RatingStars from '../components/RatingStars.jsx';
import api from '../api/api.js';

function OwnerDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchOwnerDashboard();
  }, []);

  const fetchOwnerDashboard = async () => {
    try {
      const response = await api.get('/owner/dashboard');
      setDashboard(response.data);
    } catch (err) {
      setError('Failed to load owner dashboard.');
    } finally {
      setLoading(false);
    }
  };

  const renderProgressBar = (star, count, total) => {
    const percentage = total > 0 ? Math.round((count / total) * 100) : 0;
    return (
      <div key={star} className="d-flex align-items-center gap-2 mb-2">
        <span className="small fw-semibold" style={{ width: '50px' }}>
          {star} Star
        </span>
        <div className="progress flex-grow-1" style={{ height: '10px' }}>
          <div
            className="progress-bar bg-warning"
            role="progressbar"
            style={{ width: `${percentage}%` }}
            aria-valuenow={percentage}
            aria-valuemin="0"
            aria-valuemax="100"
          />
        </div>
        <span className="small text-muted" style={{ width: '55px', textAlign: 'right' }}>
          {count} ({percentage}%)
        </span>
      </div>
    );
  };

  return (
    <div className="app-wrapper">
      <Navbar />
      <div className="app-body">
        <Sidebar />
        <main className="main-content">
          <h4 className="fw-bold mb-4">Store Owner Dashboard</h4>

          {error && <div className="alert alert-danger py-2 small">{error}</div>}

          {loading ? (
            <p className="text-muted">Loading your dashboard...</p>
          ) : !dashboard ? null : (
            <>
              <div className="row g-3 mb-4">
                <div className="col-md-4">
                  <div className="stat-card">
                    <div className="stat-label">My Stores</div>
                    <p className="stat-value text-primary">{dashboard.totalOwnedStores}</p>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="stat-card">
                    <div className="stat-label">Average Rating</div>
                    <div className="d-flex align-items-center gap-2">
                      <p className="stat-value text-warning mb-0">
                        {dashboard.overallAverageRating.toFixed(2)}
                      </p>
                      <RatingStars value={dashboard.overallAverageRating} />
                    </div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="stat-card">
                    <div className="stat-label">Total Ratings Received</div>
                    <p className="stat-value text-success">{dashboard.totalRatingsReceived}</p>
                  </div>
                </div>
              </div>

              {/* Rating Statistics */}
              <div className="content-card">
                <h6 className="fw-bold mb-3">Rating Statistics</h6>
                {[5, 4, 3, 2, 1].map((star) =>
                  renderProgressBar(
                    star,
                    dashboard.ratingDistribution?.[star] || 0,
                    dashboard.totalRatingsReceived
                  )
                )}
              </div>

              {/* Owned Stores Summary */}
              <div className="content-card">
                <h6 className="fw-bold mb-3">My Stores</h6>
                {dashboard.stores.length === 0 ? (
                  <p className="text-muted small mb-0">
                    No stores are currently assigned to your account.
                  </p>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-bordered table-sm align-middle mb-0">
                      <thead className="table-light">
                        <tr>
                          <th>Store Name</th>
                          <th>Address</th>
                          <th>Average Rating</th>
                          <th>Total Ratings</th>
                        </tr>
                      </thead>
                      <tbody>
                        {dashboard.stores.map((store) => (
                          <tr key={store.id}>
                            <td className="fw-semibold">{store.name}</td>
                            <td>{store.address}</td>
                            <td>
                              <div className="d-flex align-items-center gap-2">
                                <RatingStars value={store.averageRating} />
                                <span className="small">{store.averageRating.toFixed(2)}</span>
                              </div>
                            </td>
                            <td>{store.totalRatings}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Users Who Rated */}
              <div className="content-card">
                <h6 className="fw-bold mb-3">Users Who Rated My Stores</h6>
                {dashboard.ratings.length === 0 ? (
                  <p className="text-muted small mb-0">No customer ratings received yet.</p>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-bordered table-sm align-middle mb-0">
                      <thead className="table-light">
                        <tr>
                          <th>Store</th>
                          <th>Customer Name</th>
                          <th>Customer Email</th>
                          <th>Rating</th>
                          <th>Comment</th>
                        </tr>
                      </thead>
                      <tbody>
                        {dashboard.ratings.map((rating) => (
                          <tr key={rating.id}>
                            <td>{rating.storeName}</td>
                            <td>{rating.userName}</td>
                            <td>{rating.userEmail}</td>
                            <td>
                              <div className="d-flex align-items-center gap-2">
                                <RatingStars value={rating.ratingValue} />
                                <span className="small">{rating.ratingValue}/5</span>
                              </div>
                            </td>
                            <td>{rating.comment || '-'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </>
          )}
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default OwnerDashboard;
