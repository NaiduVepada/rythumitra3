import React from 'react';

const Card = ({ children, className = '', onClick, style }) => {
  return (
    <div
      className={`card ${className}`}
      onClick={onClick}
      style={style}
    >
      {children}
    </div>
  );
};

export const StatCard = ({ icon, label, value, color }) => (
  <Card className="stat-card">
    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{icon}</div>
    <div className="stat-value" style={color ? { color } : {}}>{value}</div>
    <div className="stat-label">{label}</div>
  </Card>
);

export default Card;
