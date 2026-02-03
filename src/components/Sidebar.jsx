import React from 'react';
import { Box, Settings, Search, Bookmark, ArrowLeftRight, Layers, FileText, UserCog, Twitter, Linkedin, Youtube, Disc } from 'lucide-react';

function Sidebar() {
  return (
    <aside className="w-72 border-r border-white/5 flex-col hidden lg:flex bg-[#03060D]">
      {/* Logo */}
      <div className="p-6 flex items-center gap-3">
        <div className="relative w-8 h-8 flex items-center justify-center bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg shadow-[0_0_15px_rgba(59,130,246,0.5)]">
          <Box className="text-white w-5 h-5" strokeWidth="1.5" />
        </div>
        <h1 className="text-xl tracking-tight font-medium text-white">Block AI</h1>
      </div>

      {/* User Profile Card */}
      <div className="mx-4 mt-2 mb-6 p-4 rounded-xl bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-white/5 relative overflow-hidden group cursor-pointer hover:border-white/10 transition-all">
        <div className="absolute top-0 right-0 p-2 opacity-50"><Settings className="w-4 h-4" /></div>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 shadow-inner flex items-center justify-center text-white font-medium text-sm">
            Ox
          </div>
          <div>
            <div className="text-white text-sm font-medium">0x0d49...40fd</div>
            <div className="text-slate-500 text-xs mt-0.5 flex items-center gap-1">Ethereum <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div></div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1 overflow-y-auto no-scrollbar">
        <p className="px-2 text-xs font-medium text-slate-600 mb-2 uppercase tracking-wider">User Panel</p>
        
        <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-blue-600/10 text-blue-400 border border-blue-500/20">
          <Search className="w-4 h-4" strokeWidth="1.5" />
          <span className="text-sm font-medium">AI Search Engine</span>
          <div className="ml-auto w-1 h-4 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.8)]"></div>
        </a>

        <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors group">
          <Bookmark className="w-4 h-4 group-hover:text-blue-400 transition-colors" strokeWidth="1.5" />
          <span className="text-sm font-light">Watchlist</span>
        </a>

        <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors group">
          <ArrowLeftRight className="w-4 h-4 group-hover:text-blue-400 transition-colors" strokeWidth="1.5" />
          <span className="text-sm font-light">Swap</span>
        </a>

        <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors group">
          <Layers className="w-4 h-4 group-hover:text-blue-400 transition-colors" strokeWidth="1.5" />
          <span className="text-sm font-light">Token Explorer</span>
        </a>

        <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors group">
          <FileText className="w-4 h-4 group-hover:text-blue-400 transition-colors" strokeWidth="1.5" />
          <span className="text-sm font-light">Additional Information</span>
        </a>

        <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors group">
          <UserCog className="w-4 h-4 group-hover:text-blue-400 transition-colors" strokeWidth="1.5" />
          <span className="text-sm font-light">Settings</span>
        </a>

        <div className="pt-6 pb-2">
          <p className="px-2 text-xs font-medium text-slate-600 mb-2 uppercase tracking-wider">More</p>
          <div className="space-y-1">
            <a href="#" className="block px-3 py-1.5 text-xs text-slate-500 hover:text-slate-300">Data Disclaimer</a>
            <a href="#" className="block px-3 py-1.5 text-xs text-slate-500 hover:text-slate-300">API</a>
            <a href="#" className="block px-3 py-1.5 text-xs text-slate-500 hover:text-slate-300">Terms & Conditions</a>
            <a href="#" className="block px-3 py-1.5 text-xs text-slate-500 hover:text-slate-300">Help Center</a>
          </div>
        </div>
      </nav>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-white/5">
        <div className="flex items-center justify-between mb-4 px-2">
          <span className="text-xs text-slate-500">Dark Theme</span>
          <div className="relative w-8 h-4 bg-blue-600 rounded-full cursor-pointer">
            <div className="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full shadow-sm"></div>
          </div>
        </div>
        <div className="flex gap-4 px-2 mb-4 text-slate-500">
          <Twitter className="w-4 h-4 hover:text-blue-400 cursor-pointer" strokeWidth="1.5" />
          <Linkedin className="w-4 h-4 hover:text-blue-400 cursor-pointer" strokeWidth="1.5" />
          <Youtube className="w-4 h-4 hover:text-red-500 cursor-pointer" strokeWidth="1.5" />
          <Disc className="w-4 h-4 hover:text-indigo-400 cursor-pointer" strokeWidth="1.5" />
        </div>
        <button className="w-full py-2.5 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-lg text-white text-xs font-medium shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 transition-shadow">Contact Us</button>
        <p className="text-[10px] text-slate-600 text-center mt-4 leading-relaxed">
          Copyright © 2023 Block.ai All Rights Reserved.
        </p>
      </div>
    </aside>
  );
}

export default Sidebar;