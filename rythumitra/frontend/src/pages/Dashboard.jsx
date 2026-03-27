import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';
import Farm3DViewer from '../components/Farm3DViewer';

const Dashboard = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [weather, setWeather] = useState(null);
  const [prices, setPrices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [weatherRes, pricesRes] = await Promise.all([
          api.get('/weather?city=Hyderabad'),
          api.get('/market-prices')
        ]);

        setWeather(weatherRes.data.data);
        setPrices(pricesRes.data.data.slice(0, 6));
      } catch (err) {
        console.error('Failed to fetch dashboard data', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const quickActions = [
    { 
      name: t('nav.advisory'), 
      path: '/crop-advisory', 
      icon: '🌱', 
      desc: t('dashboard.advisory_desc'),
      color: '#1a7a3c'
    },
    { 
      name: t('nav.detection'), 
      path: '/disease-detection', 
      icon: '🔬', 
      desc: t('dashboard.detection_desc'),
      color: '#22c55e'
    },
    { 
      name: t('nav.marketplace'), 
      path: '/marketplace', 
      icon: '🛒', 
      desc: t('dashboard.marketplace_desc'),
      color: '#1a7a3c'
    },
    { 
      name: t('nav.market_prices'), 
      path: '/market-prices', 
      icon: '📊', 
      desc: t('dashboard.prices_desc'),
      color: '#22c55e'
    },
    { 
      name: t('nav.learning'), 
      path: '/learning', 
      icon: '📚', 
      desc: t('dashboard.learning_desc'),
      color: '#1a7a3c'
    },
    { 
      name: t('nav.schemes'), 
      path: '/schemes', 
      icon: '🏛️', 
      desc: t('dashboard.schemes_desc'),
      color: '#22c55e'
    },
  ];

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '600px',
        flexDirection: 'column',
        gap: '1rem'
      }}>
        <div className="loading-spinner"></div>
        <p style={{ color: 'var(--text-secondary)' }}>Syncing Farm Data...</p>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      {/* Page Header */}
      <div className="page-header">
        <h1>{t('dashboard.welcome', { name: user?.full_name?.split(' ')[0] || 'User' })}! 👋</h1>
        <p>{t('dashboard.subtitle')}</p>
      </div>

      {/* Top Stats Row */}
      <div className="grid grid-3" style={{ marginBottom: 'var(--spacing-2xl)' }}>
        {/* Weather Card */}
        <div className="card" style={{
          background: 'var(--sidebar-gradient)',
          border: '1px solid var(--glass-border)',
          color: 'var(--text-primary)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                📍 {weather?.city || 'Hyderabad'}
              </p>
              <h1 style={{ fontSize: '3rem', marginBottom: '0.5rem', color: 'var(--primary)' }}>
                {weather?.temperature || '28'}°C
              </h1>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '0' }}>
                {weather?.condition || 'Clear Sky'} · {weather?.humidity || '65'}% humidity
              </p>
            </div>
            <div style={{ fontSize: '3rem' }}>☁️</div>
          </div>
        </div>

        {/* Quick Stats Card 1 */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <p style={{ 
                color: 'var(--text-tertiary)', 
                fontSize: '0.875rem',
                marginBottom: '0.5rem',
                fontWeight: '500'
              }}>
                ACTIVE CROPS
              </p>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>8</h2>
              <p style={{ color: 'var(--success)', fontSize: '0.875rem' }}>↑ 2 new this month</p>
            </div>
            <div style={{ fontSize: '2.5rem' }}>🌾</div>
          </div>
        </div>

        {/* Quick Stats Card 2 */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <p style={{ 
                color: 'var(--text-tertiary)', 
                fontSize: '0.875rem',
                marginBottom: '0.5rem',
                fontWeight: '500'
              }}>
                SOIL HEALTH
              </p>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Good</h2>
              <p style={{ color: 'var(--success)', fontSize: '0.875rem' }}>Optimal moisture level</p>
            </div>
            <div style={{ fontSize: '2.5rem' }}>🌱</div>
          </div>
        </div>
      </div>

      {/*Market Prices Preview */}
      <div className="grid grid-2" style={{ marginBottom: 'var(--spacing-2xl)' }}>
        <div className="card">
          <div className="card-header" style={{ marginBottom: '1.5rem' }}>
            <div>
              <h3 className="card-title">📈 {t('dashboard.live_market_prices')}</h3>
              <p className="card-subtitle">{t('dashboard.prices_subtitle')}</p>
            </div>
            <Link to="/market-prices" style={{
              color: 'var(--primary)',
              fontSize: '0.875rem',
              fontWeight: '600',
              textDecoration: 'none'
            }}>
              {t('common.view_all')} →
            </Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {prices.slice(0, 4).map((p, idx) => (
                <div key={idx} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '1rem',
                  background: 'rgba(255, 255, 255, 0.2)',
                  backdropFilter: 'blur(5px)',
                  borderRadius: 'var(--radius-lg)',
                  transition: 'all var(--transition-base)',
                  border: '1px solid var(--glass-border)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.4)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
                >
                  <div>
                    <p style={{ fontWeight: '600', marginBottom: '0.25rem' }}>{p.crop}</p>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                      {p.market}
                    </p>
                  </div>
                  <p style={{ 
                    fontWeight: '700', 
                    fontSize: '1.25rem',
                    color: 'var(--primary)'
                  }}>
                    ₹{p.modal_price}/q
                  </p>
                </div>
            ))}
          </div>
        </div>

        {/* Smart Advisory Card */}
        <div className="card" style={{
          background: 'linear-gradient(135deg, rgba(26, 122, 60, 0.05) 0%, rgba(34, 197, 94, 0.05) 100%)',
          borderColor: 'var(--primary-light)',
          borderWidth: '1px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <div>
              <h3 className="card-title" style={{ color: 'var(--primary)' }}>⚡ {t('dashboard.smart_advisory')}</h3>
              <p className="card-subtitle">{t('dashboard.advisory_subtitle')}</p>
            </div>
            <span style={{ fontSize: '2rem' }}>🤖</span>
          </div>
          <div style={{
            padding: '1rem',
            backgroundColor: 'white',
            borderRadius: 'var(--radius-lg)',
            marginBottom: '1rem',
            borderLeft: '4px solid var(--primary)'
          }}>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
              Based on current humidity levels (65%), <strong>it's the ideal time for Paddy fertilization</strong>.
            </p>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-tertiary)' }}>
              Apply NPK fertilizer within the next 48 hours for best results.
            </p>
          </div>
          <Link to="/crop-advisory" className="btn btn-primary w-full">
            {t('dashboard.get_analysis')} →
          </Link>
        </div>
      </div>

      {/* 3D Visualization Section */}
      <div style={{ marginBottom: 'var(--spacing-2xl)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '600' }}>🗺️ {t('dashboard.farm_elevation')}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{t('dashboard.farm_elevation_desc')}</p>
          </div>
          <span style={{ 
            padding: '4px 12px', 
            background: 'var(--glass-bg)', 
            borderRadius: '20px', 
            fontSize: '0.75rem', 
            fontWeight: '600',
            border: '1px solid var(--glass-border)',
            color: 'var(--primary)'
          }}>
            BETA · THREE.JS
          </span>
        </div>
        <div className="card" style={{ padding: '0.5rem', position: 'relative' }}>
          <Farm3DViewer />
        </div>
      </div>

      {/* Quick Actions Grid */}
      <div>
        <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem', fontWeight: '600' }}>
          🚀 {t('dashboard.quick_access')}
        </h3>
        <div className="grid grid-3" style={{ gap: 'var(--spacing-lg)' }}>
          {quickActions.map((action) => (
            <Link 
              key={action.path}
              to={action.path}
              style={{ textDecoration: 'none' }}
            >
              <div className="card" style={{
                cursor: 'pointer',
                height: '100%',
                transition: 'all var(--transition-base)',
                borderTopWidth: '3px',
                borderTopStyle: 'solid',
                borderTopColor: action.color
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
              }}
              >
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '1rem'
                }}>
                  <h4 style={{ color: 'var(--text-primary)' }}>{action.name}</h4>
                  <span style={{ fontSize: '2rem' }}>{action.icon}</span>
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem' }}>
                  {action.desc}
                </p>
                <div style={{
                  marginTop: '1rem',
                  paddingTop: '1rem',
                  borderTop: '1px solid var(--border-light)',
                  color: action.color,
                  fontWeight: '600',
                  fontSize: '0.875rem'
                }}>
                  {t('common.open_tool')} →
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
