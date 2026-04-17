import React from 'react';
import { Search, Bell, Settings, ShieldCheck, Menu } from 'lucide-react';

interface TopNavProps {
  onMenuClick: () => void;
  sidebarOpen: boolean;
}

const TopNav = ({ onMenuClick, sidebarOpen }: TopNavProps) => {
  return (
    <header className="fixed top-0 right-0 h-16 md:h-20 flex items-center justify-between px-4 md:px-8 z-40 w-full md:w-[calc(100%-16rem)] md:ml-64 border-b-4 border-outline bg-white/80 backdrop-blur-xl shadow-[0px_4px_0px_0px_rgba(0,0,0,1)]">
      {/* Mobile Menu Button */}
      <button
        onClick={onMenuClick}
        className="md:hidden p-2 hover:bg-primary hover:text-white transition-colors border-2 border-transparent hover:border-outline"
      >
        <Menu size={24} />
      </button>

      {/* Search Bar - Hidden on very small screens */}
      <div className="hidden sm:flex items-center gap-4 bg-surface-container-highest px-4 py-1.5 border-2 border-outline flex-1 md:flex-none md:w-96 mr-4">
        <Search size={18} className="text-zinc-500 flex-shrink-0" />
        <input 
          type="text" 
          placeholder="SEARCH POLICY ID..." 
          className="bg-transparent border-none focus:ring-0 text-xs font-bold uppercase placeholder:text-zinc-500 w-full"
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3 md:gap-6 ml-auto">
        {/* Shield Status - Hidden on small screens */}
        <div className="hidden md:flex items-center gap-2 text-primary font-bold">
          <ShieldCheck size={20} className="fill-current flex-shrink-0" />
          <span className="text-sm uppercase tracking-tighter whitespace-nowrap">Shield Active</span>
        </div>
        
        {/* Action Buttons */}
        <div className="flex gap-2 md:gap-4">
          <button className="relative cursor-pointer hover:bg-primary hover:text-white transition-colors border-2 border-transparent hover:border-outline p-1.5 active:scale-95 flex-shrink-0">
            <Bell size={20} />
            <span className="absolute top-0 right-0 w-2 h-2 bg-error border border-white rounded-full"></span>
          </button>
          <button className="cursor-pointer hover:bg-primary hover:text-white transition-colors border-2 border-transparent hover:border-outline p-1.5 active:scale-95 flex-shrink-0">
            <Settings size={20} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default TopNav;
