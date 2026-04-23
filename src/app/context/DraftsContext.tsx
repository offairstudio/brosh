import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { LoanApplication } from './LoanContext';
import { MOCK_LOANS } from '@/app/store';

// ─── Types ───
export interface DraftEntry {
  loan: LoanApplication;
  createdAt: Date;
  updatedAt: Date;
  stepReached: number;
}

interface DraftsContextType {
  drafts: DraftEntry[];
  allRequests: DraftEntry[]; // drafts + mock loans combined
  saveDraft: (loan: LoanApplication, stepReached?: number) => void;
  removeDraft: (loanId: string) => void;
  getDraft: (loanId: string) => DraftEntry | undefined;
}

const DraftsContext = createContext<DraftsContextType>({
  drafts: [],
  allRequests: [],
  saveDraft: () => {},
  removeDraft: () => {},
  getDraft: () => undefined,
});

export const useDrafts = () => useContext(DraftsContext);

// Convert MOCK_LOANS into DraftEntry format
const mockEntries: DraftEntry[] = MOCK_LOANS.map(loan => ({
  loan,
  createdAt: new Date(loan.lastUpdated.getTime() - 86400000), // 1 day before last update
  updatedAt: loan.lastUpdated,
  stepReached: (() => {
    if (loan.documents.length > 0 || loan.signatures.length > 0) return 4;
    if (loan.supplierResults.some(s => s.status === 'go')) return 3;
    if (loan.supplierResults.some(s => s.status !== 'idle')) return 2;
    if (loan.firstName && loan.customerId) return 1;
    if (loan.selectedVehicles.length > 0) return 1;
    return 0;
  })(),
}));

export function DraftsProvider({ children }: { children: ReactNode }) {
  const [drafts, setDrafts] = useState<DraftEntry[]>([]);

  const saveDraft = useCallback((loan: LoanApplication, stepReached: number = 0) => {
    if (!loan.id || loan.id === 'new') return;
    
    setDrafts(prev => {
      const existing = prev.findIndex(d => d.loan.id === loan.id);
      const entry: DraftEntry = {
        loan: { ...loan, lastUpdated: new Date() },
        createdAt: existing >= 0 ? prev[existing].createdAt : new Date(),
        updatedAt: new Date(),
        stepReached,
      };
      if (existing >= 0) {
        const updated = [...prev];
        updated[existing] = entry;
        return updated;
      }
      return [entry, ...prev];
    });
  }, []);

  const removeDraft = useCallback((loanId: string) => {
    setDrafts(prev => prev.filter(d => d.loan.id !== loanId));
  }, []);

  const getDraft = useCallback((loanId: string) => {
    return drafts.find(d => d.loan.id === loanId) || mockEntries.find(d => d.loan.id === loanId);
  }, [drafts]);

  // Combine: user drafts first, then mock loans (exclude duplicates)
  const allRequests = React.useMemo(() => {
    const draftIds = new Set(drafts.map(d => d.loan.id));
    const nonDuplicateMocks = mockEntries.filter(m => !draftIds.has(m.loan.id));
    return [...drafts, ...nonDuplicateMocks].sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
  }, [drafts]);

  return (
    <DraftsContext.Provider value={{ drafts, allRequests, saveDraft, removeDraft, getDraft }}>
      {children}
    </DraftsContext.Provider>
  );
}
