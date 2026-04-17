import React from 'react';
import { AlertCircle, Wallet, Clock, Truck, CheckCircle2, Headphones, Info, Download } from 'lucide-react';
import Layout from '../components/Layout';

const Disruption = () => {
  return (
    <Layout>
      <div className="max-w-[1240px] mx-auto space-y-8">
        {/* Alert Banner */}
        <div className="neo-border p-4 flex items-center gap-4 bg-[#f95630] text-white neo-shadow">
          <div className="bg-white text-[#f95630] p-2 flex items-center justify-center border-2 border-outline">
            <AlertCircle size={24} />
          </div>
          <div className="flex-1">
            <p className="font-black uppercase tracking-tight text-sm">System Outage: Regional Logistics Delay</p>
            <p className="text-sm opacity-90 font-medium">An active technical disruption is affecting order flows in your area. Your protection is active.</p>
          </div>
          <button className="px-4 py-2 bg-black text-white font-bold text-xs uppercase tracking-widest border-2 border-outline hover:bg-zinc-800 transition-colors active:scale-95">
            View Details
          </button>
        </div>

        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 lg:col-span-8 space-y-8">
            {/* Main Payout Card */}
            <div className="neo-border-lg p-8 relative overflow-hidden bg-primary-container/20 neo-shadow">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Wallet size={120} />
              </div>
              <div className="relative z-10">
                <h2 className="font-extrabold uppercase text-primary text-sm tracking-[0.2em] mb-2">Estimated Payout</h2>
                <div className="flex items-baseline gap-2">
                  <span className="text-6xl font-black tracking-tighter">₹4,250.00</span>
                  <span className="text-primary font-bold">INR</span>
                </div>
                <p className="mt-4 text-sm text-zinc-600 font-medium flex items-center gap-2">
                  <Info size={14} />
                  Based on your average hourly earnings over the last 30 days.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <button className="bg-primary text-white px-8 py-3 font-bold uppercase tracking-widest border-2 border-outline neo-shadow active:translate-x-1 active:translate-y-1 active:shadow-none transition-all">
                    Request Early Payout
                  </button>
                  <button className="bg-white text-outline px-8 py-3 font-bold uppercase tracking-widest border-2 border-outline hover:bg-zinc-50 transition-all active:scale-95">
                    Download Statement
                  </button>
                </div>
              </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="neo-border p-6 bg-white neo-shadow">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="font-black uppercase tracking-tight">Hours Tracked</h3>
                    <p className="text-xs text-zinc-500 uppercase font-bold">Weekly Performance</p>
                  </div>
                  <Clock size={20} className="text-primary" />
                </div>
                <div className="flex items-end justify-between">
                  <div className="space-y-1">
                    <span className="text-4xl font-black">32.5</span>
                    <span className="text-sm font-bold text-zinc-500">/ 40.0</span>
                  </div>
                  <div className="w-16 h-16 relative">
                    <svg className="w-full h-full" viewBox="0 0 36 36">
                      <circle cx="18" cy="18" r="16" fill="none" className="stroke-zinc-200" strokeWidth="4" />
                      <circle cx="18" cy="18" r="16" fill="none" className="stroke-primary" strokeWidth="4" strokeDasharray="81, 100" strokeLinecap="round" />
                    </svg>
                    <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[10px] font-black">81%</span>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-zinc-100">
                  <p className="text-xs font-bold text-green-700 uppercase tracking-wider">On Track For Compliance</p>
                </div>
              </div>

              <div className="neo-border p-6 bg-white neo-shadow">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="font-black uppercase tracking-tight">Orders Completed</h3>
                    <p className="text-xs text-zinc-500 uppercase font-bold">Claim Eligibility</p>
                  </div>
                  <Truck size={20} className="text-primary" />
                </div>
                <div className="flex items-end justify-between">
                  <div className="space-y-1">
                    <span className="text-4xl font-black">148</span>
                    <span className="text-sm font-bold text-zinc-500">/ 120.0</span>
                  </div>
                  <div className="bg-tertiary-container p-2 rounded-full border border-outline">
                    <CheckCircle2 size={24} className="text-primary fill-current text-white" />
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-zinc-100">
                  <p className="text-xs font-bold text-green-700 uppercase tracking-wider">Quota Met • Eligible</p>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline Sidebar */}
          <div className="col-span-12 lg:col-span-4">
            <div className="neo-border p-6 bg-white h-full neo-shadow">
              <h3 className="font-black uppercase tracking-widest text-sm mb-8 border-b-2 border-outline pb-4">Verification Timeline</h3>
              <div className="space-y-8 relative">
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-outline/10"></div>
                {[
                  { time: '08:45 AM', title: 'Disruption Detected', desc: 'Scudo monitoring systems identified a 45% drop in platform order volume.', active: true },
                  { time: '09:12 AM', title: 'Account Verification', desc: 'Automated cross-reference with platform API confirmed your active shift status.', active: true },
                  { time: 'IN PROGRESS', title: 'Payout Calculation', desc: 'System is calculating the variance between current earnings and historical average.', active: 'pulse' },
                  { time: 'PENDING', title: 'Disbursement', desc: 'Funds scheduled for transfer to your primary linked account ending in **4291.', active: false },
                ].map((step, idx) => (
                  <div key={idx} className={`relative pl-10 ${step.active === false ? 'opacity-30' : ''}`}>
                    <div className={`absolute left-2 top-1 w-4 h-4 rounded-full border-2 border-outline z-10 ${
                      step.active === true ? 'bg-tertiary-container' : step.active === 'pulse' ? 'bg-primary animate-pulse' : 'bg-white'
                    }`}></div>
                    <p className={`text-[10px] font-black uppercase mb-1 ${step.active === 'pulse' ? 'text-primary' : 'text-zinc-500'}`}>{step.time}</p>
                    <h4 className="font-bold text-sm tracking-tight">{step.title}</h4>
                    <p className="text-xs text-zinc-600 mt-1 leading-relaxed">{step.desc}</p>
                  </div>
                ))}
              </div>

              <div className="mt-12 pt-6 border-t-4 border-outline border-dotted">
                <button className="w-full py-4 bg-white text-error border-2 border-error font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:bg-error hover:text-white transition-all active:scale-95 group">
                  <Headphones size={16} />
                  Escalate Support
                </button>
                <p className="text-[10px] text-center text-zinc-400 mt-4 font-bold uppercase tracking-widest">Incident ID: SCU-482-9901</p>
              </div>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="neo-border-lg flex flex-col md:flex-row overflow-hidden bg-white neo-shadow">
          <div className="md:w-1/3 p-10 flex flex-col justify-center">
            <h3 className="font-black text-3xl uppercase tracking-tighter mb-4">Affected Zone</h3>
            <p className="text-zinc-600 text-sm mb-8 leading-relaxed font-medium">
              The current disruption is localized to the North-West logistics hub. High-density delivery zones are experiencing delays exceeding 40 minutes.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="px-3 py-1 bg-zinc-100 border-2 border-outline text-[10px] font-black uppercase tracking-wider">Mumbai_NW</div>
              <div className="px-3 py-1 bg-zinc-100 border-2 border-outline text-[10px] font-black uppercase tracking-wider">Trans_Hub_01</div>
            </div>
          </div>
          <div className="md:w-2/3 h-[400px] relative">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZjDEPTBnNtHmWb-4UdYeFBj6Cj21Vj1qnG94ZcTliJjcuRRZP9Tb4mfikRtAhE-LjzKmXoRDxhQxlbVavWPLlewSGPgY2xO7zfHiIlrN68PwzRrvmxgmoCTW5Bb9EaIJ_urP2N59T-kDmFI5M7j2m_klofBNh5hwbRL-iGKcbucYMXD9x8S6RaGoWKSxFpYD38gjdCkG630afw919BQ02WlEj2Q6CNjYslUBDkA0UzI25gvKB64PKO7Bbn4UDlzEgIIk_JMOUT8dw" 
              alt="Map" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-primary/10 mix-blend-multiply pointer-events-none"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-transparent pointer-events-none"></div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Disruption;
