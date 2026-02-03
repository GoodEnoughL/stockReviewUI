import React from 'react';
import { PlusSquare, X } from 'lucide-react';

const filterOptions = [
  'Benefit P&L',
  'Investment use rate',
  'Exposure token count',
  'Swap count',
  'Investment',
  'Balance',
  'Arbitrage count'
];

const activeFilters = [
  {
    name: 'ROI, % (from-to)',
    value: '0 - 100',
    color: 'blue'
  },
  {
    name: 'Transaction count (from-to)',
    value: '5 - 1345',
    color: 'cyan'
  }
];

function AdvancedFilter() {
  return (
    <div className="bg-[#050A14] border border-white/5 rounded-2xl p-6 mb-8 relative">
      <div className="absolute top-6 right-6 flex items-center gap-3">
        <button className="px-3 py-1.5 rounded border border-white/10 text-xs text-slate-400 hover:text-white hover:border-white/20 transition-colors">Clear All</button>
        <button className="px-4 py-1.5 rounded bg-blue-600 text-xs font-medium text-white shadow-lg shadow-blue-500/20 hover:bg-blue-500 transition-colors">Search</button>
      </div>
      
      <div className="flex items-center gap-2 mb-6">
        <div className="w-8 h-4 bg-blue-900/50 rounded-full relative cursor-pointer border border-blue-500/30">
          <div className="absolute right-0.5 top-0.5 w-3 h-3 bg-blue-400 rounded-full shadow-sm"></div>
        </div>
        <span className="text-sm font-medium text-white">Advanced mode</span>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Filter List (Left) */}
        <div className="col-span-3 border-r border-white/5 pr-4">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Add a filter</span>
          </div>
          <div className="space-y-1">
            {filterOptions.map((option, index) => (
              <button key={index} className="w-full flex items-center justify-between p-2 rounded hover:bg-white/5 text-left group">
                <span className="text-xs text-slate-400 group-hover:text-slate-200">{option}</span>
                <PlusSquare className="w-3.5 h-3.5 text-slate-600 group-hover:text-blue-400" />
              </button>
            ))}
          </div>
        </div>

        {/* Active Filters / Charts (Right) */}
        <div className="col-span-9 grid grid-cols-2 gap-4">
          {activeFilters.map((filter, index) => (
            <div key={index} className="p-4 bg-white/[0.02] border border-white/5 rounded-lg relative group hover:border-white/10 transition-colors">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <div className="text-xs text-slate-400">{filter.name}</div>
                  <div className="text-sm font-medium text-white mt-1">{filter.value}</div>
                </div>
                <X className="w-3 h-3 text-slate-600 cursor-pointer hover:text-white" />
              </div>
              
              {/* Mock Histogram */}
              <div className="flex items-end gap-[2px] h-8 mt-3 opacity-60">
                {[2, 4, 6, 3, 7, 5, 4, 2, 1, 1, 4, 3].map((height, i) => (
                  <div 
                    key={i}
                    className="flex-1 rounded-t-sm"
                    style={{
                      height: `${height * 0.5}rem`,
                      backgroundColor: filter.color === 'blue' 
                        ? `rgba(59, 130, 246, ${0.1 + i * 0.08})`
                        : `rgba(6, 182, 212, ${0.1 + i * 0.08})`
                    }}
                  ></div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdvancedFilter;