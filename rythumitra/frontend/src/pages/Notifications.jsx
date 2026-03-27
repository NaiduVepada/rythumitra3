import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import Card from '../components/Card';

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNotifications = async () => {
    try {
      const res = await api.get('/notifications');
      setNotifications(res.data.data);
    } catch (err) {
      console.error('Failed to fetch notifications');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const markAsRead = async (id) => {
    try {
      await api.put(`/notifications/${id}/read`);
      fetchNotifications();
    } catch (err) {
      console.error('Failed to mark notification as read');
    }
  };

  const markAllAsRead = async () => {
    try {
      await api.put(`/notifications/read-all`);
      fetchNotifications();
    } catch (err) {
      console.error('Failed to mark all as read');
    }
  };

  const generateSamples = async () => {
    try {
      await api.post(`/notifications/generate-sample`);
      fetchNotifications();
    } catch (err) {
      console.error('Failed to generate samples');
    }
  };

  if (loading) return <div className="loading-container"><div className="loading-spinner"></div><p>Checking alerts...</p></div>;

  return (
    <div className="notifications-page">
      <div className="page-header flex-between">
        <div>
          <h1>Alerts & Notifications 🔔</h1>
          <p>Stay updated with weather warnings and crop alerts.</p>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-secondary btn-sm" onClick={generateSamples}>
            Add Samples
          </button>
          <button className="btn btn-primary btn-sm" onClick={markAllAsRead}>
            Mark All Read
          </button>
        </div>
      </div>

      <div className="notifications-list flex flex-col gap-3">
        {notifications.length === 0 ? (
          <Card className="text-center py-5">
            <span style={{ fontSize: '3rem' }}>📭</span>
            <h3>All clear!</h3>
            <p>You have no new notifications.</p>
          </Card>
        ) : (
          notifications.map((notif) => (
            <div 
              key={notif.id} 
              className={`notification-item ${!notif.read ? 'unread' : ''}`}
              onClick={() => !notif.read && markAsRead(notif.id)}
            >
              <div className="notification-icon">
                {notif.type === 'weather' ? '🌧️' : 
                 notif.type === 'market' ? '📈' : 
                 notif.type === 'crop' ? '🌱' : '🔔'}
              </div>
              <div className="flex-1">
                <div className="flex-between">
                  <h4 className="notification-title">{notif.title}</h4>
                  <span className="notification-time">
                    {new Date(notif.created_at).toLocaleDateString()}
                  </span>
                </div>
                <p className="notification-msg">{notif.message}</p>
                {!notif.read && <span className="badge badge-primary mt-1">New</span>}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Notifications;
