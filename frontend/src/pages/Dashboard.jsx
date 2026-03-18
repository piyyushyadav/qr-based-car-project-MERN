import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import QRCode from 'react-qr-code';
import api from '../api/axios';

const Dashboard = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({ color: '', model: '', plateNumber: '' });
  const navigate = useNavigate();

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const { data } = await api.get('/vehicle/my');
        setVehicles(data);
      } catch (error) {
        if (error.response?.status === 401) {
          navigate('/login');
        }
      } finally {
        setLoading(false);
      }
    };

    const userInfo = localStorage.getItem('userInfo');
    if (!userInfo) {
      navigate('/login');
    } else {
      fetchVehicles();
    }
  }, [navigate]);

  const fetchVehiclesForSubmit = async () => {
    try {
      const { data } = await api.get('/vehicle/my');
      setVehicles(data);
    } catch (error) {
      if (error.response?.status === 401) {
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/vehicle/create', formData);
      setFormData({ color: '', model: '', plateNumber: '' });
      setShowAddForm(false);
      fetchVehiclesForSubmit();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to add vehicle');
    }
  };

  const domain = window.location.origin;

  if (loading) return <div className="text-center mt-20 text-gray-500">Loading vehicles...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900">My Vehicles</h2>
        <button 
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-primary-600 hover:bg-primary-500 text-white px-5 py-2.5 rounded-lg font-medium shadow-sm transition-colors"
        >
          {showAddForm ? 'Cancel' : '+ Add Vehicle'}
        </button>
      </div>

      {showAddForm && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8 max-w-2xl">
          <h3 className="text-xl font-bold mb-4">Register New Vehicle</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Plate Number</label>
                <input 
                  type="text" 
                  required 
                  placeholder="e.g. ABC 1234"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500 outline-none"
                  value={formData.plateNumber}
                  onChange={(e) => setFormData({...formData, plateNumber: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Car Model</label>
                <input 
                  type="text" 
                  placeholder="e.g. Honda Civic"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500 outline-none"
                  value={formData.model}
                  onChange={(e) => setFormData({...formData, model: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Color</label>
                <input 
                  type="text" 
                  placeholder="e.g. White"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500 outline-none"
                  value={formData.color}
                  onChange={(e) => setFormData({...formData, color: e.target.value})}
                />
              </div>
            </div>
            <div className="flex justify-end mt-4">
              <button type="submit" className="bg-gray-900 text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-800 transition-colors">
                Save Vehicle
              </button>
            </div>
          </form>
        </div>
      )}

      {vehicles.length === 0 ? (
        <div className="text-center p-12 bg-white rounded-2xl border border-gray-100 text-gray-500 shadow-sm">
          No vehicles registered yet. Add one to generate your QR code!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vehicles.map(vehicle => (
            <div key={vehicle._id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-md transition-shadow">
              <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm mb-4 inline-block">
                {(() => {
                  const QRComponent = QRCode.default || QRCode;
                  return <QRComponent value={`${domain}/car/${vehicle.qrId}`} size={160} />;
                })()}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mt-2">{vehicle.vehicleInfo.plateNumber}</h3>
              <p className="text-gray-500 mt-1 capitalize">{vehicle.vehicleInfo.color} {vehicle.vehicleInfo.model}</p>
              
              <div className="mt-6 w-full pt-4 border-t border-gray-100 text-sm flex flex-col gap-2">
                <div className="bg-gray-50 p-2 rounded text-gray-600 font-mono text-xs break-all">
                  {domain}/car/{vehicle.qrId}
                </div>
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText(`${domain}/car/${vehicle.qrId}`);
                    alert('Link copied to clipboard');
                  }}
                  className="text-primary-600 hover:text-primary-700 font-medium py-1"
                >
                  Copy Link
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
