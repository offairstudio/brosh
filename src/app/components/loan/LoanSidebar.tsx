import React, { useState, useMemo } from 'react';
import { useLoan } from '@/app/context/LoanContext';
import { useAgentPreferences } from '@/app/context/AgentPreferencesContext';
import { cn } from '@/lib/utils';
import { 
    Check, User, Car, Scale, Building2, Pencil,
    FileText, CheckCircle2, Clock, XCircle, Loader2, ArrowRight,
    AlertTriangle, RotateCw, EyeOff, ListOrdered, Layers, Ban, ClipboardList,
    MapPin, Briefcase, Landmark, Calculator, ChevronDown, ChevronUp,
    Heart, CreditCard, Gauge, Hash, Calendar, Wallet, Shield,
    Sparkles, Minimize2, Maximize2, TrendingUp, Activity, Zap, Send
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
  DialogDescription,
} from "@/app/components/ui/dialog";
import { SupplierLogo } from './SupplierLogo';
import { CarBrandLogo } from './CarBrandLogo';

// --- Helper: format relative time in Hebrew ---
const formatRelativeTime = (date?: Date) => {
    if (!date) return '';
    const diff = Date.now() - date.getTime();
    const secs = Math.floor(diff / 1000);
    if (secs < 10) return 'עכשיו';
    if (secs < 60) return `לפני ${secs} שניות`;
    const mins = Math.floor(secs / 60);
    if (mins < 60) return `לפני ${mins} דק׳`;
    const hrs = Math.floor(mins / 60);
    return `לפני ${hrs} שע׳`;
};

// ═══════════════════════════════════════════════════
// Collapsible Section Component
// ═══════════════════════════════════════════════════
const CollapsibleSection = ({ 
    icon: Icon, label, iconColor = 'text-[#2457F5]', isOpen, onToggle, badge, children, hasContent = true 
}: { 
    icon: React.ElementType; label: string; iconColor?: string; isOpen: boolean; onToggle: () => void; badge?: React.ReactNode; children: React.ReactNode; hasContent?: boolean;
}) => {
    if (!hasContent) return null;
    return (
        <div className="rounded-2xl border border-[#f0f0f2] overflow-hidden bg-[#ffffffcc]">
            <button 
                onClick={onToggle} 
                className="w-full flex items-center justify-between py-3.5 px-4 hover:bg-[#f5f5f7]/60 transition-colors group text-right"
            >
                <div className="flex items-center gap-2.5">
                    <div className={cn("w-[26px] h-[26px] rounded-lg flex items-center justify-center", 
                        isOpen ? "bg-[#2457F5]/10" : "bg-[#f0f0f2]"
                    )}>
                        <Icon size={14} className={cn(isOpen ? "text-[#2457F5]" : "text-[#86868b]")} />
                    </div>
                    <span className="text-[13px] font-semibold text-[#1d1d1f]">{label}</span>
                    {badge}
                </div>
                <ChevronDown size={14} className={cn(
                    "text-[#c7c7cc] transition-transform duration-200",
                    isOpen && "rotate-180 text-[#86868b]"
                )} />
            </button>
            {isOpen && (
                <div className="pb-4 px-4 pt-0.5 space-y-0.5 bg-[#ffffff00]">
                    {children}
                </div>
            )}
        </div>
    );
};

// ═══════════════════════════════════════════════════
// Detail Row (for collapsible sections)
// ═══════════════════════════════════════════════════
const DetailRow = ({ label, value, mono }: { label: string; value?: string | number | null; mono?: boolean }) => {
    if (value === undefined || value === null || value === '') return null;
    return (
        <div className="flex justify-between items-center text-[12px] py-[5px] min-h-[28px]">
            <span className="text-[#8e8e93] shrink-0">{label}</span>
            <span className={cn("text-[#1d1d1f] text-right max-w-[150px] truncate", mono && "font-mono text-[11px]")} title={String(value)}>{value}</span>
        </div>
    );
};

