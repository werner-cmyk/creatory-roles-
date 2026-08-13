import React, { useState } from 'react';
import { Search, ArrowRight, RefreshCw, CheckCircle, ShieldAlert, Sparkles, HelpCircle, CornerDownRight } from 'lucide-react';
import { DutySearchResult } from '../types';
import { PRE_INDEXED_DUTIES, CREATORY_ROLES } from '../data/creatoryData';

export const MinimalSearch: React.FC = () => {
  const [query, setQuery] = useState('');
  const [searchResult, setSearchResult] = useState<DutySearchResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async (searchQuery: string) => {
    const q = searchQuery.trim();
    if (!q) return;

    setQuery(q);
    setIsLoading(true);

    try {
      const response = await fetch('/api/ask-creatory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: q })
      });

      if (response.ok) {
        const data: DutySearchResult = await response.json();
        setSearchResult(data);
        setIsLoading(false);
        return;
      }
    } catch (e) {
      console.warn("AI search fallback to local index", e);
    }

    // Local index fallback
    const lowerQ = q.toLowerCase();
    let bestMatch = PRE_INDEXED_DUTIES[0];
    let highestScore = -1;

    for (const item of PRE_INDEXED_DUTIES) {
      const matchWords = item.query.toLowerCase().split(' ');
      let score = 0;
      for (const word of matchWords) {
        if (lowerQ.includes(word)) score += 2;
      }
      if (item.duty.toLowerCase().includes(lowerQ)) score += 5;
      if (item.primaryRole.toLowerCase().includes(lowerQ)) score += 5;

      if (score > highestScore) {
        highestScore = score;
        bestMatch = item;
      }
    }

    const matchedRole = CREATORY_ROLES.find(r => 
      lowerQ.includes(r.title.toLowerCase()) || 
      r.responsibilities.some(resp => resp.toLowerCase().includes(lowerQ))
    );

    if (matchedRole && highestScore <= 0) {
      setSearchResult({
        query: q,
        duty: `Responsibilities relating to ${matchedRole.title}`,
        primaryRole: matchedRole.title,
        whyBelongs: matchedRole.mainObjective,
        whoExecutes: matchedRole.title,
        whoAccountable: matchedRole.title,
        whoApproves: matchedRole.team === 'Fulfillment Team' ? 'Creative Director (Creative) / Agency Manager (Operational)' : matchedRole.title,
        whoConsultedInformed: matchedRole.team === 'Fulfillment Team' ? 'Account Manager & Agency Manager' : 'Team Members',
        reportsTo: matchedRole.reportsTo,
        workflowHandover: `Client Request -> Account Manager -> Agency Manager -> ${matchedRole.title}`,
        importantBoundaries: matchedRole.doesNotDo.join(' • '),
        outcomes: matchedRole.outcomes,
        overlapDistinction: {
          clientOwner: "Account Manager",
          operationalOwner: "Agency Manager",
          creativeOwner: "Creative Director",
          executionOwner: matchedRole.title
        },
        isAiGenerated: false
      });
    } else {
      setSearchResult({
        ...bestMatch,
        query: q,
        isAiGenerated: false
      });
    }

    setIsLoading(false);
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-8">
      
      {/* Search Input Box */}
      <form 
        onSubmit={(e) => {
          e.preventDefault();
          handleSearch(query);
        }}
        className="flex items-center bg-white p-2.5 rounded-2xl border border-[#DCD1C4] shadow-sm focus-within:border-[#8C6D53] focus-within:ring-2 focus-within:ring-[#8C6D53]/10 transition-all"
      >
        <div className="relative flex-1 flex items-center px-3">
          <Search className="w-5 h-5 text-[#9A8F84] mr-3 flex-shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask anything about Creatory roles or duties..."
            className="w-full bg-transparent text-[#2D2825] placeholder-[#9A8F84] text-base focus:outline-none py-2"
            autoFocus
            id="search-input"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="px-5 py-2.5 rounded-xl bg-[#8C6D53] hover:bg-[#785C45] active:bg-[#684E3A] text-[#FAF7F2] font-semibold text-sm flex items-center justify-center space-x-2 transition-all shadow-sm disabled:opacity-60 flex-shrink-0"
          id="search-submit-btn"
        >
          {isLoading ? (
            <RefreshCw className="w-4 h-4 animate-spin text-white" />
          ) : (
            <ArrowRight className="w-4 h-4" />
          )}
        </button>
      </form>

      {/* Loading State */}
      {isLoading && (
        <div className="p-8 rounded-2xl bg-white border border-[#E8E1D5] text-center space-y-2 shadow-xs">
          <RefreshCw className="w-5 h-5 animate-spin text-[#8C6D53] mx-auto" />
          <p className="text-xs text-[#7A7067] font-medium">Finding role owner...</p>
        </div>
      )}

      {/* Search Result Display */}
      {!isLoading && searchResult && (
        <div className="bg-white rounded-2xl border border-[#E2D8C8] p-6 sm:p-8 shadow-sm space-y-6 animate-fadeIn">
          
          {/* Header & Primary Owner */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EFE8DE] pb-5">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#8A7E73]">
                Duty
              </span>
              <h2 className="text-2xl font-extrabold text-[#2D2825]">
                {searchResult.duty}
              </h2>
            </div>

            <div className="bg-[#FAF7F2] px-4 py-3 rounded-xl border border-[#E5DDD0]">
              <span className="text-[10px] font-bold text-[#8A7E73] block uppercase tracking-wider">Primary Owner</span>
              <span className="text-base font-extrabold text-[#8C6D53]">{searchResult.primaryRole}</span>
            </div>
          </div>

          {/* Why it belongs to this role */}
          <div className="bg-[#FAF7F2] rounded-xl p-4 border border-[#E8E0D2] space-y-1">
            <span className="text-xs font-bold text-[#8C6D53] uppercase tracking-wider block">Why it belongs to this role</span>
            <p className="text-[#3D3530] text-sm leading-relaxed">
              {searchResult.whyBelongs}
            </p>
          </div>

          {/* Outcomes */}
          {searchResult.outcomes && searchResult.outcomes.length > 0 && (
            <div className="space-y-2">
              <span className="text-xs font-bold text-[#8A7E73] uppercase tracking-wider block">Responsible Outcomes</span>
              <div className="space-y-1.5">
                {searchResult.outcomes.map((outcome, idx) => (
                  <div key={idx} className="bg-[#FAF8F5] p-2.5 rounded-lg border border-[#EAE2D5] text-xs text-[#2D2825] flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#5B8C5A] flex-shrink-0" />
                    <span>{outcome}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* RACI Parameters */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
            <div className="bg-[#FAF7F2] p-3 rounded-xl border border-[#E8E0D2]">
              <span className="text-[10px] font-bold text-[#8A7E73] uppercase block">Executes</span>
              <span className="font-semibold text-[#2D2825]">{searchResult.whoExecutes}</span>
            </div>
            <div className="bg-[#FAF7F2] p-3 rounded-xl border border-[#E8E0D2]">
              <span className="text-[10px] font-bold text-[#8C6D53] uppercase block">Accountable</span>
              <span className="font-semibold text-[#2D2825]">{searchResult.whoAccountable}</span>
            </div>
            <div className="bg-[#FAF7F2] p-3 rounded-xl border border-[#E8E0D2]">
              <span className="text-[10px] font-bold text-[#7C5C8C] uppercase block">Approves</span>
              <span className="font-semibold text-[#2D2825]">{searchResult.whoApproves}</span>
            </div>
            <div className="bg-[#FAF7F2] p-3 rounded-xl border border-[#E8E0D2]">
              <span className="text-[10px] font-bold text-[#3B6B8A] uppercase block">Reports To</span>
              <span className="font-semibold text-[#2D2825]">{searchResult.reportsTo}</span>
            </div>
          </div>

          {/* Boundaries */}
          <div className="bg-[#FAF0ED] border border-[#F0D3CE] rounded-xl p-4 space-y-1">
            <span className="text-[11px] font-bold text-[#9A3B32] uppercase tracking-wider block">Important Boundary</span>
            <p className="text-[#5A231E] text-xs leading-relaxed">
              {searchResult.importantBoundaries}
            </p>
          </div>

        </div>
      )}

    </div>
  );
};
