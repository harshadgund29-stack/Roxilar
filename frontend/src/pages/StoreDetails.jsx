import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Footer from '../components/Footer.jsx';
import RatingStars from '../components/RatingStars.jsx';
import api, { getStoredUser } from '../api/api.js';

function StoreDetails() {
  const { id } = useParams();
  const user = getStoredUser();

  const [store, setStore] = useState(null);
  const [ratings, setRatings] = useState([]);
  const [ratingValue, setRatingValue] = useState(0);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStoreData();
  }, [id]);

  const fetchStoreData = async () => {
    setLoading(true);
    try {
      const storeResponse = await api.get(`/stores/${id}`);
      const ratingsResponse = await api.get(`/stores/${id}/ratings`);
      setStore(storeResponse.data);
      setRatings(ratingsResponse.data);

      if (storeResponse.data.userRating) {
        setRatingValue(storeResponse.data.userRating);
        setComment(storeResponse.data.userComment || '');
      }
    } catch (err) {
      setError('Failed to load store details.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitRating = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    if (ratingValue < 1 || ratingValue > 5) {
      setError('Please select a star rating from 1 to 5.');
      return;
    }

    try {
      if (store.userRating) {
        await api.put(`/user/stores/${id}/ratings`, { ratingValue, comment });
        setMessage('Your rating has been updated.');
      } else {
        await api.post(`/user/stores/${id}/ratings`, { ratingValue, comment });
        setMessage('Your rating has been submitted.');
      }
      fetchStoreData();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not submit rating.');
    }
  };

  return (
    <div className="app-wrapper">
      <Navbar />
      <div className="app-body">
        <Sidebar />
        <main className="main-content">
          <div className="mb-3">
            <Link to="/stores" className="btn btn-outline-secondary btn-sm">
              &larr; Back to Stores
            </Link>
          </div>

          {loading ? (
            <p className="text-muted">Loading store details...</p>
          ) : !store ? (
            <div className="alert alert-danger">{error || 'Store not found.'}</div>
          ) : (
            <>
              <div className="content-card">
                <h4 className="fw-bold mb-1">{store.name}</h4>
                <p className="text-muted mb-1"><strong>Address:</strong> {store.address}</p>
                <p className="text-muted mb-1"><strong>Email:</strong> {store.email}</p>
                <p className="text-muted mb-3"><strong>Owner:</strong> {store.ownerName}</p>

                <div className="d-flex align-items-center gap-2">
                  <RatingStars value={store.averageRating} />
                  <span className="fw-bold fs-5">{store.averageRating.toFixed(2)}</span>
                  <span className="text-muted small">
                    ({store.totalRatings} rating{store.totalRatings === 1 ? '' : 's'})
                  </span>
                </div>
              </div>

              {/* Only NORMAL_USER can submit or update ratings */}
              {user && user.role === 'NORMAL_USER' && (
                <div className="content-card">
                  <h6 className="fw-bold mb-3">
                    {store.userRating ? 'Update Your Rating' : 'Submit a Rating'}
                  </h6>

                  {message && <div className="alert alert-success py-2 small">{message}</div>}
                  {error && <div className="alert alert-danger py-2 small">{error}</div>}

                  <form onSubmit={handleSubmitRating}>
                    <div className="mb-3">
                      <label className="form-label small d-block">Select Rating (1 to 5)</label>
                      <RatingStars
                        value={ratingValue}
                        interactive={true}
                        onChange={(val) => setRatingValue(val)}
                      />
                      <span className="small text-muted ms-2">
                        {ratingValue > 0 ? `${ratingValue} star(s) selected` : 'Click a star to rate'}
                      </span>
                    </div>

                    <div className="mb-3">
                      <label className="form-label small">Comment (Optional)</label>
                      <textarea
                        className="form-control form-control-sm"
                        rows="2"
                        maxLength={500}
                        placeholder="Share your experience with this store"
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                      />
                    </div>

                    <button type="submit" className="btn btn-primary btn-sm">
                      {store.userRating ? 'Update Rating' : 'Submit Rating'}
                    </button>
                  </form>
                </div>
              )}

              {/* All Ratings List */}
              <div className="content-card">
                <h6 className="fw-bold mb-3">Customer Ratings ({ratings.length})</h6>
                {ratings.length === 0 ? (
                  <p className="text-muted small mb-0">No ratings submitted for this store yet.</p>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-bordered table-sm align-middle mb-0">
                      <thead className="table-light">
                        <tr>
                          <th>User</th>
                          <th>Rating</th>
                          <th>Comment</th>
                        </tr>
                      </thead>
                      <tbody>
                        {ratings.map((item) => (
                          <tr key={item.id}>
                            <td>{item.userName}</td>
                            <td>
                              <div className="d-flex align-items-center gap-2">
                                <RatingStars value={item.ratingValue} />
                                <span className="small text-muted">{item.ratingValue}/5</span>
                              </div>
                            </td>
                            <td>{item.comment || '-'}</td>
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

export default StoreDetails;
