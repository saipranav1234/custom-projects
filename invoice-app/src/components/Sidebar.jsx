import { FileText, LayoutDashboard, Settings, Users, LogOut } from 'lucide-react';

export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 text-slate-300 h-screen fixed hidden md:flex flex-col">
      <div className="p-6 text-white font-bold text-2xl flex items-center gap-2">
        <FileText className="text-primary" /> Invoicer
      </div>
      <nav className="flex-1 px-4 space-y-2 mt-4">
        <a href="#" className="flex items-center gap-3 px-4 py-3 bg-primary/10 text-white rounded-lg">
          <LayoutDashboard size={20} /> Dashboard
        </a>
        <a href="#" className="flex items-center gap-3 px-4 py-3 hover:bg-slate-800 hover:text-white rounded-lg transition">
          <FileText size={20} /> Invoices
        </a>
        <a href="#" className="flex items-center gap-3 px-4 py-3 hover:bg-slate-800 hover:text-white rounded-lg transition">
          <Users size={20} /> Clients
        </a>
        <a href="#" className="flex items-center gap-3 px-4 py-3 hover:bg-slate-800 hover:text-white rounded-lg transition">
          <Settings size={20} /> Settings
        </a>
      </nav>
      <div className="p-4 border-t border-slate-800">
        <button className="flex items-center gap-3 px-4 py-2 hover:text-white w-full transition">
          <LogOut size={20} /> Logout
        </button>
      </div>
    </aside>
  );
}