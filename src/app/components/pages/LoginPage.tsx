import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router';
import { Loader2, Lock, User, ChevronDown, Building2, Mail } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/app/context/AuthContext';
import { motion } from 'motion/react';
import svgPaths from '../../../imports/CarLoanManagementPrototype-4-1/svg-2maxbi16wt';
import imgFrame31 from "figma:asset/f737bc9620915b4eef5e1b517c0d5759f89cc58e.png";

/* ─── Brosh Logo Icon (circular) ─── */
const BroshLogoIcon = () => (
  <svg width="40.825" height="40.825" viewBox="0 0 40.8246 40.8246" fill="none" className="block">
    <path d={svgPaths.pe202080} fill="#002817" />
  </svg>
);

/* ─── Brosh wordmark "ברוש" ─── */
const BroshWordmark = () => (
  <svg width="76.44" height="21.195" viewBox="0 0 76.4403 21.1951" fill="none" className="block">
    <path d={svgPaths.p1b8a5f00} fill="#002817" />
    <path d={svgPaths.p39c6690} fill="#002817" />
    <path d={svgPaths.p62b5c80} fill="#002817" />
    <path d={svgPaths.p1dd81f80} fill="#002817" />
  </svg>
);

/* ─── Phone icon ─── */
const PhoneIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d={svgPaths.p2ee11000} stroke="#86868B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
  </svg>
);

/* ─── User icon ─── */
const UserIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="5.33333" r="2.66667" stroke="#86868B" strokeWidth="1.33333" />
    <path d={svgPaths.p352c6500} stroke="#86868B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
  </svg>
);

// Mock dealerships for user (in production, this comes from API)
const MOCK_USER_DEALERSHIPS = [
  { id: '1', name: 'מגרש רכב המרכז', city: 'תל אביב' },
  { id: '2', name: 'סניף ירושלים', city: 'ירושלים' },
  { id: '3', name: 'סניף חיפה', city: 'חיפה' },
];

