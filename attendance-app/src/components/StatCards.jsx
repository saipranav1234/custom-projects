import { Users, CheckCircle2, XCircle, Clock } from 'lucide-react';

export default function StatCards({ records }) {
  const total = records.length;
  const present = records.filter(r => r.status === 'Present').length;
  const absent = records.filter(r => r.status === 'Absent').length;
  const late = records.filter(r => r.status === 'Late').length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
      <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
        <div className="p-3 bg-blue-50 text-blue-600 rounded-lg"><Users size={24} /></div>
        <div>
          <p className="text-sm text-slate-500 font-medium">Total Staff</p>
          <h3 className="text-2xl font-bold text-slate-800">{total}</h3>
        </div>
      </div>
      <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
        <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg"><CheckCircle2 size={24} /></div>
        <div>
          <p className="text-sm text-slate-500 font-medium">Present</p>
          <h3 className="text-2xl font-bold text-slate-800">{present}</h3>
        </div>
      </div>
      <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
        <div className="p-3 bg-red-50 text-red-600 rounded-lg"><XCircle size={24} /></div>
        <div>
          <p className="text-sm text-slate-500 font-medium">Absent</p>
          <h3 className="text-2xl font-bold text-slate-800">{absent}</h3>
        </div>
      </div>
      <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
        <div className="p-3 bg-amber-50 text-amber-600 rounded-lg"><Clock size={24} /></div>
        <div>
          <p className="text-sm text-slate-500 font-medium">Late</p>
          <h3 className="text-2xl font-bold text-slate-800">{late}</h3>
        </div>
      </div>
    </div>
  );
}