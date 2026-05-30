import { Home, Phone } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="absolute top-0 w-full z-50 px-6 md:px-12 py-6 flex items-center justify-between text-white border-b border-white/20">
      <div className="flex items-center gap-2 font-bold text-2xl tracking-tight">
        <div className="bg-primary p-2 rounded-lg">
          <Home size={24} className="text-white" />
        </div>
        <span>PrimeEstate</span>
      </div>
      <div className="hidden md:flex gap-8 font-medium text-white/90 drop-shadow-md">
        <a href="#" className="hover:text-primary transition">Buy</a>
        <a href="#" className="hover:text-primary transition">Rent</a>
        <a href="#" className="hover:text-primary transition">Sell</a>
        <a href="#" className="hover:text-primary transition">Agents</a>
      </div>
      <button className="flex items-center gap-2 bg-white text-slate-900 hover:bg-slate-100 px-5 py-2.5 rounded-lg font-bold transition shadow-lg">
        <Phone size={18} /> Contact Us
      </button>
    </nav>
  );
}