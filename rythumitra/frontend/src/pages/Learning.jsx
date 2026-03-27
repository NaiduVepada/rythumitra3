import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { useTranslation } from 'react-i18next';
import VideoCard from '../components/VideoCard';

const Learning = () => {
  const { t } = useTranslation();
  const [videos, setVideos] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedVideo, setSelectedVideo] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [videoRes, catRes] = await Promise.all([
          api.get('/learning', { params: { category: activeCategory } }),
          api.get('/learning/categories')
        ]);
        setVideos(videoRes.data.data);
        setCategories(catRes.data.data);
      } catch (err) {
        console.error('Failed to fetch learning resources');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [activeCategory]);

  return (
    <div className="learning-page">
      <div className="page-header">
        <h1>{t('learning.title')} 🎥</h1>
        <p>{t('learning.subtitle')}</p>
      </div>

      <div className="flex gap-md mb-xl overflow-x-auto pb-sm no-scrollbar">
        <button 
          className={`btn ${activeCategory === '' ? 'btn-primary' : 'btn-secondary'} card`}
          style={{ 
            padding: 'var(--spacing-sm) var(--spacing-lg)',
            border: activeCategory === '' ? 'none' : '1px solid var(--glass-border)',
            background: activeCategory === '' ? 'var(--primary)' : 'var(--glass-bg)',
            backdropFilter: 'blur(10px)'
          }}
          onClick={() => setActiveCategory('')}
        >
          {t('learning.all_resources')}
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
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '400px', gap: '1rem' }}>
          <div className="loading-spinner"></div>
          <p style={{ color: 'var(--text-secondary)' }}>{t('learning.loading')}</p>
        </div>
      ) : (
        <div className="grid grid-3 animate-fade-in">
          {videos.map((video) => (
            <VideoCard 
              key={video.id}
              title={video.title}
              description={`A comprehensive guide on ${video.category.toLowerCase()}. Learn the best practices for ${video.language} speaking farmers.`}
              thumbnail={video.thumbnail}
              duration={video.duration}
              onClick={() => setSelectedVideo(video)}
            />
          ))}
        </div>
      )}

      {selectedVideo && (
        <div 
          className="video-modal-overlay animate-fade-in" 
          style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', 
            backdropFilter: 'blur(8px)',
            zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem'
          }}
          onClick={() => setSelectedVideo(null)}
        >
          <div 
            className="card" 
            style={{ 
              width: '100%', maxWidth: '1000px', padding: '0', overflow: 'hidden', 
              border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.05)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ padding: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--glass-border)' }}>
              <h3 style={{ margin: 0, color: 'white' }}>{selectedVideo.title}</h3>
              <button className="btn btn-secondary" onClick={() => setSelectedVideo(null)}>{t('common.close')}</button>
            </div>
            
            <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0 }}>
              <iframe 
                src={selectedVideo.url} 
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 'none' }}
                title={selectedVideo.title}
                allowFullScreen
              ></iframe>
            </div>

            <div style={{ padding: '1.5rem', background: 'rgba(0,0,0,0.3)', color: 'white' }}>
              <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem' }}>
                <span className="badge badge-primary">{selectedVideo.category}</span>
                <span className="badge badge-info">{selectedVideo.language}</span>
              </div>
              <p style={{ opacity: 0.9 }}>
                Welcome to this expert-led session on <strong>{selectedVideo.category}</strong>. 
                In this video, we explore advanced techniques and modern methodologies to help you 
                maximize your agricultural output and sustainability.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Learning;
