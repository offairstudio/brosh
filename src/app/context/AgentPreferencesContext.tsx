import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';

// --- Master Supplier List ---
export interface SupplierDefinition {
  id: string;
  name: string;
  icon?: string; // emoji or short code
  color: string; // brand text/accent color
  bgColor: string; // light brand background
  gradient: string; // brand gradient for logo badge
}

export const ALL_SUPPLIERS: SupplierDefinition[] = [
  { id: 'mimun_yashir', name: 'מימון ישיר', icon: 'MY', color: '#0066CC', bgColor: '#E6F0FA', gradient: 'linear-gradient(135deg, #0066CC, #0088FF)' },
  { id: 'family', name: 'פמלי', icon: 'FM', color: '#00875A', bgColor: '#E3F5EE', gradient: 'linear-gradient(135deg, #00875A, #00A86B)' },
  { id: 'clal', name: 'כלל ביטוח', icon: 'CL', color: '#CC0033', bgColor: '#FAE6EB', gradient: 'linear-gradient(135deg, #CC0033, #E8365A)' },
  { id: 'max', name: 'Max', icon: 'MX', color: '#E85D00', bgColor: '#FFF0E6', gradient: 'linear-gradient(135deg, #E85D00, #FF8533)' },
  { id: 'harel', name: 'הראל', icon: 'HR', color: '#003399', bgColor: '#E6EBF5', gradient: 'linear-gradient(135deg, #003399, #0055CC)' },
  { id: 'migdal', name: 'מגדל', icon: 'MG', color: '#B8860B', bgColor: '#F5EFD6', gradient: 'linear-gradient(135deg, #B8860B, #D4A017)' },
  { id: 'menora', name: 'מנורה', icon: 'MN', color: '#7B2D8E', bgColor: '#F0E6F5', gradient: 'linear-gradient(135deg, #7B2D8E, #9B4DCA)' },
  { id: 'phoenix', name: 'פניקס', icon: 'PH', color: '#D13912', bgColor: '#FAEAE6', gradient: 'linear-gradient(135deg, #D13912, #E8591E)' },
];

// Gap / Completion loan suppliers — banks & general-purpose lenders (separate from vehicle-financing suppliers)
export const GAP_LOAN_SUPPLIERS: SupplierDefinition[] = [
  { id: 'leumi', name: 'בנק לאומי', icon: 'LM', color: '#003B7A', bgColor: '#E6EDF5', gradient: 'linear-gradient(135deg, #003B7A, #0055B8)' },
  { id: 'hapoalim', name: 'בנק הפועלים', icon: 'HP', color: '#CC0000', bgColor: '#FAE6E6', gradient: 'linear-gradient(135deg, #CC0000, #E63333)' },
  { id: 'discount', name: 'בנק דיסקונט', icon: 'DS', color: '#E87600', bgColor: '#FFF3E6', gradient: 'linear-gradient(135deg, #E87600, #FFA033)' },
  { id: 'mizrahi', name: 'מזרחי טפחות', icon: 'MZ', color: '#005C3A', bgColor: '#E6F2ED', gradient: 'linear-gradient(135deg, #005C3A, #008055)' },
  { id: 'one_zero', name: 'One Zero', icon: 'OZ', color: '#1A1A2E', bgColor: '#ECECF0', gradient: 'linear-gradient(135deg, #1A1A2E, #3A3A5E)' },
  { id: 'isracard', name: 'ישראכרט', icon: 'IC', color: '#0052CC', bgColor: '#E6EEFA', gradient: 'linear-gradient(135deg, #0052CC, #3385FF)' },
  { id: 'cal', name: 'כאל', icon: 'CL', color: '#6B21A8', bgColor: '#F0E6F5', gradient: 'linear-gradient(135deg, #6B21A8, #7C3AED)' },
  { id: 'max_personal', name: 'Max הלוואות', icon: 'MX', color: '#E85D00', bgColor: '#FFF0E6', gradient: 'linear-gradient(135deg, #E85D00, #FF8533)' },
];

// --- Types ---
export type BroadcastMode = 'parallel' | 'sequential';
export type VisibilityMode = 'show_customer' | 'agent_only';
export type FinancingRequestMode = 'basic' | 'advanced' | 'constraints';

export interface AgentPreferences {
  visibilityMode: VisibilityMode;
  activeSupplierIds: string[]; // IDs of suppliers that are "active" for this agent
  broadcastMode: BroadcastMode;
  priorityOrder: string[]; // ordered IDs for sequential mode
  stopAfterFirstApproval: boolean;
  financingRequestMode: FinancingRequestMode;
  // Gap loan suppliers
  gapLoanSupplierIds: string[];
  gapLoanPriorityOrder: string[];
  gapLoanBroadcastMode: BroadcastMode;
  gapLoanStopAfterFirst: boolean;
}

interface AgentPreferencesContextType {
  preferences: AgentPreferences;
  updatePreferences: (updates: Partial<AgentPreferences>) => void;
  toggleSupplierActive: (supplierId: string) => void;
  reorderPriority: (fromIndex: number, toIndex: number) => void;
  getActiveSuppliers: () => SupplierDefinition[];
  getOrderedActiveSuppliers: () => SupplierDefinition[];
  toggleGapSupplierActive: (supplierId: string) => void;
  reorderGapPriority: (fromIndex: number, toIndex: number) => void;
  getActiveGapSuppliers: () => SupplierDefinition[];
  getOrderedGapSuppliers: () => SupplierDefinition[];
  isSaved: boolean;
  savePreferences: () => void;
}

