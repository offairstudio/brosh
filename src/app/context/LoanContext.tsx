import React, { createContext, useContext, useState, ReactNode } from 'react';
import { toast } from 'sonner';
import { Sparkles, CheckCircle2 } from 'lucide-react';

// --- Types ---
export type LoanStatus = 'draft' | 'submitted_first' | 'approved_initial' | 'submitted_final' | 'signed' | 'funded' | 'rejected';
export type SupplierStatus = 'idle' | 'loading' | 'go' | 'no_go' | 'referral' | 'active_loan' | 'error' | 'queued' | 'stopped';
export type StepStatus = 'not_started' | 'in_progress' | 'completed' | 'locked' | 'attention';
export type FieldLevel = 'A' | 'B' | 'C';
export type FieldState = 'empty' | 'auto-filled' | 'manual' | 'locked' | 'locked-warning';

export type RouteType = 'fixed' | 'variable' | 'prime_linked' | 'structured';

export interface SupplierRoute {
  routeId: string;
  routeName: string;
  routeType: RouteType;
  interestRate: number;
  months: number;
  monthlyPayment: number;
  balloonPct?: number;
  minAmount?: number;
  maxAmount?: number;
  minMonths?: number;
  maxMonths?: number;
  minRate?: number;
  maxRate?: number;
  maxBalloonPct?: number;
  totalCost?: number;
  notes?: string;
}

export interface SupplierResult {
  id: string;
  name: string;
  status: SupplierStatus;
  notes?: string;
  hasActiveLoan?: boolean;
  lastUpdated?: Date;
  approvedAmount?: number; // Amount approved by this supplier (may be less than requested)
  offer?: {
    monthlyPayment: number;
    interestRate: number;
    months: number;
  };
  routes?: SupplierRoute[];
}

export type DocumentType = 'id_card' | 'vehicle_license' | 'driving_license' | 'payslip' | 'bank_statement' | 'other';
export type DocumentStatus = 'pending' | 'scanning' | 'analyzing' | 'complete' | 'error';
export type DocumentPriority = 1 | 2 | 3;

export interface LoanDocument {
  id: string;
  type: DocumentType;
  name: string;
  status: DocumentStatus;
  priority: DocumentPriority;
  uploadedAt: Date;
  isAiUploaded: boolean;
  extractedFields: string[];
}

export interface Signature {
    id: string;
    signerName: string;
    timestamp: Date;
    dataUrl: string;
}

export type DispatchMode = 'manual' | 'auto' | 'semi_auto';
export type VisibilityMode = 'agent_only' | 'show_customer';

export interface AgentSettings {
  dispatchMode: DispatchMode;
  visibilityMode: VisibilityMode;
  priorityList: string[]; // Ordered IDs of suppliers
}

export type VehicleStatus = 'evaluating' | 'selected' | 'not_relevant';

export interface Vehicle {
  id: string;
  brand: string;
  model: string;
  variant?: string; // תת-דגם / רמת גימור
  year: number;
  engineSize?: string; // נפח מנוע
  gearType?: string; // סוג גיר
  plate: string;
  chassisNum?: string; // מספר שילדה
  price: number; // מחירון לוי יצחק
  image: string;
  status: VehicleStatus;
  
  condition: 'new' | 'used' | 'new_no_plate';
  registrationMonth?: number; // חודש עליה לכביש
  mileage?: number;
  vehicleType: string; // סוג כלי רכב (פרטי)
  prevOwnership: string; // בעלות קודמת
  prevOwnersCount: number;
  
  identificationMethod?: 'plate' | 'levi_itzhak' | 'transport_ministry' | 'manual';
}

// Removed separate interfaces - fields moved directly to LoanApplication

export interface LoanApplication {
  id: string;

  // --- Entity Type (Level A) ---
  entityType: 'private' | 'company';
  isPledged: boolean;

  // --- Phase 1: Core Eligibility (Level A) ---
  customerId: string;
  customerName: string;
  firstName: string;
  lastName: string;
  customerPhone: string;
  amountRequested: number;
  loanTermMonths?: number; // 12-100
  balloonPercentage?: number; // 0-100%
  calculatedMonthlyPayment?: number;
  approvedAmount?: number; // Amount approved by lender
  gapAmount?: number; // Gap between vehicle price and approved amount
  hasGapLoan?: boolean;
  gapLoanTerm?: number;
  gapLoanId?: string; // Link to secondary loan for gap financing
  gapLoanStatus?: 'none' | 'pending' | 'dispatched' | 'approved' | 'rejected';
  gapLoanRequestedAmount?: number;
  gapLoanMaxMonthly?: number;
  gapLoanMonthlyPayment?: number;
  gapLoanSupplierResults?: SupplierResult[];

  // --- Company Details (when entityType = company) ---
  // Basic Company Info
  companyName?: string;
  companyId?: string; // ח.פ
  companyType?: string;
  incorporationDate?: string;
  companyEmail?: string;
  companyPhone?: string;
  companyAddress?: string;
  companyCity?: string;
  // Additional Company Info
  signatoryName?: string;
  signatoryId?: string;
  signatoryTitle?: string;
  signatoryPhone?: string;
  companyRevenue?: number;
  numberOfEmployees?: number;
  businessActivity?: string;
  businessActivityOther?: string;
  yearsInBusiness?: number;

