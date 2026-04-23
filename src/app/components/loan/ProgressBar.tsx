import React from 'react';
import { useLoan, STEPS } from '@/app/context/LoanContext';
import { cn } from '@/lib/utils';
import { Check, FileText, User, DollarSign, File } from 'lucide-react';

export const ProgressBar = () => {
  const { activeStep, setActiveStep, getStepStatus } = useLoan();

  const handleStepClick = (stepId: number) => {
      const status = getStepStatus(stepId);

      // Allow backward navigation always
      if (stepId < activeStep) {
          setActiveStep(stepId);
          return;
      }

      // Allow forward only if previous step completed
      if (stepId === activeStep + 1 && getStepStatus(activeStep) === 'completed') {
          setActiveStep(stepId);
          return;
      }
  };

  const getStepIcon = (stepId: number) => {
    switch (stepId) {
      case 0: return FileText;
      case 1: return User;
      case 2: return DollarSign;
      case 3: return File;
      default: return FileText;
    }
  };

  return (
    <div className="flex items-start gap-3" dir="rtl">
      {STEPS.map((step, idx) => {
        const status = getStepStatus(step.id);
        const isActive = activeStep === step.id;
        const isCompleted = status === 'completed';
        const isLocked = status === 'locked';
        const Icon = getStepIcon(step.id);

        return (
          <div key={step.id} className="flex gap-3 items-start">
            {/* Step Button with Label */}
            <button
              onClick={() => handleStepClick(step.id)}
              disabled={isLocked}
              className={cn(
                "h-[38px] rounded-[12px] px-3 flex items-center justify-end transition-all flex-[227_0_0] min-w-0",
                isActive
                  ? "bg-[#f1f3f4]"
                  : "bg-transparent"
              )}
            >
              <span
                className={cn(
                  "text-[13px] text-right leading-[13px] tracking-[-0.0762px] whitespace-nowrap",
                  isActive
                    ? "text-[#1d1d1f] font-semibold"
                    : "text-[#c7c7cc] font-medium"
                )}
              >
                {step.label}
              </span>
            </button>

            {/* Icon and Connector Container */}
            <div className={cn("flex flex-col items-center shrink-0", idx < STEPS.length - 1 ? "h-[50px]" : "h-[28px]")}>
              <button
                onClick={() => handleStepClick(step.id)}
                disabled={isLocked}
                className={cn(
                  "w-7 h-7 rounded-full flex items-center justify-center transition-all shrink-0",
                  isActive
                    ? "bg-[#2457F5] shadow-[0px_0px_0px_0px_rgba(2,169,92,0.12)]"
                    : isCompleted
                    ? "bg-[#2457F5]"
                    : "bg-[#f5f5f7] border-2 border-[#e5e5ea]"
                )}
              >
                {isCompleted ? (
                  <Check size={13} className="text-white" />
                ) : (
                  <Icon
                    size={13}
                    className={cn(
                      isActive ? "text-white" : "text-[#c7c7cc]"
                    )}
                  />
                )}
              </button>

              {/* Connector Line (vertical, connecting to next step) */}
              {idx < STEPS.length - 1 && (
                <div className="flex-1 w-0.5 bg-[#e5e5ea] rounded-full pt-[5px]" />
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
