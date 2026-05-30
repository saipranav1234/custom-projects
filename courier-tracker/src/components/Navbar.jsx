import { Package } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-sm">
      <div className="flex items-center gap-2 text-primary font-bold text-xl">
        <Package size={28} />
        <span>SwiftPost</span>
      </div>
      <div className="hidden md:flex gap-6 text-gray-600 font-medium">
        <a href="#" className="hover:text-primary">Ship</a>
        <a href="#" className="hover:text-primary text-primary">Track</a>
        <a href="#" className="hover:text-primary">Services</a>
      </div>
      <button className="bg-primary text-white px-5 py-2 rounded-lg font-medium">Login</button>
    </nav>
  );
}