  // --- Guarantor Info ---
  isGuarantorSelf?: boolean;
  guarantorName?: string;
  guarantorId?: string;
  guarantorPhone?: string;
  isSignatoryAndOwner10Plus?: boolean;
  isOwner?: boolean;

  companyBankName?: string;
  companyBankBranch?: string;
  companyBankAccountNum?: string;

  // --- Financing Request Module ---
  estimatedInterestRate?: number; // agent-controlled estimated rate
  anchorType?: 'downPayment' | 'monthlyPayment' | 'term'; // Mode 2 anchor
  financingIntentMode?: 'by_downpayment' | 'by_monthly' | 'by_term' | 'by_constraints' | 'advanced';
  desiredMonthlyPayment?: number; // Mode 2: desired monthly payment
  financingPercent?: number; // % מימון
  // Mode 3: Constraint fields
  constraintDownPaymentMode?: 'exact' | 'range';
  constraintDownPaymentExact?: number;
  constraintDownPaymentMin?: number;
  constraintDownPaymentMax?: number;
  constraintMaxMonthlyPayment?: number;
  constraintTermMode?: 'exact' | 'range';
  constraintTermExact?: number;
  constraintTermMin?: number;
  constraintTermMax?: number;
  constraintBalloon?: 'no' | 'allowed' | 'required';
  balloonMode?: 'no' | 'allowed' | 'required'; // unified balloon mode
  financingBroadcasted?: boolean; // has this request been broadcast
  
  // --- Phase 3: Completion (Level B) ---
  
  // Personal
  birthDate?: string;
  idIssueDate?: string;
  gender?: string;
  email?: string;
  maritalStatus: string;
  childrenCount?: number;
  
  // Spouse (if married)
  spouseName?: string;
  spouseId?: string;
  spousePhone?: string;
  spouseIncome?: number;
  spouseBirthCountry?: string;

  // Beneficiary
  isBeneficiarySelf: boolean;
  beneficiaryFirstName?: string;
  beneficiaryLastName?: string;
  beneficiaryBirthDate?: string;
  beneficiaryId?: string;
  beneficiaryGender?: string;
  beneficiaryRelation?: string;

  // Address
  city?: string;
  street?: string;
  houseNum?: string;
  entrance?: string;
  aptNum?: string;
  postalCode?: string;
  yearsAtAddress?: number;
  isHomeOwner?: boolean;
  rentPayment?: number;
  mortgageAmount?: number;
  hasMortgage?: boolean;
  
  // Financial History
  amlAccountRejections?: boolean;
  priorCreditRefusal?: boolean;
  amlRefusal?: boolean;
  repaymentSource?: string;
  
  // Employment & Personal
  education?: string;
  occupationField?: string;
  occupationOtherDescription?: string;
  householdIncome?: number;
  repaymentDay?: number;
  additionalIncomeNet?: number;
  collateralSwap?: boolean;
  dealerCreditSwap?: boolean;
  employmentType: string;
  employerName?: string;
  employerPhone?: string;
  jobTitle?: string;
  workSeniorityMonths?: number;
  monthlyIncome: string;
  monthlyIncomeGross?: string;
  
  // Bank Details
  bankName?: string;
  bankBranch?: string;
  bankAccountNum?: string;
  isAccountRestricted?: boolean;

  // Financial Profile
  creditCards?: string[];
  creditCardNum?: string;
  creditCardExpiry?: string;
  isCardEmbossed?: boolean;
  totalCreditLimit?: number;
  monthlyCreditCardUsage?: number;
  hasCheques?: boolean;
  bouncedChequesLast3Months?: boolean;
  hasForeignAccounts?: boolean;
  otherLoansMonthlyPayment?: number;
  
  // Regulatory / Consents
  creditConsentValidity?: 'end_of_deal' | 'custom_date';
  creditConsentCustomDate?: string;
  creditConsentRecordedDate?: string;
  openingFeeNoticeViewed?: boolean;
  
  // Regulatory / Compliance (Client Questions)
  isForeignResident?: boolean;
  isNonUsPerson?: boolean; 
  taxResidency?: 'israel_only' | 'israel_and_other';
  hasCriminalProceedings?: boolean;
  isPep?: boolean; 
  pepRelationType?: 'self' | 'relative' | 'partner';
  actingForCorporation?: boolean;
  hasAdditionalPayer?: boolean;
  additionalPayerName?: string;
  additionalPayerId?: string;
  additionalPayerPhone?: string;
  additionalPayerRelation?: string;

  // System & Agreements
  fileOpeningFeeAgreed?: boolean;
  initialDeclarationConfirmed?: boolean;
  loanPurpose?: 'new_loan' | 'recycle_loan'; // For active loan scenarios
  
  // Transaction & Vehicle
  dealAmount?: number; // Price of the car
  downPayment?: number; // Equity
  
  selectedVehicles: Vehicle[];
  selectedVehicleId?: string; // The specific vehicle chosen for the loan
  