const defaultPreferences: AgentPreferences = {
  visibilityMode: 'show_customer',
  activeSupplierIds: ALL_SUPPLIERS.map(s => s.id), // All active by default
  broadcastMode: 'parallel',
  priorityOrder: ALL_SUPPLIERS.map(s => s.id),
  stopAfterFirstApproval: true,
  financingRequestMode: 'basic',
  gapLoanSupplierIds: GAP_LOAN_SUPPLIERS.slice(0, 4).map(s => s.id), // First 4 gap suppliers active by default
  gapLoanPriorityOrder: GAP_LOAN_SUPPLIERS.map(s => s.id),
  gapLoanBroadcastMode: 'parallel',
  gapLoanStopAfterFirst: true,
};

const AgentPreferencesContext = createContext<AgentPreferencesContextType>({
  preferences: defaultPreferences,
  updatePreferences: () => {},
  toggleSupplierActive: () => {},
  reorderPriority: () => {},
  getActiveSuppliers: () => [],
  getOrderedActiveSuppliers: () => [],
  toggleGapSupplierActive: () => {},
  reorderGapPriority: () => {},
  getActiveGapSuppliers: () => [],
  getOrderedGapSuppliers: () => [],
  isSaved: true,
  savePreferences: () => {},
});

export const useAgentPreferences = () => useContext(AgentPreferencesContext);

export const AgentPreferencesProvider = ({ children }: { children: ReactNode }) => {
  const [preferences, setPreferences] = useState<AgentPreferences>(defaultPreferences);
  const [isSaved, setIsSaved] = useState(true);

  const updatePreferences = useCallback((updates: Partial<AgentPreferences>) => {
    setPreferences(prev => ({ ...prev, ...updates }));
    setIsSaved(false);
  }, []);

  const toggleSupplierActive = useCallback((supplierId: string) => {
    setPreferences(prev => {
      const isActive = prev.activeSupplierIds.includes(supplierId);
      const newActiveIds = isActive
        ? prev.activeSupplierIds.filter(id => id !== supplierId)
        : [...prev.activeSupplierIds, supplierId];
      return { ...prev, activeSupplierIds: newActiveIds };
    });
    setIsSaved(false);
  }, []);

  const reorderPriority = useCallback((fromIndex: number, toIndex: number) => {
    setPreferences(prev => {
      const newOrder = [...prev.priorityOrder];
      const [moved] = newOrder.splice(fromIndex, 1);
      newOrder.splice(toIndex, 0, moved);
      return { ...prev, priorityOrder: newOrder };
    });
    setIsSaved(false);
  }, []);

  const toggleGapSupplierActive = useCallback((supplierId: string) => {
    setPreferences(prev => {
      const isActive = prev.gapLoanSupplierIds.includes(supplierId);
      const newIds = isActive
        ? prev.gapLoanSupplierIds.filter(id => id !== supplierId)
        : [...prev.gapLoanSupplierIds, supplierId];
      return { ...prev, gapLoanSupplierIds: newIds };
    });
    setIsSaved(false);
  }, []);

  const reorderGapPriority = useCallback((fromIndex: number, toIndex: number) => {
    setPreferences(prev => {
      const newOrder = [...prev.gapLoanPriorityOrder];
      const [moved] = newOrder.splice(fromIndex, 1);
      newOrder.splice(toIndex, 0, moved);
      return { ...prev, gapLoanPriorityOrder: newOrder };
    });
    setIsSaved(false);
  }, []);

  const getActiveSuppliers = useCallback((): SupplierDefinition[] => {
    return ALL_SUPPLIERS.filter(s => preferences.activeSupplierIds.includes(s.id));
  }, [preferences.activeSupplierIds]);

  const getOrderedActiveSuppliers = useCallback((): SupplierDefinition[] => {
    const activeSet = new Set(preferences.activeSupplierIds);
    return preferences.priorityOrder
      .filter(id => activeSet.has(id))
      .map(id => ALL_SUPPLIERS.find(s => s.id === id)!)
      .filter(Boolean);
  }, [preferences.activeSupplierIds, preferences.priorityOrder]);

  const getActiveGapSuppliers = useCallback((): SupplierDefinition[] => {
    return GAP_LOAN_SUPPLIERS.filter(s => preferences.gapLoanSupplierIds.includes(s.id));
  }, [preferences.gapLoanSupplierIds]);

  const getOrderedGapSuppliers = useCallback((): SupplierDefinition[] => {
    const activeSet = new Set(preferences.gapLoanSupplierIds);
    return preferences.gapLoanPriorityOrder
      .filter(id => activeSet.has(id))
      .map(id => GAP_LOAN_SUPPLIERS.find(s => s.id === id)!)
      .filter(Boolean);
  }, [preferences.gapLoanSupplierIds, preferences.gapLoanPriorityOrder]);

  const savePreferences = useCallback(() => {
    setIsSaved(true);
  }, []);

  return (
    <AgentPreferencesContext.Provider value={{
      preferences,
      updatePreferences,
      toggleSupplierActive,
      reorderPriority,
      getActiveSuppliers,
      getOrderedActiveSuppliers,
      toggleGapSupplierActive,
      reorderGapPriority,
      getActiveGapSuppliers,
      getOrderedGapSuppliers,
      isSaved,
      savePreferences,
    }}>
      {children}
    </AgentPreferencesContext.Provider>
  );
};