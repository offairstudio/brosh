import { useEffect, useRef } from 'react';
import { useLoan } from '@/app/context/LoanContext';
import { useDrafts } from '@/app/context/DraftsContext';

/**
 * Invisible component that auto-saves the current loan as a draft
 * every time meaningful data changes (debounced).
 */
export const AutoSaveDraft = () => {
  const { currentLoan, activeStep, highestStepReached } = useLoan();
  const { saveDraft } = useDrafts();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastSavedRef = useRef<string>('');

  useEffect(() => {
    // Don't save if there's no real ID yet
    if (!currentLoan.id || currentLoan.id === 'new') return;

    // Simple fingerprint to detect meaningful changes
    const fingerprint = JSON.stringify({
      id: currentLoan.id,
      firstName: currentLoan.firstName,
      lastName: currentLoan.lastName,
      customerId: currentLoan.customerId,
      customerPhone: currentLoan.customerPhone,
      amountRequested: currentLoan.amountRequested,
      status: currentLoan.status,
      vehicles: currentLoan.selectedVehicles.length,
      selectedVehicleId: currentLoan.selectedVehicleId,
      docs: currentLoan.documents.length,
      sigs: currentLoan.signatures.length,
      step: activeStep,
    });

    if (fingerprint === lastSavedRef.current) return;

    // Debounce: save after 1.5s of inactivity
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      saveDraft(currentLoan, highestStepReached);
      lastSavedRef.current = fingerprint;
    }, 1500);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [currentLoan, activeStep, highestStepReached, saveDraft]);

  return null;
};
