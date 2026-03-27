import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Card from '../components/Card';

const Schemes = () => {
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('');
  const [expandedScheme, setExpandedScheme] = useState(null);

  useEffect(() => {
    const fetchSchemes = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:8000/api/schemes', {
          headers: { Authorization: `Bearer ${token}` },
          params: { category: activeCategory }
        });
        setSchemes(res.data.data);
      } catch (err) {
        console.error('Failed to fetch schemes');
      } finally {
        setLoading(false);
      }
    };
    fetchSchemes();
  }, [activeCategory]);

  const categories = ['Income Support', 'Crop Insurance', 'Investment Support', 'Credit & Loans', 'Sustainable Farming', 'Market Access', 'Soil Health'];

  return (
    <div className="schemes-page">
      <div className="page-header">
        <h1>Government Schemes 🏛️</h1>
        <p>Explore welfare and subsidy schemes by Central and State governments for farmers.</p>
      </div>

      <div className="flex gap-md mb-xl overflow-x-auto pb-sm no-scrollbar">
        <button 
          className={`btn ${activeCategory === '' ? 'btn-primary' : 'btn-secondary'} card`}
          style={{ 
            padding: 'var(--spacing-sm) var(--spacing-lg)',
            border: activeCategory === '' ? 'none' : '1px solid var(--glass-border)',
            background: activeCategory === '' ? 'var(--primary)' : 'var(--glass-bg)',
            backdropFilter: 'blur(10px)',
            whiteSpace: 'nowrap'
          }}
          onClick={() => setActiveCategory('')}
        >
          All Schemes
        </button>
        {categories.map((cat) => (
          <button 
            key={cat}
            className={`btn ${activeCategory === cat ? 'btn-primary' : 'btn-secondary'} card`}
            style={{ 
              padding: 'var(--spacing-sm) var(--spacing-lg)',
              border: activeCategory === cat ? 'none' : '1px solid var(--glass-border)',
              background: activeCategory === cat ? 'var(--primary)' : 'var(--glass-bg)',
              backdropFilter: 'blur(10px)',
              whiteSpace: 'nowrap'
            }}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loading-container"><div className="loading-spinner"></div><p>Searching govt database...</p></div>
      ) : (
        <div className="grid grid-2 animate-fade-in">
          {schemes.map((scheme) => (
            <div key={scheme.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <span className="badge badge-primary" style={{ background: 'var(--primary-light)', color: 'white' }}>{scheme.category}</span>
                <span style={{ fontSize: '0.75rem', fontWeight: '600', opacity: 0.7 }}>{scheme.ministry}</span>
              </div>
              <h3 style={{ marginBottom: '0.75rem' }}>{scheme.name}</h3>
              <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{scheme.description}</p>
              
              <div style={{ padding: '1rem', background: 'rgba(26, 122, 60, 0.1)', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', borderLeft: '4px solid var(--primary)' }}>
                <small style={{ fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', opacity: 0.7 }}>Benefit Amount:</small>
                <p style={{ margin: '0.25rem 0 0', fontWeight: '600', color: 'var(--primary)' }}>{scheme.benefit}</p>
              </div>

              {expandedScheme === scheme.id ? (
                <div className="animate-fade-in" style={{ padding: '1.25rem', background: 'rgba(255,255,255,0.1)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--glass-border)' }}>
                  <h4 style={{ fontSize: '0.875rem', fontWeight: '700' }}>Eligibility:</h4>
                  <p style={{ fontSize: '0.8125rem', marginTop: '0.5rem', marginBottom: '1rem', opacity: 0.9 }}>{scheme.eligibility}</p>
                  <h4 style={{ fontSize: '0.875rem', fontWeight: '700' }}>How to Apply:</h4>
                  <p style={{ fontSize: '0.8125rem', marginTop: '0.5rem', opacity: 0.9 }}>{scheme.how_to_apply}</p>
                  <button 
                    className="btn btn-primary w-full"
                    style={{ marginTop: '1.5rem' }}
                    onClick={() => window.open(scheme.official_url, '_blank')}
                  >
                    Apply Online Now
                  </button>
                </div>
              ) : (
                <button 
                  className="btn btn-outline btn-block" 
                  style={{ marginTop: 'auto' }}
                  onClick={() => setExpandedScheme(scheme.id)}
                >
                  View Details & Apply
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Schemes;
