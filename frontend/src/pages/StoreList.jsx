import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Sidebar from '../components/Sidebar.jsx';
import Footer from '../components/Footer.jsx';
import RatingStars from '../components/RatingStars.jsx';
import api from '../api/api.js';

function StoreList() {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState('');
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async (paramsOverride) => {
    setLoading(true);
    try {
      const params = paramsOverride || { search, address };
      const response = await api.get('/stores', { params });
      setStores(response.data);
    } catch (err) {
      setError('Failed to load stores.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchStores();
  };

  const handleClear = () => {
    setSearch('');
    setAddress('');
    fetchStores({ search: '', address: '' });
  };

  return (
    <div className="app-wrapper">
      <Navbar />
      <div className="app-body">
        <Sidebar />
        <main className="main-content">
          <h4 className="fw-bold mb-4">Stores Directory</h4>

          {error && <div className="alert alert-danger py-2 small">{error}</div>}

          <div className="content-card">
            <form onSubmit={handleSearch}>
              <div className="row g-2">
                <div className="col-md-5">
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="Search stores by name"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
                <div className="col-md-5">
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="Filter by address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </div>
                <div className="col-md-2 d-flex gap-1">
                  <button type="submit" className="btn btn-primary btn-sm flex-fill">
                    Search
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-secondary btn-sm"
                    onClick={handleClear}
                  >
                    Clear
                  </button>
                </div>
              </div>
            </form>
          </div>

          {loading ? (
            <p className="text-muted">Loading stores...</p>
          ) : stores.length === 0 ? (
            <div className="content-card text-center text-muted">
              No stores matched your search.
            </div>
          ) : (
            <div className="row g-3">
              {stores.map((store) => (
                <div key={store.id} className="col-md-6 col-lg-4">
                  <div className="content-card h-100 d-flex flex-column justify-content-between mb-0">
                    <div>
                      <h5 className="fw-bold mb-1">{store.name}</h5>
                      <p className="text-muted small mb-2">{store.address}</p>
                      <p className="text-muted small mb-2">{store.email}</p>

                      <div className="d-flex align-items-center gap-2 mb-2">
                        <RatingStars value={store.averageRating} />
                        <span className="small fw-semibold">
                          {store.averageRating.toFixed(2)}
                        </span>
                        <span className="small text-muted">
                          ({store.totalRatings} rating{store.totalRatings === 1 ? '' : 's'})
                        </span>
                      </div>

                      {store.userRating && (
                        <div className="small text-success mb-2">
                          Your rating: <strong>{store.userRating}/5</strong>
                        </div>
                      )}
                    </div>

                    <Link
                      to={`/stores/${store.id}`}
                      className="btn btn-outline-primary btn-sm w-100 mt-2"
                    >
                      View Details &amp; Rate
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default StoreList;
