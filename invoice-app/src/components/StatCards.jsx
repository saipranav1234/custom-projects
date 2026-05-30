import { DollarSign, Clock, CheckCircle } from 'lucide-react';

export default function StatCards({ invoices }) {
  const total = invoices.reduce((acc, inv) => acc + inv.amount, 0);
  const paid = invoices.filter(inv => inv.status === 'Paid').reduce((acc, inv) => acc + inv.amount, 0);
  const pending = total - paid;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
        <div className="p-3 bg-blue-50 text-blue-600 rounded-lg"><DollarSign size={24} /></div>
        <div>
          <p className="text-sm text-slate-500 font-medium">Total Billed</p>
          <h3 className="text-2xl font-bold">${total.toLocaleString()}</h3>
        </div>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
        <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg"><CheckCircle size={24} /></div>
        <div>
          <p className="text-sm text-slate-500 font-medium">Total Paid</p>
          <h3 className="text-2xl font-bold">${paid.toLocaleString()}</h3>
        </div>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
        <div className="p-3 bg-amber-50 text-amber-600 rounded-lg"><Clock size={24} /></div>
        <div>
          <p className="text-sm text-slate-500 font-medium">Pending</p>
          <h3 className="text-2xl font-bold">${pending.toLocaleString()}</h3>
        </div>
      </div>
    </div>
  );
}