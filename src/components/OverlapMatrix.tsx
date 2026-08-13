import React from 'react';
import { Layers, CheckCircle2, UserCheck, HelpCircle } from 'lucide-react';
import { SHARED_RESPONSIBILITIES } from '../data/creatoryData';

export const OverlapMatrix: React.FC = () => {
  return (
    <div className="space-y-8">
      
      {/* Title */}
      <div className="bg-slate-900 border border-slate-800 p-6 sm:p-8 rounded-2xl shadow-xl space-y-2">
        <div className="flex items-center space-x-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
          <Layers className="w-4 h-4" />
          <span>Responsibilities That Are Not Separate Positions</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
          Shared Duties & Role Overlap Matrix
        </h2>
        <p className="text-slate-400 text-sm">
          Specific agency functions (like copywriting and content coordination) are shared across specialized roles. Here is the exact breakdown of who does what.
        </p>
      </div>

      {/* Shared Duty Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SHARED_RESPONSIBILITIES.map((item) => (
          <div 
            key={item.id}
            className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-5 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <h3 className="text-xl font-bold text-white">{item.title}</h3>
              </div>
              <p className="text-xs text-slate-400">{item.description}</p>
            </div>

            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Role Breakdown & Contribution
              </h4>

              <div className="space-y-2.5">
                {item.breakdown.map((b, idx) => (
                  <div 
                    key={idx}
                    className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1 text-xs"
                  >
                    <span className="font-extrabold text-amber-400 block">{b.role}</span>
                    <p className="text-slate-300 leading-relaxed">{b.specificDuty}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
