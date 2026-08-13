import React, { useState } from 'react';
import { Users, CheckCircle, ShieldAlert, Check, UserX, ChevronDown, ChevronUp, ArrowRight, ShieldCheck, Award } from 'lucide-react';
import { CREATORY_ROLES } from '../data/creatoryData';
import { TeamType, CreatoryRole } from '../types';

interface RoleDirectoryProps {
  selectedRoleId?: string;
  onSelectRole: (roleId: string) => void;
}

export const RoleDirectory: React.FC<RoleDirectoryProps> = ({ selectedRoleId, onSelectRole }) => {
  const [selectedTeamFilter, setSelectedTeamFilter] = useState<string>('All');
  const [expandedRoleId, setExpandedRoleId] = useState<string | null>(selectedRoleId || 'creative-director');

  const teams: (string)[] = ['All', 'Board of Directors', 'Brand Management Team', 'Fulfillment Team'];

  const filteredRoles = selectedTeamFilter === 'All' 
    ? CREATORY_ROLES 
    : CREATORY_ROLES.filter(r => r.team === selectedTeamFilter);

  const getBadgeStyle = (team: TeamType) => {
    switch (team) {
      case 'Board of Directors':
        return 'bg-slate-800 text-slate-200 border-slate-700';
      case 'Brand Management Team':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      case 'Fulfillment Team':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      default:
        return 'bg-slate-800 text-slate-300 border-slate-700';
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Directory Title & Subhead */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 sm:p-8 rounded-2xl shadow-xl">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <Users className="w-4 h-4" />
            <span>Creatory Organisational Structure</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Role Directory & Authority Boundaries
          </h2>
          <p className="text-slate-400 text-sm">
            Detailed objectives, responsibilities, key outcomes, authority, and non-responsibilities for every role.
          </p>
        </div>

        {/* Team Level Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {teams.map(team => (
            <button
              key={team}
              onClick={() => setSelectedTeamFilter(team)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                selectedTeamFilter === team
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20 font-bold'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700'
              }`}
            >
              {team}
            </button>
          ))}
        </div>
      </div>

      {/* Peer Level Callout: Brand Management Equal Authority */}
      <div className="bg-slate-900/90 border border-amber-500/20 p-5 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs sm:text-sm text-slate-300">
        <div className="flex items-start space-x-3">
          <Award className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
          <div>
            <strong className="text-white font-bold block mb-1">Brand Management Peer Level Rule</strong>
            <p className="text-slate-300 text-xs leading-relaxed">
              The <span className="text-purple-300 font-semibold">Creative Director</span> (Creative Authority), <span className="text-amber-300 font-semibold">Agency Manager</span> (Operational Authority), and <span className="text-blue-300 font-semibold">Account Manager</span> (Client Relationship Authority) operate on the exact same organizational level. Each holds absolute authority within their domain.
            </p>
          </div>
        </div>
      </div>

      {/* Role Cards List */}
      <div className="grid grid-cols-1 gap-6">
        {filteredRoles.map((role: CreatoryRole) => {
          const isExpanded = expandedRoleId === role.id;

          return (
            <div 
              key={role.id}
              id={`role-card-${role.id}`}
              className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                isExpanded 
                  ? 'bg-slate-900 border-amber-500/50 shadow-2xl ring-1 ring-amber-500/20' 
                  : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 shadow-lg'
              }`}
            >
              {/* Card Header Header Bar */}
              <div 
                onClick={() => setExpandedRoleId(isExpanded ? null : role.id)}
                className="p-5 sm:p-6 cursor-pointer flex items-start sm:items-center justify-between gap-4 bg-slate-900/90 hover:bg-slate-800/40 transition-colors"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full border ${getBadgeStyle(role.team)}`}>
                      {role.team}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">
                      Reports to: <strong className="text-amber-400 font-semibold">{role.reportsTo}</strong>
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    {role.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 italic">
                    "{role.mainObjective}"
                  </p>
                </div>

                <div className="flex items-center space-x-3 flex-shrink-0">
                  <button 
                    className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white transition-all"
                  >
                    {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Card Body - Expanded Content */}
              {isExpanded && (
                <div className="p-6 sm:p-8 border-t border-slate-800/80 space-y-8 bg-slate-950/60">
                  
                  {/* Outcomes Responsible For */}
                  <div className="space-y-3 bg-slate-900 p-5 rounded-xl border border-slate-800">
                    <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4" />
                      <span>Key Outcomes Responsible For</span>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-slate-200">
                      {role.outcomes.map((outcome, idx) => (
                        <div key={idx} className="flex items-start space-x-2 bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                          <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                          <span>{outcome}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Responsibilities & Duties */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-2">
                      <Users className="w-4 h-4 text-amber-400" />
                      <span>Main Responsibilities ({role.responsibilities.length})</span>
                    </h4>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs sm:text-sm">
                      {role.responsibilities.map((resp, idx) => (
                        <li key={idx} className="p-3 bg-slate-900 rounded-lg border border-slate-800/80 text-slate-200 flex items-start space-x-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 flex-shrink-0" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Authority Over vs DOES NOT DO */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    {/* Authority Over */}
                    <div className="bg-emerald-950/10 border border-emerald-900/30 p-5 rounded-xl space-y-3">
                      <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center space-x-2">
                        <ShieldCheck className="w-4 h-4" />
                        <span>Final Authority Over</span>
                      </h4>
                      <ul className="space-y-2 text-xs sm:text-sm text-emerald-200">
                        {role.authorityOver.map((auth, idx) => (
                          <li key={idx} className="flex items-start space-x-2">
                            <span className="text-emerald-400 font-bold">•</span>
                            <span>{auth}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* What Role DOES NOT DO */}
                    <div className="bg-rose-950/10 border border-rose-900/30 p-5 rounded-xl space-y-3">
                      <h4 className="text-xs font-bold text-rose-400 uppercase tracking-wider flex items-center space-x-2">
                        <UserX className="w-4 h-4" />
                        <span>This Role DOES NOT</span>
                      </h4>
                      <ul className="space-y-2 text-xs sm:text-sm text-rose-200">
                        {role.doesNotDo.map((notDo, idx) => (
                          <li key={idx} className="flex items-start space-x-2">
                            <span className="text-rose-400 font-bold">✕</span>
                            <span>{notDo}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>

                </div>
              )}

            </div>
          );
        })}
      </div>

    </div>
  );
};
