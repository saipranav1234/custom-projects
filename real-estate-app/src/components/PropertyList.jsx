import PropertyCard from './PropertyCard';

export default function PropertyList({ properties, searchQuery }) {
  const filteredProperties = properties.filter(prop => 
    prop.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
    prop.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section className="py-16 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Featured Properties</h2>
          <p className="text-slate-500 mt-2">Explore our handpicked selection of premium homes.</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium">All</button>
          <button className="px-4 py-2 bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-lg text-sm font-medium transition">Houses</button>
          <button className="px-4 py-2 bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-lg text-sm font-medium transition">Apartments</button>
        </div>
      </div>

      {filteredProperties.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map(property => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      ) : (
        <div className="text-center py-24 bg-white rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-2xl font-bold text-slate-800">No properties found in "{searchQuery}"</h3>
          <p className="text-slate-500 mt-2">Try adjusting your search criteria or location.</p>
        </div>
      )}
    </section>
  );
}