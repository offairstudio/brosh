import React, { useState } from 'react';
import { useStore } from '../../../store';
import { motion } from 'framer-motion';
import { Check, ChevronRight, Calculator, Calendar, Percent, CreditCard } from 'lucide-react';
import { clsx } from 'clsx';

export const StepOffers = () => {
  const { suppliers, loanData, updateLoanData, setStep } = useStore();
  
  // Filter only approved suppliers with offers
  const offers = suppliers.filter(s => s.status === 'approved' && s.offer);
  
  const [selectedId, setSelectedId] = useState<string>(loanData.selectedOfferId || '');

  const handleSelect = (id: string) => {
    setSelectedId(id);
    updateLoanData({ selectedOfferId: id });
  };

  const handleNext = () => {
    if (selectedId) {
      setStep(7); // Go to Documents/Signature
    }
  };

  if (offers.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="bg-slate-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
          <Calculator className="text-slate-400" size={32} />
        </div>
        <h3 className="text-lg font-bold text-slate-700">לא נמצאו הצעות מאושרות</h3>
        <p className="text-slate-500 mb-6">אנא חזור לשלב התוצאות ובדוק את הסטטוס מול הספקים</p>
        <button 
          onClick={() => setStep(3)}
          className="text-blue-600 font-medium hover:underline"
        >
          חזור לתוצאות
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="mb-4">
        <h3 className="text-xl font-bold text-slate-800">בחירת מסלול מימון</h3>
        <p className="text-slate-500">בחר את ההצעה המתאימה ביותר עבור הלקוח</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {offers.map((supplier) => {
          const isSelected = selectedId === supplier.id;
          const offer = supplier.offer!;
          
          return (
            <motion.div
              key={supplier.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              onClick={() => handleSelect(supplier.id)}
              className={clsx(
                "cursor-pointer rounded-2xl border-2 transition-all duration-200 relative overflow-hidden flex flex-col",
                isSelected 
                  ? "border-blue-600 bg-blue-50/30 shadow-xl shadow-blue-100 ring-2 ring-blue-600/20" 
                  : "border-slate-200 bg-white hover:border-blue-300 hover:shadow-md"
              )}
            >
              {isSelected && (
                <div className="absolute top-0 left-0 bg-blue-600 text-white px-3 py-1 rounded-br-xl text-xs font-bold flex items-center gap-1">
                  <Check size={12} /> נבחר
                </div>
              )}
              
              <div className="p-6 flex-1">
                <div className="flex justify-between items-start mb-6">
                  <h4 className="font-bold text-lg text-slate-800">{supplier.name}</h4>
                  <div className="text-xs font-medium px-2 py-1 bg-slate-100 rounded-md text-slate-600">
                    מסלול קבוע
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-slate-500 text-sm">
                      <CreditCard size={16} />
                      <span>החזר חודשי</span>
                    </div>
                    <div className="font-bold text-xl text-slate-900">
                      ₪{offer.monthlyPayment.toLocaleString()}
                    </div>
                  </div>
                  
                  <div className="w-full h-px bg-slate-100" />
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-slate-500 text-sm">
                      <Percent size={16} />
                      <span>ריבית שנתית</span>
                    </div>
                    <div className="font-bold text-slate-900">
                      {offer.interestRate}%
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-slate-500 text-sm">
                      <Calendar size={16} />
                      <span>תקופה</span>
                    </div>
                    <div className="font-bold text-slate-900">
                      {offer.months} חודשים
                    </div>
                  </div>
                </div>
                
                {/* Mock Progress Bar for visual flair */}
                <div className="mt-6">
                   <div className="flex justify-between text-xs text-slate-400 mb-1">
                     <span>מימון</span>
                     <span>{Math.round((offer.monthlyPayment * offer.months) / (loanData.vehicle?.price || 1) * 100)}% מערך הרכב</span>
                   </div>
                   <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                     <div 
                        className="bg-blue-500 h-full rounded-full" 
                        style={{ width: `${Math.min(100, Math.round((offer.monthlyPayment * offer.months) / (loanData.vehicle?.price || 1) * 100))}%` }} 
                     />
                   </div>
                </div>
              </div>
              
              <div className={clsx(
                "px-6 py-4 text-center text-sm font-medium transition-colors border-t",
                isSelected ? "bg-blue-600 text-white border-blue-600" : "bg-slate-50 text-slate-500 border-slate-100 group-hover:bg-blue-50 group-hover:text-blue-600"
              )}>
                {isSelected ? 'נבחרה הצעה זו' : 'בחר בהצעה זו'}
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="flex justify-end pt-8">
        <button
          onClick={handleNext}
          disabled={!selectedId}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white px-8 py-3 rounded-xl font-medium text-lg shadow-lg shadow-blue-600/20 transition-all flex items-center gap-2"
        >
          <span>המשך לחתימות</span>
          <ChevronRight size={20} className="rotate-180" />
        </button>
      </div>
    </div>
  );
};
