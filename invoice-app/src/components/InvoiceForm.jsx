import { useState } from 'react';
import { X } from 'lucide-react';

export default function InvoiceForm({ onSave, onCancel }) {
  const [formData, setFormData] = useState({ client: '', amount: '', status: 'Pending', date: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.client || !formData.amount || !formData.date) return;
    
    onSave({
      id: `INV-${Math.floor(1000 + Math.random() * 9000)}`,
      client: formData.client,
      amount: parseFloat(formData.amount),
      status: formData.status,
      date: formData.date
    });
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="flex justify-between items-center p-6 border-b border-slate-100">
          <h2 className="text-xl font-bold text-slate-900">Create New Invoice</h2>
          <button onClick={onCancel} className="text-slate-400 hover:text-slate-700"><X size={20} /></button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Client Name</label>
            <input 
              type="text" required
              className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              value={formData.client}
              onChange={(e) => setFormData({...formData, client: e.target.value})}
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Amount ($)</label>
              <input 
                type="number" required min="0" step="0.01"
                className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:border-primary"
                value={formData.amount}
                onChange={(e) => setFormData({...formData, amount: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
              <input 
                type="date" required
                className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:border-primary"
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
            <select 
              className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:border-primary"
              value={formData.status}
              onChange={(e) => setFormData({...formData, status: e.target.value})}
            >
              <option value="Pending">Pending</option>
              <option value="Paid">Paid</option>
              <option value="Overdue">Overdue</option>
            </select>
          </div>

          <div className="pt-4 flex gap-3">
            <button type="button" onClick={onCancel} className="flex-1 px-4 py-2 border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 font-medium">
              Cancel
            </button>
            <button type="submit" className="flex-1 px-4 py-2 bg-primary hover:bg-primaryHover text-white rounded-lg font-medium transition">
              Save Invoice
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}