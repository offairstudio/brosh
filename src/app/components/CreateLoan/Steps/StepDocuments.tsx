import React, { useState, useRef, useEffect } from 'react';
import { useStore } from '../../../store';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, 
  Upload, 
  CheckCircle2, 
  X, 
  PenTool, 
  Download, 
  Loader2,
  FileCheck,
  ShieldCheck
} from 'lucide-react';
import { clsx } from 'clsx';
import { toast } from 'sonner';

export const StepDocuments = () => {
  const { loanData, suppliers, setView } = useStore();
  const [activeTab, setActiveTab] = useState<'documents' | 'signature'>('documents');
  const [documents, setDocuments] = useState([
    { id: 'id_card', label: 'תעודת זהות', status: 'pending', file: null },
    { id: 'license', label: 'רישיון נהיגה', status: 'pending', file: null },
    { id: 'payslips', label: 'תלושי שכר (3 חודשים)', status: 'pending', file: null },
    { id: 'bank_statement', label: 'תדפיס עו"ש', status: 'pending', file: null },
  ]);
  const [isSigned, setIsSigned] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const selectedSupplier = suppliers.find(s => s.id === loanData.selectedOfferId);
  const offer = selectedSupplier?.offer;

  const handleUpload = (id: string) => {
    // Simulate upload
    setDocuments(prev => prev.map(d => d.id === id ? { ...d, status: 'uploading' } : d));
    
    setTimeout(() => {
      setDocuments(prev => prev.map(d => d.id === id ? { ...d, status: 'complete', file: 'dummy.pdf' } : d));
      toast.success('הקובץ הועלה בהצלחה');
    }, 1500);
  };

  const handleFinish = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
    }, 2000);
  };

  const allDocsUploaded = documents.every(d => d.status === 'complete');

  if (showSuccess) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center space-y-6">
        <motion.div 
          initial={{ scale: 0 }} 
          animate={{ scale: 1 }} 
          className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-4"
        >
          <CheckCircle2 size={48} />
        </motion.div>
        <h2 className="text-3xl font-bold text-slate-900">הבקשה הוגשה בהצלחה!</h2>
        <p className="text-slate-500 max-w-md mx-auto">
          העסקה נשלחה ל{selectedSupplier?.name || 'חברת המימון'} וממתינה לאישור סופי.
          מספר בקשה: {Math.floor(Math.random() * 1000000)}
        </p>
        <div className="pt-8">
          <button 
            onClick={() => setView('dashboard')}
            className="bg-slate-900 text-white px-8 py-3 rounded-xl font-medium hover:bg-slate-800 transition-colors"
          >
            חזור לדשבורד
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Deal Summary */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-sm">
              <FileCheck size={24} />
            </div>
            <div>
              <div className="text-slate-400 text-sm">סיכום עסקה</div>
              <div className="font-bold text-xl">{selectedSupplier?.name}</div>
            </div>
          </div>
          
          <div className="flex gap-8 text-center md:text-right">
             <div>
               <div className="text-slate-400 text-xs uppercase tracking-wider">החזר חודשי</div>
               <div className="font-bold text-2xl">₪{offer?.monthlyPayment.toLocaleString()}</div>
             </div>
             <div>
               <div className="text-slate-400 text-xs uppercase tracking-wider">תקופה</div>
               <div className="font-bold text-2xl">{offer?.months}</div>
             </div>
             <div>
               <div className="text-slate-400 text-xs uppercase tracking-wider">ריבית</div>
               <div className="font-bold text-2xl">{offer?.interestRate}%</div>
             </div>
          </div>
        </div>
      </div>

      <div className="flex gap-6 flex-col lg:flex-row">
        {/* Main Content */}
        <div className="flex-1 space-y-6">
           
           {/* Tabs */}
           <div className="flex border-b border-slate-200">
             <button 
               onClick={() => setActiveTab('documents')}
               className={clsx(
                 "px-6 py-3 font-medium text-sm transition-colors border-b-2",
                 activeTab === 'documents' ? "border-blue-600 text-blue-600" : "border-transparent text-slate-500 hover:text-slate-700"
               )}
             >
               1. העלאת מסמכים
             </button>
             <button 
               onClick={() => allDocsUploaded ? setActiveTab('signature') : toast.error('יש להעלות את כל המסמכים תחילה')}
               className={clsx(
                 "px-6 py-3 font-medium text-sm transition-colors border-b-2",
                 activeTab === 'signature' ? "border-blue-600 text-blue-600" : "border-transparent text-slate-500 hover:text-slate-700"
               )}
             >
               2. חתימה דיגיטלית
             </button>
           </div>

           <div className="min-h-[400px]">
             <AnimatePresence mode="wait">
               {activeTab === 'documents' ? (
                 <motion.div
                   key="docs"
                   initial={{ opacity: 0, x: 20 }}
                   animate={{ opacity: 1, x: 0 }}
                   exit={{ opacity: 0, x: -20 }}
                   className="grid grid-cols-1 md:grid-cols-2 gap-4"
                 >
                   {documents.map((doc) => (
                     <div key={doc.id} className="border border-slate-200 rounded-xl p-4 flex items-center justify-between bg-white hover:border-blue-300 transition-colors group">
                       <div className="flex items-center gap-3">
                         <div className={clsx(
                           "w-10 h-10 rounded-lg flex items-center justify-center transition-colors",
                           doc.status === 'complete' ? "bg-green-100 text-green-600" : "bg-slate-100 text-slate-500 group-hover:bg-blue-50 group-hover:text-blue-600"
                         )}>
                           <FileText size={20} />
                         </div>
                         <div>
                           <div className="font-medium text-slate-900">{doc.label}</div>
                           <div className="text-xs text-slate-500">
                             {doc.status === 'complete' ? 'הועלה בהצלחה' : 'ממתין להעלאה'}
                           </div>
                         </div>
                       </div>
                       
                       <button
                         onClick={() => handleUpload(doc.id)}
                         disabled={doc.status === 'complete' || doc.status === 'uploading'}
                         className={clsx(
                           "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                           doc.status === 'complete' ? "text-green-600 bg-green-50" : "bg-slate-900 text-white hover:bg-slate-800"
                         )}
                       >
                         {doc.status === 'uploading' ? <Loader2 size={16} className="animate-spin" /> : 
                          doc.status === 'complete' ? <CheckCircle2 size={18} /> : 
                          <span className="flex items-center gap-2"><Upload size={16} /> העלאה</span>}
                       </button>
                     </div>
                   ))}
                   
                   <div className="md:col-span-2 mt-4 bg-blue-50 text-blue-800 p-4 rounded-xl flex items-start gap-3 text-sm">
                     <ShieldCheck className="shrink-0 mt-0.5" size={18} />
                     <p>
                       כל המסמכים נשמרים בצורה מאובטחת ומוצפנת בהתאם לתקני אבטחת מידע מחמירים (ISO 27001).
                     </p>
                   </div>
                 </motion.div>
               ) : (
                 <motion.div
                   key="sign"
                   initial={{ opacity: 0, x: 20 }}
                   animate={{ opacity: 1, x: 0 }}
                   exit={{ opacity: 0, x: -20 }}
                   className="space-y-6"
                 >
                   <div className="bg-white border border-slate-200 rounded-xl p-6">
                      <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                        <PenTool size={18} className="text-blue-600" />
                        חתימת הלקוח
                      </h4>
                      <SignaturePad isSigned={isSigned} setIsSigned={setIsSigned} />
                      <div className="mt-2 text-xs text-slate-400 text-center">
                        יש לחתום בתוך המסגרת באמצעות העכבר או האצבע
                      </div>
                   </div>

                   <label className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl cursor-pointer hover:bg-slate-100 transition-colors">
                     <input type="checkbox" className="w-5 h-5 accent-blue-600" />
                     <span className="text-sm text-slate-600">
                       אני מאשר את נכונות הפרטים ומסכים לתנאי ההלוואה כפי שמופיעים בהסכם המצורף.
                     </span>
                   </label>
                 </motion.div>
               )}
             </AnimatePresence>
           </div>
        </div>

        {/* Sidebar Actions */}
        <div className="w-full lg:w-80 space-y-4">
           <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
             <h4 className="font-bold text-slate-800">פעולות לסיום</h4>
             
             <div className="space-y-2">
               <div className="flex justify-between text-sm">
                 <span className="text-slate-500">סטטוס מסמכים</span>
                 <span className={allDocsUploaded ? "text-green-600 font-bold" : "text-amber-600 font-bold"}>
                   {documents.filter(d => d.status === 'complete').length}/{documents.length}
                 </span>
               </div>
               <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                 <div 
                   className="bg-blue-600 h-full transition-all duration-500" 
                   style={{ width: `${(documents.filter(d => d.status === 'complete').length / documents.length) * 100}%` }} 
                 />
               </div>
             </div>

             <button
               onClick={() => allDocsUploaded ? setActiveTab('signature') : toast.error('נא להשלים מסמכים')}
               className={clsx(
                 "w-full py-3 rounded-xl font-medium transition-all flex items-center justify-center gap-2",
                 activeTab === 'documents' 
                   ? "bg-slate-900 text-white hover:bg-slate-800" 
                   : "bg-slate-100 text-slate-400 cursor-not-allowed"
               )}
               disabled={activeTab !== 'documents'}
             >
               המשך לחתימה
             </button>

             <button
               onClick={handleFinish}
               disabled={!isSigned || !allDocsUploaded || isSubmitting}
               className={clsx(
                 "w-full py-3 rounded-xl font-medium transition-all flex items-center justify-center gap-2 shadow-lg",
                 isSigned && allDocsUploaded
                   ? "bg-green-600 text-white hover:bg-green-700 shadow-green-600/20" 
                   : "bg-slate-200 text-slate-400 cursor-not-allowed"
               )}
             >
               {isSubmitting ? <Loader2 className="animate-spin" /> : 'סיום והגשת בקשה'}
             </button>
           </div>
           
           <button className="w-full py-3 rounded-xl border border-slate-200 text-slate-600 font-medium hover:bg-slate-50 flex items-center justify-center gap-2">
             <Download size={18} />
             הורד טיוטת הסכם
           </button>
        </div>
      </div>
    </div>
  );
};

