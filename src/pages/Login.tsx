import React from 'react';
import { Shield, Smartphone, LockKeyhole, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';

const Login = () => {
  return (
    <div className="bg-surface font-sans text-outline min-h-screen flex items-center justify-center p-6 bg-[radial-gradient(#d6dfd7_1px,transparent_1px)] [background-size:20px_20px]">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary-container/20 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-tertiary-container/30 rounded-full blur-3xl -z-10"></div>

      <main className="relative w-full max-w-lg z-10 flex flex-col items-center">
        {/* Floating Decorative Labels */}
        <div className="hidden lg:block absolute -top-4 -right-24 bg-tertiary-dim text-white px-4 py-2 border-4 border-outline font-black rotate-12 neo-shadow active:scale-95 transition-transform cursor-pointer">
          NEW: 24/7 SUPPORT
        </div>
        <div className="hidden lg:block absolute top-[40%] -left-32 bg-primary-container text-outline px-4 py-2 border-4 border-outline font-black -rotate-90 neo-shadow active:scale-95 transition-transform cursor-pointer uppercase tracking-widest">
          SECURE ACCESS
        </div>
        <div className="hidden lg:block absolute bottom-12 -right-32 bg-white text-outline px-4 py-2 border-4 border-outline font-black -rotate-6 neo-shadow active:scale-95 transition-transform cursor-pointer">
          GIG-SAFE VERIFIED
        </div>

        <div className="w-full bg-white/70 backdrop-blur-md border-4 border-outline neo-shadow shadow-outline overflow-hidden">
          {/* Header */}
          <div className="bg-primary p-6 border-b-4 border-outline">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="text-white fill-current" size={32} />
              <h1 className="text-white text-3xl font-black uppercase tracking-tighter">Scudo</h1>
            </div>
            <p className="text-primary-container font-black uppercase tracking-widest text-[10px]">Income Protection for the Gig Economy</p>
          </div>

          {/* Form Content */}
          <div className="p-8 space-y-8">
            <div className="space-y-2">
              <h2 className="text-2xl font-black text-outline uppercase tracking-tight leading-none">Secure Login</h2>
              <p className="text-zinc-500 font-bold uppercase tracking-wide text-xs">Enter your credentials for delivery partners</p>
            </div>

            <div className="space-y-6">
              {/* Phone Input */}
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-outline flex items-center gap-2">
                  <Smartphone size={14} />
                  Mobile Number
                </label>
                <div className="flex border-4 border-outline bg-white neo-shadow shadow-[2px_2px_0px_0px_rgba(26,26,26,1)] focus-within:translate-x-0.5 focus-within:translate-y-0.5 focus-within:shadow-none transition-all">
                  <div className="px-4 py-3 bg-zinc-100 border-r-4 border-outline font-black flex items-center text-sm">
                    +91
                  </div>
                  <input 
                    className="w-full px-4 py-3 bg-transparent font-black text-lg focus:outline-none placeholder:text-outline/20" 
                    placeholder="00000 00000" 
                    type="tel"
                    maxLength={10}
                  />
                </div>
              </div>

              {/* OTP Inputs */}
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-outline flex items-center gap-2">
                  <LockKeyhole size={14} />
                  6-Digit OTP
                </label>
                <div className="grid grid-cols-6 gap-3">
                  {[...Array(6)].map((_, i) => (
                    <input 
                      key={i}
                      className="aspect-square text-center font-black text-xl border-4 border-outline neo-shadow focus:bg-primary-container focus:shadow-none focus:translate-x-0.5 focus:translate-y-0.5 transition-all outline-none" 
                      maxLength={1} 
                      type="text" 
                    />
                  ))}
                </div>
                <div className="flex justify-between items-center pt-2">
                  <button className="text-[10px] font-black uppercase text-primary hover:underline underline-offset-4">Resend OTP</button>
                  <span className="text-[10px] font-bold text-zinc-400">00:59</span>
                </div>
              </div>

              {/* Verify Button */}
              <Link to="/" className="block">
                <button className="w-full py-4 bg-primary text-white font-black text-lg uppercase tracking-widest border-4 border-outline neo-shadow shadow-outline active:translate-x-1 active:translate-y-1 active:shadow-none transition-all">
                  Verify Phone Number
                </button>
              </Link>
            </div>

            {/* Platform Linking */}
            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-4">
                <div className="h-[2px] flex-grow bg-outline/10"></div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-outline/30">Link Platform</span>
                <div className="h-[2px] flex-grow bg-outline/10"></div>
              </div>
              <div className="grid grid-cols-4 gap-4">
                {[
                  { name: 'Zomato', color: 'hover:bg-red-50', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUn_R0KDN_-YW-LIu3SQpqsn5v1JjQ7RLr08PGmwyAnu2QHng2bsMcjRV0ugqCWy21r70GphC3r9srG5I5pzLQVkHNEW1mlaI-bx6lFgm3Pokz3mXkg_tSfy7bGpb1vtWTsqKtn2hZgsHN86EpBDBG0tdkwI7FBy8dFRXvFr9J5cF7hBcynJBw5AGpKgUlmC92rJkl3CrN7ZEKpI2my2Jqq7B64jcDUQ6z7Hwi8PM7z4Sjpi_ApuTMflNLUejhxgDpR1b2Da3qJM9y' },
                  { name: 'Swiggy', color: 'hover:bg-orange-50', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAEw8PO7WWQ0_WkjG8rS_ygi0WS4rtWl2KaXZl25LxuaXHrieqqTNl5apwCLOKhk_aA--zmnnjaMttHj4H3p7_6oZdZXz9QkS77TvE7k29tH3R6nJdLRy3AY_Krnit2hC_Zm30X0YUHJ3jFFhfyUmFCR-GU4shA66BDN5Gse0r0ZLXyrlNnXlseXtk0cKG9DtYSUjHsOqWhgmst-k8k7ctAwLxt0Ad2yUEvvRymKA4kGIFZtb5NJSqqAuoawiQKMWS67RowJKISG4xF' },
                  { name: 'Blinkit', color: 'hover:bg-yellow-50', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC3OPfdd6ioYC2eEZ7n9Ioxa4q0aTRHVDP5CHU3rJv9yozp57dxcuU10_T4X5ycB37ZyvMM5dkSwuYr7mv5DRI6K8s75Oeze1lwO37c3Td6KTsAs6Lv8TSAz_Qbft4yyHquE-1FheG22BAyO0IBd3YW2zr433I16BhH-w1B_ehn3uyGhLufOwdsEqWxomdPKwBOyZVddpFchLU7F8uZIEfUCyZLPGWsFFHzd5IP6LvcZUgpVdFN0LMH19qhzGPtIYFsG2rcWvptDA2i' },
                  { name: 'Rapido', color: 'hover:bg-yellow-100', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAwnlagUnL1RU-nWcngylQoCeyQBTZLMAIjTpMwnr-9qkZKeYwpgg732L9Q4KpJ-EJvMgUjZrKoQ3jWydgL_XwSsz3gKczzi_V9ztoTIhAUhBKgZE8luG-QRppJzXOz53bxBZuiW-h2tJ33_da4eP_50FUE9J4UnmB0904GcNi9GToVnQo3xPHxKwj9_f3Hf-CK-amr3vSKd84NhkprdyJtWhugqdOOdEPq2t2cA1A4iiOfaQFrX7Rs8C09vWtKCDUNDTuNt68NzcLO' },
                ].map((platform) => (
                  <button 
                    key={platform.name}
                    className={`aspect-square border-2 border-outline p-2 transition-colors flex items-center justify-center neo-shadow hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none bg-white ${platform.color}`}
                  >
                    <img 
                      src={platform.url} 
                      alt={platform.name}
                      className="w-full h-full object-contain grayscale hover:grayscale-0 transition-all"
                      referrerPolicy="no-referrer"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Card */}
          <div className="p-6 bg-zinc-50 border-t-4 border-outline flex justify-between items-center w-full">
            <a href="#" className="text-[10px] font-black uppercase text-zinc-400 hover:text-outline transition-colors">Privacy Policy</a>
            <div className="flex items-center gap-1 opacity-40">
              <Lock size={12} />
              <span className="text-[10px] font-black uppercase tracking-widest">End-to-End Encrypted</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Login;
