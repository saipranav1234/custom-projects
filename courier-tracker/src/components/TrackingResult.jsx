import Timeline from './Timeline';

export default function TrackingResult({ data }) {
  if (!data) return null;

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
        <div className="flex flex-col md:flex-row justify-between mb-8 pb-6 border-b border-slate-100">
          <div>
            <p className="text-slate-500 text-sm uppercase tracking-wider">Tracking Number</p>
            <h2 className="text-2xl font-bold text-slate-900">{data.id}</h2>
          </div>
          <div className="mt-4 md:mt-0 md:text-right">
            <p className="text-slate-500 text-sm uppercase tracking-wider">Estimated Delivery</p>
            <h2 className="text-2xl font-bold text-primary">Oct 24, 2023</h2>
          </div>
        </div>

        <Timeline steps={data.steps} />
      </div>
    </div>
  );
}