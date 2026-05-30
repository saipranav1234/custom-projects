import { BedDouble, Bath, Square, MapPin, Heart } from 'lucide-react';

export default function PropertyCard({ property }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all group">
      <div className="relative h-64 overflow-hidden">
        <img 
          src={property.image} 
          alt={property.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />
        <div className="absolute top-4 left-4 bg-primary text-white px-3 py-1 rounded-md text-sm font-bold shadow-sm">
          {property.status}
        </div>
        <button className="absolute top-4 right-4 p-2 bg-white/80 hover:bg-white backdrop-blur-sm rounded-full text-slate-400 hover:text-red-500 transition shadow-sm">
          <Heart size={20} />
        </button>
      </div>
      
      <div className="p-6">
        <div className="text-2xl font-bold text-primary mb-2">
          ${property.price.toLocaleString()}
        </div>
        <h3 className="text-lg font-bold text-slate-900 mb-2 truncate">{property.title}</h3>
        <div className="flex items-center gap-1 text-slate-500 text-sm mb-4">
          <MapPin size={16} /> {property.address}
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t border-slate-100 text-slate-600">
          <div className="flex items-center gap-2">
            <BedDouble size={18} className="text-slate-400" />
            <span className="font-medium">{property.beds} Beds</span>
          </div>
          <div className="flex items-center gap-2">
            <Bath size={18} className="text-slate-400" />
            <span className="font-medium">{property.baths} Baths</span>
          </div>
          <div className="flex items-center gap-2">
            <Square size={18} className="text-slate-400" />
            <span className="font-medium">{property.sqft} sqft</span>
          </div>
        </div>
      </div>
    </div>
  );
}