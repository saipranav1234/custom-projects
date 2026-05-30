import { CheckCircle2, Circle } from 'lucide-react';

export default function Timeline({ steps }) {
  return (
    <div className="mt-8 space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
      {steps.map((step, index) => (
        <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
          <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-200 group-[.is-active]:bg-primary text-slate-500 group-[.is-active]:text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
            {step.completed ? <CheckCircle2 size={20} /> : <Circle size={20} />}
          </div>
          <div className="w-[calc(100%-4rem)] md:w-[45%] p-4 rounded border border-slate-200 bg-white shadow">
            <div className="flex items-center justify-between space-x-2 mb-1">
              <div className="font-bold text-slate-900">{step.status}</div>
              <time className="text-xs font-medium text-primary">{step.date}</time>
            </div>
            <div className="text-slate-500 text-sm">{step.location}</div>
          </div>
        </div>
      ))}
    </div>
  );
}