  vehicleIdMethod?: 'plate' | 'chassis' | 'doc' | 'manual';
  licensePlate: string;
  vehicleModel: string;
  vehicleYear: string;
  vehicleVersion?: string; // e.g. "Luxury"
  vehiclePrice: string; // List price
  vehicleOwnerId?: string;
  vehicleChassisNum?: string;
  vehicleEngineNum?: string;
  vehicleOwnershipDate?: string;
  vehicleHand?: number; // which hand (1st, 2nd...)
  
  // --- Meta & System ---
  status: LoanStatus;
  lastUpdated: Date;
  selectedSuppliers: string[];
  supplierResults: SupplierResult[];
  selectedOfferId?: string;
  documents: LoanDocument[];
  signatures: Signature[];
  
  parsingConfidence: 'high' | 'medium' | 'low';
  missingFields: string[];
  aiPopulatedFields: string[];
  fieldSources: Record<string, string>; // Maps field name to document ID or name
  
  settings: AgentSettings;
}

export interface StepDefinition {
  id: number;
  label: string;
  phase?: string;
  isTransition?: boolean; // Steps that exist in flow but should NOT appear in the Stepper UI
  subSteps?: { id: string; label: string }[];
}

export const STEPS: StepDefinition[] = [
  { id: 0, label: 'בחירת רכב',       phase: 'הכנה' },
  { id: 1, label: 'פרטים בסיסיים',   phase: 'הכנה לשידור' },
  { id: 2, label: 'השלמת פרטים',      phase: 'השלמה' },
  { id: 3, label: 'בחירת מסלול',      phase: 'הצעות' },
  { id: 4, label: 'סיכום ושליחה',     phase: 'סיום' },
  // Step 5 is a transition/animation screen — intentionally excluded from Stepper
  { id: 5, label: 'העברת בקשה',       phase: 'סיום', isTransition: true },
];

interface LoanContextType {
  currentLoan: LoanApplication;
  updateLoanField: (field: keyof LoanApplication, value: any, sourceDocId?: string) => void;
  updateSupplierStatus: (supplierId: string, status: SupplierStatus, extra?: Partial<SupplierResult>) => void;
  resetLoan: () => void;
  
  // Updated Document Handling
  simulateDocumentUpload: (type: DocumentType, skipAutoFill?: boolean) => void;
  
  activeStep: number;
  setActiveStep: (step: number) => void;
  highestStepReached: number;
  
  getStepStatus: (stepId: number) => StepStatus;
  getSubStepStatus: (stepId: number, subStepId: string) => StepStatus;
  getFieldState: (field: keyof LoanApplication, level: FieldLevel) => FieldState;
  handleFieldEditAttempt: (field: keyof LoanApplication, level: FieldLevel, newValue: any) => Promise<boolean>;
  rollbackToStep: (stepId: number) => void;
  
  addSignature: (dataUrl: string, signerName: string) => void;
  clearSignatures: () => void;
  startLoanWithVehicles: (vehicles: any[]) => void;
  addCustomVehicle: (vehicle: any) => void;
  removeVehicle: (vehicleId: string) => void;
  selectVehicleForFinancing: (vehicleId: string) => void;
  updateAgentSettings: (settings: Partial<AgentSettings>) => void;
  startBackgroundDispatch: (opts?: { mode?: 'parallel' | 'sequential'; targets?: string[]; priorityOrder?: string[]; stopAfterFirst?: boolean }) => void;
  retrySupplierDispatch: (supplierId: string) => void;
  finalizeApplication: () => void;
  loadExistingLoan: (loan: LoanApplication) => void;
  ensureLoanId: () => string; // Generates and sets a real ID if current is 'new'

  viewMode: boolean;
  setViewMode: (mode: boolean) => void;

  highlightedField: string | null;
  setHighlightedField: (field: string | null) => void;

  filteredSteps: StepDefinition[];
}

const initialLoan: LoanApplication = {
  id: 'new',
  entityType: 'private',
  isPledged: true,
  customerId: '',
  customerName: '',
  customerPhone: '',
  amountRequested: 0,
  loanTermMonths: 60,
  balloonPercentage: 0,
  calculatedMonthlyPayment: 0,
  selectedVehicles: [],
  vehicleModel: '',
  status: 'draft',
  lastUpdated: new Date(),
  selectedSuppliers: [],
  supplierResults: [
    { id: 'mimun_yashir', name: 'מימון ישיר', status: 'idle' },
    { id: 'family', name: 'פמלי', status: 'idle' },
    { id: 'clal', name: 'כלל ביטוח', status: 'idle' },
    { id: 'max', name: 'Max', status: 'idle' },
    { id: 'harel', name: 'הראל', status: 'idle' },
    { id: 'migdal', name: 'מגדל', status: 'idle' },
    { id: 'menora', name: 'מנורה', status: 'idle' },
    { id: 'phoenix', name: 'פניקס', status: 'idle' },
  ],
  documents: [],
  signatures: [],
  firstName: '',
  lastName: '',
  maritalStatus: 'single',
  employmentType: 'salaried',
  monthlyIncome: '',
  licensePlate: '',
  vehicleYear: '',
  vehiclePrice: '',
  vehicleIdMethod: 'plate',
  isBeneficiarySelf: true,
  isGuarantorSelf: true,
  parsingConfidence: 'high',
  missingFields: [],
  aiPopulatedFields: [],
  fieldSources: {},
  settings: {
    dispatchMode: 'manual',
    visibilityMode: 'show_customer',
    priorityList: ['mimun_yashir', 'family', 'clal', 'max', 'harel', 'migdal', 'menora', 'phoenix']
  }
};

