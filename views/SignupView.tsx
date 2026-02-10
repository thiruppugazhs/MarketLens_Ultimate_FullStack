import React, { useState } from 'react';
import { User } from '../types';

interface SignupViewProps {
  onSignup: (user: User) => void;
  onNavigateToLogin: () => void;
}

const SignupView: React.FC<SignupViewProps> = ({ onSignup, onNavigateToLogin }) => {
  const [form, setForm] = useState({ name: '', email: '', mobile: '', pass: '' });

  const handleSignup = () => {
    onSignup({
      id: Math.random().toString(),
      name: form.name || 'New User',
      email: form.email || 'user@example.com',
      mobile: form.mobile || '0000000000'
    });
  };

  const inputClasses = "w-full bg-[#FFFFFF] dark:bg-slate-800 border border-[#D6E4F0] dark:border-slate-700 p-4 rounded-xl text-[#2E2E2E] dark:text-brand-offWhite placeholder-[#9CA3AF] focus:ring-4 focus:ring-brand-accentBlue/10 focus:border-[#3B82F6] outline-none transition-all mt-1.5";
  const labelClasses = "text-[10px] font-medium uppercase tracking-widest text-[#4B5563] dark:text-slate-400 ml-1";

  return (
    <div className="min-h-screen bg-brand-sand flex flex-col items-center justify-center p-6 text-brand-charcoal animate-in fade-in duration-500">
      <div className="max-w-md w-full bg-[#FFFDF9] dark:bg-brand-darkCard p-10 rounded-[40px] shadow-2xl space-y-6 border border-[#EAEAEA] dark:border-white/5">
        <div className="text-center mb-4">
          <h1 className="text-3xl font-bold tracking-tight text-brand-charcoal dark:text-white">Create Account</h1>
          <p className="text-brand-warmgrey dark:text-slate-400 font-medium mt-1">Start your intelligence journey</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className={labelClasses}>Full Name</label>
            <input 
              type="text" 
              className={inputClasses}
              placeholder="e.g. John Doe"
              onChange={e => setForm({...form, name: e.target.value})}
            />
          </div>
          <div>
            <label className={labelClasses}>Email ID</label>
            <input 
              type="email" 
              className={inputClasses}
              placeholder="name@example.com"
              onChange={e => setForm({...form, email: e.target.value})}
            />
          </div>
          <div>
            <label className={labelClasses}>Mobile Number</label>
            <input 
              type="text" 
              className={inputClasses}
              placeholder="9876543210"
              onChange={e => setForm({...form, mobile: e.target.value})}
            />
          </div>
          <div>
            <label className={labelClasses}>Password</label>
            <input 
              type="password" 
              className={inputClasses}
              placeholder="••••••••"
              onChange={e => setForm({...form, pass: e.target.value})}
            />
          </div>

          <div className="flex items-center gap-3 py-2">
            <input type="checkbox" className="w-5 h-5 rounded-lg border-[#D6E4F0] text-brand-accentBlue focus:ring-brand-accentBlue/20" id="terms" />
            <label htmlFor="terms" className="text-xs text-[#4B5563] dark:text-slate-400 font-medium">I agree to the Terms & Regulatory Disclaimers</label>
          </div>

          <button 
            onClick={handleSignup}
            className="w-full bg-brand-accentBlue text-white py-4.5 rounded-2xl font-bold text-lg hover:opacity-90 transition-all shadow-lg active:scale-95"
          >
            Create Account
          </button>
        </div>

        <p className="text-center text-sm text-brand-warmgrey font-medium">
          Already have an account? <button onClick={onNavigateToLogin} className="text-brand-accentBlue font-bold hover:underline">Login</button>
        </p>
      </div>
    </div>
  );
};

export default SignupView;