import React, { useEffect, useState } from 'react';
import { useStore } from '../../../store';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Loader2, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Eye, 
  EyeOff, 
  ArrowRight,
  ShieldAlert
} from 'lucide-react';
import { clsx } from 'clsx';

export const StepResults = () => {
  const { suppliers, runSimulation, setStep } = useStore();
  const [clientView, setClientView] = useState(false);
  const [showModal, setShowModal] = useState<string | null>(null); // Supplier ID for modal

  useEffect(() => {
    runSimulation();
  }, []);

  const anyApproved = suppliers.some(s => s.status === 'approved' || s.status === 'manual_review');
  const allFinished = suppliers.every(s => s.status !== 'pending' && s.status !== 'idle');

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
         <div>
            <h3 className="text-xl font-bold text-slate-800">תוצאות שידור ראשון</h3>
            <p className="text-slate-500">סטטוס אישור ראשוני מחברות המימון</p>
         </div>
         <div className="flex items-center gap-3">
            <button 
              onClick={() => setClientView(!clientView)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
            >
              {clientView ? <EyeOff size={18} /> : <Eye size={18} />}
              <span>{clientView ? 'תצוגת סוכן' : 'תצוגת לקוח'}</span>
            </button>
         </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
        <table className="w-full text-right">
          <thead className="bg-slate-50 text-slate-500 text-sm">
            <tr>
              <th className="px-6 py-4">חברה מממנת</th>
              <th className="px-6 py-4">סטטוס</th>
              {!clientView && <th className="px-6 py-4">הערות מערכת</th>}
              <th className="px-6 py-4">פעולה</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {suppliers.map((s) => {
              if (clientView && s.status === 'rejected') return null; // Hide rejected in client view

              return (
                <tr key={s.id} className="hover:bg-slate-50/50">
                  <td className="px-6 py-4 font-bold text-slate-800">{s.name}</td>
                  <td className="px-6 py-4">
                    <StatusCell status={s.status} />
                  </td>
                  {!clientView && (
                    <td className="px-6 py-4 text-sm text-slate-600">
                      {s.message || '-'}
                      {s.activeLoan && <span className="mr-2 text-amber-600 text-xs font-bold">(הלוואה פעילה)</span>}
                    </td>
                  )}
                  <td className="px-6 py-4">
                    {s.status === 'approved' && (
                      <button className="text-blue-600 font-medium text-sm hover:underline">
                        צפה בהצעה
                      </button>
                    )}
                    {s.status === 'manual_review' && (
                      <button 
                        onClick={() => setShowModal(s.id)}
                        className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-xs font-bold hover:bg-amber-200"
                      >
                        נדרשת פעולה
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {clientView && suppliers.every(s => s.status === 'rejected' || s.status === 'idle') && (
           <div className="p-8 text-center text-slate-500">
             אין הצעות זמינות להצגה כרגע.
           </div>
        )}
      </div>

      <div className="flex justify-end pt-4">
        <button
          onClick={() => setStep(4)}
          disabled={!anyApproved}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white px-8 py-3 rounded-xl font-medium text-lg shadow-lg shadow-blue-600/20 transition-all flex items-center gap-2"
        >
          <span>המשך להשלמת פרטים</span>
          <ArrowRight size={20} className="rotate-180" />
        </button>
      </div>

      {/* Manual Review / Active Loan Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              onClick={() => setShowModal(null)}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-lg relative z-10"
            >
               <div className="flex items-start gap-4 mb-6">
                 <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-amber-600 shrink-0">
                   <ShieldAlert size={24} />
                 </div>
                 <div>
                   <h3 className="text-lg font-bold text-slate-900">קיימת הלוואה פעילה</h3>
                   <p className="text-slate-500 text-sm mt-1">
                     עבור {suppliers.find(s => s.id === showModal)?.name} זוהתה הלוואה פעילה ללקוח זה. כיצד תרצה להמשיך?
                   </p>
                 </div>
               </div>
               
               <div className="space-y-3">
                 <button 
                   onClick={() => setShowModal(null)} 
                   className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg flex items-center justify-center gap-2"
                 >
                   החלפת בטוחה (מחזור)
                 </button>
                 <button 
                   onClick={() => setShowModal(null)} 
                   className="w-full bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-medium py-3 rounded-lg"
                 >
                   הלוואה חדשה (נוספת)
                 </button>
                 <button 
                   onClick={() => setShowModal(null)} 
                   className="w-full text-red-600 hover:bg-red-50 font-medium py-3 rounded-lg"
                 >
                   ביטול בקשה לספק זה
                 </button>
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const StatusCell = ({ status }: { status: string }) => {
  switch (status) {
    case 'idle':
      return <span className="text-slate-400 text-sm">ממתין...</span>;
    case 'pending':
      return (
        <div className="flex items-center gap-2 text-blue-600 text-sm font-medium">
          <Loader2 size={16} className="animate-spin" />
          <span>בודק...</span>
        </div>
      );
    case 'approved':
      return (
        <div className="flex items-center gap-2 text-green-600 text-sm font-bold bg-green-50 px-3 py-1 rounded-full w-fit">
          <CheckCircle2 size={16} />
          <span>מאושר (Go)</span>
        </div>
      );
    case 'rejected':
      return (
        <div className="flex items-center gap-2 text-red-600 text-sm font-bold bg-red-50 px-3 py-1 rounded-full w-fit">
          <XCircle size={16} />
          <span>נדחה (No Go)</span>
        </div>
      );
    case 'manual_review':
      return (
        <div className="flex items-center gap-2 text-amber-600 text-sm font-bold bg-amber-50 px-3 py-1 rounded-full w-fit">
          <AlertTriangle size={16} />
          <span>בבדיקה ידנית</span>
        </div>
      );
    default:
      return null;
  }
};
