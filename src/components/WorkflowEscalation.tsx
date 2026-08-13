import React, { useState } from 'react';
import { AlertTriangle, ArrowRight, CheckCircle2, ShieldAlert, ArrowDown, UserCheck, ChevronRight } from 'lucide-react';
import { STANDARD_WORKFLOW, ESCALATION_RULES } from '../data/creatoryData';

export const WorkflowEscalation: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'workflow' | 'escalation'>('workflow');

  return (
    <div className="space-y-8">
      
      {/* Title & Toggle */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 sm:p-8 rounded-2xl shadow-xl">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <AlertTriangle className="w-4 h-4" />
            <span>Creatory Standard Operating Procedures</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            10-Step Workflow & Escalation Protocol
          </h2>
          <p className="text-slate-400 text-sm">
            How work moves through Creatory from client brief to delivery, and exact rules for escalating problems.
          </p>
        </div>

        {/* Subtab Toggle */}
        <div className="flex p-1 bg-slate-950 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveSubTab('workflow')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeSubTab === 'workflow'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            10-Step Workflow Pipeline
          </button>
          <button
            onClick={() => setActiveSubTab('escalation')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeSubTab === 'escalation'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Escalation Protocol Rules
          </button>
        </div>
      </div>

      {/* 10-Step Workflow View */}
      {activeSubTab === 'workflow' && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 p-6 sm:p-8 rounded-2xl shadow-xl space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h3 className="text-xl font-bold text-white">Standard 10-Step Work Pipeline</h3>
              <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">
                No work starts without a clear brief, scope, owner & deadline
              </span>
            </div>

            <div className="relative space-y-4">
              {STANDARD_WORKFLOW.map((step) => {
                const getActorBg = (actor: string) => {
                  if (actor.includes('Account Manager')) return 'border-blue-500/30 bg-blue-500/5 text-blue-400';
                  if (actor.includes('Agency Manager')) return 'border-amber-500/30 bg-amber-500/5 text-amber-400';
                  if (actor.includes('Creative Director')) return 'border-purple-500/30 bg-purple-500/5 text-purple-400';
                  return 'border-emerald-500/30 bg-emerald-500/5 text-emerald-400';
                };

                return (
                  <div 
                    key={step.stepNumber}
                    className="p-5 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center font-black text-amber-400 text-base flex-shrink-0 shadow-inner">
                        {step.stepNumber}
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <h4 className="text-base font-bold text-white">{step.title}</h4>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-300">
                          {step.description}
                        </p>
                      </div>
                    </div>

                    <div className={`px-3 py-1.5 rounded-lg border text-xs font-bold uppercase tracking-wider whitespace-nowrap ${getActorBg(step.actor)}`}>
                      {step.actor}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Escalation Rules View */}
      {activeSubTab === 'escalation' && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 p-6 sm:p-8 rounded-2xl shadow-xl space-y-6">
            <div className="border-b border-slate-800 pb-4">
              <h3 className="text-xl font-bold text-white">Escalation Protocol & Resolution Paths</h3>
              <p className="text-xs text-slate-400">
                Clear rules on where questions, conflicts, client risks or operational issues must be escalated immediately.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {ESCALATION_RULES.map((rule) => (
                <div 
                  key={rule.id}
                  className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-rose-500/10 text-rose-400 border border-rose-500/20">
                        Concern / Risk Type
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-white">
                      {rule.concernType}
                    </h4>

                    <p className="text-xs text-slate-400 leading-relaxed">
                      {rule.reason}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-900 flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-400">Escalate To:</span>
                    <span className="text-amber-400 bg-amber-500/10 px-3 py-1 rounded-lg border border-amber-500/20">
                      {rule.primaryRole}
                      {rule.secondaryEscalation && ` → ${rule.secondaryEscalation}`}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
