import React from 'react';
import { Cloud, Wind, Share2, Bell, Shield, Flame, Wallet, MapPin, Plus } from 'lucide-react';
import Layout from '../components/Layout';

const Dashboard = () => {
  return (
    <Layout>
      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-6 lg:gap-8">
        {/* Left Section */}
        <div className="col-span-12 lg:col-span-8 space-y-6 lg:space-y-8">
          {/* Hero Section */}
          <div className="neo-border-lg p-6 lg:p-8 bg-primary-container/30 relative overflow-hidden neo-shadow">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
            <div className="relative z-10">
              <span className="bg-black text-white px-3 py-1 text-[10px] font-black uppercase tracking-widest mb-4 inline-block">
                Protection Status
              </span>
              <h2 className="text-3xl lg:text-4xl font-black text-outline mb-2 uppercase tracking-tighter">Your Weekly Risk Profile</h2>
              <p className="text-base lg:text-lg text-primary font-bold mb-6 lg:mb-8">Optimal Security Configuration Enabled</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
                <div className="bg-white border-2 border-outline p-4 neo-shadow shadow-primary">
                  <p className="text-xs font-bold text-zinc-500 uppercase">Weekly Premium</p>
                  <p className="text-2xl lg:text-3xl font-black text-outline">₹499<span className="text-sm font-medium">/week</span></p>
                </div>
                <div className="bg-white border-2 border-outline p-4 shadow-[4px_4px_0px_0px_rgba(26,26,26,1)]">
                  <p className="text-xs font-bold text-zinc-500 uppercase">Next Deduction</p>
                  <p className="text-2xl lg:text-3xl font-black text-outline uppercase">Oct 24, 2023</p>
                </div>
              </div>
            </div>
          </div>

          {/* Ecosystem Health */}
          <div>
            <h3 className="text-lg lg:text-xl font-black uppercase tracking-tight mb-4 lg:mb-6 flex items-center gap-2 text-outline">
              <span className="w-6 h-1 bg-outline"></span>
              Ecosystem Health
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
              {[
                { icon: Cloud, label: 'Weather Forecast', value: '28°C Clear', source: 'IMD Source', status: 'Low Disruption Risk', progress: 85, color: 'text-tertiary-dim' },
                { icon: Wind, label: 'Air Quality Index', value: 'AQI 42', source: 'CPCB Live', status: 'Excellent Condition', progress: 40, color: 'text-primary' },
                { icon: Shield, label: 'Platform Status', value: 'Operational', source: 'System', status: '99.9% Uptime', progress: 100, color: 'text-green-600' },
              ].map((item, idx) => (
                <div key={idx} className="neo-border p-4 lg:p-6 bg-white neo-shadow group hover:-translate-y-1 transition-transform">
                  <div className="flex justify-between items-start mb-4">
                    <item.icon className="text-primary flex-shrink-0" size={28} />
                    <span className="text-[10px] font-bold bg-zinc-100 px-2 py-1 border border-outline uppercase text-right">{item.source}</span>
                  </div>
                  <p className="text-xs font-bold text-zinc-500 uppercase mb-1">{item.label}</p>
                  <h4 className="text-lg lg:text-xl font-black mb-2">{item.value}</h4>
                  <div className="w-full bg-zinc-200 h-1.5 border border-outline mb-2">
                    <div className="bg-primary h-full transition-all duration-1000" style={{ width: `${item.progress}%` }}></div>
                  </div>
                  <p className={`text-[10px] font-bold uppercase ${item.color}`}>{item.status}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Activity Feed and Image */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
            <div className="neo-border p-4 lg:p-6 bg-surface-container-low border-dashed">
              <h4 className="font-black uppercase text-sm mb-4">Risk Monitoring Feed</h4>
              <ul className="space-y-4">
                <li className="flex gap-3 items-start pb-4 border-b border-outline/10">
                  <div className="bg-black text-white p-1 flex-shrink-0">
                    <Bell size={12} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold">Network fluctuation detected</p>
                    <p className="text-[10px] text-zinc-500 uppercase">12 mins ago • Sector 42</p>
                  </div>
                </li>
                <li className="flex gap-3 items-start">
                  <div className="bg-primary text-white p-1 flex-shrink-0">
                    <Shield size={12} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold">Premium auto-renewal confirmed</p>
                    <p className="text-[10px] text-zinc-500 uppercase">2 hours ago • ID: #4492</p>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="neo-border p-0 overflow-hidden relative min-h-[200px] neo-shadow">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSESjhkzpIz5kV9KEPi2cxpA_WuZtt1FXNdS3lqY8p0WMJPe1GP62suAsD4PfiDjw4HwUj30_iTckGCYmSq_A-SjCU50lVVQf1-nHrXyATOKO_9GlR6HsB0LRKDmDkj-wWJp0462WzqLc8ZM_DcjhjJVdNys6cfH-_ZSUOkDbvL1mMSeOvge4ITQEnlktw_lDw_vTEdtJUwex57OoHknO1TFL4AeQZJv7CAMdtLXyjk26-vAPFM8r9mVzbQQia2DV55xMwjBPznzCj" 
                alt="Banner" 
                className="w-full h-full object-cover grayscale brightness-50 contrast-125"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 p-4 lg:p-6 flex flex-col justify-end bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-white font-black text-base lg:text-xl leading-tight uppercase tracking-tighter">Your safety is our priority, anytime, anywhere.</p>
                <button className="mt-3 text-[10px] font-black uppercase text-white border border-white px-4 py-2 hover:bg-white hover:text-black transition-colors w-max active:scale-95">
                  View Policy Details
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section - Sidebar */}
        <aside className="col-span-12 lg:col-span-4 flex flex-col gap-4 lg:gap-6">
          {/* Streak Card */}
          <div className="neo-border-lg p-6 bg-primary text-white neo-shadow shadow-outline">
            <div className="flex items-center justify-between mb-6">
              <Flame size={36} className="fill-current" />
              <span className="text-xs font-black border border-white px-2 py-1 uppercase tracking-widest">Elite Streak</span>
            </div>
            <h3 className="text-4xl lg:text-5xl font-black mb-1">128</h3>
            <p className="text-xs lg:text-sm font-bold uppercase tracking-widest opacity-80 mb-6 font-sans">Consecutive Days Protected</p>
            <div className="flex justify-between items-end">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 border-2 border-outline bg-zinc-300"></div>
                <div className="w-8 h-8 border-2 border-outline bg-zinc-400"></div>
                <div className="w-8 h-8 border-2 border-outline bg-zinc-500"></div>
              </div>
              <span className="text-[10px] font-bold bg-white text-outline px-2 py-1 uppercase tracking-wider">Top 2% Globally</span>
            </div>
          </div>

          {/* Total Savings */}
          <div className="neo-border p-4 lg:p-6 bg-white neo-shadow">
            <h4 className="text-xs font-black text-zinc-500 uppercase mb-4 tracking-widest">Total Savings Impact</h4>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-3xl lg:text-4xl font-black text-outline tracking-tighter">₹14,200</span>
              <span className="text-green-600 font-bold text-xs lg:text-sm">+12%</span>
            </div>
            <p className="text-[10px] text-zinc-400 font-bold uppercase mb-6 leading-relaxed">
              Estimated losses prevented by Scudo coverage vs. traditional security models.
            </p>
            <div className="space-y-4">
              <div className="space-y-1">
                <div className="flex justify-between items-center text-[10px] font-black uppercase">
                  <span>Claim Reserve</span>
                  <span>₹8,500</span>
                </div>
                <div className="w-full bg-zinc-100 h-1 border border-outline">
                  <div className="bg-outline h-full transition-all duration-1000" style={{ width: '65%' }}></div>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between items-center text-[10px] font-black uppercase">
                  <span>Risk Bonus</span>
                  <span>₹5,700</span>
                </div>
                <div className="w-full bg-zinc-100 h-1 border border-outline">
                  <div className="bg-primary h-full transition-all duration-1000" style={{ width: '45%' }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Map Widget */}
          <div className="neo-border h-40 lg:h-48 relative overflow-hidden group neo-shadow">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCT5Sv03UcCEXOH4WOfAiHPa96YXKmgiOMmVLb_Hn1g3I6d5DUl97FwulhJyzy6w1SXbhI7_ZfdOYYBqgKSVkxdeqwWbyq977IxNR6vHCiOVoR_hlYnYhrHhxV0lSR-cKdE_RKIqEqL3cWVGEqfgKXQ64s99ED82BP9O-Q35RR2KLAiZHGRCFuaMPZox-ITS-x4_XIrn3ne6NJcfAgUf60AOoVQpnre318akzt0vvpz71rJDtIv5mH_oM9FlKdL-kkEQ7ebRgD8OgUv" 
              alt="Map" 
              className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/20 pointer-events-none"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="w-6 h-6 bg-primary border-2 border-white rounded-full animate-pulse shadow-lg"></div>
            </div>
            <div className="absolute bottom-4 left-4 bg-white border-2 border-outline px-3 py-1">
              <span className="text-[10px] font-black uppercase tracking-tight">Coverage Zone: NCR Central</span>
            </div>
          </div>

          <button className="w-full bg-black text-white p-4 lg:p-6 flex flex-col items-center gap-2 neo-shadow shadow-primary active:translate-x-1 active:translate-y-1 active:shadow-none transition-all">
            <Shield size={24} />
            <span className="font-black uppercase tracking-widest text-xs lg:text-sm">Expand Coverage Area</span>
          </button>
        </aside>
      </div>
    </Layout>
  );
};

export default Dashboard;
