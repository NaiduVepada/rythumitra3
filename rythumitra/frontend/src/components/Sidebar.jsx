import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
  Home, 
  Leaf, 
  Camera, 
  BarChart3, 
  ShoppingCart, 
  PlayCircle, 
  Building2, 
  ShieldAlert,
  Bell,
  MessageSquare 
} from 'lucide-react';

const Sidebar = () => {
  const { t } = useTranslation();
  const menuItems = [
    { name: t('nav.dashboard'), path: '/dashboard', icon: <Home size={22} /> },
    { name: t('nav.challenges', 'Challenges'), path: '/agricultural-challenges', icon: <ShieldAlert size={22} /> },
    { name: t('nav.notifications'), path: '/notifications', icon: <Bell size={22} /> },
    { name: t('nav.advisory'), path: '/crop-advisory', icon: <Leaf size={22} /> },
    { name: t('nav.detection'), path: '/disease-detection', icon: <Camera size={22} /> },
    { name: t('nav.market_prices'), path: '/market-prices', icon: <BarChart3 size={22} /> },
    { name: t('nav.marketplace'), path: '/marketplace', icon: <ShoppingCart size={22} /> },
    { name: t('nav.schemes'), path: '/schemes', icon: <Building2 size={22} /> },
    { name: t('nav.learning'), path: '/learning', icon: <PlayCircle size={22} /> },
    { name: t('nav.chatbot'), path: '/chatbot', icon: <MessageSquare size={22} /> },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span className="sidebar-logo-icon">🌾</span>
        <span className="sidebar-logo-text">RythuMitra</span>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `sidebar-nav-item ${isActive ? 'active' : ''}`
            }
            title={item.name}
          >
            <span className="sidebar-nav-item-icon">{item.icon}</span>
            <span className="sidebar-nav-item-text">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        {/* User avatar or footer info can go here */}
      </div>
    </aside>
  );
};

export default Sidebar;
