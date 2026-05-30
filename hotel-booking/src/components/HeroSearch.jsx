import { useState } from 'react';
import { MapPin, Calendar, Users, Search } from 'lucide-react';

export default function HeroSearch({ onSearch }) {
  const [location, setLocation] = useState('');

  return (
    <div className="relative h-[60vh] min-h-[500px] flex items-center justify-center">
      {/* Background Image Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542314831-c6a4d14d8387?auto=format&fit=crop&w=2000&q=80')" }}
      >
        <div className="absolute inset-0 bg-slate-900/60 mix-blend-multiply" />
      </div>

      <div className="relative z-10 w-full max-w-5xl px-6 text-center mt-16">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-md">
          Find Your Perfect Stay
        </h1>
        <p className="text-lg text-slate-200 mb-10 max-w-2xl mx-auto">
          Discover luxury hotels, boutique resorts, and cozy apartments around the world.
        </p>

        {/* Search Bar */}
        <div className="bg-white p-2 md:p-3 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-2">
          
          <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-slate-50 rounded-xl border border-slate-100 focus-within:border-primary transition">
            <MapPin className="text-slate-400" size={24} />
            <input 
              type="text" 
              placeholder="Where are you going?" 
              className="bg-transparent w-full outline-none text-slate-800 placeholder-slate-400 font-medium"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>

          <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-slate-50 rounded-xl border border-slate-100 focus-within:border-primary transition">
            <Calendar className="text-slate-400" size={24} />
            <input 
              type="text" 
              placeholder="Check-in - Check-out" 
              className="bg-transparent w-full outline-none text-slate-800 placeholder-slate-400 font-medium"
              onFocus={(e) => e.target.type = 'date'}
              onBlur={(e) => e.target.type = 'text'}
            />
          </div>

          <div className="w-full md:w-48 flex items-center gap-3 px-4 py-3 bg-slate-50 rounded-xl border border-slate-100 focus-within:border-primary transition">
            <Users className="text-slate-400" size={24} />
            <select className="bg-transparent w-full outline-none text-slate-800 font-medium cursor-pointer">
              <option>1 Guest</option>
              <option>2 Guests</option>
              <option>3 Guests</option>
              <option>4+ Guests</option>
            </select>
          </div>

          <button 
            onClick={() => onSearch(location)}
            className="bg-primary hover:bg-primaryHover text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition shadow-lg shadow-primary/30"
          >
            <Search size={20} /> Search
          </button>
        </div>
      </div>
    </div>
  );
}