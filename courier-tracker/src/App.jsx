import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrackingResult from './components/TrackingResult';

const DUMMY_DATA = {
  id: "SWIFT-8829102",
  steps: [
    { status: "Delivered", location: "New York, NY", date: "Oct 21, 10:30 AM", completed: true },
    { status: "Out for Delivery", location: "Brooklyn, NY", date: "Oct 21, 08:00 AM", completed: true },
    { status: "In Transit", location: "Jersey City, NJ", date: "Oct 20, 11:45 PM", completed: true },
    { status: "Order Picked Up", location: "Logistics Hub", date: "Oct 19, 02:15 PM", completed: true },
  ]
};

function App() {
  const [trackingId, setTrackingId] = useState('');
  const [result, setResult] = useState(null);

  const handleTrack = () => {
    if (trackingId.trim() === "") return alert("Please enter an ID");
    // Simulate API call
    setResult(DUMMY_DATA);
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero 
        trackingId={trackingId} 
        setTrackingId={setTrackingId} 
        onTrack={handleTrack} 
      />
      <main className="container mx-auto">
        <TrackingResult data={result} />
      </main>
      <footer className="text-center py-10 text-slate-400 text-sm">
        &copy; 2023 SwiftPost Logistics. All rights reserved.
      </footer>
    </div>
  );
}

export default App;