export const LoginPage = () => {
  const [step, setStep] = useState<'phone' | 'otp' | 'dealership-selection' | 'loading' | 'forgot-username'>('phone');
  const [username, setUsername] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedDealership, setSelectedDealership] = useState('');
  const [recoveryEmail, setRecoveryEmail] = useState('');
  const [recoveryPhone, setRecoveryPhone] = useState('');
  const [resetSent, setResetSent] = useState(false);
  const [otpDigits, setOtpDigits] = useState(['', '', '', '']);
  const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOtpDigits(['', '', '', '']);
    setStep('otp');
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const otpCode = otpDigits.join('');
    if (otpCode.length !== 4) return;

    // Check if user has multiple dealerships
    if (MOCK_USER_DEALERSHIPS.length > 1) {
      setStep('dealership-selection');
    } else {
      // Single dealership - proceed directly to loading
      setStep('loading');
      setTimeout(() => {
        login();
        navigate('/dashboard');
      }, 2000);
    }
  };

  const handleOtpDigitChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return; // Only allow digits

    const newDigits = [...otpDigits];
    newDigits[index] = value.slice(-1); // Take only the last character
    setOtpDigits(newDigits);

    // Auto-focus next input
    if (value && index < 3) {
      otpInputRefs.current[index + 1]?.focus();
    }

    // Auto-submit when all 4 digits are entered
    if (index === 3 && value && newDigits.every(d => d)) {
      setTimeout(() => {
        const otpCode = newDigits.join('');
        if (otpCode.length === 4) {
          if (MOCK_USER_DEALERSHIPS.length > 1) {
            setStep('dealership-selection');
          } else {
            setStep('loading');
            setTimeout(() => {
              login();
              navigate('/dashboard');
            }, 2000);
          }
        }
      }, 100);
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };

  const handleResendCode = () => {
    setOtpDigits(['', '', '', '']);
    otpInputRefs.current[0]?.focus();
    // In production, trigger API call to resend code
  };

  const handleDealershipSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('loading');
    setTimeout(() => {
      login();
      navigate('/dashboard');
    }, 2000);
  };

  const handleForgotUsernameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setResetSent(true);
    setTimeout(() => {
      setResetSent(false);
      setStep('phone');
      setRecoveryEmail('');
      setRecoveryPhone('');
    }, 3000);
  };

  return (
    <div className="h-screen w-screen bg-white p-6 flex gap-0" dir="rtl">

      {/* ─── Right Side: Form ─── */}
      <div className="flex-1 flex flex-col items-center justify-between min-w-0 bg-white rounded-[16px]">

        {/* Logo + Subtitle (top) */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center pt-6"
        >
          <div className="flex flex-col items-center gap-1.5 mb-3">
            <BroshLogoIcon />
            <BroshWordmark />
          </div>
          <p className="text-[14px] text-[#86868b] tracking-[-0.15px] leading-[21px]">
            כל חברות מימון הרכב במקום אחד
          </p>
        </motion.div>

        {/* Form (center) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="w-full max-w-[384px] px-6"
        >
          {step === 'phone' && (
            <form onSubmit={handlePhoneSubmit} className="flex flex-col gap-5 items-stretch" dir="rtl">
              <p className="text-[16px] font-semibold text-[#204334] tracking-[-0.31px] leading-[24px] text-right">
                כניסה למערכת
              </p>

              {/* Username */}
              <div className="flex flex-col gap-[5px] w-full">
                <label className="text-[13px] font-medium text-[#86868b] tracking-[-0.08px] leading-[19.5px]">שם משתמש</label>
                <div className="relative w-full">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#86868b]">
                    <User size={16} />
                  </div>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="הזן שם משתמש"
                    className="w-full pr-4 pl-10 h-[48px] bg-[#f5f5f7] border-0 rounded-[14px] focus:ring-2 focus:ring-[#2457F5]/20 focus:bg-white outline-none transition-all text-[16px] text-[#1d1d1f] font-medium text-right placeholder:text-[#1d1d1f]/50 tracking-[-0.31px]"
                    autoFocus
                    required
                  />
                </div>
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-[5px] w-full">
                <label className="text-[13px] font-medium text-[#86868b] tracking-[-0.08px] leading-[19.5px]">מספר נייד</label>
                <div className="relative w-full">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#86868b]">
                    <PhoneIcon />
                  </div>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="050-0000000"
                    className="w-full pr-4 pl-10 h-[48px] bg-[#f5f5f7] border-0 rounded-[14px] focus:ring-2 focus:ring-[#2457F5]/20 focus:bg-white outline-none transition-all text-[16px] text-[#1d1d1f] font-medium text-right placeholder:text-[#1d1d1f]/50 tracking-[-0.31px]"
                    dir="ltr"
                    required
                  />
                </div>
              </div>

              {/* Forgot Link */}
              <div className="flex items-center justify-center -mt-2">
                <button
                  type="button"
                  onClick={() => setStep('forgot-username')}
                  className="text-[13px] text-[#2966ff] hover:underline transition-all"
                >
                  שכחתי שם משתמש
                </button>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-[#2457F5] hover:bg-[#0f44d9] text-white font-semibold h-[48px] rounded-[14px] transition-all shadow-lg text-[16px] tracking-[-0.31px]"
              >
                שלח קוד אימות
              </button>
            </form>
          )}

          {step === 'forgot-username' && (
            <motion.form 
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              onSubmit={handleForgotUsernameSubmit} 
              className="flex flex-col gap-5 items-stretch" 
              dir="rtl"
            >
              <div className="text-center mb-2">
                <p className="text-[16px] font-semibold text-[#204334] tracking-[-0.31px] leading-[24px]">
                  שחזור שם משתמש
                </p>
                <p className="text-[13px] text-[#86868b] mt-2">
                  נשלח לך את שם המשתמש שלך למייל או לנייד
                </p>
              </div>

              {!resetSent ? (
                <>
                  <div className="flex flex-col gap-[5px] w-full">
                    <label className="text-[13px] font-medium text-[#86868b] tracking-[-0.08px] leading-[19.5px]">דואר אלקטרוני</label>
                    <input
                      type="email"
                      value={recoveryEmail}
                      onChange={(e) => setRecoveryEmail(e.target.value)}
                      placeholder="הזן כתובת מייל"
                      className="w-full pr-4 pl-4 h-[48px] bg-[#f5f5f7] border-0 rounded-[14px] focus:ring-2 focus:ring-[#2457F5]/20 focus:bg-white outline-none transition-all text-[16px] text-[#1d1d1f] font-medium text-right placeholder:text-[#1d1d1f]/50 tracking-[-0.31px]"
                      autoFocus
                      required
                    />
                  </div>

                  <div className="text-center text-[13px] text-[#86868b]">
                    או
                  </div>

                  <div className="flex flex-col gap-[5px] w-full">
                    <label className="text-[13px] font-medium text-[#86868b] tracking-[-0.08px] leading-[19.5px]">מספר נייד</label>
                    <input
                      type="tel"
                      value={recoveryPhone}
                      onChange={(e) => setRecoveryPhone(e.target.value)}
                      placeholder="050-0000000"
                      className="w-full pr-4 pl-4 h-[48px] bg-[#f5f5f7] border-0 rounded-[14px] focus:ring-2 focus:ring-[#2457F5]/20 focus:bg-white outline-none transition-all text-[16px] text-[#1d1d1f] font-medium text-right placeholder:text-[#1d1d1f]/50 tracking-[-0.31px]"
                      dir="ltr"
                    />
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setStep('phone');
                        setRecoveryEmail('');
                        setRecoveryPhone('');
                      }}
                      className="flex-1 h-[48px] border border-[#d2d2d7] text-[#1d1d1f] font-semibold rounded-[14px] hover:bg-[#f5f5f7] transition-all"
                    >
                      ביטול
                    </button>
                    <button
                      type="submit"
                      className="flex-1 bg-[#2457F5] hover:bg-[#0f44d9] text-white font-semibold h-[48px] rounded-[14px] transition-all shadow-lg"
                    >
                      שלח
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center py-8 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-[#e6f7ef] flex items-center justify-center">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path d="M20 6L9 17L4 12" stroke="#2457F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-[16px] font-semibold text-[#2457F5]">נשלח בהצלחה!</h3>
                    <p className="text-[13px] text-[#86868b] mt-1">שם המשתמש נשלח אליך</p>
                  </div>
                </div>
              )}
            </motion.form>
          )}

          {step === 'otp' && (
            <form onSubmit={handleOtpSubmit} className="flex flex-col gap-6 items-center w-full">
              {/* Icon */}
              <div className="w-16 h-16 rounded-full bg-[#f5f5f7] flex items-center justify-center">
                <Mail size={28} className="text-[#86868b]" />
              </div>

              {/* Title */}
              <div className="text-center">
                <h2 className="text-[20px] font-semibold text-[#1d1d1f] mb-2">אימות מספר טלפון</h2>
                <p className="text-[14px] text-[#86868b] leading-relaxed">
                  הזן את הקוד שנשלח למספר
                </p>
                <p className="font-semibold text-[#1d1d1f] mt-1" dir="ltr">{phone}</p>
              </div>

              {/* OTP Input Boxes */}
              <div className="flex gap-3 justify-center" dir="ltr">
                {[0, 1, 2, 3].map((index) => (
                  <input
                    key={index}
                    ref={(el) => (otpInputRefs.current[index] = el)}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={otpDigits[index]}
                    onChange={(e) => handleOtpDigitChange(index, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(index, e)}
                    className="w-14 h-14 bg-[#f5f5f7] border-2 border-transparent rounded-[12px] text-center text-[24px] font-semibold text-[#1d1d1f] focus:bg-white focus:border-[#2457F5] focus:outline-none transition-all"
                    autoFocus={index === 0}
                  />
                ))}
              </div>

              {/* Resend Code */}
              <button
                type="button"
                onClick={handleResendCode}
                className="text-[14px] text-[#1d1d1f] hover:text-[#2457F5] font-medium transition-colors"
              >
                שלח קוד מחדש
              </button>

              {/* Back to phone number */}
              <button
                type="button"
                onClick={() => {
                  setStep('phone');
                  setOtpDigits(['', '', '', '']);
                }}
                className="text-[13px] text-[#86868b] hover:text-[#2457F5] transition-colors"
              >
                שנה מספר טלפון
              </button>
            </form>
          )}

          {step === 'dealership-selection' && (
            <motion.form
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              onSubmit={handleDealershipSubmit}
              className="flex flex-col gap-5 items-stretch"
              dir="rtl"
            >
              <div className="text-center mb-2">
                <p className="text-[16px] font-semibold text-[#204334] tracking-[-0.31px] leading-[24px]">
                  בחר מגרש
                </p>
                <p className="text-[13px] text-[#86868b] mt-2">
                  זוהו מספר מגרשים המשויכים למשתמש שלך
                </p>
              </div>

              {/* Dealership Select */}
              <div className="flex flex-col gap-[5px] w-full">
                <label className="text-[13px] font-medium text-[#86868b] tracking-[-0.08px] leading-[19.5px]">בחר מגרש</label>
                <div className="relative w-full">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#86868b]">
                    <Building2 size={16} />
                  </div>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[#86868b] pointer-events-none">
                    <ChevronDown size={16} />
                  </div>
                  <select
                    value={selectedDealership}
                    onChange={(e) => setSelectedDealership(e.target.value)}
                    className="w-full pr-10 pl-10 h-[48px] bg-[#f5f5f7] border-0 rounded-[14px] focus:ring-2 focus:ring-[#2457F5]/20 focus:bg-white outline-none transition-all text-[16px] text-[#1d1d1f] font-medium appearance-none cursor-pointer tracking-[-0.31px]"
                    required
                    autoFocus
                  >
                    <option value="" disabled>בחר מגרש...</option>
                    {MOCK_USER_DEALERSHIPS.map((dealership) => (
                      <option key={dealership.id} value={dealership.id}>
                        {dealership.name} - {dealership.city}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep('otp')}
                  className="flex-1 h-[48px] border border-[#d2d2d7] text-[#1d1d1f] font-semibold rounded-[14px] hover:bg-[#f5f5f7] transition-all"
                >
                  חזור
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-[#2457F5] hover:bg-[#0f44d9] text-white font-semibold h-[48px] rounded-[14px] transition-all shadow-lg"
                >
                  כניסה למערכת
                </button>
              </div>
            </motion.form>
          )}

          {step === 'loading' && (
            <div className="flex flex-col items-center justify-center py-8 text-center space-y-4">
              <Loader2 className="animate-spin text-[#2457F5]" size={40} />
              <div>
                <h3 className="text-[16px] font-semibold text-[#1d1d1f]">מתחבר למערכת...</h3>
                <p className="text-[13px] text-[#86868b] mt-1">טוען הגדרות מגרש ומסלולי מימון</p>
              </div>
            </div>
          )}
        </motion.div>

        {/* Footer */}
        <div className="border-t border-[#d2d2d7]/30 w-full flex items-center justify-center p-4">
          <p className="text-[11px] text-[#86868b] tracking-[0.06px] leading-[16.5px]">
            2026 ברוש פורטל מימון רכב מתקדם
          </p>
        </div>
      </div>

      {/* ─── Left Side: Car Image ─── */}
      <div className="flex-1 hidden md:block min-w-0">
        <img
          src={imgFrame31}
          alt="Car finance"
          className="w-full h-full object-cover rounded-[24px]"
        />
      </div>
    </div>
  );
};