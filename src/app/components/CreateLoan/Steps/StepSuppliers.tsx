import React from 'react';
import { useStore } from '../../store';
import { Check, Info } from 'lucide-react';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';

export const StepSuppliers = () => {
  const { suppliers, toggleSupplier, setStep } = useStore();

  const activeSuppliersCount = suppliers.filter((s: any) => s.selected !== false).length; // defaulting to all selected initially logic-wise if undefined

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h3 className="text-xl font-bold text-slate-800">בחירת חברות מימון</h3>
        <p className="text-slate-500">בחר את החברות אליהן תרצה לשדר את הבקשה</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {suppliers.map((supplier) => {
          // Mock selection logic: in store we didn't add 'selected' prop properly, let's assume all are selected or handle it here.
          // For prototype, I'll just use a local state or assume store handles it. 
          // Re-reading store: toggleSupplier updates `selected`.
          const isSelected = (supplier as any).selected !== false; // Default true
          
          return (
            <motion.div
              key={supplier.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => toggleSupplier(supplier.id)}
              className={clsx(
                "cursor-pointer rounded-xl border-2 p-4 flex items-center justify-between transition-all",
                isSelected 
                  ? "border-blue-600 bg-blue-50 shadow-md" 
                  : "border-slate-200 bg-white hover:border-slate-300"
              )}
            >
              <div className="flex items-center gap-3">
                <div className={clsx(
                  "w-6 h-6 rounded-full border flex items-center justify-center transition-colors",
                  isSelected ? "bg-blue-600 border-blue-600 text-white" : "border-slate-300"
                )}>
                  {isSelected && <Check size={14} />}
                </div>
                <span className="font-bold text-slate-800">{supplier.name}</span>
              </div>
              
              {supplier.activeLoan && (
                <div className="group relative">
                  <span className="bg-amber-100 text-amber-700 text-xs px-2 py-1 rounded-full font-medium">
                    הלוואה פעילה
                  </span>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      <div className="flex justify-end mt-8">
        <button
          onClick={() => setStep(2)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-medium text-lg shadow-lg shadow-blue-600/20 transition-all"
        >
          המשך לפרטים ראשוניים
        </button>
      </div>
    </div>
  );
};
