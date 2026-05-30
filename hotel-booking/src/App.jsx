import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSearch from './components/HeroSearch';
import HotelList from './components/HotelList';

const HOTEL_DATA = [
  {
    id: 1,
    name: "The Ritz-Carlton Coastal",
    location: "Maldives",
    price: 850,
    rating: 4.9,
    description: "Experience ultimate luxury with overwater villas, private pools, and crystal-clear lagoon views.",
    image: "https://images.unsplash.com/photo-1573167243872-43c6433b9d40?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    name: "Le Meurice Palace",
    location: "Paris, France",
    price: 420,
    rating: 4.8,
    description: "A gorgeous historic hotel located right in the heart of Paris, featuring Michelin-starred dining.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "Aman Tokyo",
    location: "Tokyo, Japan",
    price: 600,
    rating: 4.9,
    description: "Minimalist luxury soaring above the city skyline, offering a tranquil escape in the metropolis.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    name: "Viceroy Resort",
    location: "Bali, Indonesia",
    price: 350,
    rating: 4.7,
    description: "Nestled in the jungle canopy, featuring breathtaking infinity pools and serene spa treatments.",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    name: "The Plaza Hotel",
    location: "New York, USA",
    price: 550,
    rating: 4.6,
    description: "Iconic luxury at the corner of Central Park and 5th Avenue. A true New York classic.",
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    name: "Santorini Oia Suites",
    location: "Santorini, Greece",
    price: 480,
    rating: 4.8,
    description: "Cliffside suites offering spectacular sunset views over the Aegean Sea with private hot tubs.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80"
  }
];

function App() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <HeroSearch onSearch={handleSearch} />
      
      <main>
        <HotelList hotels={HOTEL_DATA} searchQuery={searchQuery} />
      </main>

      <footer className="bg-slate-900 text-slate-400 py-12 text-center">
        <div className="flex items-center justify-center gap-2 font-bold text-xl text-white mb-4">
          LuxeStay
        </div>
        <p>&copy; 2024 LuxeStay Hotel Booking. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;