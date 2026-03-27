import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { Bell, LogOut, User as UserIcon, Leaf } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const [unreadCount, setUnreadCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) return;

    // Fetch notifications for the badge
    const fetchNotifications = async () => {
      try {
        const res = await api.get('/notifications');
        // Check if data exists and is an array
        const notifications = res.data?.data || [];
        const unread = notifications.filter(n => !n.read).length;
        setUnreadCount(unread);
      } catch (err) {
        console.error('Failed to fetch notifications');
      }
    };

    fetchNotifications();
    const interval = setInterval(fetchNotifications, 60000); // Check every 1 minute
    return () => clearInterval(interval);
  }, [user]);

  const handleLogout = () => {
    logout();
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand" onClick={() => navigate('/dashboard')} style={{ cursor: 'pointer' }}>
        <div className="brand-logo-small">
          <Leaf size={18} color="white" />
        </div>
        <span className="brand-name">RythuMitra</span>
      </div>

      <div className="navbar-actions">
        <button 
          className="notification-btn" 
          onClick={() => navigate('/notifications')}
          title="Notifications"
        >
          <Bell size={20} />
          {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
        </button>

        <div className="user-menu">
          <div className="user-avatar">
            <UserIcon size={16} />
          </div>
          <span className="user-name">
            {user?.full_name ? user.full_name.split(' ')[0] : 'Farmer'}
          </span>
        </div>

        <button className="logout-btn flex gap-1" onClick={handleLogout}>
          <LogOut size={16} />
          <span>Logout</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
