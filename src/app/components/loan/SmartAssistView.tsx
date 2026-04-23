import React, { useState, useRef } from 'react';
import { useLoan } from '@/app/context/LoanContext';
import { UploadCloud, FileText, CheckCircle2, AlertCircle, Wand2, Mic, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'motion/react';

export const SmartAssistView = () => {
  const { currentLoan, simulateSmartParse, simulateDocUpload, updateLoanField } = useLoan();
  const [prompt, setPrompt] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showMic, setShowMic] = useState(false);

  const handleAnalyze = () => {
    if (!prompt.trim()) return;
    setIsAnalyzing(true);
    simulateSmartParse(prompt);
    setTimeout(() => {
      setIsAnalyzing(false);
    }, 1600);
  };

  const handleFileUpload = (type: string) => {
    simulateDocUpload(type);
  };

  return (
    <div className="flex h-full p-6 gap-6">
      
      {/* Left Panel: Documents (Support) - In RTL this is on the Right physically? No, Left is Left. */}
      {/* Prompt says: "Right panel (main)... Left panel (support)". In RTL, Right is the start. */}
      {/* So Main should be on Right. Support on Left. */}
      
      <div className="w-1/3 flex flex-col gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex flex-col h-full">
           <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
             <UploadCloud className="text-blue-600" size={20} />
             העלאת מסמכים
           </h3>
           
           <div className="space-y-3 flex-1 overflow-y-auto">
             {[
               { id: 'id', label: 'תעודת זהות', icon: FileText },
               { id: 'license', label: 'רישיון רכב', icon: CarIcon },
               { id: 'bank', label: 'תדפיס בנק', icon: FileText },
               { id: 'other', label: 'אחר / תלושים', icon: FileText },
             ].map((doc) => (
               <div key={doc.id} className="border border-dashed border-slate-300 rounded-lg p-4 hover:bg-slate-50 transition-colors cursor-pointer group relative overflow-hidden" onClick={() => handleFileUpload(doc.id)}>
                 <div className="flex items-center gap-3 relative z-10">
                   <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                     <doc.icon size={20} />
                   </div>
                   <div className="text-right">
                     <div className="font-semibold text-slate-700 text-sm">{doc.label}</div>
                     <div className="text-xs text-slate-400">גרור או לחץ להעלאה</div>
                   </div>
                 </div>
                 
                 {/* Mock Upload Progress/Success for demo */}
                 {currentLoan.firstName && doc.id === 'id' && (
                    <div className="absolute inset-0 bg-#eff6ff/90 flex items-center justify-center backdrop-blur-[1px] z-20">
                      <div className="flex items-center gap-2 text-#2457F5 font-bold text-sm">
                        <CheckCircle2 size={16} />
                        <span>זוהה בהצלחה</span>
                      </div>
                    </div>
                 )}
               </div>
             ))}
           </div>

           <div className="mt-4 pt-4 border-t border-slate-100">
             <h4 className="text-xs font-bold text-slate-500 uppercase mb-3">נתונים שחולצו ממסמכים</h4>
             <div className="space-y-2">
               {currentLoan.firstName ? (
                 <>
                  <ExtractedField label="שם פרטי" value={currentLoan.firstName} confidence="high" />
                  <ExtractedField label="שם משפחה" value={currentLoan.lastName} confidence="high" />
                  <ExtractedField label="ת.ז" value={currentLoan.customerId} confidence="high" />
                 </>
               ) : (
                 <div className="text-center py-6 text-slate-400 text-sm italic">
                   לא הועלו מסמכים עדיין
                 </div>
               )}
             </div>
           </div>
        </div>
      </div>

      {/* Right Panel: Prompt (Main) */}
      <div className="flex-1 flex flex-col gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col h-full relative overflow-hidden">
          
          <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
             <div>
                <h2 className="text-lg font-bold text-slate-800">תיאור העסקה</h2>
                <p className="text-sm text-slate-500">תאר את הלקוח והעסקה בשפה חופשית, המערכת תמלא את השדות.</p>
             </div>
             <div className="flex gap-2">
               <button 
                 onClick={() => setPrompt("יוסי כהן 052-1234567, ת.ז 300123456, שכיר, מרוויח 12,000, רווק. מבקש 80,000 ש״ח על יונדאי איוניק 2021.")}
                 className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded hover:bg-blue-100"
               >
                 דוגמא
               </button>
             </div>
          </div>

          <div className="flex-1 p-5 relative">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full h-full resize-none outline-none text-lg text-slate-700 leading-relaxed bg-transparent placeholder:text-slate-300"
              placeholder="לדוגמא: דני לוי, ת.ז 012345678, נייד 050-9999999. לקוח שכיר ותיק, הכנסה 14,000. רוצה לקנות מאזדה 3 שנת 2020 במחיר 65,000 ש״ח..."
              autoFocus
            />
            
            {/* Audio Toggle */}
            <div className="absolute bottom-5 left-5">
               <button 
                 onClick={() => setShowMic(!showMic)}
                 className="p-3 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors"
                 title="הקלטה קולית"
               >
                 <Mic size={20} />
               </button>
            </div>
            
            {showMic && (
               <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="absolute bottom-16 left-5 bg-slate-900 text-white p-3 rounded-lg shadow-xl w-64 text-sm z-20">
                  <div className="flex justify-between items-start mb-2">
                     <span className="font-bold text-rose-400">הקלטה פעילה</span>
                     <button onClick={() => setShowMic(false)}><X size={14}/></button>
                  </div>
                  <p className="text-slate-300 text-xs">נדרש מיקרופון מחובר. לא מומלץ במגרשים רועשים.</p>
               </motion.div>
            )}
          </div>

          <div className="p-5 border-t border-slate-100 bg-slate-50 flex justify-between items-center">
             <div className="flex items-center gap-4 text-sm text-slate-500">
                {currentLoan.parsingConfidence === 'medium' && (
                  <span className="flex items-center gap-1 text-amber-600 bg-amber-50 px-2 py-1 rounded-full text-xs">
                     <AlertCircle size={12} />
                     ביטחון בינוני - אנא ודא פרטים
                  </span>
                )}
             </div>
             <button
               onClick={handleAnalyze}
               disabled={isAnalyzing || !prompt}
               className={cn(
                 "flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-white transition-all shadow-lg shadow-indigo-500/20",
                 isAnalyzing ? "bg-slate-400 cursor-wait" : "bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700"
               )}
             >
               {isAnalyzing ? (
                 <>
                   <Wand2 className="animate-spin" size={18} />
                   מפענח נתונים...
                 </>
               ) : (
                 <>
                   <Wand2 size={18} />
                   פענח ומלא שדות
                 </>
               )}
             </button>
          </div>
        </div>

        {/* Summary Card (Visible after parse) */}
        {currentLoan.amountRequested > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm"
          >
             <h4 className="text-xs font-bold text-slate-500 uppercase mb-3">מה זוהה (לחץ לעריכה מהירה)</h4>
             <div className="flex flex-wrap gap-2">
                <Chip label={currentLoan.firstName + ' ' + currentLoan.lastName} icon={UsersIcon} />
                <Chip label={currentLoan.customerPhone} icon={PhoneIcon} />
                <Chip label={`₪${currentLoan.amountRequested.toLocaleString()}`} icon={BanknoteIcon} highlight />
                <Chip label={currentLoan.vehicleModel} icon={CarIcon} />
             </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

// Icons and Helpers
const CarIcon = ({size, className}: any) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M14 16H9m10-9-3-3H8L5 7m14 0v9.4c0 .9-.7 1.6-1.6 1.6H6.6c-.9 0-1.6-.7-1.6-1.6V7m14 0H5m11.5 11.5L14 16M6.5 16.5L9 16"/></svg>;
const UsersIcon = ({size, className}: any) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
const PhoneIcon = ({size, className}: any) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>;
const BanknoteIcon = ({size, className}: any) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/></svg>;

const Chip = ({ label, icon: Icon, highlight }: any) => (
  <div className={cn(
    "flex items-center gap-2 px-3 py-1.5 rounded-full text-sm border transition-colors cursor-pointer",
    highlight ? "bg-#eff6ff border-blue-200 text-#2457F5 font-bold" : "bg-white border-slate-200 text-slate-700 hover:border-blue-300"
  )}>
    <Icon size={14} className={highlight ? "text-#eff6ff0" : "text-slate-400"} />
    <span>{label}</span>
  </div>
);

const ExtractedField = ({ label, value, confidence }: any) => (
  <div className="flex items-center justify-between text-sm p-2 rounded hover:bg-slate-50">
    <span className="text-slate-500">{label}:</span>
    <div className="flex items-center gap-2">
      <span className="font-medium text-slate-800">{value}</span>
      <div className={cn("w-2 h-2 rounded-full", confidence === 'high' ? "bg-#eff6ff0" : "bg-amber-500")} title="רמת ביטחון" />
    </div>
  </div>
);
