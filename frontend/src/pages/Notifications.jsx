import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const userInfo = localStorage.getItem('userInfo');
    if (!userInfo) {
      navigate('/login');
      return;
    }

    const fetchNotifications = async () => {
      try {
        const { data } = await api.get('/notify/my');
        setNotifications(data);
      } catch (error) {
        console.error('Failed to fetch notifications', error);
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
    // In a real app, this might poll or use websockets
    const interval = setInterval(fetchNotifications, 10000); // refresh every 10s
    return () => clearInterval(interval);
  }, [navigate]);

  if (loading) return <div className="text-center mt-20 text-gray-500">Loading notifications...</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">My Notifications</h2>

      {notifications.length === 0 ? (
        <div className="text-center p-12 bg-white rounded-2xl border border-gray-100 text-gray-500 shadow-sm">
          No notifications yet. You're all clear!
        </div>
      ) : (
        <div className="space-y-4">
          {notifications.map((notify) => (
            <div 
              key={notify._id} 
              className={`bg-white p-5 rounded-2xl shadow-sm border border-l-4 hover:shadow-md transition-all ${
                notify.status === 'unread' ? 'border-l-primary-500 border-gray-100' : 'border-l-gray-300 border-gray-100 opacity-70'
              }`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-mono bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-sm font-bold">
                      {notify.vehicleId?.vehicleInfo?.plateNumber}
                    </span>
                    <span className="text-sm text-gray-500">
                      {new Date(notify.createdAt).toLocaleString()}
                    </span>
                  </div>
                  <p className="text-lg text-gray-900 font-medium">"{notify.message}"</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Notifications;
