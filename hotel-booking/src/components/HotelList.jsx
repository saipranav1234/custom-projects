import HotelCard from './HotelCard';

export default function HotelList({ hotels, searchQuery }) {
  const filteredHotels = hotels.filter(hotel => 
    hotel.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    hotel.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section className="py-16 px-6 max-w-7xl mx-auto">
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-slate-900">Trending Destinations</h2>
        <p className="text-slate-500 mt-2">Most popular choices for travelers from around the world.</p>
      </div>

      {filteredHotels.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredHotels.map(hotel => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-2xl border border-slate-100">
          <h3 className="text-xl font-bold text-slate-800">No hotels found in "{searchQuery}"</h3>
          <p className="text-slate-500 mt-2">Try searching for a different location like Paris, Bali, or Maldives.</p>
        </div>
      )}
    </section>
  );
}