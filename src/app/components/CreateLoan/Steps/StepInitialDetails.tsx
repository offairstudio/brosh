import React from 'react';
import { useStore } from '../../../store';
import { motion } from 'framer-motion';
import { User, Phone, CreditCard, DollarSign, CheckSquare } from 'lucide-react';
import { clsx } from 'clsx';

export const StepInitialDetails = () => {
  const { loanData, updateLoanData, setStep, mode } = useStore();

  const handleChange = (field: string, value: any) => {
    updateLoanData({ [field]: value });
  };

  const isSmart = mode === 'smart';

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end mb-4">
        <div>
           <h3 className="text-xl font-bold text-slate-800">פרטים ראשוניים</h3>
           <p className="text-slate-500">מלא את פרטי הלקוח הבסיסיים לביצוע בדיקה ראשונית</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input 
            label="שם פרטי" 
            icon={User} 
            value={loanData.firstName} 
            onChange={(v) => handleChange('firstName', v)} 
            highlight={isSmart && !!loanData.firstName}
          />
          <Input 
            label="שם משפחה" 
            value={loanData.lastName} 
            onChange={(v) => handleChange('lastName', v)} 
            highlight={isSmart && !!loanData.lastName}
          />
          <Input 
            label="תעודת זהות" 
            value={loanData.idNumber} 
            onChange={(v) => handleChange('idNumber', v)} 
            highlight={isSmart && !!loanData.idNumber}
          />
          <Input 
            label="טלפון נייד" 
            icon={Phone} 
            value={loanData.phone} 
            onChange={(v) => handleChange('phone', v)} 
            highlight={isSmart && !!loanData.phone}
            dir="ltr"
          />
          <Input 
            label="סכום מבוקש" 
            icon={DollarSign} 
            value={loanData.requestedAmount || ''} 
            onChange={(v) => handleChange('requestedAmount', v)} 
            highlight={isSmart && !!loanData.requestedAmount}
            type="number"
          />
        </div>

        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
           <div className="flex items-center gap-2 mb-4">
             <CreditCard size={18} className="text-slate-500" />
             <h4 className="font-bold text-slate-700">פרטי חשבון בנק (אופציונלי לשלב זה)</h4>
           </div>
           <div className="grid grid-cols-3 gap-4">
             <Input label="בנק" value={loanData.bankAccount?.bank} onChange={(v) => handleChange('bankAccount', {...loanData.bankAccount, bank: v})} />
             <Input label="סניף" value={loanData.bankAccount?.branch} onChange={(v) => handleChange('bankAccount', {...loanData.bankAccount, branch: v})} />
             <Input label="מספר חשבון" value={loanData.bankAccount?.account} onChange={(v) => handleChange('bankAccount', {...loanData.bankAccount, account: v})} />
           </div>
        </div>

        <label className="flex items-center gap-3 p-4 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50 transition-colors">
          <input type="checkbox" className="w-5 h-5 accent-blue-600" />
          <span className="text-sm text-slate-700">אני מצהיר כי הלקוח זיהה את עצמו ואישר את בדיקת החיווי באשראי</span>
        </label>
      </div>

      <div className="flex justify-between items-center pt-4">
         <button className="text-slate-500 hover:text-slate-800">שמור טיוטה</button>
         <button
          onClick={() => setStep(3)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-medium text-lg shadow-lg shadow-blue-600/20 transition-all flex items-center gap-2"
        >
          <span>שידור ראשון</span>
          <CheckSquare size={18} />
        </button>
      </div>
    </div>
  );
};

const Input = ({ label, icon: Icon, value, onChange, highlight, type = "text", dir }: any) => (
  <div className="space-y-1">
    <label className="text-sm font-medium text-slate-700">{label}</label>
    <div className="relative">
      {Icon && <Icon size={18} className="absolute top-1/2 -translate-y-1/2 right-3 text-slate-400" />}
      <input
        type={type}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        className={clsx(
          "w-full bg-slate-50 border rounded-lg py-2.5 outline-none focus:ring-2 transition-all",
          Icon ? "pr-10 pl-4" : "px-4",
          highlight ? "border-violet-300 bg-violet-50 focus:ring-violet-500" : "border-slate-200 focus:ring-blue-500"
        )}
        dir={dir}
      />
      {highlight && (
        <motion.div 
          initial={{ scale: 0 }} 
          animate={{ scale: 1 }} 
          className="absolute top-1/2 -translate-y-1/2 left-2 w-2 h-2 bg-violet-500 rounded-full" 
        />
      )}
    </div>
  </div>
);
