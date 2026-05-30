import { CalendarCheck, Users, BarChart3, Settings, LogOut } from 'lucide-react';

export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 text-slate-300 h-screen fixed hidden md:flex flex-col">
      <div className="p-6 text-white font-bold text-2xl flex items-center gap-2 border-b border-slate-800">
        <CalendarCheck className="text-primary" size={28} /> Presentify
      </div>
      <nav className="flex-1 px-4 space-y-2 mt-6">
        <a href="#" className="flex items-center gap-3 px-4 py-3 bg-primary/10 text-white border-l-4 border-primary rounded-r-lg">
          <CalendarCheck size={20} /> Daily Attendance
        </a>
        <a href="#" className="flex items-center gap-3 px-4 py-3 hover:bg-slate-800 hover:text-white rounded-lg transition">
          <Users size={20} /> Employees
        </a>
        <a href="#" className="flex items-center gap-3 px-4 py-3 hover:bg-slate-800 hover:text-white rounded-lg transition">
          <BarChart3 size={20} /> Reports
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