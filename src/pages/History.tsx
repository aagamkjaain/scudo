import React from 'react';
import { History as HistoryIcon, Filter, Download, Wallet, Clock, Eye, Info, HelpCircle } from 'lucide-react';
import Layout from '../components/Layout';

const HistoryPage = () => {
  const historyItems = [
    { date: 'Oct 24, 2023', type: 'Partial Disability', method: 'HDFC ···· 4291', status: 'Settled', amount: '₹84,500', icon: Eye, typeColor: 'bg-primary-container', statusColor: 'text-green-700 border-green-700 bg-green-50' },
    { date: 'Sep 12, 2023', type: 'Critical Illness', method: 'VISA ···· 1024', status: 'Settled', amount: '₹2,10,000', icon: Eye, typeColor: 'bg-tertiary-container', statusColor: 'text-green-700 border-green-700 bg-green-50' },
    { date: 'Nov 05, 2023', type: 'Surgical Recovery', method: 'HDFC ···· 4291', status: 'Processing', amount: '₹45,000', icon: Info, typeColor: 'bg-white', statusColor: 'text-primary border-primary bg-primary/5' },
    { date: 'Aug 20, 2023', type: 'Income Support', method: 'UPI: scudo@okaxis', status: 'Settled', amount: '₹89,000', icon: Eye, typeColor: 'bg-primary-container', statusColor: 'text-green-700 border-green-700 bg-green-50' },
    { date: 'Jul 02, 2023', type: 'Wellness Check', method: 'HDFC ···· 4291', status: 'Rejected', amount: '₹12,000', icon: HelpCircle, typeColor: 'bg-zinc-200', statusColor: 'text-error border-error bg-error/5', opacity: 'opacity-60' },
  ];

  return (
    <Layout>
      <div className="max-w-[1200px] mx-auto space-y-10">
        {/* Summary Bar */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white/90 backdrop-blur-lg neo-border-lg p-6 neo-shadow flex items-center justify-between group hover:-translate-y-1 transition-transform">
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-zinc-500 mb-1">Total Payouts</p>
              <h2 className="text-4xl font-black text-outline">₹4,28,500</h2>
            </div>
            <div className="w-16 h-16 bg-primary-container border-2 border-outline flex items-center justify-center neo-shadow shadow-primary group-hover:shadow-none group-hover:translate-x-1 group-hover:translate-y-1 transition-all">
              <Wallet size={32} />
            </div>
          </div>
          <div className="bg-white/90 backdrop-blur-lg neo-border-lg p-6 neo-shadow flex items-center justify-between group hover:-translate-y-1 transition-transform">
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-zinc-500 mb-1">Active Claims</p>
              <h2 className="text-4xl font-black text-outline">02</h2>
            </div>
            <div className="w-16 h-16 bg-tertiary-container border-2 border-outline flex items-center justify-center neo-shadow shadow-tertiary group-hover:shadow-none group-hover:translate-x-1 group-hover:translate-y-1 transition-all">
              <Clock size={32} />
            </div>
          </div>
        </div>

        {/* Section Title & Filters */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <h3 className="text-2xl font-black uppercase tracking-tight flex items-center gap-3">
            <HistoryIcon className="text-primary" />
            History & Payout Events
          </h3>
          <div className="flex gap-4">
            <button className="bg-white border-2 border-outline px-4 py-2 font-bold uppercase text-xs flex items-center gap-2 hover:bg-black hover:text-white transition-all active:scale-95">
              <Filter size={14} />
              Filter
            </button>
            <button className="bg-white border-2 border-outline px-4 py-2 font-bold uppercase text-xs flex items-center gap-2 hover:bg-black hover:text-white transition-all active:scale-95">
              <Download size={14} />
              Export CSV
            </button>
          </div>
        </div>

        {/* NEO Table */}
        <div className="space-y-4">
          {/* Header Row */}
          <div className="hidden md:grid grid-cols-6 px-8 py-3 bg-black text-white font-black uppercase text-[10px] tracking-widest">
            <div>Date</div>
            <div>Type</div>
            <div>Method</div>
            <div className="text-center">Status</div>
            <div className="text-right">Amount</div>
            <div className="text-right">Action</div>
          </div>

          {/* Data Rows */}
          {historyItems.map((item, idx) => (
            <div 
              key={idx} 
              className={`bg-white/60 backdrop-blur-md neo-border hover:border-primary transition-all p-6 md:p-4 grid grid-cols-1 md:grid-cols-6 items-center gap-4 group cursor-pointer ${item.opacity || ''}`}
            >
              <div className="font-bold text-sm">{item.date}</div>
              <div className="flex">
                <span className={`${item.typeColor} border border-outline px-2 py-0.5 text-[10px] font-black uppercase tracking-tight`}>
                  {item.type}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Wallet size={14} className="text-zinc-400" />
                <span className="text-sm font-semibold tracking-tight">{item.method}</span>
              </div>
              <div className="flex justify-center">
                <span className={`text-[10px] font-black uppercase border-2 px-3 py-1 ${item.statusColor}`}>
                  {item.status}
                </span>
              </div>
              <div className="text-left md:text-right font-black text-lg">{item.amount}</div>
              <div className="text-left md:text-right">
                <button className="p-1 hover:text-primary transition-colors active:scale-95">
                  <item.icon size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination / Load More */}
        <div className="mt-12 flex justify-center">
          <button className="group flex items-center gap-4 px-10 py-4 bg-black text-white font-black uppercase tracking-widest text-xs shadow-[8px_8px_0px_0px_rgba(142,70,70,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all active:scale-95">
            Load More Records
            <Download size={16} className="rotate-0 group-hover:translate-y-1 transition-transform" />
          </button>
        </div>

        {/* Footer Note */}
        <footer className="mt-20 border-t-2 border-outline pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold uppercase text-zinc-500 tracking-wider">
          <div>© 2024 Scudo Insurance Corp. All Rights Reserved.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Contact Support</a>
            <a href="#" className="hover:text-primary transition-colors">Compliance Docs</a>
          </div>
        </footer>
      </div>
    </Layout>
  );
};

export default HistoryPage;
