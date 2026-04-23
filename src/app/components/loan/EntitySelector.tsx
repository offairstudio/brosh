import React from 'react';
import { useLoan } from '@/app/context/LoanContext';
import { cn } from '@/lib/utils';
import { User, Building2, Check } from 'lucide-react';
import { motion } from 'motion/react';

/**
 * EntitySelector - בורר בין אדם פרטי לחברה
 * מופיע בראש מסך "פרטים בסיסיים"
 */
export const EntitySelector = () => {
  const { currentLoan, updateLoanField } = useLoan();
  const entityType = currentLoan.entityType || 'private';

  const handleSelect = (type: 'private' | 'company') => {
    updateLoanField('entityType', type);
  };

  const options = [
    {
      value: 'private' as const,
      label: 'אדם פרטי',
      description: 'בקשת מימון עבור לקוח פרטי',
      icon: User,
    },
    {
      value: 'company' as const,
      label: 'חברה',
      description: 'בקשת מימון עבור תאגיד',
      icon: Building2,
    },
  ];

  return (
    <div className="bg-white border border-[#d2d2d7]/30 rounded-2xl overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.03)] p-6">
      <div className="mb-5">
        <h3 className="font-semibold text-[16px] text-[#1d1d1f] tracking-tight mb-1">סוג הבקשה</h3>
        <p className="text-[13px] text-[#86868b]">בחר אם הבקשה עבור אדם פרטי או חברה</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {options.map((option) => {
          const Icon = option.icon;
          const isSelected = entityType === option.value;

          return (
            <motion.button
              key={option.value}
              onClick={() => handleSelect(option.value)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={cn(
                "relative p-5 rounded-xl border-2 transition-all text-right",
                "hover:shadow-md",
                isSelected
                  ? "border-#2457F5 bg-gradient-to-br from-#eff6ff to-blue-50 shadow-sm"
                  : "border-[#d2d2d7] bg-white hover:border-stone-400"
              )}
            >
              {/* Selection Indicator */}
              <div className="absolute top-4 left-4">
                <div
                  className={cn(
                    "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all",
                    isSelected
                      ? "border-#2457F5 bg-#2457F5"
                      : "border-[#d2d2d7] bg-white"
                  )}
                >
                  {isSelected && <Check size={14} className="text-white" strokeWidth={3} />}
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col items-start gap-3 pr-2">
                <div
                  className={cn(
                    "w-12 h-12 rounded-full flex items-center justify-center transition-colors",
                    isSelected
                      ? "bg-#2457F5 text-white"
                      : "bg-[#f5f5f7] text-[#86868b]"
                  )}
                >
                  <Icon size={22} strokeWidth={2} />
                </div>

                <div>
                  <h4
                    className={cn(
                      "text-[17px] font-semibold mb-1 transition-colors",
                      isSelected ? "text-#2457F5" : "text-[#1d1d1f]"
                    )}
                  >
                    {option.label}
                  </h4>
                  <p
                    className={cn(
                      "text-[13px] transition-colors",
                      isSelected ? "text-#0f44d9" : "text-[#86868b]"
                    )}
                  >
                    {option.description}
                  </p>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};
