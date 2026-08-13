import React from 'react';
import { MinimalSearch } from './components/MinimalSearch';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2D2825] flex flex-col justify-center items-center px-4 py-12 font-sans selection:bg-[#EFE8DE] selection:text-[#6B4F3A]">
      
      <div className="w-full max-w-2xl space-y-8 text-center">
        
        {/* Brand Header */}
        <div className="space-y-2">
          <div className="w-10 h-10 rounded-xl bg-[#8C6D53] text-[#FAF7F2] font-bold flex items-center justify-center text-xl shadow-xs mx-auto">
            C
          </div>
          <h1 className="text-2xl font-extrabold text-[#2D2825] tracking-tight">
            Creatory
          </h1>
          <p className="text-xs text-[#7A7067] font-medium uppercase tracking-wider">
            Role & Duty Search
          </p>
        </div>

        {/* Minimal Search Experience */}
        <MinimalSearch />

      </div>

    </div>
  );
}
