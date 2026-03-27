import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './styles/modern.css';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';

const Home = React.lazy(() => import('./pages/Home'));
const Login = React.lazy(() => import('./pages/Login'));
const Register = React.lazy(() => import('./pages/Register'));
const Dashboard = React.lazy(() => import('./pages/Dashboard'));
const CropAdvisory = React.lazy(() => import('./pages/CropAdvisory'));
const DiseaseDetection = React.lazy(() => import('./pages/DiseaseDetection'));
const Marketplace = React.lazy(() => import('./pages/Marketplace'));
const MarketPrices = React.lazy(() => import('./pages/MarketPrices'));
const Learning = React.lazy(() => import('./pages/Learning'));
const Schemes = React.lazy(() => import('./pages/Schemes'));
const Chatbot = React.lazy(() => import('./pages/Chatbot'));
const Notifications = React.lazy(() => import('./pages/Notifications'));
const AgriculturalChallenges = React.lazy(() => import('./pages/AgriculturalChallenges'));

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div className="loading-container"><div className="loading-spinner"></div></div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

const AuthWrapper = ({ children }) => {
  const { isAuthenticated } = useAuth();
  if (isAuthenticated && (window.location.pathname === '/login' || window.location.pathname === '/register')) {
    return <Navigate to="/dashboard" replace />;
  }
  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Layout>
          <React.Suspense fallback={
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', width: '100vw', fixed: 'top', left: 0, background: 'var(--layout-gradient)' }}>
              <div className="loading-spinner"></div>
            </div>
          }>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<AuthWrapper><Login /></AuthWrapper>} />
              <Route path="/register" element={<AuthWrapper><Register /></AuthWrapper>} />

              {/* Protected Routes */}
              <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/crop-advisory" element={<ProtectedRoute><CropAdvisory /></ProtectedRoute>} />
              <Route path="/disease-detection" element={<ProtectedRoute><DiseaseDetection /></ProtectedRoute>} />
              <Route path="/market-prices" element={<ProtectedRoute><MarketPrices /></ProtectedRoute>} />
              <Route path="/marketplace" element={<ProtectedRoute><Marketplace /></ProtectedRoute>} />
              <Route path="/learning" element={<ProtectedRoute><Learning /></ProtectedRoute>} />
              <Route path="/schemes" element={<ProtectedRoute><Schemes /></ProtectedRoute>} />
              <Route path="/chatbot" element={<ProtectedRoute><Chatbot /></ProtectedRoute>} />
              <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
              <Route path="/agricultural-challenges" element={<ProtectedRoute><AgriculturalChallenges /></ProtectedRoute>} />

              {/* Catch All */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </React.Suspense>
        </Layout>
      </Router>
    </AuthProvider>
  );
}

export default App;
