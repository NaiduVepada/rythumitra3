import React from 'react';
import { Play } from 'lucide-react';

const VideoCard = ({ title, description, thumbnail, duration, onClick }) => {
  return (
    <div 
      className="card" 
      style={{
        padding: '0',
        cursor: 'pointer',
        transition: 'all var(--transition-base)',
        border: '1px solid var(--glass-border)',
        height: '100%',
        display: 'flex',
        flexDirection: 'column'
      }}
      onClick={onClick}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-8px)';
        e.currentTarget.style.boxShadow = 'var(--glass-shadow), 0 12px 40px rgba(0,0,0,0.15)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'var(--glass-shadow)';
      }}
    >
      {/* Thumbnail Area */}
      <div style={{
        position: 'relative',
        width: '100%',
        paddingBottom: '56.25%', // 16:9 Aspect Ratio
        backgroundColor: '#000',
        overflow: 'hidden'
      }}>
        <img 
          src={thumbnail} 
          alt={title} 
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.8,
            transition: 'transform 0.5s ease'
          }}
          className="thumbnail-img"
        />
        
        {/* Play Overlay */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(0,0,0,0.2)',
          transition: 'background 0.3s ease'
        }} className="play-overlay">
          <div style={{
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            background: 'var(--primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
            transition: 'transform 0.3s ease'
          }} className="play-button">
            <Play size={24} fill="white" />
          </div>
        </div>

        {/* Duration Badge */}
        {duration && (
          <div style={{
            position: 'absolute',
            bottom: '10px',
            right: '10px',
            background: 'rgba(0,0,0,0.7)',
            color: 'white',
            padding: '2px 8px',
            borderRadius: '4px',
            fontSize: '0.75rem',
            fontWeight: '600'
          }}>
            {duration}
          </div>
        )}
      </div>

      {/* Content Area */}
      <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <h4 style={{ marginBottom: '0.5rem', fontSize: '1.125rem' }}>{title}</h4>
        <p style={{ 
          fontSize: '0.875rem', 
          color: 'var(--text-secondary)',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          marginBottom: '1rem'
        }}>
          {description}
        </p>
        
        <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', color: 'var(--primary)', fontWeight: '600', fontSize: '0.875rem' }}>
          Watch Now →
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .card:hover .thumbnail-img {
          transform: scale(1.1);
        }
        .card:hover .play-button {
          transform: scale(1.15);
          background: var(--accent);
        }
        .card:hover .play-overlay {
          background: rgba(0,0,0,0.1);
        }
      `}} />
    </div>
  );
};

export default VideoCard;