// Simple Canvas Signature Component
const SignaturePad = ({ isSigned, setIsSigned }: { isSigned: boolean, setIsSigned: (v: boolean) => void }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#000';
    
    // Set proper size
    const rect = canvas.parentElement?.getBoundingClientRect();
    if (rect) {
      canvas.width = rect.width;
      canvas.height = 200;
    }
  }, []);

  const startDrawing = (e: any) => {
    setIsDrawing(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX || e.touches[0].clientX) - rect.left;
    const y = (e.clientY || e.touches[0].clientY) - rect.top;
    
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e: any) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX || e.touches[0].clientX) - rect.left;
    const y = (e.clientY || e.touches[0].clientY) - rect.top;
    
    ctx.lineTo(x, y);
    ctx.stroke();
    
    if (!isSigned) setIsSigned(true);
  };

  const endDrawing = () => {
    setIsDrawing(false);
  };

  const clear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setIsSigned(false);
  };

  return (
    <div className="relative border-2 border-dashed border-slate-300 rounded-lg bg-slate-50">
      <canvas
        ref={canvasRef}
        className="w-full h-[200px] touch-none cursor-crosshair"
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={endDrawing}
        onMouseLeave={endDrawing}
        onTouchStart={startDrawing}
        onTouchMove={draw}
        onTouchEnd={endDrawing}
      />
      {isSigned && (
        <button 
          onClick={clear}
          className="absolute top-2 left-2 p-2 bg-white rounded-md shadow-sm text-slate-500 hover:text-red-500 text-xs font-bold border border-slate-200"
        >
          נקה חתימה
        </button>
      )}
      {!isSigned && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20 text-4xl font-cursive text-slate-400 select-none">
          חתום כאן
        </div>
      )}
    </div>
  );
};
