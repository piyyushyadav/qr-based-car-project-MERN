import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';

const ScanPage = () => {
  const { qrId } = useParams();
  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const [customMessage, setCustomMessage] = useState('');

  const quickMessages = [
    "Your car is blocking me.",
    "Please move your car.",
    "You forgot an item in/on your car.",
    "Emergency! Please come to your car.",
    "Your car alarm is ringing."
  ];

  useEffect(() => {
    const fetchVehicleConfig = async () => {
      try {
        const { data } = await api.get(`/vehicle/${qrId}`);
        setVehicle(data);
      } catch {
        setError('Vehicle not found or invalid QR code.');
      } finally {
        setLoading(false);
      }
    };
    fetchVehicleConfig();
  }, [qrId]);

  const sendNotification = async (message) => {
    setSending(true);
    setSuccess(false);
    setError('');
    
    try {
      await api.post(`/notify/${qrId}`, { message });
      setSuccess(true);
      setCustomMessage('');
    } catch {
      setError('Failed to send notification. Try again later.');
    } finally {
      setSending(false);
    }
  };

  if (loading) return <div className="text-center mt-20 text-gray-500">Loading information...</div>;
  
  if (error && !vehicle) return (
    <div className="max-w-md mx-auto mt-12 bg-white p-8 rounded-2xl shadow-sm border border-red-100 text-center">
      <div className="text-red-500 mb-4 text-5xl">⚠️</div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Invalid Code</h2>
      <p className="text-gray-600">{error}</p>
    </div>
  );

  return (
    <div className="max-w-md mx-auto mt-8 bg-white p-8 rounded-3xl shadow-lg border border-gray-100 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary-400 to-primary-600"></div>
      
      <div className="text-center mb-8 pt-4">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Notify Owner</h2>
        <div className="bg-gray-50 inline-block px-4 py-2 rounded-lg border border-gray-100">
          <p className="text-sm text-gray-500 uppercase font-semibold">Vehicle Plate</p>
          <p className="text-2xl font-mono font-bold text-primary-600">{vehicle.vehicleInfo.plateNumber}</p>
        </div>
      </div>

      {success && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl mb-6 flex items-center gap-3">
          <span className="text-xl">✅</span>
          <p className="font-medium">Notification sent to owner successfully!</p>
        </div>
      )}
      
      {error && vehicle && (
        <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm mb-6 font-medium">{error}</div>
      )}

      <div className="space-y-6">
        <div>
          <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-3">Quick Actions</h3>
          <div className="flex flex-col gap-2">
            {quickMessages.map((msg, index) => (
              <button
                key={index}
                disabled={sending}
                onClick={() => sendNotification(msg)}
                className="w-full text-left px-4 py-3 rounded-xl border border-gray-200 hover:border-primary-500 hover:bg-primary-50 text-gray-700 font-medium transition-all disabled:opacity-50"
              >
                {msg}
              </button>
            ))}
          </div>
        </div>

        <div className="relative flex items-center py-2">
          <div className="flex-grow border-t border-gray-200"></div>
          <span className="flex-shrink-0 mx-4 text-gray-400 text-sm font-medium">OR</span>
          <div className="flex-grow border-t border-gray-200"></div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-3">Custom Message</h3>
          <textarea
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none resize-none"
            rows="3"
            placeholder="Type your message here..."
            value={customMessage}
            onChange={(e) => setCustomMessage(e.target.value)}
          ></textarea>
          <button
            onClick={() => sendNotification(customMessage)}
            disabled={sending || !customMessage.trim()}
            className="mt-3 w-full py-3.5 px-4 rounded-xl text-white bg-gray-900 hover:bg-gray-800 font-semibold shadow-md transition-all disabled:opacity-50"
          >
            {sending ? 'Sending Alert...' : 'Send Custom Message'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ScanPage;
