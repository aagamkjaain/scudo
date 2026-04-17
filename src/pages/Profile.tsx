import React from 'react';
import { CreditCard, Landmark, Wallet, PlusCircle, Info, CheckCircle, Shield } from 'lucide-react';
import Layout from '../components/Layout';

const Profile = () => {
  return (
    <Layout>
      <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row gap-8">
        {/* Left Side: Payment Methods */}
        <div className="flex-grow space-y-8">
          <div>
            <h2 className="text-4xl font-black uppercase tracking-tighter mb-2">Set up automatic weekly payments</h2>
            <p className="text-zinc-600 font-medium">Choose your preferred method to automate your Scudo income protection premiums.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* UPI Card (Recommended) */}
            <div className="bg-primary text-white neo-border-lg p-6 flex flex-col relative overflow-hidden transition-all neo-shadow shadow-outline active:translate-x-1 active:translate-y-1 active:shadow-none">
              <div className="absolute top-0 right-0 bg-black text-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest">Recommended</div>
              <div className="mb-4">
                <CreditCard size={40} className="fill-current" />
              </div>
              <h3 className="text-xl font-extrabold uppercase mb-1">UPI AutoPay</h3>
              <p className="text-xs opacity-90 mb-6 font-medium leading-relaxed">Instant setup via GPay, PhonePe, or BHIM.</p>
              <div className="mt-auto flex items-center justify-between">
                <span className="text-xs font-bold bg-white/20 px-2 py-1 uppercase">Zero Processing Fee</span>
                <CheckCircle size={20} />
              </div>
            </div>

            {/* Bank NACH */}
            <div className="bg-white neo-border p-6 flex flex-col neo-shadow hover:-translate-y-1 transition-all cursor-pointer active:translate-x-1 active:translate-y-1 active:shadow-none">
              <div className="mb-4">
                <Landmark size={40} className="text-primary" />
              </div>
              <h3 className="text-xl font-extrabold uppercase mb-1">Bank NACH</h3>
              <p className="text-xs text-zinc-500 mb-6 font-medium leading-relaxed">Direct debit from your savings account.</p>
              <div className="mt-auto flex items-center justify-between">
                <span className="text-xs font-bold text-zinc-400 uppercase">Takes 2-3 Days</span>
                <div className="w-5 h-5 rounded-full border-2 border-zinc-200"></div>
              </div>
            </div>

            {/* Wallet */}
            <div className="bg-white neo-border p-6 flex flex-col neo-shadow hover:-translate-y-1 transition-all cursor-pointer active:translate-x-1 active:translate-y-1 active:shadow-none">
              <div className="mb-4">
                <Wallet size={40} className="text-primary" />
              </div>
              <h3 className="text-xl font-extrabold uppercase mb-1">Platform Wallet</h3>
              <p className="text-xs text-zinc-500 mb-6 font-medium leading-relaxed">Deduct from your Scudo earnings/credits.</p>
              <div className="mt-auto flex items-center justify-between">
                <span className="text-xs font-bold text-zinc-400 uppercase">Pre-paid Balance</span>
                <div className="w-5 h-5 rounded-full border-2 border-zinc-200"></div>
              </div>
            </div>

            {/* Add New */}
            <div className="border-4 border-dashed border-zinc-300 p-6 flex flex-col items-center justify-center opacity-60 hover:opacity-100 transition-opacity cursor-pointer active:scale-95 group">
              <PlusCircle size={40} className="mb-2 group-hover:text-primary transition-colors" />
              <p className="font-bold uppercase text-xs tracking-widest text-outline">Add New Method</p>
            </div>
          </div>

          {/* Info Banner */}
          <div className="bg-tertiary-container border-2 border-outline p-4 flex gap-4 neo-shadow shadow-outline">
            <Info size={24} className="text-primary shrink-0" />
            <p className="text-sm font-semibold leading-relaxed">
              Automatic payments are processed every Monday at 08:00 AM UTC. You can cancel or pause your mandate at any time from your settings.
            </p>
          </div>
        </div>

        {/* Right Sidebar: Mandate Details */}
        <div className="lg:w-96">
          <div className="bg-white neo-border p-8 sticky top-24 neo-shadow">
            <h3 className="text-2xl font-black uppercase tracking-tighter mb-6 border-b-2 border-outline pb-2">Mandate Summary</h3>
            <div className="space-y-6 mb-8">
              <div className="flex justify-between items-end border-b border-zinc-100 pb-2">
                <span className="text-xs font-bold uppercase text-zinc-400 tracking-wider">Weekly Premium</span>
                <span className="text-xl font-black">₹450.00</span>
              </div>
              <div className="flex justify-between items-end border-b border-zinc-100 pb-2">
                <span className="text-xs font-bold uppercase text-zinc-400 tracking-wider">Service Period</span>
                <span className="text-sm font-bold">Mon - Sun</span>
              </div>
              <div className="flex justify-between items-end border-b border-zinc-100 pb-2">
                <span className="text-xs font-bold uppercase text-zinc-400 tracking-wider">Next Debit Date</span>
                <span className="text-sm font-bold text-primary">May 22, 2024</span>
              </div>
            </div>

            <div className="mb-8 p-4 bg-zinc-50 border border-outline/5 neo-border">
              <p className="text-[10px] uppercase font-bold text-zinc-400 mb-2 tracking-[0.1em]">Selected Method</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-6 bg-white border border-outline flex items-center justify-center">
                  <span className="text-[8px] font-black italic tracking-tighter">UPI</span>
                </div>
                <span className="text-sm font-bold">marcus.vance@upi</span>
              </div>
            </div>

            <button className="w-full bg-primary text-white py-4 font-black uppercase tracking-widest border-2 border-outline neo-shadow active:translate-x-1 active:translate-y-1 active:shadow-none transition-all">
              Authorize ₹450/week
            </button>
            <p className="mt-6 text-center text-[10px] text-zinc-500 leading-relaxed font-bold uppercase tracking-tight">
              By clicking authorize, you agree to the <a className="underline font-black text-outline" href="#">E-Mandate Terms</a> and authorize Scudo to initiate weekly debits.
            </p>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2 opacity-50">
            <Shield size={14} />
            <span className="text-[10px] font-bold uppercase tracking-widest">PCI-DSS Compliant Encryption</span>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Profile;
