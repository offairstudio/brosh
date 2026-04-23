import React from 'react';
import { useLoan, STEPS } from '@/app/context/LoanContext';
import { cn } from '@/lib/utils';
import { FileText, User, DollarSign, File, Check, Car, Send } from 'lucide-react';

export const TitleProgressSidebar = () => {
  const { currentLoan, activeStep, setActiveStep, getStepStatus, highestStepReached, filteredSteps } = useLoan();

  // True when the active step is a transition step (e.g. the transfer animation)
  const isOnTransitionStep = STEPS.find(s => s.id === activeStep)?.isTransition === true;

  const handleStepClick = (stepId: number) => {
    // Block all navigation while on a transition step
    if (isOnTransitionStep) return;

    const status = getStepStatus(stepId);

    // Allow navigation to any step that has been reached or is currently accessible
    if (stepId <= highestStepReached || status !== 'locked') {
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
      case 0: return Car;
      case 1: return FileText;
      case 2: return User;
      case 3: return DollarSign;
      case 4: return File;
      default: return FileText;
    }
  };

  const getStatusBadge = () => {
    const config: Record<string, { bg: string; text: string; label: string; dot: string }> = {
      draft:            { bg: 'bg-[#f5f5f7]',     text: 'text-[#86868b]',     dot: 'bg-[#c7c7cc]',    label: 'טיוטה' },
      submitted_first:  { bg: 'bg-[#eff6ff]',     text: 'text-[#2457F5]',     dot: 'bg-[#2457F5]',    label: 'בבדיקה ראשונית' },
      approved_initial: { bg: 'bg-[#DDF4E6]',     text: 'text-[#24A35A]',     dot: 'bg-[#24A35A]',    label: 'מאושר עקרונית' },
      submitted_final:  { bg: 'bg-purple-50',      text: 'text-purple-700',    dot: 'bg-purple-500',   label: 'נשלח לחתימות' },
      funded:           { bg: 'bg-[#DDF4E6]',     text: 'text-[#24A35A]',     dot: 'bg-[#24A35A]',    label: 'הועבר כסף' },
      rejected:         { bg: 'bg-[#FDE2E2]',     text: 'text-[#E34A4A]',     dot: 'bg-[#E34A4A]',    label: 'נדחה' },
    };
    const c = config[currentLoan?.status || 'draft'] || config.draft;
    return (
      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium ${c.bg} ${c.text}`}>
        <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
        {c.label}
      </span>
    );
  };

  return (
    <aside className="w-[241px] shrink-0 bg-white h-full flex flex-col overflow-hidden" dir="rtl">
      {/* Header with Title and Status Badge */}
      <div className="px-6 py-5">
        <div className="flex gap-2.5 items-center justify-center">
          <p className="text-[20px] leading-[24px] font-bold text-[#2c2c2c] whitespace-nowrap">
            {currentLoan.entityType === 'company' ? 'בקשת חברה' : 'בקשה חדשה'}
          </p>
          {getStatusBadge()}
        </div>
      </div>

      {/* Progress Steps */}
      <div className="flex-1 px-4 pt-4 overflow-auto">
        <div className="flex flex-col">
          {filteredSteps.map((step, idx) => {
            const status = getStepStatus(step.id);
            // On a transition step, show step 4 as "in progress" so the sidebar remains meaningful
            const isActive = isOnTransitionStep
              ? step.id === 4
              : activeStep === step.id;
            const isCompleted = isOnTransitionStep
              ? step.id < 4
              : status === 'completed';
            const isLocked = !isOnTransitionStep && status === 'locked';
            const Icon = getStepIcon(step.id);
            const isLastStep = idx === filteredSteps.length - 1;

            return (
              <div
                key={step.id}
                className={cn(
                  "flex gap-3 items-start",
                  isActive ? "h-[50px]" : isLastStep ? "" : "h-[45px]"
                )}
              >
                {/* Icon Circle and Connector */}
                <div className="flex flex-col items-center shrink-0 h-full">
                  <button
                    onClick={() => handleStepClick(step.id)}
                    disabled={isLocked || isOnTransitionStep}
                    className={cn(
                      "w-7 h-7 rounded-full flex items-center justify-center transition-all shrink-0",
                      isActive
                        ? "bg-[#2457F5] shadow-[0px_0px_0px_4px_rgba(36,87,245,0.12)]"
                        : isCompleted
                        ? "bg-[#24A35A]"
                        : "bg-[#f5f5f7] border-2 border-[#e5e5ea]",
                      !isLocked && !isActive && !isOnTransitionStep && "cursor-pointer hover:border-[#2457F5]/30",
                      isOnTransitionStep && "cursor-default"
                    )}
                  >
                    {isCompleted ? (
                      <Check size={13} className="text-white" />
                    ) : isActive && isOnTransitionStep ? (
                      <Send size={11} className="text-white" />
                    ) : (
                      <Icon
                        size={13}
                        className={cn(
                          isActive ? "text-white" : !isLocked ? "text-[#48484a]" : "text-[#c7c7cc]"
                        )}
                      />
                    )}
                  </button>

                  {/* Vertical Connector */}
                  {!isLastStep && (
                    <div className="flex-1 w-0.5 bg-[#e5e5ea] rounded-full pt-[5px]" />
                  )}
                </div>

                {/* Label Button */}
                <button
                  onClick={() => handleStepClick(step.id)}
                  disabled={isLocked || isOnTransitionStep}
                  className={cn(
                    "flex-[227_0_0] min-w-0 rounded-[12px] px-3 flex items-center justify-start transition-all",
                    isActive ? "bg-[#f1f3f4] h-[38px]" : "py-[7px]",
                    !isLocked && !isActive && !isOnTransitionStep && "hover:bg-[#f5f5f7] cursor-pointer",
                    isOnTransitionStep && "cursor-default"
                  )}
                >
                  <span
                    className={cn(
                      "text-[13px] text-right leading-[13px] tracking-[-0.0762px] whitespace-nowrap",
                      isActive || !isLocked
                        ? "text-[#1d1d1f]"
                        : "text-[#8e8e93]",
                      isActive ? "font-semibold" : "font-medium"
                    )}
                  >
                    {isOnTransitionStep && step.id === 4 ? 'בתהליך שליחה...' : step.label}
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Transition state indicator */}
        {isOnTransitionStep && (
          <div className="mt-4 mx-1 px-3 py-2.5 bg-[#eff6ff] rounded-xl border border-[#2457F5]/15">
            <p className="text-[11px] text-[#2457F5] font-medium leading-relaxed">
              הבקשה מועברת לגוף המממן. ניווט בין שלבים אינו זמין כרגע.
            </p>
          </div>
        )}
      </div>
    </aside>
  );
};