import React, { useState, useEffect } from 'react';
import api from '../api/axios';

const MarketPrices = () => {
  const [prices, setPrices] = useState([]);
  const [filteredPrices, setFilteredPrices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    crop: '',
    market: ''
  });

  const markets = ['Guntur', 'Warangal', 'Nizamabad', 'Khammam'];

  useEffect(() => {
    const fetchPrices = async () => {
      setLoading(true);
      try {
        const res = await api.get('/market-prices');
        setPrices(res.data.data);
        setFilteredPrices(res.data.data);
      } catch (err) {
        console.error('Failed to fetch market prices');
      } finally {
        setLoading(false);
      }
    };

    fetchPrices();
  }, []);

  useEffect(() => {
    let result = prices;
    
    if (filters.crop) {
      result = result.filter(p => p.crop.toLowerCase().includes(filters.crop.toLowerCase()));
    }
    
    if (filters.market) {
      result = result.filter(p => p.market === filters.market);
    }
    
    setFilteredPrices(result);
  }, [filters, prices]);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const getPriceColor = (modal, min, max) => {
    const percentage = ((modal - min) / (max - min)) * 100;
    if (percentage >= 80) return 'var(--success)';
    if (percentage >= 50) return 'var(--warning)';
    return 'var(--danger)';
  };

  const getPriceTrend = (modal, max) => {
    const percentage = ((modal - min) / max) * 100;
    if (percentage >= 90) return { icon: '📈', text: 'High', color: 'var(--success)' };
    if (percentage >= 55) return { icon: '➡️', text: 'Stable', color: 'var(--warning)' };
    return { icon: '📉', text: 'Low', color: 'var(--danger)' };
  };

  return (
    <div className="animate-fade-in">
      {/* Page Header */}
      <div className="page-header">
        <h1>📊 Market Prices</h1>
        <p>Real-time commodity prices from major mandi markets</p>
      </div>

      {/* Filters Card */}
      <div className="card" style={{ marginBottom: 'var(--spacing-2xl)' }}>
        <h3 className="card-title" style={{ marginBottom: '1.5rem' }}>🔍 Filter Prices</h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: 'var(--spacing-lg)'
        }}>
          <div className="form-group" style={{ marginBottom: '0' }}>
            <label className="form-label">Search Crop</label>
            <input
              type="text"
              name="crop"
              className="form-input"
              placeholder="e.g. Rice, Wheat, Cotton..."
              value={filters.crop}
              onChange={handleFilterChange}
              style={{ width: '100%' }}
            />
          </div>
          <div className="form-group" style={{ marginBottom: '0' }}>
            <label className="form-label">Select Market</label>
            <select
              name="market"
              className="form-input"
              value={filters.market}
              onChange={handleFilterChange}
              style={{ width: '100%' }}
            >
              <option value="">All Markets</option>
              {markets.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>
          <div style={{
            display: 'flex',
            alignItems: 'flex-end',
            gap: 'var(--spacing-md)'
          }}>
            <button
              className="btn btn-secondary"
              onClick={() => setFilters({ crop: '', market: '' })}
              style={{ width: '100%' }}
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Loading State */}
      {loading ? (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '400px',
          flexDirection: 'column',
          gap: 'var(--spacing-lg)'
        }}>
          <div className="loading-spinner"></div>
          <p style={{ color: 'var(--text-secondary)' }}>Fetching latest mandi rates...</p>
        </div>
      ) : (
        <>
          {/* Results Count */}
          <div style={{
            marginBottom: 'var(--spacing-lg)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <p style={{ color: 'var(--text-secondary)' }}>
              Showing <strong>{filteredPrices.length}</strong> price records
            </p>
            <span style={{
              backgroundColor: 'var(--bg-secondary)',
              padding: '0.5rem 1rem',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.875rem',
              color: 'var(--text-secondary)'
            }}>
              Last updated: Today
            </span>
          </div>

          {/* Price Cards Grid */}
          {filteredPrices.length === 0 ? (
            <div style={{
              backgroundColor: 'var(--bg-secondary)',
              padding: 'var(--spacing-2xl)',
              borderRadius: 'var(--radius-lg)',
              textAlign: 'center'
            }}>
              <p style={{ color: 'var(--text-secondary)' }}>
                No price data found for your filters. Try adjusting them.
              </p>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: 'var(--spacing-lg)'
            }}>
              {filteredPrices.map((p, idx) => (
                <div
                  key={idx}
                  className="card"
                  style={{
                    cursor: 'pointer',
                    transition: 'all var(--transition-base)',
                    borderTopWidth: '4px',
                    borderTopStyle: 'solid',
                    borderTopColor: getPriceColor(p.modal_price, p.min_price, p.max_price)
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                  }}
                >
                  {/* Crop Name and Market */}
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: 'var(--spacing-md)'
                  }}>
                    <div>
                      <h4 style={{ marginBottom: '0.25rem' }}>{p.crop}</h4>
                      <p style={{
                        fontSize: '0.875rem',
                        color: 'var(--text-secondary)'
                      }}>
                        📍 {p.market}
                      </p>
                    </div>
                  </div>

                  {/* Modal Price (Highlighted) */}
                  <div style={{
                    backgroundColor: `rgba(26, 122, 60, 0.05)`,
                    padding: 'var(--spacing-md)',
                    borderRadius: 'var(--radius-md)',
                    marginBottom: 'var(--spacing-lg)',
                    borderLeft: `4px solid ${getPriceColor(p.modal_price, p.min_price, p.max_price)}`
                  }}>
                    <p style={{
                      fontSize: '0.875rem',
                      color: 'var(--text-secondary)',
                      marginBottom: '0.25rem'
                    }}>
                      Current Modal Price
                    </p>
                    <div style={{
                      fontSize: '1.875rem',
                      fontWeight: '700',
                      color: 'var(--primary)',
                      marginBottom: '0.25rem'
                    }}>
                      ₹{p.modal_price}/q
                    </div>
                    <p style={{
                      fontSize: '0.75rem',
                      color: 'var(--text-tertiary)'
                    }}>
                      per quintal
                    </p>
                  </div>

                  {/* Price Range */}
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 'var(--spacing-md)',
                    marginBottom: 'var(--spacing-lg)',
                    paddingBottom: 'var(--spacing-lg)',
                    borderBottom: '1px solid var(--border-light)'
                  }}>
                    <div>
                      <p style={{
                        fontSize: '0.75rem',
                        color: 'var(--text-tertiary)',
                        marginBottom: '0.25rem',
                        fontWeight: '500'
                      }}>
                        MINIMUM
                      </p>
                      <p style={{
                        fontSize: '1.25rem',
                        fontWeight: '600',
                        color: 'var(--danger)'
                      }}>
                        ₹{p.min_price}
                      </p>
                    </div>
                    <div>
                      <p style={{
                        fontSize: '0.75rem',
                        color: 'var(--text-tertiary)',
                        marginBottom: '0.25rem',
                        fontWeight: '500'
                      }}>
                        MAXIMUM
                      </p>
                      <p style={{
                        fontSize: '1.25rem',
                        fontWeight: '600',
                        color: 'var(--success)'
                      }}>
                        ₹{p.max_price}
                      </p>
                    </div>
                  </div>

                  {/* Last Updated */}
                  <p style={{
                    fontSize: '0.875rem',
                    color: 'var(--text-tertiary)',
                    textAlign: 'center'
                  }}>
                    Updated: {p.date_reported}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Tips Card */}
          <div style={{
            marginTop: 'var(--spacing-2xl)',
            padding: 'var(--spacing-lg)',
            backgroundColor: 'rgba(26, 122, 60, 0.05)',
            borderLeft: '4px solid var(--primary)',
            borderRadius: 'var(--radius-lg)'
          }}>
            <h4 style={{ marginBottom: 'var(--spacing-sm)' }}>💡 Pro Tip</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem', marginBottom: '0' }}>
              Modal price represents the most common price at which the commodity was traded. 
              For best results, sell when the modal price is close to the maximum price (green color).
            </p>
          </div>
        </>
      )}
    </div>
  );
};

export default MarketPrices;
