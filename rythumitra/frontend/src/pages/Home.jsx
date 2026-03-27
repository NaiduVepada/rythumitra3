import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Camera, CloudRain, ShoppingBag } from 'lucide-react';

const Home = () => {
  return (
    <div className="home-page">
      <section className="hero-section text-center">
        <div className="hero-badge animate-fade-up">Trusted by 10,000+ Farmers</div>
        <h1 className="hero-title animate-fade-up">
          Empowering Farmers with <span className="text-primary">AI Innovation</span>
        </h1>
        <p className="hero-subtitle animate-fade-up">
          RythuMitra is your all-in-one smart farming companion. Leverage cutting-edge AI for crop advisory, 
          instant disease detection, and real-time market insights.
        </p>
        <div className="hero-actions animate-fade-up">
          <Link to="/register" className="btn btn-primary btn-lg">
            Get Started for Free
          </Link>
          <Link to="/login" className="btn btn-secondary btn-lg">
            Dashboard
          </Link>
        </div>
      </section>

      <section className="page-container">
        <div className="grid-auto">
          <FeatureCard 
            icon={<Leaf size={32} />}
            title="Crop Advisory"
            description="Personalized AI recommendations based on your local soil health and climate data."
          />
          <FeatureCard 
            icon={<Camera size={32} />}
            title="Disease Detection"
            description="Instant diagnosis and treatment suggestions for crop diseases via mobile camera."
          />
          <FeatureCard 
            icon={<CloudRain size={32} />}
            title="Smart Weather"
            description="Hyper-local weather forecasting tailored for agricultural planning and harvesting."
          />
          <FeatureCard 
            icon={<ShoppingBag size={32} />}
            title="Market Insights"
            description="Direct access to marketplaces and real-time price tracking for maximum profit."
          />
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }) => (
  <div className="card text-center">
    <div className="flex-center mb-2" style={{ color: 'var(--primary)' }}>{icon}</div>
    <h3 className="mb-1">{title}</h3>
    <p className="text-sm">{description}</p>
  </div>
);

export default Home;
