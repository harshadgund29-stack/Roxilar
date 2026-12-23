import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Footer from '../components/Footer.jsx';
import RatingStars from '../components/RatingStars.jsx';
import api, { getStoredUser } from '../api/api.js';

function UserDashboard() {
  const user = getStoredUser();
  const [myRatings, setMyRatings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Change password state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [pwdMessage, setPwdMessage] = useState('');
  const [pwdError, setPwdError] = useState('');

  useEffect(() => {
    fetchMyRatings();
  }, []);

  const fetchMyRatings = async () => {
    try {
      const response = await api.get('/user/ratings');
      setMyRatings(response.data);
    } catch (err) {
      setError('Failed to load your submitted ratings.');
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPwdMessage('');
    setPwdError('');

    try {
      const response = await api.put('/auth/change-password', {
        currentPassword,
        newPassword
      });
      setPwdMessage(response.data.message || 'Password updated successfully.');
      setCurrentPassword('');
      setNewPassword('');
    } catch (err) {
      setPwdError(err.response?.data?.message || 'Could not update password.');
    }
  };

  return (
    <div className="app-wrapper">
      <Navbar />
      <div className="app-body">
        <Sidebar />
        <main className="main-content">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h4 className="fw-bold mb-1">Welcome, {user?.name}</h4>
              <p className="text-muted small mb-0">{user?.email} &middot; {user?.address}</p>
            </div>
            <Link to="/stores" className="btn btn-primary btn-sm">
              Browse &amp; Rate Stores
            </Link>
          </div>

          <div className="row g-3 mb-4">
            <div className="col-md-4">
              <div className="stat-card">
                <div className="stat-label">Ratings Submitted</div>
                <p className="stat-value text-primary">{myRatings.length}</p>
              </div>
            </div>
          </div>

          {/* My Submitted Ratings */}
          <div className="content-card">
            <h6 className="fw-bold mb-3">My Submitted Ratings</h6>
            {error && <div className="alert alert-danger py-2 small">{error}</div>}
            {loading ? (
              <p className="text-muted small">Loading ratings...</p>
            ) : myRatings.length === 0 ? (
              <p className="text-muted small mb-0">
                You have not rated any stores yet.{' '}
                <Link to="/stores">Browse stores</Link> to submit your first rating.
              </p>
            ) : (
              <div className="table-responsive">
                <table className="table table-bordered table-sm align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Store</th>
                      <th>Your Rating</th>
                      <th>Comment</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {myRatings.map((rating) => (
                      <tr key={rating.id}>
                        <td className="fw-semibold">{rating.storeName}</td>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            <RatingStars value={rating.ratingValue} />
                            <span className="small text-muted">{rating.ratingValue}/5</span>
                          </div>
                        </td>
                        <td>{rating.comment || '-'}</td>
                        <td>
                          <Link
                            to={`/stores/${rating.storeId}`}
                            className="btn btn-outline-primary btn-sm"
                          >
                            Update Rating
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Change Password Form */}
          <div className="content-card">
            <h6 className="fw-bold mb-3">Change Password</h6>
            {pwdMessage && <div className="alert alert-success py-2 small">{pwdMessage}</div>}
            {pwdError && <div className="alert alert-danger py-2 small">{pwdError}</div>}

            <form onSubmit={handleChangePassword}>
              <div className="row g-3">
                <div className="col-md-4">
                  <label className="form-label small">Current Password</label>
                  <input
                    type="password"
                    className="form-control form-control-sm"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    required
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label small">New Password</label>
                  <input
                    type="password"
                    className="form-control form-control-sm"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    minLength={6}
                    required
                  />
                </div>
                <div className="col-md-4 d-flex align-items-end">
                  <button type="submit" className="btn btn-primary btn-sm">
                    Update Password
                  </button>
                </div>
              </div>
            </form>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default UserDashboard;