export const LoanSidebar = ({ onBack }: { onBack: () => void }) => {
    const { currentLoan, activeStep, highestStepReached, rollbackToStep, setActiveStep, setHighlightedField, retrySupplierDispatch, updateLoanField } = useLoan();
    const { preferences, getOrderedActiveSuppliers } = useAgentPreferences();
    const [editSuppliersOpen, setEditSuppliersOpen] = useState(false);
    const [openSections, setOpenSections] = useState<Record<string, boolean>>({
        vehicle: true,
        financing: true,
        borrower: false,
        spouse: false,
        documents: false,
        suppliers: false,
    });

    const toggleSection = (key: string) => setOpenSections(prev => ({ ...prev, [key]: !prev[key] }));

    const isShowCustomer = preferences.visibilityMode === 'show_customer';

    const steps = [
        { id: 0, label: 'בחירת רכב', icon: Car },
        { id: 1, label: 'פרטים בסיסיים', icon: User },
        { id: 2, label: 'השלמת פרטים', icon: ClipboardList },
        { id: 3, label: 'בחירת מסלול', icon: Scale },
        { id: 4, label: 'מסמכים וחתימה', icon: FileText },
    ];

    const getStepState = (id: number) => {
        if (id === activeStep) return 'active';
        if (id < activeStep) return 'completed';
        if (id <= highestStepReached) return 'reachable';
        return 'pending';
    };

    const handleStepClick = (stepId: number) => {
        if (stepId <= highestStepReached) {
            setActiveStep(stepId);
        }
    };

    const handleEditClick = (targetStep: number, targetField?: string) => {
        if (targetStep <= highestStepReached) {
            setActiveStep(targetStep);
        }
        if (targetField) {
            setTimeout(() => setHighlightedField(targetField), 100);
        }
    };

    const EditBtn = ({ targetStep, targetField }: { targetStep: number, targetField?: string }) => {
        if (targetStep > highestStepReached) return null;
        return (
            <button 
                onClick={(e) => { e.stopPropagation(); handleEditClick(targetStep, targetField); }}
                className="opacity-0 group-hover:opacity-100 transition-all p-1 rounded-md hover:bg-[#2457F5]/10 text-[#2457F5]"
                title="ערוך"
            >
                <Pencil size={10} strokeWidth={2.5} />
            </button>
        );
    };

    const selectedCar = currentLoan.selectedVehicles.find(v => v.status === 'selected');
    const selectedOffer = currentLoan.supplierResults.find(s => s.id === currentLoan.selectedOfferId);

    // ═══ Supplier helpers ═══
    const supplierStatusIcon = (status: string) => {
        switch (status) {
            case 'go': return <CheckCircle2 size={13} className="text-#eff6ff0" />;
            case 'no_go': return <XCircle size={13} className="text-red-400" />;
            case 'loading': return <Loader2 size={13} className="text-[#2457F5] animate-spin" />;
            case 'referral': return <AlertTriangle size={13} className="text-amber-500" />;
            case 'error': return <AlertTriangle size={13} className="text-red-500" />;
            case 'queued': return <Clock size={13} className="text-violet-400" />;
            case 'stopped': return <Ban size={13} className="text-[#c7c7cc]" />;
            default: return <Clock size={13} className="text-[#c7c7cc]" />;
        }
    };
    const supplierStatusLabel = (status: string) => {
        switch (status) {
            case 'go': return 'מאושר';
            case 'no_go': return 'נדחה';
            case 'loading': return 'שודר - בהמתנה';
            case 'referral': return 'דורש השלמה';
            case 'error': return 'שגיאה';
            case 'queued': return 'ממתין בתור';
            case 'stopped': return 'נעצר לאחר אישור';
            default: return 'לא שודר';
        }
    };
    const supplierStatusColor = (status: string) => {
        switch (status) {
            case 'go': return 'text-#0f44d9';
            case 'no_go': return 'text-red-500';
            case 'loading': return 'text-[#2457F5]';
            case 'error': return 'text-red-500';
            case 'queued': return 'text-violet-500';
            case 'stopped': return 'text-[#c7c7cc]';
            default: return 'text-[#86868b]';
        }
    };

    // ═══ Computed values ═══
    const vehiclePrice = selectedCar?.price || Number(currentLoan.vehiclePrice) || 0;
    const loanAmount = currentLoan.amountRequested || 0;
    const downPayment = currentLoan.downPayment || 0;
    const monthlyPayment = currentLoan.calculatedMonthlyPayment || selectedOffer?.offer?.monthlyPayment || 0;
    const monthlyIncome = Number(currentLoan.monthlyIncome) || 0;
    const approvedAmount = currentLoan.approvedAmount || 0;

    const relevantSuppliers = currentLoan.supplierResults.filter(s =>
        currentLoan.selectedSuppliers.includes(s.id) || s.status !== 'idle'
    );
    const loadingCount = relevantSuppliers.filter(s => s.status === 'loading').length;
    const approvedCount = relevantSuppliers.filter(s => s.status === 'go').length;
    const rejectedCount = relevantSuppliers.filter(s => s.status === 'no_go').length;
    const totalDispatched = relevantSuppliers.filter(s => s.status !== 'idle').length;

    // ═══ AI Insights Engine ═══
    const aiInsights = useMemo(() => {
        const insights: { text: string; type: 'info' | 'warning' | 'success' | 'danger' }[] = [];

        // Financing ratio
        if (loanAmount > 0 && vehiclePrice > 0) {
            const ratio = Math.round((loanAmount / vehiclePrice) * 100);
            if (ratio > 85) {
                insights.push({ text: `אחוז מימון ${ratio}% — קרוב לתקרת מדיניות`, type: 'warning' });
            } else if (ratio > 0) {
                insights.push({ text: `אחוז מימון ${ratio}% מערך הרכב`, type: 'info' });
            }
        }

        // Payment to income ratio
        if (monthlyPayment > 0 && monthlyIncome > 0) {
            const ptiRatio = Math.round((monthlyPayment / monthlyIncome) * 100);
            if (ptiRatio > 40) {
                insights.push({ text: `החזר ${ptiRatio}% מההכנסה — גבוה מהמומלץ`, type: 'danger' });
            } else if (ptiRatio > 30) {
                insights.push({ text: `החזר ${ptiRatio}% מההכנסה — בטווח מקובל`, type: 'warning' });
            } else if (ptiRatio > 0) {
                insights.push({ text: `יחס החזר/הכנסה ${ptiRatio}% — תקין`, type: 'success' });
            }
        }

        // Gap between requested and approved
        if (approvedAmount > 0 && loanAmount > 0) {
            const gap = loanAmount - approvedAmount;
            if (gap > 0) {
                insights.push({ text: `אישור נמוך ב-₪${gap.toLocaleString()} מהמבוקש`, type: 'warning' });
                if (currentLoan.gapLoanStatus === 'dispatched') {
                    insights.push({ text: 'הלוואת השלמה — ממתין לתשובות', type: 'info' });
                } else if (currentLoan.gapLoanStatus === 'approved') {
                    insights.push({ text: `הלוואת השלמה אושרה — ₪${(currentLoan.gapLoanRequestedAmount || 0).toLocaleString()}`, type: 'success' });
                } else if (currentLoan.gapLoanStatus === 'rejected') {
                    insights.push({ text: 'הלוואת השלמה נדחתה', type: 'danger' });
                }
            } else if (gap === 0) {
                insights.push({ text: 'סכום מאושר תואם את המבוקש', type: 'success' });
            }
        }

        // Compliance flags
        if (currentLoan.isPep) insights.push({ text: 'לקוח מסווג כאישיות ציבורית (PEP)', type: 'danger' });
        if (currentLoan.isForeignResident) insights.push({ text: 'תושב חוץ — דורש אימות נוסף', type: 'warning' });
        if (currentLoan.isAccountRestricted) insights.push({ text: 'חשבון בנק מוגבל', type: 'danger' });
        if (currentLoan.bouncedChequesLast3Months) insights.push({ text: 'צ׳קים חוזרים ב-3 חודשים אחרונים', type: 'danger' });

        // All good
        if (insights.length === 0 && loanAmount > 0 && monthlyIncome > 0) {
            insights.push({ text: 'פרופיל תקין — הבקשה עומדת בפרמטרים', type: 'success' });
        }

        return insights;
    }, [loanAmount, vehiclePrice, monthlyPayment, monthlyIncome, approvedAmount, currentLoan.isPep, currentLoan.isForeignResident, currentLoan.isAccountRestricted, currentLoan.bouncedChequesLast3Months]);

    // ═══ Request status ═══
    const requestStatus = useMemo(() => {
        if (approvedCount > 0 && rejectedCount > 0) return { label: 'אושר חלקית', color: 'bg-amber-100 text-amber-700', icon: AlertTriangle };
        if (approvedCount > 0) return { label: `${approvedCount} אישורים`, color: 'bg-blue-100 text-#2457F5', icon: CheckCircle2 };
        if (loadingCount > 0) return { label: `שודר ל-${totalDispatched} חברות`, color: 'bg-[#e6f7ef] text-[#2457F5]', icon: Loader2 };
        if (totalDispatched > 0 && rejectedCount === totalDispatched) return { label: 'נדחה בכל החברות', color: 'bg-red-100 text-red-600', icon: XCircle };
        if (highestStepReached >= 3) return { label: 'מוכן לשידור', color: 'bg-[#e6f7ef] text-[#2457F5]', icon: Send };
        if (currentLoan.documents.length > 0 && currentLoan.missingFields.length > 0) return { label: 'חסר מסמך', color: 'bg-amber-50 text-amber-600', icon: FileText };
        if (highestStepReached >= 1) return { label: 'בתהליך מילוי', color: 'bg-[#f5f5f7] text-[#86868b]', icon: Clock };
        return { label: 'בקשה חדשה', color: 'bg-[#f5f5f7] text-[#86868b]', icon: Clock };
    }, [approvedCount, rejectedCount, loadingCount, totalDispatched, highestStepReached, currentLoan.documents.length, currentLoan.missingFields.length]);

    // ═══ Risk gauge ═══
    const riskLevel = useMemo(() => {
        let score = 0;
        if (monthlyPayment > 0 && monthlyIncome > 0) {
            const pti = monthlyPayment / monthlyIncome;
            if (pti > 0.4) score += 3;
            else if (pti > 0.3) score += 1;
        }
        if (loanAmount > 0 && vehiclePrice > 0 && (loanAmount / vehiclePrice) > 0.85) score += 2;
        if (currentLoan.isPep) score += 2;
        if (currentLoan.isAccountRestricted) score += 3;
        if (currentLoan.bouncedChequesLast3Months) score += 2;
        if (currentLoan.isForeignResident) score += 1;
        if (currentLoan.hasCriminalProceedings) score += 2;

        if (score === 0) return { label: 'פרופיל תקין', color: 'text-#0f44d9', bg: 'bg-#eff6ff0', pct: 15 };
        if (score <= 2) return { label: 'סיכון נמוך', color: 'text-#0f44d9', bg: 'bg-[#2457F5]', pct: 30 };
        if (score <= 4) return { label: 'דורש בדיקה', color: 'text-amber-600', bg: 'bg-amber-400', pct: 55 };
        return { label: 'סיכון גבוה', color: 'text-red-600', bg: 'bg-red-500', pct: 85 };
    }, [monthlyPayment, monthlyIncome, loanAmount, vehiclePrice, currentLoan.isPep, currentLoan.isAccountRestricted, currentLoan.bouncedChequesLast3Months, currentLoan.isForeignResident, currentLoan.hasCriminalProceedings]);

    // Edit suppliers modal
    const EditSuppliersModal = () => {
        const activeSuppliers = getOrderedActiveSuppliers();
        const loanSelected = currentLoan.selectedSuppliers;
        return (
            <div className="p-5 space-y-4" dir="rtl">
                <div>
                    <h3 className="text-[14px] font-semibold text-[#1d1d1f] mb-1">עריכת מממנים לבקשה זו</h3>
                    <p className="text-[11px] text-[#86868b]">השינויים משפיעים רק על הבקשה הנוכחית, לא על ההעדפות הגלובליות.</p>
                </div>
                <div className="space-y-1.5">
                    {activeSuppliers.map(s => {
                        const isSelected = loanSelected.includes(s.id);
                        const supplierResult = currentLoan.supplierResults.find(sr => sr.id === s.id);
                        const hasResult = supplierResult && supplierResult.status !== 'idle';
                        return (
                            <button key={s.id}
                                onClick={() => {
                                    if (hasResult) return;
                                    const next = isSelected 
                                        ? loanSelected.filter(id => id !== s.id) 
                                        : [...loanSelected, s.id];
                                    updateLoanField('selectedSuppliers', next);
                                }}
                                disabled={!!hasResult}
                                className={cn(
                                    "w-full flex items-center gap-3 p-3 rounded-xl border transition-all text-right",
                                    hasResult ? "opacity-50 cursor-not-allowed border-[#f5f5f7]" :
                                    isSelected ? "border-[#2457F5]/30 bg-[#e6f7ef]/20" : "border-[#f5f5f7] bg-white hover:border-[#d2d2d7]"
                                )}>
                                <div className={cn(
                                    "w-4 h-4 rounded border-[1.5px] flex items-center justify-center shrink-0",
                                    isSelected ? "bg-[#2457F5] border-[#2457F5]" : "bg-white border-[#d2d2d7]"
                                )}>
                                    {isSelected && <Check size={10} className="text-white" strokeWidth={3} />}
                                </div>
                                <SupplierLogo supplier={s} size="sm" muted={!isSelected || !!hasResult} />
                                <span className="flex-1 text-[13px] font-medium text-[#1d1d1f]">{s.name}</span>
                                {hasResult && <span className="text-[10px] text-[#86868b]">כבר שודר</span>}
                            </button>
                        );
                    })}
                </div>
                {loanSelected.length === 0 && (
                    <div className="flex items-center gap-2 bg-red-50 border border-red-200/60 rounded-lg p-3">
                        <AlertTriangle size={14} className="text-red-500 shrink-0" />
                        <p className="text-[11px] text-red-600 font-medium">בחר לפחות מממן אחד לשידור</p>
                    </div>
                )}
            </div>
        );
    };

    // ═══════════════════════════════════════════════
    // RENDER
    // ═══════════════════════════════════════════════
    const hasVehicle = !!selectedCar;
    const hasFinancing = loanAmount > 0 || highestStepReached >= 1;
    const hasBorrower = !!(currentLoan.firstName || currentLoan.customerId);
    const hasSpouse = !!currentLoan.spouseName;
    const hasDocs = highestStepReached >= 4;
    const hasSuppliers = highestStepReached >= 2;

    // Borrower sub-sections data exists
    const hasAddress = !!currentLoan.city;
    const hasEmployment = !!(currentLoan.employmentType || currentLoan.employerName);
    const hasBank = !!currentLoan.bankName;
    const hasFinancialProfile = (currentLoan.otherLoansMonthlyPayment !== undefined && currentLoan.otherLoansMonthlyPayment > 0) || currentLoan.totalCreditLimit !== undefined;
    const hasCompliance = !!(currentLoan.isPep || currentLoan.isForeignResident || currentLoan.hasCriminalProceedings || currentLoan.actingForCorporation);

    return (
        <div className="flex flex-col h-full bg-white w-full overflow-hidden" dir="rtl">
            {/* ═══ Header ═══ */}
            <div className="px-5 pt-5 pb-3 border-b border-[#f5f5f7] shrink-0">
                <div className="flex items-center justify-between">
                    <h2 className="text-[17px] font-semibold text-[#1d1d1f] tracking-tight">בקשה חדשה</h2>
                    <button 
                        onClick={onBack}
                        className="flex items-center gap-1 text-[12px] text-[#86868b] hover:text-[#2457F5] transition-colors"
                    >
                        <ArrowRight size={12} />
                        חזרה
                    </button>
                </div>
            </div>

            {/* ═══ Scrollable Area ═══ */}
            <div className="flex-1 overflow-y-auto custom-scrollbar">

                {/* ═══ Tab Navigation ═══ */}
                <div>
                    <div className="px-4 py-4">
                        <div className="flex flex-col gap-0">
                            {steps.map((step, index) => {
                                const state = getStepState(step.id);
                                const StepIcon = step.icon;
                                const isActive = state === 'active';
                                const isCompleted = state === 'completed';
                                const isClickable = isCompleted || state === 'reachable';
                                const isLast = index === steps.length - 1;
                                return (
                                    <div key={step.id} className="flex items-stretch gap-3">
                                        {/* Indicator column: circle + connector line */}
                                        <div className="flex flex-col items-center w-7 shrink-0">
                                            <button
                                                onClick={() => handleStepClick(step.id)}
                                                disabled={!isClickable && !isActive}
                                                className={cn(
                                                    "w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 border-2",
                                                    isCompleted && "bg-[#2457F5] border-[#2457F5] cursor-pointer",
                                                    isActive && "bg-white border-[#2457F5] shadow-[0_0_0_3px_rgba(2,169,92,0.12)]",
                                                    state === 'reachable' && "bg-white border-[#2457F5]/30 cursor-pointer hover:border-[#2457F5]/60",
                                                    state === 'pending' && "bg-[#f5f5f7] border-[#e5e5ea] cursor-default"
                                                )}
                                            >
                                                {isCompleted ? (
                                                    <Check size={12} className="text-white" strokeWidth={3} />
                                                ) : (
                                                    <StepIcon size={13} strokeWidth={isActive ? 2.2 : 1.8} className={cn(
                                                        isActive ? "text-[#2457F5]" :
                                                        state === 'reachable' ? "text-[#2457F5]/40" :
                                                        "text-[#c7c7cc]"
                                                    )} />
                                                )}
                                            </button>
                                            {/* Connector line */}
                                            {!isLast && (
                                                <div className={cn(
                                                    "w-[2px] flex-1 min-h-[12px] rounded-full transition-colors duration-200",
                                                    isCompleted ? "bg-[#2457F5]" : "bg-[#e5e5ea]"
                                                )} />
                                            )}
                                        </div>
                                        {/* Label column */}
                                        <button
                                            onClick={() => handleStepClick(step.id)}
                                            disabled={!isClickable && !isActive}
                                            className={cn(
                                                "flex-1 text-right pb-4 pt-[5px] transition-colors",
                                                isClickable && "cursor-pointer",
                                                !isClickable && !isActive && "cursor-default"
                                            )}
                                        >
                                            <span className={cn(
                                                "text-[13px] leading-none",
                                                isActive ? "text-[#1d1d1f] font-semibold" :
                                                isCompleted ? "text-[#1d1d1f] font-medium" :
                                                state === 'reachable' ? "text-[#86868b] font-medium" :
                                                "text-[#c7c7cc]"
                                            )}>
                                                {step.label}
                                            </span>
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* ════════════════════════════════════════════════
                    SMART SUMMARY CARD
                   ════════════════════════════════════════════════ */}
                {(hasVehicle || hasFinancing || hasBorrower) && (
                    <div className="mx-4 mt-4 mb-2">
                        <div className="bg-[#F5F5F4] border border-[#E7E5E4] rounded-2xl overflow-hidden">
                            
                            {/* Borrower Header */}
                            {hasBorrower && (
                                <div className="px-4 pt-4 pb-3">
                                    <div className="flex items-center gap-2.5">
                                        <div className="w-8 h-8 rounded-full bg-[#E7E5E4] flex items-center justify-center">
                                            <User size={14} className="text-[#78716C]" />
                                        </div>
                                        <div className="min-w-0">
                                            <div className="text-[14px] font-semibold text-[#292524] truncate">
                                                {currentLoan.firstName} {currentLoan.lastName}
                                            </div>
                                            {currentLoan.customerId && (
                                                <div className="text-[11px] text-[#78716C] font-mono mt-0.5">{currentLoan.customerId}</div>
                                            )}
                                        </div>
                                    </div>
                                    {currentLoan.customerPhone && (
                                        <div className="mt-2 text-[11px] text-[#78716C] flex items-center gap-1.5">
                                            <Hash size={10} className="text-[#A8A29E]" />
                                            <span>{currentLoan.customerPhone}</span>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Vehicle */}
                            {hasVehicle && (
                                <div className={cn("px-4 pb-3", hasBorrower ? "pt-3 border-t border-[#E7E5E4]" : "pt-4")}>
                                    <div className="flex items-center justify-between gap-2">
                                        <div className="flex items-center gap-2.5 min-w-0">
                                            <CarBrandLogo brand={selectedCar!.brand} size="md" />
                                            <div className="min-w-0">
                                                <div className="text-[13px] font-semibold text-[#292524] truncate">
                                                    {selectedCar!.brand} {selectedCar!.model} {selectedCar!.year}
                                                </div>
                                                <div className="flex items-center gap-1.5 text-[10px] text-[#A8A29E] mt-0.5">
                                                    {selectedCar!.mileage !== undefined && selectedCar!.mileage > 0 && (
                                                        <span>{selectedCar!.mileage.toLocaleString()} ק״מ</span>
                                                    )}
                                                    {selectedCar!.mileage !== undefined && selectedCar!.mileage > 0 && selectedCar!.plate && (
                                                        <span className="text-[#D6D3D1]">|</span>
                                                    )}
                                                    {selectedCar!.plate && (
                                                        <span className="font-mono">{selectedCar!.plate}</span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="text-[14px] font-semibold text-[#047857] shrink-0">
                                            ₪{selectedCar!.price.toLocaleString()}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Financing Key Figures */}
                            {hasFinancing && loanAmount > 0 && (
                                <div className={cn("px-4 pb-3", (hasVehicle || hasBorrower) && "pt-3 border-t border-[#E7E5E4]")}>
                                    <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                                        <div>
                                            <div className="text-[10px] text-[#A8A29E]">הלוואה</div>
                                            <div className="text-[13px] font-semibold text-[#292524]">₪{loanAmount.toLocaleString()}</div>
                                        </div>
                                        {downPayment > 0 && (
                                            <div>
                                                <div className="text-[10px] text-[#A8A29E]">מקדמה</div>
                                                <div className="text-[13px] font-semibold text-[#292524]">₪{downPayment.toLocaleString()}</div>
                                            </div>
                                        )}
                                        {currentLoan.loanTermMonths && (
                                            <div>
                                                <div className="text-[10px] text-[#A8A29E]">תקופה</div>
                                                <div className="text-[13px] font-semibold text-[#292524]">{currentLoan.loanTermMonths} חוד׳</div>
                                            </div>
                                        )}
                                        {monthlyPayment > 0 && (
                                            <div>
                                                <div className="text-[10px] text-[#A8A29E]">החזר חודשי</div>
                                                <div className="text-[13px] font-semibold text-[#047857]">₪{monthlyPayment.toLocaleString()}</div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* Bank Details */}
                            {hasBank && (
                                <div className="px-4 pb-3 pt-3 border-t border-[#E7E5E4]">
                                    <div className="flex items-center gap-1.5 text-[10px] text-[#A8A29E] mb-1.5">
                                        <Landmark size={10} className="text-[#A8A29E]" />
                                        <span>פרטי בנק</span>
                                    </div>
                                    <div className="text-[12px] text-[#44403C]">
                                        {currentLoan.bankName}
                                        {currentLoan.bankBranch && <span className="text-[#78716C]"> · סניף {currentLoan.bankBranch}</span>}
                                        {currentLoan.bankAccountNum && <span className="text-[#78716C]"> · ח-ן {currentLoan.bankAccountNum}</span>}
                                    </div>
                                </div>
                            )}

                            {/* Status + Risk */}
                            <div className="px-4 py-2.5 border-t border-[#E7E5E4] flex items-center justify-between gap-2">
                                <div className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#E7E5E4] text-[#44403C]">
                                    <requestStatus.icon size={11} className={loadingCount > 0 ? 'animate-spin' : ''} />
                                    {requestStatus.label}
                                </div>
                                {(hasBorrower && loanAmount > 0) && (
                                    <div className="flex items-center gap-2">
                                        <div className="w-[48px] h-[5px] bg-[#D6D3D1] rounded-full overflow-hidden">
                                            <div className={cn("h-full rounded-full transition-all", riskLevel.bg)} style={{ width: `${riskLevel.pct}%` }} />
                                        </div>
                                        <span className="text-[10px] font-medium text-[#78716C]">{riskLevel.label}</span>
                                    </div>
                                )}
                            </div>

                            {/* AI Insight */}
                            {aiInsights.length > 0 && (
                                <div className="px-4 py-2.5 border-t border-[#E7E5E4]">
                                    <div className="flex items-start gap-2">
                                        <Sparkles size={12} className="text-[#059669] mt-0.5 shrink-0" />
                                        <div className="space-y-1">
                                            {aiInsights.slice(0, 2).map((insight, i) => (
                                                <div key={i} className={cn(
                                                    "text-[11px]",
                                                    insight.type === 'success' ? 'text-[#047857]' :
                                                    insight.type === 'warning' ? 'text-amber-600' :
                                                    insight.type === 'danger' ? 'text-red-600' :
                                                    'text-[#78716C]'
                                                )}>
                                                    {insight.text}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Compact/Full toggle */}
                        <button 
                            onClick={() => {
                                const allClosed = !openSections.vehicle && !openSections.financing && !openSections.borrower && !openSections.spouse && !openSections.documents && !openSections.suppliers;
                                setOpenSections({
                                    vehicle: allClosed,
                                    financing: allClosed,
                                    borrower: allClosed,
                                    spouse: allClosed,
                                    documents: allClosed,
                                    suppliers: allClosed,
                                });
                            }}
                            className="flex items-center gap-1.5 mx-auto mt-2.5 text-[10px] text-[#78716C] hover:text-[#059669] transition-colors"
                        >
                            {(!openSections.vehicle && !openSections.financing && !openSections.borrower && !openSections.spouse && !openSections.documents && !openSections.suppliers) 
                                ? <><Maximize2 size={10} /> הרחב הכל</>
                                : <><Minimize2 size={10} /> צמצם הכל</>
                            }
                        </button>
                    </div>
                )}

                {/* ════════════════════════════════════════════════
                    COLLAPSIBLE DETAIL SECTIONS
                   ════════════════════════════════════════════════ */}
                    <div className="px-3 pb-5 mt-1 space-y-2.5">

                        {/* ── רכב ── */}
                        <CollapsibleSection 
                            icon={Car} label="רכב" 
                            isOpen={openSections.vehicle} 
                            onToggle={() => toggleSection('vehicle')}
                            hasContent={hasVehicle}
                            badge={selectedCar ? <span className="text-[10px] text-[#86868b]">{selectedCar.condition === 'new' ? 'חדש' : selectedCar.condition === 'used' ? 'יד שניה' : 'חדש ללא רישוי'}</span> : undefined}
                        >
                            {selectedCar && (
                                <div className="group">
                                    <div className="grid grid-cols-2 gap-x-3">
                                        <DetailRow label="שנתון" value={selectedCar.year} />
                                        <DetailRow label="רישוי" value={selectedCar.plate} mono />
                                        {selectedCar.mileage !== undefined && selectedCar.mileage > 0 && <DetailRow label="ק״מ" value={selectedCar.mileage.toLocaleString()} />}
                                        {selectedCar.engineSize && <DetailRow label="מנוע" value={selectedCar.engineSize} />}
                                        {selectedCar.gearType && <DetailRow label="גיר" value={selectedCar.gearType} />}
                                        <DetailRow label="יד" value={selectedCar.prevOwnersCount} />
                                        {selectedCar.vehicleType && <DetailRow label="סוג" value={selectedCar.vehicleType} />}
                                        {selectedCar.prevOwnership && <DetailRow label="בעלות" value={selectedCar.prevOwnership} />}
                                        {selectedCar.chassisNum && <DetailRow label="שילדה" value={selectedCar.chassisNum} mono />}
                                    </div>
                                    {selectedCar.variant && <div className="text-[10px] text-[#86868b] mt-1">{selectedCar.variant}</div>}
                                    {selectedCar.identificationMethod && (
                                        <div className="text-[10px] text-[#86868b] mt-1">
                                            זוהה: <span className="text-[#1d1d1f] font-medium">{
                                                selectedCar.identificationMethod === 'plate' ? 'לוחית רישוי' :
                                                selectedCar.identificationMethod === 'levi_itzhak' ? 'מחירון לוי יצחק' :
                                                selectedCar.identificationMethod === 'transport_ministry' ? 'משרד התחבורה' : 'הזנה ידנית'
                                            }</span>
                                        </div>
                                    )}
                                </div>
                            )}
                        </CollapsibleSection>

                        {/* ── בקשת מימון ── */}
                        <CollapsibleSection 
                            icon={Wallet} label="בקשת מימון"
                            isOpen={openSections.financing} 
                            onToggle={() => toggleSection('financing')}
                            hasContent={hasFinancing}
                        >
                            {currentLoan.financingIntentMode && currentLoan.financingIntentMode !== 'by_downpayment' && (
                                <div className="text-[10px] text-[#2457F5] bg-[#f0faf5] px-2 py-0.5 rounded-md inline-block mb-1.5">
                                    {currentLoan.financingIntentMode === 'by_monthly' ? 'לפי החזר חודשי' :
                                     currentLoan.financingIntentMode === 'by_term' ? 'לפי תקופה' :
                                     currentLoan.financingIntentMode === 'by_constraints' ? 'סינון פרמטרים' :
                                     currentLoan.financingIntentMode === 'advanced' ? 'מתקדם' : 'לפי מקדמה'}
                                </div>
                            )}

                            {currentLoan.financingIntentMode === 'by_constraints' ? (
                                <div className="grid grid-cols-2 gap-x-3">
                                    <DetailRow label="מקדמה" value={
                                        currentLoan.constraintDownPaymentMode === 'range'
                                            ? `₪${(currentLoan.constraintDownPaymentMin || 0).toLocaleString()}–₪${(currentLoan.constraintDownPaymentMax || 0).toLocaleString()}`
                                            : currentLoan.constraintDownPaymentExact ? `₪${currentLoan.constraintDownPaymentExact.toLocaleString()}` : undefined
                                    } />
                                    {currentLoan.constraintMaxMonthlyPayment !== undefined && currentLoan.constraintMaxMonthlyPayment > 0 && (
                                        <DetailRow label="מקס׳ חודשי" value={`₪${currentLoan.constraintMaxMonthlyPayment.toLocaleString()}`} />
                                    )}
                                    <DetailRow label="תקופה" value={
                                        currentLoan.constraintTermMode === 'range'
                                            ? `${currentLoan.constraintTermMin || 12}–${currentLoan.constraintTermMax || 100} חוד׳`
                                            : currentLoan.constraintTermExact ? `${currentLoan.constraintTermExact} חוד׳` : undefined
                                    } />
                                    <DetailRow label="בלון" value={
                                        (currentLoan.balloonMode || currentLoan.constraintBalloon) === 'no' ? 'לא' :
                                        (currentLoan.balloonMode || currentLoan.constraintBalloon) === 'allowed' ? 'מותר' :
                                        (currentLoan.balloonMode || currentLoan.constraintBalloon) === 'required' ? 'חייב' : undefined
                                    } />
                                </div>
                            ) : (
                                <div className="grid grid-cols-2 gap-x-3">
                                    <DetailRow label="סכום הלוואה" value={loanAmount > 0 ? `₪${loanAmount.toLocaleString()}` : undefined} />
                                    {downPayment > 0 && <DetailRow label="מקדמה" value={`₪${downPayment.toLocaleString()}`} />}
                                    {currentLoan.dealAmount !== undefined && currentLoan.dealAmount > 0 && <DetailRow label="מחיר רכב" value={`₪${currentLoan.dealAmount.toLocaleString()}`} />}
                                    {currentLoan.loanTermMonths && <DetailRow label="תקופה" value={`${currentLoan.loanTermMonths} חוד׳`} />}
                                    {monthlyPayment > 0 && <DetailRow label="החזר חודשי" value={`₪${monthlyPayment.toLocaleString()}`} />}
                                </div>
                            )}
                            {currentLoan.repaymentDay !== undefined && <DetailRow label="יום תשלום" value={`${currentLoan.repaymentDay} בחודש`} />}

                            {/* Selected Offer inside financing */}
                            {selectedOffer && (
                                <div className="mt-2 bg-[#e6f7ef]/60 rounded-xl p-2.5 border border-[#2457F5]/10">
                                    <div className="flex items-center gap-2">
                                        <SupplierLogo supplier={selectedOffer.id} size="xs" />
                                        <span className="text-[12px] font-semibold text-[#2457F5]">{selectedOffer.name}</span>
                                    </div>
                                    <div className="flex items-center gap-3 mt-1.5 text-[11px] text-[#2457F5]/80">
                                        <span>ריבית {selectedOffer.offer?.interestRate}%</span>
                                        <span className="text-[#2457F5]/30">·</span>
                                        <span className="font-semibold">₪{selectedOffer.offer?.monthlyPayment.toLocaleString()}/חוד׳</span>
                                        {selectedOffer.offer?.months && (<>
                                            <span className="text-[#2457F5]/30">·</span>
                                            <span>{selectedOffer.offer.months} חוד׳</span>
                                        </>)}
                                    </div>
                                </div>
                            )}

                            {/* Gap alert */}
                            {approvedAmount > 0 && approvedAmount < vehiclePrice && (
                                <div className="mt-2 flex items-center gap-1.5 bg-amber-50 rounded-lg px-2.5 py-1.5 border border-amber-200/50">
                                    <AlertTriangle size={11} className="text-amber-500 shrink-0" />
                                    <span className="text-[10px] text-amber-700">פער של ₪{(vehiclePrice - approvedAmount).toLocaleString()} בין מחיר הרכב לאישור</span>
                                </div>
                            )}
                        </CollapsibleSection>

                        {/* ── לווה ── */}
                        <CollapsibleSection 
                            icon={User} label="לווה"
                            isOpen={openSections.borrower} 
                            onToggle={() => toggleSection('borrower')}
                            hasContent={hasBorrower}
                            badge={hasBorrower ? <span className="text-[10px] text-[#86868b]">{currentLoan.firstName} {currentLoan.lastName}</span> : undefined}
                        >
                            {/* Personal */}
                            <div className="grid grid-cols-2 gap-x-3">
                                <DetailRow label="שם" value={currentLoan.firstName ? `${currentLoan.firstName} ${currentLoan.lastName}` : undefined} />
                                <DetailRow label="ת.ז" value={currentLoan.customerId} mono />
                                <DetailRow label="טלפון" value={currentLoan.customerPhone} mono />
                                {currentLoan.birthDate && <DetailRow label="תאריך לידה" value={currentLoan.birthDate} />}
                                {currentLoan.gender && <DetailRow label="מין" value={currentLoan.gender} />}
                                {currentLoan.maritalStatus && <DetailRow label="מצב משפחתי" value={currentLoan.maritalStatus} />}
                                {currentLoan.childrenCount !== undefined && currentLoan.childrenCount > 0 && <DetailRow label="ילדים" value={currentLoan.childrenCount} />}
                            </div>

                            {/* Address sub-section */}
                            {hasAddress && (
                                <div className="mt-3 pt-3 border-t border-[#e5e5ea]/60">
                                    <div className="flex items-center gap-2 mb-2">
                                        <MapPin size={12} className="text-[#8e8e93]" />
                                        <span className="text-[11px] font-semibold text-[#8e8e93] tracking-wide">כתובת</span>
                                    </div>
                                    <div className="grid grid-cols-2 gap-x-3">
                                        <DetailRow label="עיר" value={currentLoan.city} />
                                        {currentLoan.street && <DetailRow label="רחוב" value={`${currentLoan.street} ${currentLoan.houseNum || ''}`} />}
                                        {currentLoan.aptNum && <DetailRow label="דירה" value={currentLoan.aptNum} />}
                                        {currentLoan.postalCode && <DetailRow label="מיקוד" value={currentLoan.postalCode} mono />}
                                        {currentLoan.isHomeOwner !== undefined && <DetailRow label="בעלות דירה" value={currentLoan.isHomeOwner ? 'כן' : 'לא'} />}
                                        {currentLoan.hasMortgage && <DetailRow label="משכנתא" value={currentLoan.mortgageAmount ? `₪${currentLoan.mortgageAmount.toLocaleString()}` : 'כן'} />}
                                    </div>
                                </div>
                            )}

                            {/* Employment sub-section */}
                            {hasEmployment && (
                                <div className="mt-3 pt-3 border-t border-[#e5e5ea]/60">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Briefcase size={12} className="text-[#8e8e93]" />
                                        <span className="text-[11px] font-semibold text-[#8e8e93] tracking-wide">תעסוקה</span>
                                    </div>
                                    <div className="grid grid-cols-2 gap-x-3">
                                        {currentLoan.employmentType && <DetailRow label="סוג" value={currentLoan.employmentType} />}
                                        {currentLoan.employerName && <DetailRow label="מעסיק" value={currentLoan.employerName} />}
                                        {currentLoan.jobTitle && <DetailRow label="תפקיד" value={currentLoan.jobTitle} />}
                                        {currentLoan.workSeniorityMonths !== undefined && currentLoan.workSeniorityMonths > 0 && <DetailRow label="ותק" value={currentLoan.workSeniorityMonths >= 12 ? `${Math.floor(currentLoan.workSeniorityMonths / 12)} שנים` : `${currentLoan.workSeniorityMonths} חוד׳`} />}
                                        {monthlyIncome > 0 && <DetailRow label="הכנסה נטו" value={`₪${monthlyIncome.toLocaleString()}`} />}
                                        {currentLoan.monthlyIncomeGross && <DetailRow label="הכנסה ברוטו" value={`₪${Number(currentLoan.monthlyIncomeGross).toLocaleString()}`} />}
                                        {currentLoan.additionalIncomeNet !== undefined && currentLoan.additionalIncomeNet > 0 && <DetailRow label="הכנסה נוספת" value={`₪${currentLoan.additionalIncomeNet.toLocaleString()}`} />}
                                    </div>
                                </div>
                            )}

                            {/* Bank sub-section */}
                            {hasBank && (
                                <div className="mt-3 pt-3 border-t border-[#e5e5ea]/60">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Landmark size={12} className="text-[#8e8e93]" />
                                        <span className="text-[11px] font-semibold text-[#8e8e93] tracking-wide">בנקאות</span>
                                    </div>
                                    <div className="grid grid-cols-2 gap-x-3">
                                        <DetailRow label="בנק" value={currentLoan.bankName} />
                                        {currentLoan.bankBranch && <DetailRow label="סניף" value={currentLoan.bankBranch} />}
                                        {currentLoan.bankAccountNum && <DetailRow label="חשבון" value={currentLoan.bankAccountNum} mono />}
                                    </div>
                                    {currentLoan.isAccountRestricted && (
                                        <div className="flex items-center gap-1 mt-1"><AlertTriangle size={10} className="text-amber-500" /><span className="text-[10px] text-amber-600 font-medium">חשבון מוגבל</span></div>
                                    )}
                                </div>
                            )}

                            {/* Financial Profile sub-section */}
                            {hasFinancialProfile && (
                                <div className="mt-3 pt-3 border-t border-[#e5e5ea]/60">
                                    <div className="flex items-center gap-2 mb-2">
                                        <CreditCard size={12} className="text-[#8e8e93]" />
                                        <span className="text-[11px] font-semibold text-[#8e8e93] tracking-wide">פרופיל פיננסי</span>
                                    </div>
                                    <div className="grid grid-cols-2 gap-x-3">
                                        {currentLoan.totalCreditLimit !== undefined && <DetailRow label="מסגרת אשראי" value={`₪${currentLoan.totalCreditLimit.toLocaleString()}`} />}
                                        {currentLoan.otherLoansMonthlyPayment !== undefined && currentLoan.otherLoansMonthlyPayment > 0 && <DetailRow label="הלוואות אחרות" value={`₪${currentLoan.otherLoansMonthlyPayment.toLocaleString()}/חוד׳`} />}
                                        {currentLoan.hasCheques && <DetailRow label="צ׳קים" value="כן" />}
                                    </div>
                                    {currentLoan.bouncedChequesLast3Months && (
                                        <div className="flex items-center gap-1 mt-1"><AlertTriangle size={10} className="text-red-500" /><span className="text-[10px] text-red-600 font-medium">צ׳קים חוזרים 3 חודשים אחרונים</span></div>
                                    )}
                                </div>
                            )}

                            {/* Compliance sub-section */}
                            {hasCompliance && (
                                <div className="mt-3 pt-3 border-t border-[#e5e5ea]/60">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Shield size={12} className="text-amber-500" />
                                        <span className="text-[11px] font-semibold text-amber-600 tracking-wide">דגלי ציות</span>
                                    </div>
                                    <div className="space-y-1">
                                        {currentLoan.isPep && <div className="flex items-center gap-1.5 text-[10px]"><AlertTriangle size={9} className="text-amber-500" /><span className="text-amber-700 font-medium">אישיות ציבורית בכירה (PEP)</span></div>}
                                        {currentLoan.isForeignResident && <div className="flex items-center gap-1.5 text-[10px]"><AlertTriangle size={9} className="text-amber-500" /><span className="text-amber-700 font-medium">תושב חוץ</span></div>}
                                        {currentLoan.hasCriminalProceedings && <div className="flex items-center gap-1.5 text-[10px]"><AlertTriangle size={9} className="text-amber-500" /><span className="text-amber-700 font-medium">הליכים פליליים</span></div>}
                                        {currentLoan.actingForCorporation && <div className="flex items-center gap-1.5 text-[10px]"><AlertTriangle size={9} className="text-amber-500" /><span className="text-amber-700 font-medium">פועל בשם תאגיד</span></div>}
                                    </div>
                                </div>
                            )}
                        </CollapsibleSection>

                        {/* ── בן/בת זוג ── */}
                        <CollapsibleSection 
                            icon={Heart} label="בן/בת זוג"
                            isOpen={openSections.spouse} 
                            onToggle={() => toggleSection('spouse')}
                            hasContent={hasSpouse}
                            badge={hasSpouse ? <span className="text-[10px] text-[#86868b]">{currentLoan.spouseName}</span> : undefined}
                        >
                            <div className="grid grid-cols-2 gap-x-3">
                                <DetailRow label="שם" value={currentLoan.spouseName} />
                                {currentLoan.spouseId && <DetailRow label="ת.ז" value={currentLoan.spouseId} mono />}
                                {currentLoan.spousePhone && <DetailRow label="טלפון" value={currentLoan.spousePhone} mono />}
                                {currentLoan.spouseIncome !== undefined && currentLoan.spouseIncome > 0 && <DetailRow label="הכנסה" value={`₪${currentLoan.spouseIncome.toLocaleString()}`} />}
                            </div>
                        </CollapsibleSection>

                        {/* ── מסמכים ── */}
                        <CollapsibleSection 
                            icon={FileText} label="מסמכים"
                            isOpen={openSections.documents} 
                            onToggle={() => toggleSection('documents')}
                            hasContent={hasDocs}
                            badge={currentLoan.documents.length > 0 ? (
                                <span className="text-[9px] bg-blue-100 text-#2457F5 px-1.5 py-0.5 rounded-full font-medium">{currentLoan.documents.length} הועלו</span>
                            ) : undefined}
                        >
                            {currentLoan.documents.length > 0 ? (
                                <div className="space-y-1">
                                    {currentLoan.documents.map(doc => (
                                        <div key={doc.id} className="flex items-center justify-between text-[11px] py-0.5">
                                            <span className="text-[#1d1d1f]">{doc.name}</span>
                                            <span className={cn("font-medium text-[10px]", doc.status === 'complete' ? "text-#0f44d9" : doc.status === 'analyzing' ? "text-[#2457F5]" : doc.status === 'scanning' ? "text-amber-500" : "text-[#86868b]")}>
                                                {doc.status === 'complete' ? 'אומת' : doc.status === 'analyzing' ? 'מעבד' : doc.status === 'scanning' ? 'סורק' : 'ממתין'}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <span className="text-[11px] text-[#86868b]">טרם הועלו מסמכים</span>
                            )}
                            {currentLoan.signatures.length > 0 && (
                                <div className="flex items-center gap-1 mt-1.5"><CheckCircle2 size={10} className="text-#eff6ff0" /><span className="text-[10px] text-#0f44d9 font-medium">{currentLoan.signatures.length} חתימות</span></div>
                            )}
                        </CollapsibleSection>

                        {/* ── סטטוס שידור ── */}
                        <CollapsibleSection 
                            icon={Building2} label="סטטוס שידור"
                            isOpen={openSections.suppliers} 
                            onToggle={() => toggleSection('suppliers')}
                            hasContent={hasSuppliers}
                            badge={
                                <div className="flex items-center gap-1">
                                    {loadingCount > 0 && (
                                        <span className="text-[9px] bg-[#e6f7ef] text-[#2457F5] px-1.5 py-0.5 rounded-full font-medium flex items-center gap-0.5">
                                            <Loader2 size={8} className="animate-spin" /> {loadingCount}
                                        </span>
                                    )}
                                    {approvedCount > 0 && (
                                        <span className="text-[9px] bg-blue-100 text-#2457F5 px-1.5 py-0.5 rounded-full font-medium">{approvedCount} אישורים</span>
                                    )}
                                </div>
                            }
                        >
                            {/* Mode badges */}
                            <div className="flex items-center gap-1 mb-2">
                                {!isShowCustomer && (
                                    <span className="text-[8px] bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded-full font-medium flex items-center gap-0.5">
                                        <EyeOff size={8} /> סוכן
                                    </span>
                                )}
                                <span className="text-[8px] bg-[#f5f5f7] text-[#86868b] px-1.5 py-0.5 rounded-full font-medium flex items-center gap-0.5">
                                    {preferences.broadcastMode === 'parallel' 
                                        ? <><Layers size={8} /> מקביל</>
                                        : <><ListOrdered size={8} /> לפי סדר</>
                                    }
                                </span>
                                {isShowCustomer && (
                                    <Dialog open={editSuppliersOpen} onOpenChange={setEditSuppliersOpen}>
                                        <DialogTrigger asChild>
                                            <button className="p-1 rounded-md hover:bg-[#2457F5]/10 text-[#2457F5] transition-all" title="עריכת מממנים לבקשה זו">
                                                <Pencil size={10} strokeWidth={2.5} />
                                            </button>
                                        </DialogTrigger>
                                        <DialogContent className="max-w-sm p-0 border border-[#d2d2d7]/30 rounded-2xl overflow-hidden">
                                            <DialogTitle className="sr-only">עריכת מממנים</DialogTitle>
                                            <DialogDescription className="sr-only">שינוי חברות מימון לבקשה הנוכחית</DialogDescription>
                                            <EditSuppliersModal />
                                        </DialogContent>
                                    </Dialog>
                                )}
                            </div>

                            {/* Supplier list */}
                            <div className="space-y-0.5">
                                {relevantSuppliers.map((s) => {
                                    const hasOffer = s.status === 'go' && s.offer;
                                    return (
                                        <div key={s.id} className={cn(
                                            "text-[11px] rounded-lg transition-colors",
                                            s.status === 'go' ? "bg-#eff6ff/50" :
                                            s.status === 'error' ? "bg-red-50/50" :
                                            s.status === 'loading' ? "bg-[#e6f7ef]/30" :
                                            "hover:bg-[#f5f5f7]"
                                        )}>
                                            <div className="flex items-center justify-between py-1.5 px-2">
                                                <div className="flex items-center gap-1.5 min-w-0">
                                                    <SupplierLogo supplier={s.id} size="xs" muted={s.status === 'no_go' || s.status === 'error' || s.status === 'stopped'} />
                                                    {supplierStatusIcon(s.status)}
                                                    <span className="text-[#1d1d1f] truncate">{s.name}</span>
                                                </div>
                                                <div className="flex items-center gap-1 shrink-0">
                                                    <div className="text-left">
                                                        <span className={cn("text-[10px] block", supplierStatusColor(s.status))}>
                                                            {supplierStatusLabel(s.status)}
                                                        </span>
                                                        {s.lastUpdated && s.status !== 'idle' && s.status !== 'queued' && (
                                                            <span className="text-[8px] text-[#c7c7cc] block">{formatRelativeTime(s.lastUpdated)}</span>
                                                        )}
                                                    </div>
                                                    {s.status === 'error' && (
                                                        <button 
                                                            onClick={() => retrySupplierDispatch(s.id)}
                                                            className="p-1 rounded-md hover:bg-red-100 text-red-500 transition-all"
                                                            title="נסה שוב"
                                                        >
                                                            <RotateCw size={10} />
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                            {hasOffer && (
                                                <div className="flex items-center gap-2 text-[9px] px-2 pb-1.5 pt-0 mr-6 text-#0f44d9">
                                                    <span>ריבית <span className="font-semibold">{s.offer?.interestRate}%</span></span>
                                                    <span className="text-[#2457F5]">·</span>
                                                    <span>₪<span className="font-semibold">{s.offer?.monthlyPayment.toLocaleString()}</span>/חוד׳</span>
                                                    {s.offer?.months && (<>
                                                        <span className="text-[#2457F5]">·</span>
                                                        <span>{s.offer.months} חוד׳</span>
                                                    </>)}
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </CollapsibleSection>
                    </div>
            </div>
        </div>
    );
};
