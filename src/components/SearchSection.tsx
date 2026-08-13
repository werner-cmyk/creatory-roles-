import React, { useState } from 'react';
import { Search, Sparkles, CheckCircle, ShieldAlert, ArrowRight, HelpCircle, CornerDownRight, RefreshCw, ChevronRight, ChevronDown, ChevronUp, User, ShieldCheck } from 'lucide-react';
import { DutySearchResult, CreatoryRole } from '../types';
import { PRE_INDEXED_DUTIES, CREATORY_ROLES } from '../data/creatoryData';

const SAMPLE_PROMPTS = [
  "Who writes Meta Ad Copy?",
  "Who approves website designs before showing the client?",
  "A client wants a last-minute shoot today — who decides?",
  "Who handles client complaints when something goes wrong?",
  "Who sets project deadlines and team capacity?",
  "Who schedules Reels, TikToks, and captions?",
  "Who sets up GA4, Meta Pixels, and conversion tracking?",
  "Who approves campaign concepts and messaging?"
];

export const SearchSection: React.FC = () => {
  const [query, setQuery] = useState('');
  const [searchResult, setSearchResult] = useState<DutySearchResult | null>(PRE_INDEXED_DUTIES[0]);
  const [isLoading, setIsLoading] = useState(false);
  const [expandedRoleId, setExpandedRoleId] = useState<string | null>(null);
  const [showDirectory, setShowDirectory] = useState<boolean>(false);

  // Search logic: uses API endpoint if available, or local indexed engine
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
      console.warn("AI search endpoint fallback to local index", e);
    }

    // Fallback search engine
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
        whoConsultedInformed: matchedRole.team === 'Fulfillment Team' ? 'Account Manager (Client context) & Agency Manager' : 'Team Members',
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

  const getRoleByName = (roleName: string) => {
    return CREATORY_ROLES.find(r => r.title.toLowerCase().trim() === roleName.toLowerCase().trim());
  };

  const selectAndExpandRole = (roleTitle: string) => {
    const r = getRoleByName(roleTitle);
    if (r) {
      setExpandedRoleId(r.id);
      setShowDirectory(true);
      setTimeout(() => {
        const el = document.getElementById(`role-card-${r.id}`);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      
      {/* Search Header Container */}
      <div className="bg-[#FAF7F2] border border-[#EAE2D5] rounded-3xl p-6 sm:p-10 shadow-sm text-center space-y-6">
        
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#EFE8DE] border border-[#DFC3B2]/40 text-[#6B4F3A] text-xs font-semibold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-[#8C6D53]" />
          <span>Creatory Accountability Search Engine</span>
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#2D2825] tracking-tight leading-tight">
            Who owns that duty or task?
          </h1>
          <p className="text-[#6E665E] text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Type any deliverable, question, or client scenario below for instant clarity on owners, approvals, and boundaries.
          </p>
        </div>

        {/* Search Input Box */}
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            handleSearch(query);
          }}
          className="flex flex-col sm:flex-row items-center gap-2 bg-white p-2 rounded-2xl border border-[#DCD1C4] shadow-md focus-within:border-[#8C6D53] focus-within:ring-2 focus-within:ring-[#8C6D53]/10 transition-all"
        >
          <div className="relative flex-1 w-full flex items-center px-3">
            <Search className="w-5 h-5 text-[#9A8F84] mr-3 flex-shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. 'Who handles client complaints?' or 'Who writes ad copy?'"
              className="w-full bg-transparent text-[#2D2825] placeholder-[#9A8F84] text-sm sm:text-base focus:outline-none py-2.5"
              id="search-input"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#8C6D53] hover:bg-[#785C45] active:bg-[#684E3A] text-[#FAF7F2] font-bold text-sm flex items-center justify-center space-x-2 transition-all shadow-md shadow-[#8C6D53]/15 disabled:opacity-60"
            id="search-submit-btn"
          >
            {isLoading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-white" />
                <span>Searching...</span>
              </>
            ) : (
              <>
                <span>Search Duty</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Query Suggestion Pills */}
        <div className="pt-2 text-left sm:text-center space-y-2">
          <p className="text-[11px] font-bold text-[#8A7E73] uppercase tracking-wider">
            Frequent Questions & Scenarios
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {SAMPLE_PROMPTS.map((promptText, idx) => (
              <button
                key={idx}
                onClick={() => handleSearch(promptText)}
                className="text-xs px-3 py-1.5 rounded-lg bg-[#EFE8DE] hover:bg-[#E5DACB] text-[#52463C] border border-[#E0D4C5] transition-all flex items-center space-x-1.5"
              >
                <span>{promptText}</span>
                <ChevronRight className="w-3 h-3 text-[#8A7E73]" />
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="p-8 rounded-2xl bg-white border border-[#E8E1D5] text-center space-y-3 animate-pulse shadow-sm">
          <div className="w-10 h-10 rounded-full bg-[#EFE8DE] mx-auto flex items-center justify-center text-[#8C6D53]">
            <RefreshCw className="w-5 h-5 animate-spin" />
          </div>
          <h3 className="text-base font-bold text-[#2D2825]">Analyzing Creatory Roles & Matrix...</h3>
          <p className="text-[#7A7067] text-xs">Matching primary owners, RACI structure, and boundary constraints.</p>
        </div>
      )}

      {/* Search Result Display */}
      {!isLoading && searchResult && (
        <div className="space-y-6">
          
          <div className="bg-white rounded-3xl border border-[#E2D8C8] p-6 sm:p-8 shadow-md space-y-6">
            
            {/* Header / Primary Role Badge */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#EFE8DE] pb-6">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#8A7E73]">
                    Queried Deliverable / Scenario
                  </span>
                  {searchResult.isAiGenerated && (
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-[#EFE8DE] text-[#6B4F3A] border border-[#DFC3B2]/50 flex items-center gap-1">
                      <Sparkles className="w-2.5 h-2.5" /> AI Evaluated
                    </span>
                  )}
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2825]">
                  {searchResult.duty}
                </h2>
              </div>

              {/* Primary Role Card */}
              <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#E5DDD0] flex items-center space-x-3">
                <div>
                  <span className="text-[11px] font-bold text-[#8A7E73] block uppercase tracking-wider">Primary Role Owner</span>
                  <span className="text-lg font-extrabold text-[#8C6D53]">{searchResult.primaryRole}</span>
                </div>
                {getRoleByName(searchResult.primaryRole) && (
                  <button
                    onClick={() => selectAndExpandRole(searchResult.primaryRole)}
                    className="px-3 py-1.5 rounded-xl bg-[#EFE8DE] hover:bg-[#E5DACB] text-[#6B4F3A] text-xs font-bold border border-[#DFC3B2]/50 transition-all flex items-center space-x-1"
                  >
                    <span>Role Profile</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>

            {/* Why belongs to this role */}
            <div className="bg-[#FAF7F2] rounded-2xl p-5 border border-[#E8E0D2] space-y-2">
              <div className="flex items-center space-x-2 text-[#8C6D53] text-xs font-bold uppercase tracking-wider">
                <HelpCircle className="w-4 h-4" />
                <span>Why this duty belongs to {searchResult.primaryRole}</span>
              </div>
              <p className="text-[#3D3530] text-sm leading-relaxed font-medium">
                {searchResult.whyBelongs}
              </p>
            </div>

            {/* Key Outcomes */}
            {searchResult.outcomes && searchResult.outcomes.length > 0 && (
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-[#8A7E73] uppercase tracking-wider flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-[#5B8C5A]" />
                  <span>Key Outcomes Responsible For</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {searchResult.outcomes.map((outcome, idx) => (
                    <div key={idx} className="bg-[#FAF8F5] p-3 rounded-xl border border-[#EAE2D5] text-xs sm:text-sm text-[#2D2825] flex items-start space-x-2.5">
                      <span className="w-2 h-2 rounded-full bg-[#5B8C5A] mt-1.5 flex-shrink-0" />
                      <span>{outcome}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* RACI Parameters Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
              
              <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#E8E0D2] space-y-1">
                <span className="text-[10px] font-bold text-[#8A7E73] uppercase tracking-wider block">1. Who Executes Work</span>
                <p className="text-sm font-bold text-[#2D2825]">{searchResult.whoExecutes}</p>
                <p className="text-[11px] text-[#7A7067]">Performs physical work & build.</p>
              </div>

              <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#E8E0D2] space-y-1">
                <span className="text-[10px] font-bold text-[#8C6D53] uppercase tracking-wider block">2. Who is Accountable</span>
                <p className="text-sm font-bold text-[#2D2825]">{searchResult.whoAccountable}</p>
                <p className="text-[11px] text-[#7A7067]">Owns final deliverable & quality.</p>
              </div>

              <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#E8E0D2] space-y-1">
                <span className="text-[10px] font-bold text-[#7C5C8C] uppercase tracking-wider block">3. Who Approves</span>
                <p className="text-sm font-bold text-[#2D2825]">{searchResult.whoApproves}</p>
                <p className="text-[11px] text-[#7A7067]">Gives sign-off for client.</p>
              </div>

              <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#E8E0D2] space-y-1">
                <span className="text-[10px] font-bold text-[#3B6B8A] uppercase tracking-wider block">4. Consulted / Informed</span>
                <p className="text-sm font-bold text-[#2D2825]">{searchResult.whoConsultedInformed}</p>
                <p className="text-[11px] text-[#7A7067]">Kept in loop for context.</p>
              </div>

            </div>

            {/* Reports To & Workflow Handover */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
              <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#E8E0D2] space-y-1">
                <span className="text-[11px] font-bold text-[#8A7E73] uppercase tracking-wider block">Reports To</span>
                <p className="text-sm font-bold text-[#8C6D53]">{searchResult.reportsTo}</p>
              </div>

              <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#E8E0D2] space-y-1">
                <span className="text-[11px] font-bold text-[#8A7E73] uppercase tracking-wider block">Standard Workflow Handover</span>
                <p className="text-xs text-[#2D2825] font-medium leading-relaxed">{searchResult.workflowHandover}</p>
              </div>
            </div>

            {/* Boundaries & What Role Does NOT Do */}
            <div className="bg-[#FAF0ED] border border-[#F0D3CE] rounded-2xl p-5 space-y-2">
              <div className="flex items-center space-x-2 text-[#9A3B32] text-xs font-bold uppercase tracking-wider">
                <ShieldAlert className="w-4 h-4" />
                <span>Important Boundary & What This Role Cannot Do</span>
              </div>
              <p className="text-[#5A231E] text-xs sm:text-sm font-medium leading-relaxed">
                {searchResult.importantBoundaries}
              </p>
            </div>

            {/* Overlap Distinction */}
            {searchResult.overlapDistinction && (
              <div className="bg-[#FAF7F2] p-5 rounded-2xl border border-[#E8E0D2] space-y-3">
                <div className="flex items-center space-x-2 text-[#8C6D53] text-xs font-bold uppercase tracking-wider">
                  <CornerDownRight className="w-4 h-4" />
                  <span>Multi-Role Overlap Breakdown</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5 text-xs">
                  {searchResult.overlapDistinction.clientOwner && (
                    <div className="p-3 bg-white rounded-xl border border-[#E5DDD0]">
                      <span className="text-[#8A7E73] block font-semibold">Client Owner</span>
                      <span className="text-[#2D2825] font-bold">{searchResult.overlapDistinction.clientOwner}</span>
                    </div>
                  )}
                  {searchResult.overlapDistinction.operationalOwner && (
                    <div className="p-3 bg-white rounded-xl border border-[#E5DDD0]">
                      <span className="text-[#8A7E73] block font-semibold">Operational Owner</span>
                      <span className="text-[#8C6D53] font-bold">{searchResult.overlapDistinction.operationalOwner}</span>
                    </div>
                  )}
                  {searchResult.overlapDistinction.creativeOwner && (
                    <div className="p-3 bg-white rounded-xl border border-[#E5DDD0]">
                      <span className="text-[#8A7E73] block font-semibold">Creative Owner</span>
                      <span className="text-[#7C5C8C] font-bold">{searchResult.overlapDistinction.creativeOwner}</span>
                    </div>
                  )}
                  {searchResult.overlapDistinction.executionOwner && (
                    <div className="p-3 bg-white rounded-xl border border-[#E5DDD0]">
                      <span className="text-[#8A7E73] block font-semibold">Execution Owner</span>
                      <span className="text-[#3B7C5A] font-bold">{searchResult.overlapDistinction.executionOwner}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

          </div>

        </div>
      )}

      {/* Quick Role Directory Expander (Subtle Single-Page Dropdown) */}
      <div className="pt-4 border-t border-[#E8E0D2]">
        <button
          onClick={() => setShowDirectory(!showDirectory)}
          className="w-full py-3.5 px-5 rounded-2xl bg-[#EFE8DE] hover:bg-[#E5DACB] text-[#52463C] font-bold text-sm flex items-center justify-between border border-[#E0D4C5] transition-all"
        >
          <div className="flex items-center space-x-2">
            <User className="w-4 h-4 text-[#8C6D53]" />
            <span>Browse All 9 Creatory Role Cards Directly</span>
          </div>
          {showDirectory ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showDirectory && (
          <div className="mt-4 space-y-4">
            {CREATORY_ROLES.map((role: CreatoryRole) => {
              const isExpanded = expandedRoleId === role.id;

              return (
                <div 
                  key={role.id}
                  id={`role-card-${role.id}`}
                  className="bg-white rounded-2xl border border-[#E2D8C8] overflow-hidden shadow-sm"
                >
                  <div 
                    onClick={() => setExpandedRoleId(isExpanded ? null : role.id)}
                    className="p-5 cursor-pointer flex items-center justify-between bg-[#FAF7F2] hover:bg-[#F5EFE6] transition-colors"
                  >
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-[#EFE8DE] text-[#6B4F3A]">
                          {role.team}
                        </span>
                        <span className="text-xs text-[#7A7067]">
                          Reports to: <strong className="text-[#8C6D53]">{role.reportsTo}</strong>
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-[#2D2825]">{role.title}</h3>
                      <p className="text-xs text-[#6E665E] italic">"{role.mainObjective}"</p>
                    </div>

                    <div className="p-2 text-[#8A7E73]">
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="p-6 border-t border-[#E8E0D2] space-y-6 text-xs sm:text-sm">
                      <div className="space-y-2">
                        <h4 className="font-bold text-[#8C6D53] uppercase text-xs tracking-wider">Responsibilities</h4>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {role.responsibilities.map((resp, i) => (
                            <li key={i} className="p-2.5 bg-[#FAF7F2] rounded-lg border border-[#E8E0D2] text-[#2D2825]">
                              • {resp}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="bg-[#F2FAF4] p-4 rounded-xl border border-[#CDEAD3] space-y-1">
                          <h4 className="font-bold text-[#2A6E3F] uppercase text-xs">Final Authority Over</h4>
                          <ul className="space-y-1 text-[#1D4A2B]">
                            {role.authorityOver.map((a, i) => (
                              <li key={i}>✓ {a}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="bg-[#FAF0ED] p-4 rounded-xl border border-[#F0D3CE] space-y-1">
                          <h4 className="font-bold text-[#9A3B32] uppercase text-xs">This Role DOES NOT</h4>
                          <ul className="space-y-1 text-[#5A231E]">
                            {role.doesNotDo.map((nd, i) => (
                              <li key={i}>✕ {nd}</li>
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
        )}
      </div>

    </div>
  );
};
