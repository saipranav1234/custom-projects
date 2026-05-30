import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PropertyList from './components/PropertyList';

const PROPERTY_DATA = [
  {
    id: 1,
    title: "Modern Luxury Villa",
    address: "123 Beverly Hills Blvd, Los Angeles, CA",
    price: 3450000,
    beds: 5,
    baths: 4,
    sqft: 4200,
    status: "For Sale",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    title: "Contemporary Lakeside Home",
    address: "456 Lakeview Dr, Seattle, WA",
    price: 1250000,
    beds: 3,
    baths: 2,
    sqft: 2100,
    status: "Just Listed",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    title: "Downtown Penthouse Apartment",
    address: "789 Skyline Ave, New York, NY",
    price: 4800000,
    beds: 4,
    baths: 3,
    sqft: 3500,
    status: "For Sale",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    title: "Suburban Family House",
    address: "321 Maple St, Austin, TX",
    price: 650000,
    beds: 4,
    baths: 3,
    sqft: 2800,
    status: "Price Drop",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    title: "Minimalist Desert Retreat",
    address: "987 Cactus Rd, Scottsdale, AZ",
    price: 1850000,
    beds: 3,
    baths: 4,
    sqft: 3100,
    status: "For Sale",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    title: "Cozy Craftsman Cottage",
    address: "654 Oak Ln, Portland, OR",
    price: 520000,
    beds: 2,
    baths: 1,
    sqft: 1400,
    status: "Pending",
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80"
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
      <Hero onSearch={handleSearch} />
      
      <main>
        <PropertyList properties={PROPERTY_DATA} searchQuery={searchQuery} />
      </main>

      <footer className="bg-slate-900 text-slate-400 py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 font-bold text-2xl text-white">
            PrimeEstate
          </div>
          <p>&copy; 2024 PrimeEstate Real Estate. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;