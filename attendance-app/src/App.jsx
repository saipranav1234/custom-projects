import { useState } from 'react';
import Sidebar from './components/Sidebar';
import StatCards from './components/StatCards';
import DateHeader from './components/DateHeader';
import AttendanceList from './components/AttendanceList';

const INITIAL_EMPLOYEES = [
  { id: 'EMP-101', name: 'Sarah Connor', department: 'Engineering', status: 'Present', time: '08:45 AM' },
  { id: 'EMP-102', name: 'Michael Scott', department: 'Management', status: 'Pending', time: null },
  { id: 'EMP-103', name: 'Dwight Schrute', department: 'Sales', status: 'Present', time: '08:30 AM' },
  { id: 'EMP-104', name: 'Jim Halpert', department: 'Sales', status: 'Late', time: '09:15 AM' },
  { id: 'EMP-105', name: 'Pam Beesly', department: 'Reception', status: 'Pending', time: null },
  { id: 'EMP-106', name: 'Stanley Hudson', department: 'Sales', status: 'Absent', time: null },
];

function App() {
  const [records, setRecords] = useState(INITIAL_EMPLOYEES);

  // Function to handle status changes
  const handleUpdateStatus = (id, newStatus) => {
    setRecords(records.map(record => {
      if (record.id === id) {
        // Automatically set a mock time if marked Present or Late from Pending
        let newTime = record.time;
        if ((newStatus === 'Present' || newStatus === 'Late') && !record.time) {
          const now = new Date();
          newTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        } else if (newStatus === 'Absent') {
          newTime = null;
        }
        return { ...record, status: newStatus, time: newTime };
      }
      return record;
    }));
  };

  return (
    <div className="min-h-screen flex bg-slate-50">
      <Sidebar />
      
      {/* Main Content Area */}
      <main className="flex-1 md:ml-64 p-6 md:p-8">
        <div className="max-w-5xl mx-auto">
          
          <DateHeader />
          <StatCards records={records} />
          
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-800">Employee List</h2>
            <div className="flex gap-2">
              <button className="text-sm font-medium text-slate-500 bg-white border border-slate-200 px-3 py-1.5 rounded-md hover:bg-slate-50">Filter</button>
              <button className="text-sm font-medium text-white bg-primary px-3 py-1.5 rounded-md hover:bg-primaryHover">Export CSV</button>
            </div>
          </div>
          
          <AttendanceList 
            records={records} 
            onUpdateStatus={handleUpdateStatus} 
          />
          
        </div>
      </main>
    </div>
  );
}

export default App;