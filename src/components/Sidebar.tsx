import React from 'react';
import { Home, Bolt, History, User, LogOut, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

const Sidebar = ({ isOpen, onToggle }: SidebarProps) => {
  const location = useLocation();
  
  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Disruption', path: '/disruption', icon: Bolt },
    { name: 'History', path: '/history', icon: History },
    { name: 'Profile', path: '/profile', icon: User },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onToggle}
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
        />
      )}

      {/* Sidebar */}
      <motion.aside
        animate={{ x: isOpen ? 0 : '-100%' }}
        transition={{ duration: 0.3 }}
        className="fixed left-0 top-0 h-screen w-64 border-r-4 border-outline bg-white/70 backdrop-blur-md shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] z-50 flex flex-col p-4 md:translate-x-0"
      >
        {/* Close Button - Mobile Only */}
        <button
          onClick={onToggle}
          className="md:hidden absolute top-4 right-4 p-2 hover:bg-zinc-100 rounded transition-colors"
        >
          <X size={24} className="text-outline" />
        </button>

        <div className="mb-8 p-2">
          <h1 className="text-2xl font-black text-outline uppercase tracking-tighter">Scudo</h1>
          <p className="font-bold uppercase tracking-wider text-primary text-xs">Income Protection</p>
        </div>

        <nav className="flex-grow space-y-4">
          {navItems.map((item) => {
            const Active = isActive(item.path);
            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => {
                  // Close sidebar on mobile after navigation
                  if (window.innerWidth < 768) {
                    onToggle();
                  }
                }}
                className={`flex items-center gap-3 px-4 py-3 transition-all ${
                  Active
                    ? 'bg-primary text-white border-2 border-outline translate-x-1 translate-y-1 shadow-none'
                    : 'text-outline hover:bg-zinc-100 hover:translate-x-1 hover:translate-y-1 hover:drop-shadow-none'
                }`}
              >
                <item.icon size={20} fill={Active ? 'currentColor' : 'none'} />
                <span className="font-bold uppercase tracking-wider text-sm">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto pt-4 border-t-2 border-outline">
          <div className="flex items-center gap-3 mb-4 p-2">
            <div className="w-10 h-10 border-2 border-outline bg-primary-container overflow-hidden flex-shrink-0">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUEo_-FX0KWB6MBbrQYbXdf_eF-BPJLD5iO5_iFFzUpQNvQbXUVZvFBLc0-fS6JjF2XZEbZ4ddRZV5m1ldwBFrEdgorCle1SYQDULhITqH7w1eJyQC2xvufS0RH_4lAWS0G4b7aMLGibMK-pr8rq3svrIInysPxKsl9_3cnhV_3eJld5T8el4fCh6mGkFPKqpDDGCGJCseQDVQb63UBeGuGYDINlRuYCM5-dDyutMcwJrYKKB4PnIzSNTFXwncHnCDsmvWlRhMCMIT" 
                alt="User" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="min-w-0">
              <p className="font-bold text-xs uppercase truncate">Marcus Vance</p>
              <p className="text-[10px] text-zinc-500 uppercase truncate">Premium Member</p>
            </div>
          </div>
          <button className="w-full flex items-center justify-between p-3 bg-error text-white border-2 border-outline hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all active:scale-95">
            <span className="font-bold uppercase tracking-wider text-xs">Logout</span>
            <LogOut size={16} />
          </button>
        </div>
      </motion.aside>
    </>
  );
};

export default Sidebar;
