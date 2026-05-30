import { useState } from 'react';
import { Plus } from 'lucide-react';
import Sidebar from './components/Sidebar';
import StatCards from './components/StatCards';
import InvoiceList from './components/InvoiceList';
import InvoiceForm from './components/InvoiceForm';

const INITIAL_DATA = [
  { id: 'INV-2023', client: 'Acme Corp', amount: 4500.00, status: 'Paid', date: '2023-10-15' },
  { id: 'INV-2024', client: 'Stark Industries', amount: 12500.00, status: 'Pending', date: '2023-10-22' },
  { id: 'INV-2025', client: 'Wayne Enterprises', amount: 890.50, status: 'Overdue', date: '2023-09-30' },
];

function App() {
  const [invoices, setInvoices] = useState(INITIAL_DATA);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleSaveInvoice = (newInvoice) => {
    setInvoices([newInvoice, ...invoices]);
    setIsFormOpen(false);
  };

  return (
    <div className="min-h-screen flex bg-slate-50">
      <Sidebar />
      
      {/* Main Content - Pushed right on desktop to accommodate sidebar */}
      <main className="flex-1 md:ml-64 p-6 md:p-10">
        <div className="max-w-6xl mx-auto">
          
          <header className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
              <p className="text-slate-500 mt-1">Manage your billing and invoices.</p>
            </div>
            <button 
              onClick={() => setIsFormOpen(true)}
              className="bg-primary hover:bg-primaryHover text-white px-5 py-2.5 rounded-lg font-medium flex items-center justify-center gap-2 transition shadow-sm"
            >
              <Plus size={20} /> Create Invoice
            </button>
          </header>

          <StatCards invoices={invoices} />
          
          <div className="mb-6 flex justify-between items-end">
            <h2 className="text-xl font-bold text-slate-800">Recent Invoices</h2>
          </div>
          
          <InvoiceList invoices={invoices} />

        </div>
      </main>

      {/* Modal Popup */}
      {isFormOpen && (
        <InvoiceForm 
          onCancel={() => setIsFormOpen(false)} 
          onSave={handleSaveInvoice} 
        />
      )}
    </div>
  );
}

export default App;