import React from 'react';
import { useStore } from '../../store';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  Edit3, 
  ChevronLeft, 
  ChevronRight, 
  Save, 
  Check, 
  AlertTriangle 
} from 'lucide-react';
import { StepSuppliers } from './Steps/StepSuppliers';
import { StepInitialDetails } from './Steps/StepInitialDetails';
import { StepResults } from './Steps/StepResults';
import { StepCompletion } from './Steps/StepCompletion';
import { StepVehicle } from './Steps/StepVehicle';
import { StepOffers } from './Steps/StepOffers';
import { StepDocuments } from './Steps/StepDocuments';
import { SmartAssistPanel } from './SmartAssistPanel';
import { clsx } from 'clsx';

const STEPS = [
  { id: 1, label: 'ספקים' },
  { id: 2, label: 'פרטים ראשוניים' },
  { id: 3, label: 'תוצאות' },
  { id: 4, label: 'השלמות' },
  { id: 5, label: 'רכב' },
  { id: 6, label: 'מסלול' },
  { id: 7, label: 'מסמכים' },
];

export const CreateLoanWizard = () => {
  const { activeStep, mode, setMode, isDraftSaved, saveDraft, setView } = useStore();

  const renderStep = () => {
    switch (activeStep) {
      case 1: return <StepSuppliers />;
      case 2: return <StepInitialDetails />;
      case 3: return <StepResults />;
      case 4: return <StepCompletion />;
      case 5: return <StepVehicle />;
      case 6: return <StepOffers />;
      case 7: return <StepDocuments />;
      default: return null;
    }
  };

  const isDataEntryStep = [2, 4, 5].includes(activeStep);

  return (
    <div className="flex flex-col h-full bg-slate-50 -m-4 md:-m-8">
      {/* Top Bar: Stepper & Mode Switch */}
      <div className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-20 shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={() => setView('dashboard')} className="text-slate-400 hover:text-slate-600">
            <ChevronRight />
          </button>
          <div className="flex flex-col">
            <h2 className="font-bold text-slate-800">הקמת הלוואה חדשה</h2>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span>טיוטה</span>
              {isDraftSaved ? (
                <span className="flex items-center gap-1 text-green-600"><Check size={10} /> נשמר</span>
              ) : (
                <span className="flex items-center gap-1 text-amber-600"><Edit3 size={10} /> שינויים לא נשמרו</span>
              )}
            </div>
          </div>
        </div>

        {/* Stepper */}
        <div className="hidden lg:flex items-center gap-1">
          {STEPS.map((step, idx) => {
             const isActive = step.id === activeStep;
             const isCompleted = step.id < activeStep;
             
             return (
               <div key={step.id} className="flex items-center">
                 <div className={clsx(
                   "flex items-center gap-2 px-3 py-1.5 rounded-full text-sm transition-colors",
                   isActive ? "bg-blue-600 text-white font-medium" : 
                   isCompleted ? "bg-green-50 text-green-700" : "text-slate-400"
                 )}>
                   <div className={clsx(
                     "w-5 h-5 rounded-full flex items-center justify-center text-xs",
                     isActive ? "bg-white text-blue-600" : 
                     isCompleted ? "bg-green-200 text-green-700" : "bg-slate-200 text-slate-500"
                   )}>
                     {isCompleted ? <Check size={12} /> : step.id}
                   </div>
                   <span>{step.label}</span>
                 </div>
                 {idx < STEPS.length - 1 && (
                   <div className={clsx("w-8 h-0.5 mx-1", isCompleted ? "bg-green-200" : "bg-slate-200")} />
                 )}
               </div>
             );
          })}
        </div>

        {/* Mode Switch / Toggle Assistant */}
        <div className="flex items-center gap-2">
           <button
             onClick={() => setMode(mode === 'smart' ? 'manual' : 'smart')}
             className={clsx(
               "px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all border",
               mode === 'smart' 
                 ? "bg-violet-600 text-white border-violet-600 shadow-md" 
                 : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
             )}
           >
             <Sparkles size={18} />
             <span>{mode === 'smart' ? 'סגור סיוע' : 'סיוע חכם'}</span>
           </button>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="flex-1 flex overflow-hidden relative">
        
        {/* Main Content Area */}
        <div className="flex-1 overflow-auto bg-slate-50 p-4 md:p-8">
           <div className="max-w-4xl mx-auto">
             <AnimatePresence mode="wait">
               <motion.div
                 key={activeStep}
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 exit={{ opacity: 0, y: -10 }}
                 transition={{ duration: 0.2 }}
               >
                 {renderStep()}
               </motion.div>
             </AnimatePresence>
           </div>
        </div>

        {/* Smart Assist Side Panel */}
        <AnimatePresence>
          {mode === 'smart' && (
            <motion.div
              initial={{ x: -384, opacity: 0 }} // 384px is w-96
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -384, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="w-96 bg-white border-r border-slate-200 shadow-xl z-10 flex flex-col shrink-0"
            >
              <SmartAssistPanel />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
