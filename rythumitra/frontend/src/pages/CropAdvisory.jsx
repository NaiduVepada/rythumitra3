import React, { useState } from 'react';
import api from '../api/axios';
import { useTranslation } from 'react-i18next';
import Card from '../components/Card';

const CropAdvisory = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    soil_type: 'loamy',
    season: 'Kharif',
    location: ''
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const res = await api.post('/advisory', formData);
      setResult(res.data.data);
    } catch (err) {
      setError('Failed to generate recommendation. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="crop-advisory-page">
      <div className="page-header">
        <h1>{t('advisory.title')} 🌱</h1>
        <p>{t('advisory.subtitle')}</p>
      </div>

      <div className="grid-2">
        <Card>
          <h3 className="mb-3">{t('advisory.form_title')}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">{t('advisory.soil_type')}</label>
              <select 
                name="soil_type" 
                className="form-control" 
                value={formData.soil_type}
                onChange={handleChange}
              >
                <option value="loamy">Loamy Soil</option>
                <option value="clay">Clay Soil</option>
                <option value="sandy">Sandy Soil</option>
                <option value="black">Black Soil</option>
                <option value="red">Red Soil</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">{t('advisory.season')}</label>
              <select 
                name="season" 
                className="form-control"
                value={formData.season}
                onChange={handleChange}
              >
                <option value="Kharif">Kharif (June - Oct)</option>
                <option value="Rabi">Rabi (Nov - March)</option>
                <option value="Summer">Summer (April - May)</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">{t('advisory.location')}</label>
              <input 
                type="text" 
                name="location" 
                className="form-control" 
                placeholder="e.g. Guntur"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary btn-full mt-2" disabled={loading}>
              {loading ? t('common.analyzing') : t('advisory.get_recommendation')}
            </button>
          </form>
        </Card>

        <div className="results-area">
          {error && <div className="alert alert-error">{error}</div>}
          
          {loading && (
            <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '3rem' }}>
              <div className="loading-spinner"></div>
              <p style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>{t('advisory.loading_text')}</p>
            </div>
          )}

          {result && (
            <div className="card animate-fade-in" style={{ borderLeft: '5px solid var(--primary)', background: 'rgba(26, 122, 60, 0.1)', backdropFilter: 'blur(10px)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ color: 'var(--primary)', margin: 0 }}>{result.recommended_crop}</h2>
                <span className="badge badge-success">Confidence: {(result.confidence * 100).toFixed(0)}%</span>
              </div>
              <p style={{ marginTop: '1.5rem', fontWeight: '700' }}>Why this crop?</p>
              <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)' }}>{result.notes}</p>
              
              <div style={{ marginTop: '1.5rem', padding: '1.25rem', background: 'rgba(255,255,255,0.2)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--glass-border)' }}>
                <p style={{ fontSize: '0.875rem' }}><strong>Recommended Fertilizers:</strong> NPK 20:20:20, Organic Manure</p>
                <p style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}><strong>Water Requirement:</strong> Moderate (once every 4-5 days)</p>
              </div>

              <button className="btn btn-outline btn-sm" style={{ marginTop: '1.5rem' }}>Download Report (PDF)</button>
            </div>
          )}

          {!result && !loading && (
            <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '3rem', textAlign: 'center' }}>
              <span style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>🌾</span>
              <h3>{t('advisory.ready_title')}</h3>
              <p style={{ color: 'var(--text-secondary)' }}>{t('advisory.ready_subtitle')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CropAdvisory;
