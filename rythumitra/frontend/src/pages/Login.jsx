import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import LanguageSwitcher from '../components/LanguageSwitcher';

const Login = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await api.post('/auth/login', formData);
      if (response.data.access_token) {
        setSuccess(t('auth.login_success'));
        login(response.data.user, response.data.access_token);
        setTimeout(() => {
          navigate('/dashboard');
        }, 1500);
      }
    } catch (err) {
      console.error('Login error:', err);
      setError(err.response?.data?.detail || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="layout" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem'
    }}>
      <div className="card" style={{
        width: '100%',
        maxWidth: '420px',
        padding: '0',
        overflow: 'hidden',
        border: '1px solid var(--glass-border)',
        boxShadow: 'var(--glass-shadow)'
      }}>
        {/* Header with gradient */}
        <div style={{
          background: 'linear-gradient(135deg, #1a7a3c 0%, #22c55e 100%)',
          padding: '3rem 2rem 2rem',
          textAlign: 'center',
          color: 'white'
        }}>
          <div style={{
            fontSize: '3rem',
            marginBottom: '1rem',
            lineHeight: '1'
          }}>
            🌾
          </div>
          <h1 style={{
            fontSize: '1.875rem',
            fontWeight: '700',
            marginBottom: '0.5rem'
          }}>
            RythuMitra
          </h1>
          <p style={{
            fontSize: '0.9375rem',
            opacity: '0.9'
          }}>
            {t('auth.tagline')}
          </p>
          <div style={{ marginTop: '1.5rem' }}>
            <LanguageSwitcher />
          </div>
        </div>

        {/* Form Content */}
        <div style={{ padding: '2rem' }}>
          <h2 style={{
            fontSize: '1.5rem',
            fontWeight: '600',
            marginBottom: '0.5rem',
            color: 'var(--text-primary)'
          }}>
            {t('auth.welcome_back')}
          </h2>
          <p style={{
            color: 'var(--text-secondary)',
            marginBottom: '2rem',
            fontSize: '0.9375rem'
          }}>
            {t('auth.signin_desc')}
          </p>

          {error && (
            <div style={{
              backgroundColor: 'rgba(239, 68, 68, 0.1)',
              color: '#dc2626',
              padding: '0.75rem 1rem',
              borderRadius: '0.5rem',
              marginBottom: '1.5rem',
              fontSize: '0.875rem',
              border: '1px solid rgba(239, 68, 68, 0.2)'
            }}>
              ⚠️ {error}
            </div>
          )}

          {success && (
            <div style={{
              backgroundColor: 'rgba(16, 185, 129, 0.1)',
              color: '#059669',
              padding: '0.75rem 1rem',
              borderRadius: '0.5rem',
              marginBottom: '1.5rem',
              fontSize: '0.875rem',
              border: '1px solid rgba(16, 185, 129, 0.2)'
            }}>
              ✓ {success}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">{t('auth.email_label')}</label>
              <input
                type="email"
                name="email"
                className="form-input"
                placeholder={t('auth.email_placeholder')}
                value={formData.email}
                onChange={handleChange}
                required
                style={{ width: '100%' }}
              />
            </div>

            <div className="form-group">
              <label className="form-label">{t('auth.password_label')}</label>
              <input
                type="password"
                name="password"
                className="form-input"
                placeholder={t('auth.password_placeholder')}
                value={formData.password}
                onChange={handleChange}
                required
                style={{ width: '100%' }}
              />
            </div>

            <button 
              type="submit" 
              className="btn btn-primary btn-lg w-full"
              disabled={loading}
              style={{
                marginTop: '1.5rem',
                marginBottom: '1.5rem',
                width: '100%'
              }}
            >
              {loading ? t('auth.signing_in') : t('auth.signin_btn')}
            </button>
          </form>

          <div style={{
            textAlign: 'center',
            paddingTop: '1.5rem',
            borderTop: '1px solid var(--border-light)'
          }}>
            <p style={{
              color: 'var(--text-secondary)',
              marginBottom: '0.5rem'
            }}>
              {t('auth.no_account')}
            </p>
            <Link to="/register" style={{
              color: 'var(--primary)',
              fontWeight: '600',
              textDecoration: 'none',
              transition: 'all var(--transition-fast)'
            }}
            onMouseEnter={(e) => e.target.style.color = 'var(--primary-light)'}
            onMouseLeave={(e) => e.target.style.color = 'var(--primary)'}
            >
              {t('auth.create_account_link')} →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
