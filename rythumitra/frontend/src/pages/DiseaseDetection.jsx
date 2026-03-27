import React, { useState } from 'react';
import api from '../api/axios';
import { useTranslation } from 'react-i18next';
import Card from '../components/Card';

const DiseaseDetection = () => {
  const { t } = useTranslation();
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const onFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPreview(URL.createObjectURL(file));
      setResult(null);
      setError('');
    }
  };

  const onUpload = async () => {
    if (!selectedFile) return;

    setLoading(true);
    setError('');
    
    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      const token = localStorage.getItem('token');
      const res = await api.post('/disease/predict', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setResult(res.data.data);
    } catch (err) {
      setError('Failed to analyze image. Please ensure it is a valid photo of a plant leaf.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="disease-detection-page">
      <div className="page-header">
        <h1>{t('detection.title')} 📸</h1>
        <p>{t('detection.subtitle')}</p>
      </div>

      <div className="grid-2">
        <Card className="flex flex-col items-center">
          <h3 className="mb-3">{t('detection.upload_title')}</h3>
          <div 
            className="card" 
            style={{ 
              width: '100%', 
              height: '350px', 
              border: '2px dashed var(--glass-border)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(255, 255, 255, 0.05)',
              overflow: 'hidden',
              cursor: 'pointer',
              position: 'relative',
              padding: '0'
            }}
            onClick={() => document.getElementById('fileInput').click()}
          >
            {preview ? (
              <img src={preview} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <div style={{ textAlign: 'center', padding: '1.5rem' }}>
                <span style={{ fontSize: '3.5rem' }}>📷</span>
                <p style={{ marginTop: '1rem', fontWeight: '700' }}>{t('detection.dropzone_text')}</p>
                <p style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)' }}>{t('detection.dropzone_subtext')}</p>
              </div>
            )}
            <input 
              id="fileInput" 
              type="file" 
              accept="image/*" 
              onChange={onFileChange} 
              style={{ display: 'none' }} 
            />
          </div>

          <button 
            className="btn btn-primary btn-full mt-4" 
            onClick={onUpload}
            disabled={!selectedFile || loading}
          >
            {loading ? t('common.analyzing') : t('detection.run_diagnosis')}
          </button>
        </Card>

        <div className="results-area">
          {error && <div className="alert alert-error">{error}</div>}

          {loading && (
            <Card className="flex-center flex-col py-5 h-full">
              <div className="loading-spinner"></div>
              <p className="mt-2 text-muted">{t('detection.loading_text')}</p>
            </Card>
          )}

          {result && (
            <div className="card animate-fade-in" style={{ height: '100%', borderTop: `6px solid ${result.disease === 'Healthy Plant' ? 'var(--success)' : 'var(--danger)'}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ color: result.disease === 'Healthy Plant' ? 'var(--success)' : 'var(--danger)' }}>
                  {result.disease}
                </h2>
                <span className="badge badge-info">{t('detection.confidence')}: {(result.confidence * 100).toFixed(0)}%</span>
              </div>

              <div style={{ marginTop: '1.5rem' }}>
                <h4 style={{ marginBottom: '0.75rem' }}>{t('detection.treatment_label')}:</h4>
                <div 
                  style={{ 
                    padding: '1.25rem', 
                    background: 'rgba(255,255,255,0.1)', 
                    borderRadius: 'var(--radius-lg)', 
                    borderLeft: '4px solid var(--primary)',
                    border: '1px solid var(--glass-border)'
                  }}
                >
                  <p style={{ fontSize: '0.9375rem' }}>{result.treatment}</p>
                </div>
              </div>

              <div style={{ marginTop: '1.5rem' }}>
                <h4 style={{ marginBottom: '0.75rem' }}>{t('detection.prevention_label')}:</h4>
                <ul style={{ fontSize: '0.875rem', paddingLeft: '1.25rem', opacity: 0.9 }}>
                  <li style={{ marginBottom: '0.5rem' }}>Avoid overhead watering to keep leaves dry.</li>
                  <li style={{ marginBottom: '0.5rem' }}>Ensure proper plant spacing for better airflow.</li>
                  <li>Regularly inspect lower leaves for early spots.</li>
                </ul>
              </div>

              <div style={{ marginTop: 'auto', paddingTop: '2rem' }}>
                <button className="btn btn-outline btn-block">Connect with an Expert</button>
              </div>
            </div>
          )}

          {!result && !loading && (
            <Card className="flex-center flex-col py-5 text-center h-full">
              <span style={{ fontSize: '3rem' }}>🌿</span>
              <h3 className="mt-2">{t('detection.ready_title')}</h3>
              <p className="text-muted">{t('detection.ready_subtitle')}</p>
              <div className="mt-4 grid-2 w-full">
                <div className="p-2 border rounded text-xs">Rice Blast</div>
                <div className="p-2 border rounded text-xs">Tomato Blight</div>
                <div className="p-2 border rounded text-xs">Cotton Rust</div>
                <div className="p-2 border rounded text-xs">Maize Spot</div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default DiseaseDetection;
