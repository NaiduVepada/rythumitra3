import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import api from '../api/axios';
import LanguageSwitcher from '../components/LanguageSwitcher';

const Register = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    password: '',
    role: 'farmer',
    phone: '',
    location: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await api.post('/auth/register', formData);
      if (response.data) {
        setSuccess(t('auth.register_success'));

        // Trigger OTP send automatically after registration
        try {
            await api.post('/otp/send-otp', { email: formData.email });
            setTimeout(() => {
                navigate('/verify-email', { state: { email: formData.email, from: 'register' } });
            }, 1500);
        } catch (otpErr) {
            console.error('Failed to send initial OTP', otpErr);
            // Even if OTP send fails, go to verification page where they can "Resend"
            navigate('/verify-email', { state: { email: formData.email, from: 'register' } });
        }
      }
    } catch (err) {
      setError(err.response?.data?.detail || 'Registration failed. Please try again.');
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
        maxWidth: '500px',
        padding: '2.5rem',
        border: '1px solid var(--glass-border)',
        boxShadow: 'var(--glass-shadow)'
      }}>
        <div className="auth-logo" style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <span className="logo-emoji" style={{ fontSize: '3rem' }}>🌾</span>
          <h2 style={{ fontSize: '2rem', marginTop: '1rem' }}>{t('auth.join_title')}</h2>
          <p style={{ color: 'var(--text-secondary)' }}>{t('auth.tagline')}</p>
          <div style={{ marginTop: '1rem' }}>
            <LanguageSwitcher />
          </div>
        </div>

        {error && <div className="alert alert-error mb-3">{error}</div>}
        {success && <div className="alert alert-success mb-3">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">{t('auth.fullname_label')}</label>
            <input
              type="text"
              name="full_name"
              className="form-control"
              placeholder={t('auth.fullname_placeholder')}
              value={formData.full_name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">{t('auth.email_label')}</label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder={t('auth.email_placeholder')}
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">{t('auth.password_label')}</label>
            <input
              type="password"
              name="password"
              className="form-control"
              placeholder={t('auth.password_min')}
              value={formData.password}
              onChange={handleChange}
              required
              minLength="6"
            />
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">{t('auth.role_label')}</label>
              <select
                name="role"
                className="form-control"
                value={formData.role}
                onChange={handleChange}
              >
                <option value="farmer">{t('common.farmer')}</option>
                <option value="admin">{t('common.admin')}</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">{t('auth.location_label')}</label>
              <input
                type="text"
                name="location"
                className="form-control"
                placeholder={t('auth.location_placeholder')}
                value={formData.location}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Phone Number (Optional)</label>
            <input
              type="text"
              name="phone"
              className="form-control"
              placeholder="+91 XXXXX XXXXX"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn btn-primary btn-full mt-2" disabled={loading}>
            {loading ? t('auth.creating_account') : t('auth.register_btn')}
          </button>
        </form>

        <div className="text-center mt-3">
          <p className="text-sm">
            {t('auth.have_account')} <Link to="/login" className="font-bold">{t('auth.login_link')}</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
