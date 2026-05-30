import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

export default function DateHeader() {
  const today = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
  });

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4 bg-white p-4 rounded-xl shadow-sm border border-slate-100">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Attendance Dashboard</h1>
        <p className="text-slate-500 text-sm mt-1">Mark and track daily employee presence.</p>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-500 transition">
          <ChevronLeft size={20} />
        </button>
        <div className="flex items-center gap-2 font-medium text-slate-700 bg-slate-50 px-4 py-2 rounded-lg border border-slate-200">
          <Calendar size={18} className="text-primary" />
          {today}
        </div>
        <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-500 transition">
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}