const defaultContext: LoanContextType = {
    currentLoan: initialLoan,
    updateLoanField: () => {},
    updateSupplierStatus: () => {},
    resetLoan: () => {},
    simulateDocumentUpload: () => {},
    activeStep: 0,
    setActiveStep: () => {},
    highestStepReached: 0,
    getStepStatus: () => 'not_started',
    getSubStepStatus: () => 'not_started',
    getFieldState: () => 'manual',
    handleFieldEditAttempt: async () => true,
    rollbackToStep: () => {},
    addSignature: () => {},
    clearSignatures: () => {},
    startLoanWithVehicles: () => {},
    addCustomVehicle: () => {},
    removeVehicle: () => {},
    selectVehicleForFinancing: () => {},
    updateAgentSettings: () => {},
    startBackgroundDispatch: () => {},
    retrySupplierDispatch: () => {},
    finalizeApplication: () => {},
    loadExistingLoan: () => {},
    ensureLoanId: () => 'new',
    viewMode: false,
    setViewMode: () => {},
    highlightedField: null,
    setHighlightedField: () => {},
    filteredSteps: STEPS
};

const LoanContext = createContext<LoanContextType>(defaultContext);

export function LoanProvider({ children }: { children: ReactNode }) {
  const [currentLoan, setCurrentLoan] = useState<LoanApplication>(initialLoan);
  const [activeStep, setActiveStep] = useState(0);
  const [highestStepReached, setHighestStepReached] = useState(0);
  const [viewMode, setViewMode] = useState(false);
  const [highlightedField, setHighlightedField] = useState<string | null>(null);

  // Wrap setActiveStep to also track the highest step reached
  const updateActiveStep = (step: number) => {
    setActiveStep(step);
    setHighestStepReached(prev => Math.max(prev, step));
  };

  const updateSupplierStatus = (supplierId: string, status: SupplierStatus, extra?: Partial<SupplierResult>) => {
    setCurrentLoan(prev => ({
      ...prev,
      supplierResults: prev.supplierResults.map(s => 
        s.id === supplierId ? { ...s, status, lastUpdated: new Date(), ...extra } : s
      )
    }));
  };

  const getStage = () => {
    if (currentLoan.status === 'draft') return 'pre_first';
    if (currentLoan.status === 'submitted_first' || currentLoan.status === 'approved_initial') return 'post_first';
    if (currentLoan.status === 'submitted_final') return 'post_second';
    if (currentLoan.status === 'signed' || currentLoan.status === 'funded') return 'post_sign';
    return 'pre_first';
  };

  const getFieldState = (field: keyof LoanApplication, level: FieldLevel): FieldState => {
    const stage = getStage();
    const value = currentLoan[field];
    const isAi = currentLoan.aiPopulatedFields?.includes(field as string);

    if (stage === 'post_sign') return 'locked';
    if (stage === 'post_second' && level === 'A') return 'locked';
    if (stage === 'post_first' && level === 'A') return 'locked-warning';

    if (isAi) return 'auto-filled';
    if (value && value !== '' && value !== 0) return 'manual';
    
    return 'empty';
  };

  const handleFieldEditAttempt = async (field: keyof LoanApplication, level: FieldLevel, newValue: any): Promise<boolean> => {
    const stage = getStage();
    const state = getFieldState(field, level);

    if (state === 'locked') {
        toast.error('שדה זה נעול לעריכה');
        return false;
    }

    if (state === 'locked-warning') {
        const confirmed = window.confirm('שינוי שדה זה יחייב שידור מחדש. להמשיך?');
        if (confirmed) {
            rollbackToStep(0); 
            updateLoanField('status', 'draft'); 
            updateLoanField(field, newValue);
            return true;
        }
        return false;
    }

    if (currentLoan.signatures.length > 0) {
        const confirmed = window.confirm('עריכת נתונים תבטל את החתימות הקיימות. להמשיך?');
        if (confirmed) {
            clearSignatures();
            updateLoanField(field, newValue);
            return true;
        }
        return false;
    }

    // Manual edit overrides AI status
    updateLoanField(field, newValue);
    // Remove from AI populated list if manually edited
    setCurrentLoan(prev => ({
        ...prev,
        aiPopulatedFields: prev.aiPopulatedFields?.filter(f => f !== field) || []
    }));
    return true;
  };

  const rollbackToStep = (stepId: number) => {
      setActiveStep(stepId);
      if (stepId <= 1) {
          setCurrentLoan(prev => ({
              ...prev,
              supplierResults: prev.supplierResults.map(s => ({ ...s, status: 'idle' as const, lastUpdated: undefined, offer: undefined })),
              status: 'draft',
              signatures: []
          }));
      }
  };

  const selectVehicleForFinancing = (vehicleId: string) => {
    setCurrentLoan(prev => {
      const updatedVehicles = prev.selectedVehicles.map(v => ({
        ...v,
        status: v.id === vehicleId ? 'selected' as const : 'evaluating' as const
      }));
      
      const selected = updatedVehicles.find(v => v.id === vehicleId);
      
      return {
        ...prev,
        selectedVehicles: updatedVehicles,
        selectedVehicleId: vehicleId,
        vehiclePrice: selected ? selected.price.toString() : prev.vehiclePrice,
        dealAmount: selected ? selected.price : prev.dealAmount,
        amountRequested: selected ? selected.price : prev.amountRequested,
        vehicleModel: selected ? selected.model : prev.vehicleModel,
        vehicleYear: selected ? selected.year.toString() : prev.vehicleYear,
        licensePlate: selected ? selected.plate : prev.licensePlate
      };
    });
  };

  const removeVehicle = (vehicleId: string) => {
    setCurrentLoan(prev => {
      const updatedVehicles = prev.selectedVehicles.filter(v => v.id !== vehicleId);
      let nextSelectedId = prev.selectedVehicleId;
      
      // If we removed the selected one, select the first available if any
      if (prev.selectedVehicleId === vehicleId) {
        nextSelectedId = updatedVehicles[0]?.id;
      }

      const selected = updatedVehicles.find(v => v.id === nextSelectedId);

      return {
        ...prev,
        selectedVehicles: updatedVehicles,
        selectedVehicleId: nextSelectedId,
        vehiclePrice: selected ? selected.price.toString() : '0',
        dealAmount: selected ? selected.price : 0
      };
    });
  };

  const loadExistingLoan = (loan: LoanApplication) => {
    setCurrentLoan(loan);
    // Determine highest step based on existing data
    let maxStep = 0;
    if (loan.selectedVehicles.length > 0) maxStep = Math.max(maxStep, 1);
    if (loan.firstName && loan.customerId && loan.amountRequested > 0) maxStep = Math.max(maxStep, 2);
    if (loan.supplierResults.some(s => s.status !== 'idle')) maxStep = Math.max(maxStep, 3);
    if (loan.supplierResults.some(s => s.status === 'go')) maxStep = Math.max(maxStep, 4);
    if (loan.documents.length > 0 || loan.signatures.length > 0) maxStep = Math.max(maxStep, 4);
    
    setHighestStepReached(maxStep);
    setActiveStep(0);
    toast.success('הבקשה נטענה לעריכה', { description: 'ניתן לנווט בחופשיות בין השלבים ולעדכן פרטים' });
  };

  const updateAgentSettings = (newSettings: Partial<AgentSettings>) => {
    setCurrentLoan(prev => ({
      ...prev,
      settings: { ...prev.settings, ...newSettings }
    }));
  };

  const mockOffer = () => {
    const baseRate = Number((4 + Math.random() * 4).toFixed(1));
    const baseMonths = [36, 48, 60, 72, 84][Math.floor(Math.random() * 5)];
    const loanAmount = currentLoan.amountRequested || 100000;
    
    // ~35% chance of partial approval, ~65% full approval
    const isPartialApproval = Math.random() < 0.35;
    const approvedAmount = isPartialApproval 
      ? Math.round(loanAmount * (0.6 + Math.random() * 0.3) / 1000) * 1000  // 60%-90% of requested
      : loanAmount;
    
    const routeTypes: Array<{ type: 'fixed' | 'variable' | 'prime_linked' | 'structured'; name: string }> = [
      { type: 'fixed', name: 'ריבית קבועה' },
      { type: 'variable', name: 'ריבית משתנה' },
      { type: 'prime_linked', name: 'צמוד פריים' },
      { type: 'structured', name: 'מסלול מובנה' },
    ];
    
    const numRoutes = 2 + Math.floor(Math.random() * 3); // 2-4 routes
    const selectedTypes = routeTypes.sort(() => Math.random() - 0.5).slice(0, numRoutes);
    
    const routes: SupplierRoute[] = selectedTypes.map((rt, i) => {
      const rateOffset = rt.type === 'variable' ? -0.8 : rt.type === 'prime_linked' ? -0.5 : rt.type === 'structured' ? 0.3 : 0;
      const rate = Number(Math.max(2.5, baseRate + rateOffset + (Math.random() - 0.5)).toFixed(1));
      const months = baseMonths + (i * 12 - 12);
      const effectiveMonths = Math.max(24, Math.min(96, months));
      const mr = rate / 100 / 12;
      const payment = mr > 0 ? Math.round(approvedAmount * mr / (1 - Math.pow(1 + mr, -effectiveMonths))) : Math.round(approvedAmount / effectiveMonths);
      
      return {
        routeId: `route-${Date.now()}-${i}`,
        routeName: rt.name,
        routeType: rt.type,
        interestRate: rate,
        months: effectiveMonths,
        monthlyPayment: payment,
        balloonPct: rt.type === 'structured' ? Math.floor(10 + Math.random() * 20) : 0,
        minAmount: Math.round(approvedAmount * 0.5),
        maxAmount: Math.round(approvedAmount * 1.2),
        minMonths: 12,
        maxMonths: 96,
        minRate: Number(Math.max(2, rate - 1).toFixed(1)),
        maxRate: Number((rate + 2).toFixed(1)),
        maxBalloonPct: rt.type === 'structured' ? 40 : 0,
        totalCost: payment * effectiveMonths,
        notes: rt.type === 'prime_linked' ? 'צמוד לריבית בנק ישראל + מרווח' : undefined,
      };
    });
    
    // Best route = lowest rate
    const best = [...routes].sort((a, b) => a.interestRate - b.interestRate)[0];
    
    return {
      approvedAmount,
      offer: {
        monthlyPayment: best.monthlyPayment,
        interestRate: best.interestRate,
        months: best.months,
      },
      routes,
    };
  };

  const startBackgroundDispatch = (opts?: { mode?: 'parallel' | 'sequential'; targets?: string[]; priorityOrder?: string[]; stopAfterFirst?: boolean }) => {
    // Use opts from AgentPreferences if provided, otherwise fall back to legacy settings
    const mode = opts?.mode;
    const targets = opts?.targets || currentLoan.selectedSuppliers;
    const priorityOrder = opts?.priorityOrder || currentLoan.settings.priorityList;
    const stopAfterFirst = opts?.stopAfterFirst ?? true;
    const { dispatchMode } = currentLoan.settings;
    
    // Determine effective mode
    const effectiveMode = mode || (dispatchMode === 'semi_auto' ? 'sequential' : 'parallel');
    
    // Determine effective targets
    const effectiveTargets = targets.length > 0 
      ? targets 
      : currentLoan.supplierResults.map(s => s.id);
    
    // Reset status for transmission
    setCurrentLoan(prev => ({
        ...prev,
        status: 'submitted_first'
    }));

    if (effectiveMode === 'parallel') {
      // Parallel: dispatch to all targets at once — results arrive after ~15-30s to simulate real processing
      effectiveTargets.forEach(id => {
        updateSupplierStatus(id, 'loading');
        // Stagger responses: first results ~15s, last ones ~30s
        const delay = 15000 + Math.random() * 15000;
        setTimeout(() => {
          const rnd = Math.random();
          const status: SupplierStatus = rnd > 0.35 ? 'go' : rnd > 0.1 ? 'no_go' : 'error';
          updateSupplierStatus(id, status, status === 'go' ? mockOffer() : {});
          if (status === 'go') setCurrentLoan(prev => ({ ...prev, status: 'approved_initial' }));
        }, delay);
      });
    } else if (effectiveMode === 'sequential') {
      // Sequential: dispatch one by one in priority order
      const orderedTargets = priorityOrder.filter(id => effectiveTargets.includes(id));
      
      // Mark all non-first as queued
      orderedTargets.forEach((id, i) => {
        updateSupplierStatus(id, i === 0 ? 'loading' : 'queued');
      });

      const dispatchSequentially = async () => {
        // Initial delay before first result
        await new Promise(r => setTimeout(r, 12000 + Math.random() * 6000));
        let hasApproval = false;
        for (let i = 0; i < orderedTargets.length; i++) {
          const supplierId = orderedTargets[i];
          
          if (hasApproval && stopAfterFirst) {
            updateSupplierStatus(supplierId, 'stopped');
            continue;
          }
          
          updateSupplierStatus(supplierId, 'loading');
          const sName = currentLoan.supplierResults.find(s => s.id === supplierId)?.name;
          toast.info(`שידור לפי סדר: פניה ל-${sName}...`, { duration: 2000 });
          
          await new Promise(r => setTimeout(r, 2500 + Math.random() * 1500));
          
          const rnd = Math.random();
          const status: SupplierStatus = rnd > 0.45 ? 'go' : rnd > 0.1 ? 'no_go' : 'error';
          updateSupplierStatus(supplierId, status, status === 'go' ? mockOffer() : {});
          
          if (status === 'go') {
            hasApproval = true;
            setCurrentLoan(prev => ({ ...prev, status: 'approved_initial' }));
            if (stopAfterFirst) {
              toast.success(`התקבל אישור מ-${sName}! נעצר שידור.`);
              for (let j = i + 1; j < orderedTargets.length; j++) {
                updateSupplierStatus(orderedTargets[j], 'stopped');
              }
              break;
            } else {
              toast.success(`התקבל אישור מ-${sName}, ממשיך לשדר...`);
            }
          } else if (status === 'error') {
            toast.error(`שגיאה בשידור ל-${sName}`, { duration: 2000 });
          } else {
            toast.error(`נדחה מ-${sName}, עובר לבא בתור...`, { duration: 1500 });
          }
        }
        if (!hasApproval) {
            toast.error('לא התקבל אישור מאף מממן בסבב זה');
        }
      };
      dispatchSequentially();
    }
  };

  const retrySupplierDispatch = (supplierId: string) => {
    updateSupplierStatus(supplierId, 'loading');
    const sName = currentLoan.supplierResults.find(s => s.id === supplierId)?.name;
    toast.info(`ניסיון חוזר ל-${sName}...`, { duration: 2000 });
    setTimeout(() => {
      const rnd = Math.random();
      const status: SupplierStatus = rnd > 0.35 ? 'go' : rnd > 0.1 ? 'no_go' : 'error';
      updateSupplierStatus(supplierId, status, status === 'go' ? mockOffer() : {});
      if (status === 'go') setCurrentLoan(prev => ({ ...prev, status: 'approved_initial' }));
    }, 2000 + Math.random() * 2000);
  };

  const finalizeApplication = () => {
      setCurrentLoan(prev => ({
          ...prev,
          status: 'submitted_final',
          lastUpdated: new Date()
      }));
      toast.success('הבקשה נשלחה בהצלחה!', {
          description: `מספר בקשה: BR-${Math.floor(100000 + Math.random() * 900000)}`,
          icon: <CheckCircle2 className="text-emerald-600" size={18} />
      });
      setActiveStep(5); // Beyond step 4 to show success view
  };

  const ensureLoanId = (): string => {
    if (currentLoan.id === 'new') {
      const newId = `BR-${Date.now().toString(36).toUpperCase()}`;
      setCurrentLoan(prev => ({ ...prev, id: newId, lastUpdated: new Date() }));
      return newId;
    }
    return currentLoan.id;
  };

  const resetLoan = () => {
    const newId = `BR-${Date.now().toString(36).toUpperCase()}`;
    setCurrentLoan({ ...initialLoan, id: newId });
    setActiveStep(0);
    setHighestStepReached(0);
  };

  const updateLoanField = (field: keyof LoanApplication, value: any, sourceDocId?: string) => {
    // Custom logic for isPledged
    if (field === 'isPledged') {
      const willBePledged = !!value;
      setCurrentLoan(prev => ({
        ...prev,
        isPledged: willBePledged,
        lastUpdated: new Date()
      }));
      return;
    }

    setCurrentLoan(prev => {
      const currentAiFields = prev.aiPopulatedFields || [];
      const newAiFields = sourceDocId 
        ? [...currentAiFields, field as string]
        : currentAiFields; 
      
      const finalAiFields = sourceDocId 
         ? [...new Set(newAiFields)]
         : currentAiFields.filter(f => f !== field);

      const newFieldSources = { ...prev.fieldSources };
      if (sourceDocId) {
        newFieldSources[field as string] = sourceDocId;
      }

      return { 
        ...prev, 
        [field]: value, 
        lastUpdated: new Date(),
        aiPopulatedFields: finalAiFields,
        fieldSources: newFieldSources
      };
    });
  };

  // --- Document Simulation Logic ---
  const simulateDocumentUpload = (type: DocumentType, skipAutoFill: boolean = false) => {
      // 1. Create Document Entry
      const docId = Math.random().toString(36).substr(2, 9);
      const newDoc: LoanDocument = {
          id: docId,
          type,
          name: getDocumentDisplayName(type),
          status: 'complete',
          priority: 1,
          uploadedAt: new Date(),
          isAiUploaded: false,
          extractedFields: []
      };

      if (skipAutoFill) {
          setCurrentLoan(prev => ({
              ...prev,
              documents: [...prev.documents, newDoc],
              lastUpdated: new Date()
          }));
          toast.success(`המסמך ${newDoc.name} הועלה בהצלחה`);
          return;
      }

      // 2. Define Mappings
      const baseFields = {
          firstName: 'ישראל',
          lastName: 'ישראלי',
          customerId: '012345678',
      };

      let fieldsToUpdate: Partial<LoanApplication> = {};
      
      switch (type) {
          case 'id_card':
              fieldsToUpdate = {
                  ...baseFields,
                  birthDate: '1985-05-15',
                  idIssueDate: '2015-05-15',
                  gender: 'male',
                  city: 'תל אביב',
                  street: 'דיזנגוף',
                  houseNum: '10',
                  postalCode: '64332'
              };
              break;
          case 'payslip':
              fieldsToUpdate = {
                  ...baseFields,
                  customerPhone: '050-1234567',
                  employerName: 'טק סולושנס בע״מ',
                  monthlyIncome: '12500',
                  monthlyIncomeGross: '15000',
                  workSeniorityMonths: 36,
                  employmentType: 'salaried',
                  jobTitle: 'מפתח תוכנה'
              };
              break;
          case 'bank_statement':
              fieldsToUpdate = {
                  ...baseFields,
                  bankName: 'בנק הפועלים',
                  bankBranch: '123',
                  bankAccountNum: '456789',
                  hasCheques: true,
                  hasForeignAccounts: false
              };
              break;
          case 'vehicle_license':
              fieldsToUpdate = {
                  ...baseFields,
                  vehicleModel: 'טויוטה קורולה היברידית',
                  vehicleYear: '2023',
                  licensePlate: '123-45-678',
                  vehiclePrice: '145000',
                  vehicleChassisNum: 'JTE1234567890',
                  vehicleIdMethod: 'plate'
              };
              break;
          default:
              fieldsToUpdate = { ...baseFields };
              break;
      }

      // 3. Apply Updates (Only if empty)
      setCurrentLoan(prev => {
          const next = { ...prev };
          const newAiFields = [...(prev.aiPopulatedFields || [])];
          const newSources = { ...prev.fieldSources };
          let updatedCount = 0;

          Object.entries(fieldsToUpdate).forEach(([key, value]) => {
              const k = key as keyof LoanApplication;
              // Only update if currently empty or undefined
              if (!next[k] || next[k] === '' || next[k] === 0) {
                  // @ts-ignore
                  next[k] = value;
                  newAiFields.push(key);
                  newSources[key] = newDoc.name;
                  updatedCount++;
              }
          });

          // Only show toast if we actually did something
          if (updatedCount > 0) {
              toast(`נקלטו ${updatedCount} נתונים מתוך ${newDoc.name}`, {
                  description: 'הנתונים הוזנו לשדות הריקים בלבד',
                  className: "!bg-violet-50 !border-violet-200 !text-violet-900",
                  descriptionClassName: "!text-violet-700",
                  icon: <Sparkles className="text-violet-600" size={18} />,
                  duration: 4000
              });
          } else {
              toast.info(`המסמך ${newDoc.name} נקלט בהצלחה`, {
                  description: 'לא נמצאו נתונים חדשים לעדכון'
              });
          }

          return {
              ...next,
              documents: [...prev.documents, newDoc],
              aiPopulatedFields: [...new Set(newAiFields)],
              fieldSources: newSources,
              lastUpdated: new Date()
          };
      });
  };

  const getDocumentDisplayName = (type: DocumentType) => {
      switch(type) {
          case 'id_card': return 'תעודת זהות';
          case 'vehicle_license': return 'רישיון רכב';
          case 'payslip': return 'תלוש שכר';
          case 'bank_statement': return 'דפי חשבון';
          default: return 'מסמך כללי';
      }
  }

  const addSignature = (dataUrl: string, signerName: string) => {
      const newSig: Signature = {
          id: Math.random().toString(36).substr(2, 9),
          signerName,
          timestamp: new Date(),
          dataUrl
      };
      setCurrentLoan(prev => ({
          ...prev,
          signatures: [...prev.signatures, newSig]
      }));
  };

  const clearSignatures = () => {
      setCurrentLoan(prev => ({
          ...prev,
          signatures: []
      }));
  };

  const startLoanWithVehicles = (vehicles: any[]) => {
    const vehiclesWithStatus = vehicles.map((v, i) => ({
      ...v,
      id: v.id || `v-${Date.now()}-${i}`,
      status: i === 0 ? 'selected' as const : 'evaluating' as const
    }));

    const selectedVehicle = vehiclesWithStatus[0];

    setCurrentLoan({
      ...initialLoan,
      id: Math.random().toString(36).substr(2, 9),
      selectedVehicles: vehiclesWithStatus,
      selectedVehicleId: selectedVehicle?.id,
      vehicleModel: selectedVehicle?.model || '',
      vehicleYear: selectedVehicle?.year?.toString() || '',
      vehiclePrice: selectedVehicle?.price?.toString() || '0',
      licensePlate: selectedVehicle?.plate || '',
      vehicleIdMethod: 'plate',
      dealAmount: selectedVehicle?.price || 0,
      amountRequested: selectedVehicle?.price || 0,
      status: 'draft',
      lastUpdated: new Date()
    });
    setActiveStep(0);
    setHighestStepReached(0);
  };

  const addCustomVehicle = (vehicle: any) => {
    setCurrentLoan(prev => {
        const newVehicle = { 
            ...vehicle, 
            id: vehicle.id || `custom-${Date.now()}`,
            status: 'selected' as any
        };
        // Single vehicle per request - replace any existing
        return {
            ...prev,
            selectedVehicles: [newVehicle],
            selectedVehicleId: newVehicle.id,
            dealAmount: newVehicle.price,
            vehiclePrice: newVehicle.price.toString(),
            vehicleModel: newVehicle.model,
            vehicleYear: newVehicle.year?.toString() || '',
            licensePlate: newVehicle.plate || '',
            amountRequested: newVehicle.price || prev.amountRequested
        };
    });
  };

  const getStepStatus = (stepId: number): StepStatus => {
      if (stepId < activeStep) return 'completed';
      if (stepId === activeStep) return 'in_progress';
      return 'not_started';
  };

  const getSubStepStatus = (stepId: number, subStepId: string): StepStatus => {
      if (stepId !== 4) return 'not_started';
      switch (subStepId) {
          case 'documents': return currentLoan.documents.length > 0 ? 'completed' : 'not_started';
          case 'signature': return currentLoan.signatures.length > 0 ? 'completed' : 'not_started';
          default: return 'not_started';
      }
  };

  const filteredSteps = STEPS.filter(s => !s.isTransition);

  return (
    <LoanContext.Provider value={{ 
      currentLoan, 
      updateLoanField, 
      updateSupplierStatus, 
      resetLoan,
      simulateDocumentUpload,
      activeStep,
      setActiveStep: updateActiveStep,
      highestStepReached,
      getStepStatus,
      getSubStepStatus,
      getFieldState,
      handleFieldEditAttempt,
      rollbackToStep,
      addSignature,
      clearSignatures,
      startLoanWithVehicles,
      addCustomVehicle,
      removeVehicle,
      selectVehicleForFinancing,
      updateAgentSettings,
      startBackgroundDispatch,
      retrySupplierDispatch,
      finalizeApplication,
      loadExistingLoan,
      ensureLoanId,
      viewMode,
      setViewMode,
      highlightedField,
      setHighlightedField,
      filteredSteps
    }}>
      {children}
    </LoanContext.Provider>
  );
}

export function useLoan() {
  return useContext(LoanContext);
}