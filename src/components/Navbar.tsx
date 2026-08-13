import React from 'react';
import { Sparkles, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  aiEnabled: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ aiEnabled }) => {
  return (
    <header className="bg-[#FAF7F2] border-b border-[#EAE3D9] sticky top-0 z-40 backdrop-blur-md bg-opacity-90">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        
        {/* Brand Logo & Name */}
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-[#8C6D53] text-[#FAF7F2] font-bold flex items-center justify-center text-lg shadow-sm">
            C
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-lg font-extrabold tracking-tight text-[#2D2825]">CREATORY</span>
              <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#EFE8DE] text-[#6B4F3A] border border-[#E0D5C7]">
                Role & Duty Search
              </span>
            </div>
            <p className="text-xs text-[#7A7067] hidden sm:block">
              Accountability Matrix & Responsibility Router
            </p>
          </div>
        </div>

        {/* AI & Operating Badge */}
        <div className="flex items-center space-x-2 bg-[#F2ECE1] px-3 py-1.5 rounded-lg border border-[#E5DDD0] text-xs text-[#52463C]">
          <Sparkles className="w-3.5 h-3.5 text-[#8C6D53]" />
          <span className="font-semibold hidden sm:inline">AI-Assisted Clarity</span>
        </div>

      </div>
    </header>
  );
};
