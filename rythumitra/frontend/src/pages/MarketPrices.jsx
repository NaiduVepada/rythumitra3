import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { useTranslation } from 'react-i18next';

const MarketPrices = () => {
  const { t } = useTranslation();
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

  const getPriceTrend = (modal, min, max) => {
    const percentage = ((modal - min) / (max - min)) * 100;
    if (percentage >= 80) return { icon: '📈', text: 'High', color: 'var(--success)' };
    if (percentage >= 50) return { icon: '➡️', text: 'Stable', color: 'var(--warning)' };
    return { icon: '📉', text: 'Low', color: 'var(--danger)' };
  };

  return (
    <div className="animate-fade-in">
      {/* Page Header */}
      <div className="page-header">
        <h1>📊 {t('nav.market_prices')}</h1>
        <p>{t('prices.subtitle')}</p>
      </div>

      {/* Filters Card */}
      <div className="card" style={{ marginBottom: 'var(--spacing-2xl)', border: '1px solid var(--glass-border)' }}>
        <h3 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>🔍 {t('prices.filter_title')}</h3>
        <div className="grid grid-3" style={{ gap: 'var(--spacing-lg)' }}>
          <div className="form-group">
            <label className="form-label">{t('prices.search_crop')}</label>
            <input
              type="text"
              name="crop"
              className="form-input"
              placeholder={t('prices.search_placeholder')}
              value={filters.crop}
              onChange={handleFilterChange}
            />
          </div>
          <div className="form-group">
            <label className="form-label">{t('prices.select_market')}</label>
            <select
              name="market"
              className="form-input"
              value={filters.market}
              onChange={handleFilterChange}
            >
              <option value="">{t('prices.all_markets')}</option>
              {markets.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end' }}>
            <button
              className="btn btn-secondary w-full"
              onClick={() => setFilters({ crop: '', market: '' })}
            >
              {t('prices.clear_filters')}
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
          <p style={{ color: 'var(--text-secondary)' }}>{t('prices.loading')}</p>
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
              {t('prices.showing')} <strong>{filteredPrices.length}</strong> {t('prices.records')}
            </p>
            <span style={{
              backgroundColor: 'var(--bg-secondary)',
              padding: '0.5rem 1rem',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.875rem',
              color: 'var(--text-secondary)'
            }}>
              {t('prices.last_updated')}: {t('common.today')}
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
                {t('prices.no_data')}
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
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                        <h4 style={{ margin: 0 }}>{p.crop}</h4>
                        <span style={{ 
                          fontSize: '0.75rem', 
                          padding: '2px 8px', 
                          borderRadius: '12px',
                          backgroundColor: getPriceTrend(p.modal_price, p.min_price, p.max_price).color,
                          color: 'white',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px'
                        }}>
                          {getPriceTrend(p.modal_price, p.min_price, p.max_price).icon} {getPriceTrend(p.modal_price, p.min_price, p.max_price).text}
                        </span>
                      </div>
                      <p style={{
                        fontSize: '0.875rem',
                        color: 'var(--text-secondary)'
                      }}>
                        📍 {p.market}
                      </p>
                    </div>
                  </div>

                  <div style={{
                    background: 'rgba(26, 122, 60, 0.1)',
                    backdropFilter: 'blur(5px)',
                    padding: 'var(--spacing-md)',
                    borderRadius: 'var(--radius-lg)',
                    marginBottom: 'var(--spacing-lg)',
                    border: '1px solid var(--glass-border)',
                    borderLeft: `4px solid ${getPriceColor(p.modal_price, p.min_price, p.max_price)}`
                  }}>
                    <p style={{
                      fontSize: '0.875rem',
                      color: 'var(--text-secondary)',
                      marginBottom: '0.25rem'
                    }}>
                      {t('prices.modal_price')}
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
                      {t('prices.per_quintal')}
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
                        {t('prices.min_label')}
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
                        {t('prices.max_label')}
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
                    {t('prices.reported')}: {p.date_reported}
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
            <h4 style={{ marginBottom: 'var(--spacing-sm)' }}>💡 {t('prices.tip_title')}</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem', marginBottom: '0' }}>
              {t('prices.tip_content')}
            </p>
          </div>
        </>
      )}
    </div>
  );
};

export default MarketPrices;
