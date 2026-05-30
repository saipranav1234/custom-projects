import { Hotel, UserCircle } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="absolute top-0 w-full z-50 px-8 py-6 flex items-center justify-between text-white border-b border-white/20">
      <div className="flex items-center gap-2 font-bold text-2xl tracking-wide">
        <Hotel size={32} className="text-primary" />
        <span>LuxeStay</span>
      </div>
      <div className="hidden md:flex gap-8 font-medium text-white/90">
        <a href="#" className="hover:text-primary transition">Home</a>
        <a href="#" className="hover:text-primary transition">Destinations</a>
        <a href="#" className="hover:text-primary transition">Offers</a>
        <a href="#" className="hover:text-primary transition">My Bookings</a>
      </div>
      <button className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md px-4 py-2 rounded-full font-medium transition">
        <UserCircle size={20} /> Sign In
      </button>
    </nav>
  );
}