import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import Sidebar from './Sidebar';
import ChatWidget from './ChatWidget';
import LanguageSwitcher from './LanguageSwitcher';
import '../styles/modern.css';

const Layout = ({ children }) => {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const { user, logout } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const hideNav = ['/login', '/register', '/'].includes(location.pathname);

  if (hideNav) {
    return <main style={{ width: '100%', flex: 1, display: 'flex' }}>{children}</main>;
  }

  const navigationItems = [
    { icon: '🏠', label: t('nav.dashboard'), path: '/dashboard' },
    { icon: '🌱', label: t('nav.advisory'), path: '/crop-advisory' },
    { icon: '📸', label: t('nav.detection'), path: '/disease-detection' },
    { icon: '📈', label: t('nav.market_prices'), path: '/market-prices' },
    { icon: '🛒', label: t('nav.marketplace'), path: '/marketplace' },
    { icon: '🏛️', label: t('nav.schemes'), path: '/schemes' },
    { icon: '📚', label: t('nav.learning'), path: '/learning' },
    { icon: '💬', label: t('nav.chatbot'), path: '/chatbot' },
    { icon: '🔔', label: t('nav.notifications'), path: '/notifications' },
  ];

  const isActive = (path) => location.pathname === path;
  const currentPage = navigationItems.find((item) => isActive(item.path))?.label || t('common.welcome');

  const handleLogout = () => {
    setShowUserMenu(false);
    logout();
  };

  return (
    <div className="layout">
      <Sidebar />

      {/* Main Layout */}
      <div className="layout-main">
        {/* Modern Top Navbar */}
        <header className="navbar">
          <div className="navbar-left">
            <h2 className="navbar-title">{currentPage}</h2>
            <div className="navbar-search">
              <span>🔍</span>
              <input type="text" placeholder={t('common.search')} />
            </div>
          </div>

          <div className="navbar-right">
            <div className="navbar-languages" style={{ marginRight: '1rem' }}>
              <LanguageSwitcher />
            </div>

            <button className="navbar-icon-btn" title="Notifications">
              🔔
              <span className="notification-badge">3</span>
            </button>

            <div 
              className="navbar-profile" 
              onClick={() => setShowUserMenu(!showUserMenu)}
              style={{ position: 'relative' }}
            >
              <div className="navbar-profile-avatar">
                {user?.full_name?.charAt(0) || 'U'}
              </div>
              <div className="navbar-profile-text">
                <span className="navbar-profile-name">
                  {user?.full_name || 'Guest'}
                </span>
                <span className="navbar-profile-role">
                  {user?.role === 'admin' ? t('common.admin') : t('common.farmer')}
                </span>
              </div>
              <span>▼</span>

              {/* User Dropdown Menu */}
              {showUserMenu && (
                <div className="card" style={{
                  position: 'absolute',
                  top: '60px',
                  right: '0',
                  zIndex: 1001,
                  minWidth: '220px',
                  padding: 'var(--spacing-sm)',
                  border: '1px solid var(--glass-border)',
                  animation: 'animate-slide-in-up 0.2s ease-out'
                }}>
                  <a href="#profile" className="btn btn-ghost btn-block" style={{ justifyContent: 'flex-start', borderBottom: '1px solid var(--glass-border)', borderRadius: '0' }}>
                    👤 Profile
                  </a>
                  <a href="#settings" className="btn btn-ghost btn-block" style={{ justifyContent: 'flex-start', borderBottom: '1px solid var(--glass-border)', borderRadius: '0' }}>
                    ⚙️ Settings
                  </a>
                  <button
                    onClick={handleLogout}
                    className="btn btn-ghost btn-block"
                    style={{ justifyContent: 'flex-start', color: 'var(--danger)', borderRadius: '0' }}
                  >
                    🚪 Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="content">
          <div className="page-container">
            {children}
          </div>
        </main>

        {/* Floating Chatbot Widget Wrapper */}
        <ChatWidget isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
        
        <button 
          className={`chatbot-float-btn ${isChatOpen ? 'open' : ''}`}
          onClick={() => setIsChatOpen(!isChatOpen)}
          title="RythuMitra AI Assistant"
        >
          {isChatOpen ? '×' : '💬'}
        </button>
      </div>
    </div>
  );
};

export default Layout;
