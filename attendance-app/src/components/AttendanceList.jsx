export default function AttendanceList({ records, onUpdateStatus }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 text-sm">
              <th className="p-4 font-medium">Employee Info</th>
              <th className="p-4 font-medium">Department</th>
              <th className="p-4 font-medium">Check-in Time</th>
              <th className="p-4 font-medium text-right">Mark Status</th>
            </tr>
          </thead>
          <tbody>
            {records.map((record) => (
              <tr key={record.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold border border-slate-300">
                      {record.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{record.name}</p>
                      <p className="text-xs text-slate-500">{record.id}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4 text-slate-600 font-medium">{record.department}</td>
                <td className="p-4 text-slate-500">{record.time || '--:--'}</td>
                <td className="p-4">
                  <div className="flex justify-end gap-2 text-sm font-medium">
                    <button 
                      onClick={() => onUpdateStatus(record.id, 'Present')}
                      className={`px-3 py-1.5 rounded-lg border transition ${
                        record.status === 'Present' ? 'bg-emerald-100 border-emerald-200 text-emerald-700' : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                      }`}
                    >
                      Present
                    </button>
                    <button 
                      onClick={() => onUpdateStatus(record.id, 'Late')}
                      className={`px-3 py-1.5 rounded-lg border transition ${
                        record.status === 'Late' ? 'bg-amber-100 border-amber-200 text-amber-700' : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                      }`}
                    >
                      Late
                    </button>
                    <button 
                      onClick={() => onUpdateStatus(record.id, 'Absent')}
                      className={`px-3 py-1.5 rounded-lg border transition ${
                        record.status === 'Absent' ? 'bg-red-100 border-red-200 text-red-700' : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                      }`}
                    >
                      Absent
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}