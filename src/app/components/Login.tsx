import React, { useState } from 'react';
import { useStore } from '../store';
import { motion } from 'framer-motion';
import { ArrowLeft, CarFront, Loader2 } from 'lucide-react';

export const Login = () => {
  const { login, globalLoading, loadingMessage } = useStore();
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState(1);
  const [companyId, setCompanyId] = useState('');

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length > 8) setStep(2);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length === 4) {
      login(phone, companyId);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4" dir="rtl">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col md:flex-row h-auto md:h-[500px]">
        {/* Visual Side */}
        <div className="hidden md:flex w-1/2 bg-blue-600 p-8 flex-col justify-between text-white relative overflow-hidden">
          <div className="relative z-10">
            <CarFront size={48} className="mb-4 text-blue-200" />
            <h2 className="text-2xl font-bold mb-2">ברוש פינטק</h2>
            <p className="text-blue-100 text-sm">ניהול הלוואות חכם למגרשי רכב</p>
          </div>
          <div className="relative z-10">
            <p className="text-xs text-blue-200">גרסה 2.0</p>
          </div>
          {/* Decorative circles */}
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-500 rounded-full opacity-50 blur-2xl"></div>
          <div className="absolute top-10 -left-10 w-20 h-20 bg-blue-400 rounded-full opacity-30 blur-xl"></div>
        </div>

        {/* Form Side */}
        <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
          {globalLoading ? (
            <div className="text-center flex flex-col items-center">
              <Loader2 className="animate-spin text-blue-600 mb-4" size={48} />
              <h3 className="text-lg font-medium text-slate-800">{loadingMessage}</h3>
            </div>
          ) : (
            <>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">
                {step === 1 ? 'כניסה למערכת' : 'אימות קוד'}
              </h3>
              
              {step === 1 ? (
                <form onSubmit={handlePhoneSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">מספר נייד</label>
                    <input 
                      type="tel" 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="05X-XXXXXXX"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-left"
                      dir="ltr"
                      autoFocus
                    />
                  </div>
                  <div>
                     <label className="block text-sm font-medium text-slate-700 mb-1">קוד חברה (אופציונלי)</label>
                     <input 
                       type="text" 
                       value={companyId}
                       onChange={(e) => setCompanyId(e.target.value)}
                       placeholder="ח.פ / ת.ז"
                       className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                     />
                  </div>
                  <button 
                    type="submit" 
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2 group"
                  >
                    <span>המשך</span>
                    <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                  </button>
                </form>
              ) : (
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">קוד אימות (נשלח ב-SMS)</label>
                    <input 
                      type="text" 
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      placeholder="XXXX"
                      maxLength={4}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-center text-2xl tracking-widest"
                      dir="ltr"
                      autoFocus
                    />
                    <div className="mt-2 text-xs text-slate-500 text-center">
                      נשלח למספר {phone} <button type="button" onClick={() => setStep(1)} className="text-blue-600 underline">שינוי מספר</button>
                    </div>
                  </div>
                  <button 
                    type="submit" 
                    disabled={otp.length !== 4}
                    className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-medium py-3 rounded-lg transition-colors"
                  >
                    כניסה
                  </button>
                </form>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
