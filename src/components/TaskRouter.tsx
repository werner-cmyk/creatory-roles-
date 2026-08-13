import React, { useState } from 'react';
import { GitMerge, MessageSquare, Calendar, Palette, Share2, TrendingUp, Video, Layout, Globe, ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import { TASK_ROUTING_CATEGORIES, CREATORY_ROLES } from '../data/creatoryData';
import { TaskRoutingCategory } from '../types';

interface TaskRouterProps {
  onSelectRole: (roleId: string) => void;
}

export const TaskRouter: React.FC<TaskRouterProps> = ({ onSelectRole }) => {
  const [selectedCategory, setSelectedCategory] = useState<TaskRoutingCategory>(TASK_ROUTING_CATEGORIES[0]);

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'MessageSquare': return <MessageSquare className="w-5 h-5 text-blue-400" />;
      case 'Calendar': return <Calendar className="w-5 h-5 text-amber-400" />;
      case 'Palette': return <Palette className="w-5 h-5 text-purple-400" />;
      case 'Share2': return <Share2 className="w-5 h-5 text-emerald-400" />;
      case 'TrendingUp': return <TrendingUp className="w-5 h-5 text-indigo-400" />;
      case 'Video': return <Video className="w-5 h-5 text-rose-400" />;
      case 'Layout': return <Layout className="w-5 h-5 text-cyan-400" />;
      case 'Globe': return <Globe className="w-5 h-5 text-teal-400" />;
      default: return <GitMerge className="w-5 h-5 text-amber-400" />;
    }
  };

  const getRoleByName = (roleName: string) => {
    return CREATORY_ROLES.find(r => r.title.toLowerCase().trim() === roleName.toLowerCase().trim());
  };

  const matchedRole = getRoleByName(selectedCategory.primaryRole);

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 p-6 sm:p-8 rounded-2xl shadow-xl space-y-2">
        <div className="flex items-center space-x-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
          <GitMerge className="w-4 h-4" />
          <span>Creatory Task Routing Guide</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
          Interactive Task Router
        </h2>
        <p className="text-slate-400 text-sm">
          Select a domain category below to immediately route any task to its rightful primary role owner and view exact duties and boundaries.
        </p>
      </div>

      {/* Grid of Categories */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {TASK_ROUTING_CATEGORIES.map((cat) => {
          const isSelected = selectedCategory.id === cat.id;

          return (
            <div
              key={cat.id}
              onClick={() => setSelectedCategory(cat)}
              className={`p-5 rounded-2xl border cursor-pointer transition-all duration-200 flex flex-col justify-between ${
                isSelected
                  ? 'bg-slate-900 border-amber-500 shadow-xl ring-2 ring-amber-500/20'
                  : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                    {getCategoryIcon(cat.icon)}
                  </div>
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-slate-800 text-amber-400 border border-slate-700">
                    {cat.primaryRole}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white leading-tight">
                  {cat.name}
                </h3>

                <p className="text-xs text-slate-400 line-clamp-2">
                  {cat.description}
                </p>
              </div>

              <div className="pt-4 flex items-center justify-between text-xs font-semibold text-amber-400">
                <span>Route Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Routing Detail Focus Card */}
      {selectedCategory && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                {getCategoryIcon(selectedCategory.icon)}
              </div>
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Task Category</span>
                <h3 className="text-xl sm:text-2xl font-bold text-white">{selectedCategory.name}</h3>
              </div>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center justify-between gap-4">
              <div>
                <span className="text-xs text-slate-400 font-semibold block">Primary Owner</span>
                <span className="text-lg font-extrabold text-amber-400">{selectedCategory.primaryRole}</span>
              </div>
              {matchedRole && (
                <button
                  onClick={() => onSelectRole(matchedRole.id)}
                  className="px-3 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 text-xs font-semibold border border-amber-500/30 transition-all flex items-center space-x-1"
                >
                  <span>Full Role Card</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Duties Belonging To This Category</span>
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {selectedCategory.keyDuties.map((duty, idx) => (
                <div key={idx} className="p-3.5 bg-slate-950 rounded-xl border border-slate-800/80 text-xs sm:text-sm text-slate-200 flex items-start space-x-3">
                  <span className="w-2 h-2 rounded-full bg-amber-400 mt-1.5 flex-shrink-0" />
                  <span>{duty}</span>
                </div>
              ))}
            </div>
          </div>

          {matchedRole && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Role Reports To</span>
                <p className="text-sm font-bold text-white">{matchedRole.reportsTo}</p>
              </div>

              <div className="bg-rose-950/10 p-4 rounded-xl border border-rose-900/30 space-y-1">
                <span className="text-xs font-bold text-rose-400 uppercase tracking-wider block flex items-center space-x-1">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>Boundary Warning</span>
                </span>
                <p className="text-xs text-rose-200">{matchedRole.doesNotDo[0] || 'Follow brief and escalation path.'}</p>
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
};
