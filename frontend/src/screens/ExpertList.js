import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getExperts, getCategories } from '../services/api';

const ExpertList = () => {
  const [experts, setExperts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});
  
  // Filters
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchExperts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, search, category]);

  const fetchCategories = async () => {
    try {
      const response = await getCategories();
      setCategories(response.data);
    } catch (err) {
      console.error('Error fetching categories:', err);
    }
  };

  const fetchExperts = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await getExperts(page, 6, search, category);
      setExperts(response.data.experts);
      setPagination(response.data.pagination);
    } catch (err) {
      setError('Failed to load experts. Please try again.');
      console.error('Error fetching experts:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  const handleCategoryChange = (e) => {
    setCategory(e.target.value);
    setPage(1);
  };

  if (loading && experts.length === 0) {
    return <div className="loading">Loading experts...</div>;
  }

  return (
    <div className="expert-list">
      <div className="expert-list-header">
        <h1>Find an Expert</h1>
        
        <div className="filters">
          <input
            type="text"
            placeholder="Search by name..."
            value={search}
            onChange={handleSearchChange}
          />
          <select value={category} onChange={handleCategoryChange}>
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && <div className="error">{error}</div>}

      <div className="expert-grid">
        {experts.map((expert) => (
          <Link 
            to={`/expert/${expert._id}`} 
            key={expert._id} 
            className="expert-card"
          >
            <img 
              src={expert.image} 
              alt={expert.name} 
              className="expert-image"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/300x200?text=Expert';
              }}
            />
            <div className="expert-info">
              <h3>{expert.name}</h3>
              <p className="expert-category">{expert.category}</p>
              <div className="expert-meta">
                <span>⭐ {expert.rating}</span>
                <span>{expert.experience} years exp.</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {experts.length === 0 && !loading && (
        <div className="no-bookings">No experts found matching your criteria.</div>
      )}

      {pagination.totalPages > 1 && (
        <div className="pagination">
          <button 
            onClick={() => setPage(p => p - 1)}
            disabled={page === 1}
          >
            Previous
          </button>
          <span>Page {page} of {pagination.totalPages}</span>
          <button 
            onClick={() => setPage(p => p + 1)}
            disabled={page === pagination.totalPages}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default ExpertList;
