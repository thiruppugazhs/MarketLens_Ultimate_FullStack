
import React, { useState } from 'react';
import { User } from '../types';

interface LoginViewProps {
  onLogin: (user: User) => void;
  onNavigateToSignup: () => void;
}

const LoginView: React.FC<LoginViewProps> = ({ onLogin, onNavigateToSignup }) => {
  const [method, setMethod] = useState<'MOBILE' | 'EMAIL' | 'GOOGLE'>('MOBILE');
  const [val, setVal] = useState('');
  const [otpSent, setOtpSent] = useState(false);

  const handleSubmit = () => {
    onLogin({
      id: Math.random().toString(),
      name: 'Abhishek Sharma',
      email: method === 'EMAIL' ? val : 'user@example.com',
      mobile: method === 'MOBILE' ? val : '9876543210'
    });
  };

  const inputClasses = "w-full bg-[#FFFFFF] dark:bg-slate-800 border border-[#D6E4F0] dark:border-slate-700 p-4 rounded-xl text-[#2E2E2E] dark:text-brand-offWhite placeholder-[#9CA3AF] focus:ring-4 focus:ring-brand-accentBlue/10 focus:border-[#3B82F6] outline-none transition-all mt-1.5";
  const labelClasses = "text-[10px] font-medium uppercase tracking-widest text-[#4B5563] dark:text-slate-400 ml-1";

  return (
    <div className="min-h-screen bg-brand-sand dark:bg-brand-darkBg flex flex-col items-center justify-center p-6 text-brand-charcoal animate-in fade-in duration-500">
      <div className="max-w-md w-full bg-[#FFFDF9] dark:bg-brand-darkCard p-10 rounded-[40px] shadow-2xl space-y-8 border border-[#EAEAEA] dark:border-white/5">
        <div className="text-center">
          <div className="w-16 h-16 bg-brand-accentBlue rounded-3xl mx-auto flex items-center justify-center mb-6 shadow-xl shadow-brand-accentBlue/20">
            <i className="fas fa-brain text-white text-2xl"></i>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-brand-charcoal dark:text-white">MarketLens</h1>
          <p className="text-brand-warmgrey dark:text-slate-400 font-medium mt-1">Synchronize Your Intelligence</p>
        </div>

        <div className="space-y-6">
          <div className="flex gap-2 p-1 bg-brand-sand dark:bg-slate-900 rounded-2xl border border-black/5">
             {['MOBILE', 'EMAIL'].map(m => (
               <button 
                key={m}
                onClick={() => { setMethod(m as any); setOtpSent(false); }}
                className={`flex-1 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${method === m ? 'bg-white dark:bg-slate-800 text-brand-accentBlue shadow-sm' : 'text-brand-warmgrey'}`}
               >
                 {m}
               </button>
             ))}
          </div>

          <div>
            <label className={labelClasses}>{method === 'MOBILE' ? 'Mobile Number' : 'Email Address'}</label>
            <input 
              type={method === 'MOBILE' ? 'tel' : 'email'} 
              className={inputClasses}
              placeholder={method === 'MOBILE' ? '98765-43210' : 'name@example.com'}
              value={val}
              onChange={e => setVal(e.target.value)}
            />
          </div>

          {otpSent && (
            <div className="animate-in slide-in-from-top-2">
              <label className={labelClasses}>Verification Code</label>
              <input type="text" className={`${inputClasses} tracking-[0.5em] text-center font-bold`} placeholder="••••" />
            </div>
          )}

          <button 
            onClick={otpSent ? handleSubmit : () => setOtpSent(true)}
            className="w-full bg-brand-charcoal dark:bg-brand-accentBlue text-white py-4.5 rounded-2xl font-bold text-lg hover:opacity-90 transition-all shadow-lg active:scale-95"
          >
            {otpSent ? 'Login' : 'Send OTP'}
          </button>
        </div>

        <div className="flex items-center gap-4 py-2">
          <div className="flex-1 h-[1px] bg-black/5 dark:bg-white/5"></div>
          <span className="text-[10px] font-bold text-brand-warmgrey uppercase tracking-widest">or</span>
          <div className="flex-1 h-[1px] bg-black/5 dark:bg-white/5"></div>
        </div>

        <button 
          onClick={handleSubmit}
          className="w-full flex items-center justify-center gap-3 bg-white dark:bg-slate-800 border border-[#D6E4F0] dark:border-white/10 py-4.5 rounded-2xl hover:bg-gray-50 dark:hover:bg-slate-700 transition-all shadow-sm active:scale-95"
        >
          <img src="https://www.google.com/favicon.ico" className="w-5 h-5" alt="G" />
          <span className="text-sm font-bold text-[#2E2E2E] dark:text-white">Continue with Google</span>
        </button>

        <p className="text-center text-sm text-brand-warmgrey font-medium pt-2">
          New to Intelligence? <button onClick={onNavigateToSignup} className="text-brand-accentBlue font-bold hover:underline">Create profile</button>
        </p>
      </div>
      
      <p className="mt-10 text-[10px] text-brand-warmgrey font-bold uppercase tracking-widest opacity-40">
        Authorized Access Only • No pan/aadhaar required for demo
      </p>
    </div>
  );
};

export default LoginView;
