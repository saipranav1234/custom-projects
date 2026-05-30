import { useState } from 'react';
import { Search, MapPin, Home as HomeIcon, DollarSign } from 'lucide-react';

export default function Hero({ onSearch }) {
  const [location, setLocation] = useState('');

  return (
    <div className="relative h-[70vh] min-h-[600px] flex items-center justify-center">
      {/* Background Image Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=80')" }}
      >
        <div className="absolute inset-0 bg-slate-900/50" />
      </div>

      <div className="relative z-10 w-full max-w-5xl px-6 text-center mt-20">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 drop-shadow-lg leading-tight">
          Find Your Dream Home
        </h1>
        <p className="text-lg text-slate-200 mb-12 max-w-2xl mx-auto drop-shadow">
          We have the most comprehensive real estate listings to help you find your perfect place to call home.
        </p>

        {/* Search Filter Bar */}
        <div className="bg-white p-3 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-3 max-w-4xl mx-auto">
          
          <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-slate-50 rounded-xl border border-slate-100 focus-within:border-primary transition">
            <MapPin className="text-slate-400" size={24} />
            <input 
              type="text" 
              placeholder="City, Neighborhood, or ZIP" 
              className="bg-transparent w-full outline-none text-slate-800 placeholder-slate-400 font-medium"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>

          <div className="w-full md:w-48 flex items-center gap-3 px-4 py-3 bg-slate-50 rounded-xl border border-slate-100 focus-within:border-primary transition">
            <HomeIcon className="text-slate-400" size={24} />
            <select className="bg-transparent w-full outline-none text-slate-800 font-medium cursor-pointer">
              <option>Property Type</option>
              <option>House</option>
              <option>Apartment</option>
              <option>Condo</option>
              <option>Townhouse</option>
            </select>
          </div>

          <div className="w-full md:w-48 flex items-center gap-3 px-4 py-3 bg-slate-50 rounded-xl border border-slate-100 focus-within:border-primary transition">
            <DollarSign className="text-slate-400" size={24} />
            <select className="bg-transparent w-full outline-none text-slate-800 font-medium cursor-pointer">
              <option>Max Price</option>
              <option>$500,000</option>
              <option>$1,000,000</option>
              <option>$2,500,000</option>
              <option>$5,000,000+</option>
            </select>
          </div>

          <button 
            onClick={() => onSearch(location)}
            className="bg-primary hover:bg-primaryHover text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition"
          >
            <Search size={20} /> Search
          </button>
        </div>
      </div>
    </div>
  );
}