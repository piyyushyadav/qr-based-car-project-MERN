import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center">
      <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6 mt-12 animate-fade-in">
        Smart <span className="text-primary-600">QR-Based</span> Vehicle Contact
      </h1>
      <p className="max-w-2xl text-xl text-gray-600 mb-10 leading-relaxed">
        Let people contact you without sharing your phone number. 
        Place a unique QR code on your vehicle to stay reachable instantly and privately.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4">
        <Link
          to="/signup"
          className="px-8 py-3.5 border border-transparent text-lg font-medium rounded-xl text-white bg-primary-600 hover:bg-primary-500 shadow-lg hover:shadow-xl transition-all"
        >
          Get Started for Free
        </Link>
        <Link
          to="/login"
          className="px-8 py-3.5 border-2 border-gray-200 text-lg font-medium rounded-xl text-gray-700 bg-white hover:bg-gray-50 hover:border-gray-300 transition-all"
        >
          Login to Dashboard
        </Link>
      </div>

      <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto text-left">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-primary-50 text-primary-600 rounded-xl flex items-center justify-center mb-4 text-xl">🛡️</div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">100% Private</h3>
          <p className="text-gray-600">Your phone number is completely hidden. Receive alerts directly through our platform safely.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-primary-50 text-primary-600 rounded-xl flex items-center justify-center mb-4 text-xl">⚡</div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">Fast Alerts</h3>
          <p className="text-gray-600">If your car is blocking someone, they just scan the QR to notify you instantly.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-primary-50 text-primary-600 rounded-xl flex items-center justify-center mb-4 text-xl">🚗</div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">Multi-Vehicle Manage</h3>
          <p className="text-gray-600">Add multiple cars to a single account, and manage distinct QR codes for all of them seamlessly.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
