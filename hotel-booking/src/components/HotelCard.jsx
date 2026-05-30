import { Star, MapPin } from 'lucide-react';

export default function HotelCard({ hotel }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition group cursor-pointer flex flex-col h-full">
      <div className="relative h-60 overflow-hidden">
        <img 
          src={hotel.image} 
          alt={hotel.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1 text-slate-800 shadow-sm">
          <Star size={14} className="text-amber-400 fill-amber-400" /> {hotel.rating}
        </div>
      </div>
      
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center gap-1 text-slate-500 text-sm mb-2">
          <MapPin size={14} /> {hotel.location}
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-2 line-clamp-1">{hotel.name}</h3>
        <p className="text-slate-500 text-sm line-clamp-2 mb-4 flex-1">
          {hotel.description}
        </p>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
          <div>
            <span className="text-2xl font-bold text-slate-900">${hotel.price}</span>
            <span className="text-slate-500 text-sm"> / night</span>
          </div>
          <button className="bg-slate-900 hover:bg-primary text-white px-5 py-2 rounded-lg font-medium transition">
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}