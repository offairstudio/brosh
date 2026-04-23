import React, { useState } from 'react';
import { useStore } from '../../../store';
import { 
  User, 
  Home, 
  Briefcase, 
  FileCheck, 
  ChevronDown, 
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';

export const StepCompletion = () => {
  const { setStep, loanData, updateLoanData, mode } = useStore();
  const [openSection, setOpenSection] = useState<string | null>('personal');

  const sections = [
    { id: 'personal', title: 'פרטים אישיים', icon: User, isComplete: !!loanData.email },
    { id: 'property', title: 'מצב רכוש', icon: Home, isComplete: loanData.homeOwner !== undefined },
    { id: 'employment', title: 'תעסוקה והכנסות', icon: Briefcase, isComplete: !!loanData.monthlyIncome },
    { id: 'regulation', title: 'רגולציה והצהרות', icon: FileCheck, isComplete: true },
  ];

  const handleNext = () => setStep(5);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
           <h3 className="text-xl font-bold text-slate-800">השלמת פרטים</h3>
           <p className="text-slate-500">נא להשלים את הפרטים החסרים לצורך קבלת אישור סופי</p>
        </div>
        <div className="text-sm font-medium text-slate-500">
           הושלמו {sections.filter(s => s.isComplete).length} מתוך {sections.length}
        </div>
      </div>

      <div className="space-y-4">
        {sections.map((section) => (
          <div key={section.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
            <button
              onClick={() => setOpenSection(openSection === section.id ? null : section.id)}
              className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className={clsx(
                  "w-8 h-8 rounded-full flex items-center justify-center",
                  section.isComplete ? "bg-green-100 text-green-600" : "bg-blue-100 text-blue-600"
                )}>
                  <section.icon size={18} />
                </div>
                <span className="font-bold text-slate-800">{section.title}</span>
              </div>
              <div className="flex items-center gap-3">
                {section.isComplete ? (
                  <span className="flex items-center gap-1 text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                    <CheckCircle2 size={12} /> הושלם
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-xs font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded-full">
                    <AlertCircle size={12} /> נדרש מילוי
                  </span>
                )}
                <ChevronDown 
                  size={20} 
                  className={clsx("text-slate-400 transition-transform", openSection === section.id && "rotate-180")} 
                />
              </div>
            </button>
            
            <AnimatePresence>
              {openSection === section.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-6 border-t border-slate-100 space-y-4">
                    {/* Content based on section */}
                    {section.id === 'personal' && (
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <Input label="אימייל" value={loanData.email} onChange={(v) => updateLoanData({ email: v })} />
                          <Input label="כתובת מגורים" value={loanData.address} onChange={(v) => updateLoanData({ address: v })} />
                          <Input label="מצב משפחתי" value={loanData.maritalStatus} onChange={(v) => updateLoanData({ maritalStatus: v })} />
                          <Input label="מספר ילדים" type="number" value={loanData.children} onChange={(v) => updateLoanData({ children: parseInt(v) })} />
                       </div>
                    )}
                    {section.id === 'property' && (
                       <div className="flex items-center gap-8">
                          <label className="flex items-center gap-2 cursor-pointer">
                            <input 
                              type="radio" 
                              name="homeOwner" 
                              checked={loanData.homeOwner === true} 
                              onChange={() => updateLoanData({ homeOwner: true })}
                              className="w-5 h-5 accent-blue-600" 
                            />
                            <span>בבעלות פרטית</span>
                          </label>
                          <label className="flex items-center gap-2 cursor-pointer">
                            <input 
                              type="radio" 
                              name="homeOwner" 
                              checked={loanData.homeOwner === false}
                              onChange={() => updateLoanData({ homeOwner: false })}
                              className="w-5 h-5 accent-blue-600" 
                            />
                            <span>בשכירות / אחר</span>
                          </label>
                       </div>
                    )}
                    {section.id === 'employment' && (
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <Input label="מעסיק" value={loanData.employerName} onChange={(v) => updateLoanData({ employerName: v })} />
                          <Input label="הכנסה חודשית נטו" type="number" value={loanData.monthlyIncome} onChange={(v) => updateLoanData({ monthlyIncome: parseInt(v) })} />
                       </div>
                    )}
                    {section.id === 'regulation' && (
                       <div className="space-y-2">
                          <Checkbox label="הלקוח אינו איש ציבור זר" checked />
                          <Checkbox label="הלקוח הצהיר על נכונות הפרטים" checked />
                       </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      <div className="flex justify-end pt-4">
        <button
          onClick={handleNext}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-medium text-lg shadow-lg shadow-blue-600/20 transition-all"
        >
          המשך לפרטי רכב
        </button>
      </div>
    </div>
  );
};

const Input = ({ label, value, onChange, type = "text" }: any) => (
  <div className="space-y-1">
    <label className="text-sm font-medium text-slate-700">{label}</label>
    <input
      type={type}
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all"
    />
  </div>
);

const Checkbox = ({ label, checked }: any) => (
  <label className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer">
    <input type="checkbox" checked={checked} readOnly className="w-5 h-5 accent-blue-600" />
    <span className="text-sm text-slate-700">{label}</span>
  </label>
);
