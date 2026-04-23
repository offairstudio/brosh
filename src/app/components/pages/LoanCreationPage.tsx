import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { ManualFormView } from '../loan/ManualFormView';
import { AutoSaveDraft } from '../loan/AutoSaveDraft';
import { ExitLoanDialog } from '../loan/ExitLoanDialog';
import { LoanSummarySidebar } from '../loan/LoanSummarySidebar';
import { TitleProgressSidebar } from '../loan/TitleProgressSidebar';
import { useLoan, STEPS } from '@/app/context/LoanContext';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

export const LoanCreationPage = () => {
  const navigate = useNavigate();
  const [exitDialogOpen, setExitDialogOpen] = useState(false);
  const [showStickyHeader, setShowStickyHeader] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const { activeStep, filteredSteps, ensureLoanId } = useLoan();

  // Hide sidebars when on a transition step (e.g. transfer animation — step 5)
  const isOnTransitionStep = STEPS.find(s => s.id === activeStep)?.isTransition === true;

  // Ensure the loan has a real ID on mount so AutoSaveDraft can track it
  useEffect(() => {
    ensureLoanId();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    const handleScroll = () => {
      // Show sticky header when scrolled down more than 100px
      setShowStickyHeader(scrollContainer.scrollTop > 100);
    };

    scrollContainer.addEventListener('scroll', handleScroll);
    return () => scrollContainer.removeEventListener('scroll', handleScroll);
  }, []);

  const currentStepLabel = isOnTransitionStep
    ? 'בתהליך שליחה...'
    : filteredSteps.find(s => s.id === activeStep)?.label || '';

  return (
    <div className="h-screen flex bg-white font-sans text-[#1d1d1f] overflow-hidden" dir="rtl">
      {/* Auto-save draft on changes */}
      <AutoSaveDraft />

      {/* Exit Dialog */}
      <ExitLoanDialog open={exitDialogOpen} onOpenChange={setExitDialogOpen} />

      {/* Three-column Layout: Summary Sidebar | Main Content | Title & Progress Sidebar */}

      {/* Right Sidebar: Title and Progress Navigation — hidden on transition steps */}
      {!isOnTransitionStep && <TitleProgressSidebar />}

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden bg-white relative">
        {/* Sticky Header - appears when scrolling */}
        <div
          className={cn(
            "absolute top-0 left-0 right-0 bg-white border-b border-[#e5e5ea] z-10 transition-all duration-300",
            showStickyHeader ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
          )}
        >
          <div className="flex items-center justify-center h-[60px] px-6">
            <h2 className="text-[17px] font-semibold text-[#1d1d1f]">{currentStepLabel}</h2>
          </div>
        </div>

        {/* Scrollable Form Content */}
        <div ref={scrollContainerRef} className="flex-1 overflow-auto">
          <ManualFormView />
        </div>
      </main>

      {/* Left Sidebar: Summary — hidden on transition steps for full-width experience */}
      {!isOnTransitionStep && <LoanSummarySidebar />}
    </div>
  );
};