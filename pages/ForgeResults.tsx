import React from 'react';
import { Search, Filter, ArrowRight, Eye } from 'lucide-react';

const results = [
  { id: '1', status: 'PASS', project: 'E-Commerce v2.1', script: 'TC001 Login', duration: '12s', kernel: 'Chrome 86', time: '10 mins ago' },
  { id: '2', status: 'FAIL', project: 'E-Commerce v2.1', script: 'TC002 Pay', duration: '45s', kernel: 'Chrome Latest', time: '12 mins ago' },
  { id: '3', status: 'PASS', project: 'E-Commerce v2.0', script: 'TC003 Search', duration: '15s', kernel: 'Chrome 86', time: '2 hours ago' },
];

const ForgeResults: React.FC = () => {
  return (
    <div className="p-8 h-full flex flex-col">
       <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">Execution History</h1>
        <div className="flex gap-3">
           <button className="flex items-center gap-2 px-3 py-2 bg-surface border border-slate-700 rounded text-slate-300 hover:bg-slate-700 text-sm">
             <Filter className="w-4 h-4" /> Filter
           </button>
           <div className="relative">
             <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
             <input type="text" placeholder="Search..." className="pl-9 pr-4 py-2 bg-surface border border-slate-700 rounded text-sm text-white focus:outline-none focus:border-primary w-64" />
           </div>
        </div>
      </div>

      <div className="bg-surface border border-slate-700 rounded-lg overflow-hidden flex-1">
        <table className="w-full text-left text-sm text-slate-400">
           <thead className="bg-slate-800 text-xs uppercase font-medium text-slate-500">
             <tr>
               <th className="px-6 py-4">Status</th>
               <th className="px-6 py-4">Project / Version</th>
               <th className="px-6 py-4">Script</th>
               <th className="px-6 py-4">Duration</th>
               <th className="px-6 py-4">Kernel</th>
               <th className="px-6 py-4">Time</th>
               <th className="px-6 py-4 text-right">Action</th>
             </tr>
           </thead>
           <tbody className="divide-y divide-slate-700">
             {results.map((r) => (
               <tr key={r.id} className="hover:bg-slate-700/30 transition-colors group cursor-pointer">
                 <td className="px-6 py-4">
                   <span className={`px-2 py-1 rounded-full text-[10px] font-bold border ${
                     r.status === 'PASS' ? 'border-green-500/30 bg-green-500/10 text-green-400' : 'border-red-500/30 bg-red-500/10 text-red-400'
                   }`}>
                     {r.status}
                   </span>
                 </td>
                 <td className="px-6 py-4 text-slate-200">{r.project}</td>
                 <td className="px-6 py-4 font-medium text-white">{r.script}</td>
                 <td className="px-6 py-4 font-mono">{r.duration}</td>
                 <td className="px-6 py-4">
                   <span className="bg-slate-700 px-2 py-0.5 rounded text-xs text-slate-300">{r.kernel}</span>
                 </td>
                 <td className="px-6 py-4">{r.time}</td>
                 <td className="px-6 py-4 text-right">
                    <button className="text-primary hover:text-white p-2 rounded hover:bg-primary/20 transition-colors">
                      <ArrowRight className="w-4 h-4" />
                    </button>
                 </td>
               </tr>
             ))}
           </tbody>
        </table>
      </div>
    </div>
  );
};

export default ForgeResults;