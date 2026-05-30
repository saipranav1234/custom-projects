import { Search } from 'lucide-react';

export default function Hero({ onTrack, trackingId, setTrackingId }) {
  return (
    <div className="bg-slate-900 text-white py-20 px-6 text-center">
      <h1 className="text-4xl md:text-5xl font-bold mb-4">Track Your Shipment</h1>
      <p className="text-slate-400 mb-8 max-w-lg mx-auto">Enter your tracking number below to get real-time updates on your package location.</p>
      
      <div className="max-w-2xl mx-auto flex flex-col md:flex-row gap-2 bg-white p-2 rounded-xl shadow-lg">
        <input 
          type="text" 
          placeholder="Enter Tracking ID (e.g., SWIFT-123)" 
          className="flex-1 px-4 py-3 text-slate-900 outline-none rounded-lg"
          value={trackingId}
          onChange={(e) => setTrackingId(e.target.value)}
        />
        <button 
          onClick={onTrack}
          className="bg-primary hover:bg-blue-700 transition px-8 py-3 rounded-lg font-bold flex items-center justify-center gap-2"
        >
          <Search size={20} /> Track Now
        </button>
      </div>
    </div>
  );
}