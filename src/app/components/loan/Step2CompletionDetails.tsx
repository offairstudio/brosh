import React, { useState } from 'react';
import { useLoan, LoanApplication, FieldLevel } from '@/app/context/LoanContext';
import { cn } from '@/lib/utils';
import {
    Check, ArrowLeft, ArrowRight, Loader2, CheckCircle2,
    User, Home, Briefcase, Wallet, HelpCircle, ShieldCheck,
    Sparkles, UserCheck, ChevronDown, PenTool, AlertTriangle, Building2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/app/components/ui/tooltip";

// --- SmartInput (duplicated for standalone use) ---
const SmartInput = ({ field, label, type = "text", required = false, level = 'B', placeholder, options, helperText, ...props }: any) => {
  const { currentLoan, getFieldState, handleFieldEditAttempt, viewMode, highlightedField } = useLoan();
  const fieldState = getFieldState(field, level as FieldLevel); 
  const value = currentLoan[field as keyof LoanApplication];
  const sourceDoc = currentLoan.fieldSources?.[field];
  
  const isLocked = fieldState === 'locked';
  const isWarning = fieldState === 'locked-warning';
  const isAi = fieldState === 'auto-filled';
  const isHighlighted = highlightedField === field;

  const [localHighlight, setLocalHighlight] = useState(false);
  React.useEffect(() => {
      if (isHighlighted) {
          setLocalHighlight(true);
          const timer = setTimeout(() => setLocalHighlight(false), 2000);
          return () => clearTimeout(timer);
      }
  }, [isHighlighted]);

  const handleChange = async (e: any) => {
      const newValue = type === 'checkbox' ? e.target.checked : 
                       type === 'number' ? (e.target.value === '' ? '' : Number(e.target.value)) : e.target.value;
      if (viewMode) return;
      await handleFieldEditAttempt(field, level as FieldLevel, newValue);
  };

  const baseInputClasses = cn(
      "w-full bg-[#f5f5f7] border-0 outline-none transition-all text-[#1d1d1f] font-medium placeholder:text-[#86868b]/50 focus:bg-white focus:ring-2 focus:ring-[#2457F5]/20 focus:shadow-sm h-[44px]",
      type === 'checkbox' ? "rounded-xl p-4 flex items-center gap-3 cursor-pointer h-auto bg-white border border-[#d2d2d7]/50 hover:border-[#2457F5]/50" : "px-4 rounded-xl",
      isLocked && "opacity-50 cursor-not-allowed bg-[#f5f5f7]",
      isAi && "focus:ring-[#af52de]/20",
      localHighlight && "ring-2 ring-[#af52de] ring-offset-2",
      isWarning && "pr-10",
      (isLocked || isAi) && "pl-10"
  );

  if (type === 'checkbox') {
      return (
        <div className={cn("space-y-2 w-full relative group transition-all duration-500", localHighlight && "scale-[1.02]")}>
            <label className={cn(baseInputClasses, value && "bg-[#f0faf5] border-[#2457F5]/30")}>
                <div className="relative flex items-center justify-center">
                    <input type="checkbox" checked={!!value} onChange={handleChange} disabled={isLocked} className="peer appearance-none w-5 h-5 border-2 border-[#d2d2d7] rounded-md focus:ring-0 checked:bg-[#2457F5] checked:border-[#2457F5] transition-all" />
                    <Check size={12} className="absolute text-white opacity-0 peer-checked:opacity-100 pointer-events-none" strokeWidth={3} />
                </div>
                <span className="text-[13px] font-medium text-[#1d1d1f]">{label}</span>
                {isAi && (
                    <TooltipProvider><Tooltip><TooltipTrigger asChild>
                        <span className="mr-auto cursor-help flex items-center"><Sparkles size={14} className="text-[#af52de]" /></span>
                    </TooltipTrigger><TooltipContent className="bg-[#1d1d1f] text-white border-0"><p>הוזן אוטומטית מתוך: {sourceDoc}</p></TooltipContent></Tooltip></TooltipProvider>
                )}
            </label>
            {helperText && <p className="text-[11px] text-[#86868b] px-1 leading-relaxed">{helperText}</p>}
        </div>
      );
  }

  if (options) {
      return (
        <div className={cn("space-y-2 w-full relative group transition-all duration-500", localHighlight && "scale-[1.02]")}>
            <div className="flex justify-between items-center px-1">
                <div className="flex items-center gap-1">
                    <label className="text-[13px] font-medium text-[#86868b]">{label}</label>
                    {required && <span className="text-[#ff3b30] text-xs">*</span>}
                </div>
            </div>
            <div className="relative">
                <select value={value || ''} onChange={handleChange} disabled={isLocked}
                    className={cn(baseInputClasses, "appearance-none pr-4 pl-10")}>
                    <option value="">בחר...</option>
                    {options.map((opt: any) => (<option key={opt.value} value={opt.value}>{opt.label}</option>))}
                </select>
                <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-2 text-[#86868b]">
                     <ChevronDown size={16} className="pointer-events-none" />
                </div>
            </div>
            {helperText && <p className="text-[11px] text-[#86868b] px-1 leading-relaxed">{helperText}</p>}
        </div>
      );
  }

  return (
    <div className={cn("space-y-2 w-full relative group transition-all duration-500", localHighlight && "scale-[1.02]")}>
      <div className="flex justify-between items-center px-1">
          <div className="flex items-center gap-1">
              <label className="text-[13px] font-medium text-[#86868b]">{label}</label>
              {required && <span className="text-[#ff3b30] text-xs">*</span>}
          </div>
      </div>
      <div className="relative">
          <input required={required} type={type} disabled={isLocked} placeholder={placeholder}
            className={baseInputClasses} value={value || ''} onChange={handleChange} {...props} />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none">
               {isWarning && <AlertTriangle size={14} className="text-[#ff9f0a]" />}
          </div>
          <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-2 text-[#86868b]">
               {isAi && (
                   <TooltipProvider><Tooltip><TooltipTrigger asChild>
                       <span className="cursor-help flex items-center"><Sparkles size={14} className="text-[#af52de]" /></span>
                   </TooltipTrigger><TooltipContent className="bg-[#1d1d1f] text-white border-0"><p>הוזן אוטומטית מתוך: {sourceDoc}</p></TooltipContent></Tooltip></TooltipProvider>
               )}
          </div>
      </div>
      {helperText && <p className="text-[11px] text-[#86868b] px-1 leading-relaxed">{helperText}</p>}
    </div>
  );
};

// --- Collapsible Section ---
const CollapsibleSection = ({ id, title, icon: Icon, children, fields, currentLoan, expandedSection, setExpandedSection }: any) => {
    const isSectionComplete = (fields: string[]) => {
        return fields.every(f => {
            const val = currentLoan[f as keyof LoanApplication];
            return val !== undefined && val !== '' && val !== null;
        });
    };

    const isOpen = expandedSection === id;
    const complete = isSectionComplete(fields);

    return (
        <div className={cn(
            "bg-white border transition-all duration-300 rounded-2xl overflow-hidden shadow-sm",
            isOpen ? "border-[#2457F5]/40 ring-2 ring-[#2457F5]/5" : "border-[#d2d2d7]/30 hover:border-[#d2d2d7]"
        )}>
            <button onClick={() => setExpandedSection(isOpen ? null : id)} className="w-full p-5 flex items-center justify-between group">
                <div className="flex items-center gap-3">
                    <div className={cn("w-9 h-9 rounded-full flex items-center justify-center transition-colors",
                        complete ? "bg-[#e6f7ef] text-[#2457F5]" : isOpen ? "bg-[#2457F5] text-white" : "bg-[#f5f5f7] text-[#86868b]"
                    )}>
                        {complete ? <CheckCircle2 size={18} /> : <Icon size={18} />}
                    </div>
                    <div className="text-right">
                        <h3 className={cn("text-[15px] font-semibold", complete ? "text-[#2457F5]" : "text-[#1d1d1f]")}>{title}</h3>
                        {complete && <p className="text-[11px] text-[#2457F5] mt-0.5">הושלם</p>}
                    </div>
                </div>
                <div className={cn("transition-transform duration-300 text-[#86868b]", isOpen ? "rotate-180" : "")}>
                    <ChevronDown size={18} />
                </div>
            </button>
            
            <AnimatePresence>
                {isOpen && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                        <div className="p-5 pt-0 border-t border-[#f5f5f7] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-5 mt-2">
                            {children}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

// --- Step 2: Completion Details ---
export const Step2CompletionDetails = () => {
    const { currentLoan, setActiveStep, updateLoanField } = useLoan();
    const [expandedSection, setExpandedSection] = useState<string | null>('personal');

    // Count how many suppliers are still loading
    const loadingCount = currentLoan.supplierResults.filter(s => s.status === 'loading').length;
    const approvedCount = currentLoan.supplierResults.filter(s => s.status === 'go').length;
    const hasResults = currentLoan.supplierResults.some(s => s.status !== 'idle' && s.status !== 'queued');

    return (
        <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
            <div className="flex items-start gap-3">
                <button onClick={() => setActiveStep(1)} className="mt-1 w-9 h-9 rounded-xl bg-[#f5f5f7] flex items-center justify-center text-[#86868b] hover:text-[#1d1d1f] hover:bg-[#e5e5ea] transition-colors shrink-0">
                    <ArrowRight size={18} />
                </button>
                <div>
                    <h1 className="text-[26px] font-semibold text-[#1d1d1f] tracking-tight mb-1">השלמת פרטים</h1>
                    <p className="text-[#86868b] text-[15px]">השלימו את פרטי הלווה בזמן שאישורי המממנים מתקבלים ברקע.</p>
                </div>
            </div>

            {/* Background dispatch status banner */}
            {loadingCount > 0 && (
                <div className="flex items-center gap-3 bg-[#e6f7ef] border border-[#2457F5]/20 rounded-xl p-3">
                    <Loader2 size={16} className="text-[#2457F5] animate-spin shrink-0" />
                    <div className="flex-1">
                        <span className="text-[13px] font-medium text-[#2457F5]">שידור רץ ברקע — {loadingCount} ממתינים לתשובה</span>
                        {approvedCount > 0 && (
                            <span className="text-[12px] text-[#0f44d9] mr-2">• {approvedCount} אושרו</span>
                        )}
                    </div>
                </div>
            )}
            {loadingCount === 0 && hasResults && (
                <div className="flex items-center gap-3 bg-[#eff6ff] border border-blue-200/60 rounded-xl p-3">
                    <CheckCircle2 size={16} className="text-[#0f44d9] shrink-0" />
                    <span className="text-[13px] font-medium text-[#2457F5]">
                        השידור הסתיים — {approvedCount} אישורים התקבלו
                    </span>
                </div>
            )}

            {/* ════════════��═══════════════════════════════════════════
                COLLAPSIBLE FORM SECTIONS
               ════════════════════════════════════════════════════════ */}
            <div className="space-y-3">

                {/* ── 1. פרטים אישיים (לווה/נציג) ── */}
                <CollapsibleSection
                    id="personal"
                    title={currentLoan.entityType === 'company' ? 'פרטים אישיים של הנציג' : 'פרטים אישיים'}
                    icon={User}
                    fields={['firstName', 'lastName', 'gender', 'birthDate', 'idIssueDate', 'maritalStatus']}
                    currentLoan={currentLoan} expandedSection={expandedSection} setExpandedSection={setExpandedSection}>
                    {/* Row 1: Name + Gender */}
                    <SmartInput field="firstName" label="שם פרטי" required level="B" />
                    <SmartInput field="lastName" label="שם משפחה" required level="B" />
                    <SmartInput field="gender" label="מגדר" options={[{label: 'זכר', value: 'male'}, {label: 'נקבה', value: 'female'}]} required level="B" />
                    {/* Row 2: Dates */}
                    <SmartInput field="birthDate" label="תאריך לידה" type="date" required level="B" />
                    <SmartInput field="idIssueDate" label="תאריך הנפקת ת.ז" type="date" required level="B" helperText="* חייבת להיות בתוקף (עד 10 שנים)" />
                    {/* Row 3: Family */}
                    <SmartInput field="maritalStatus" label="מצב משפחתי" options={[
                        {label: 'רווק/ה', value: 'single'}, {label: 'נשוי/אה', value: 'married'},
                        {label: 'גרוש/ה', value: 'divorced'}, {label: 'אלמן/ה', value: 'widowed'}
                    ]} required level="B" />
                    <SmartInput 
                        field="childrenCount" 
                        label='מספר ילדים ("עד גיל 18")' 
                        options={[
                            {label: '1', value: 1},
                            {label: '2', value: 2},
                            {label: '3', value: 3},
                            {label: '4', value: 4},
                            {label: '5', value: 5},
                            {label: '6 ומעלה', value: '6+'}
                        ]}
                        level="B" 
                    />
                    <SmartInput field="email" label='דוא"ל' type="email" level="B" />
                </CollapsibleSection>

                {/* ══════════════════════════════════════════════════════
                    COMPANY SECTIONS (only when entityType = company)
                   ══════════════════════════════════════════════════════ */}


                {/* ── 2. פרטי חברה נוספים ── */}
                {currentLoan.entityType === 'company' && (
                    <CollapsibleSection id="company_additional" title="פרטי חברה נוספים" icon={Building2}
                        fields={['signatoryName', 'businessActivity']}
                        currentLoan={currentLoan} expandedSection={expandedSection} setExpandedSection={setExpandedSection}>
                        {/* Signatory Information */}
                        <div className="col-span-full">
                            <h4 className="text-[11px] font-semibold text-[#86868b] uppercase tracking-wide mb-4">מורשה חתימה</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-5">
                                <SmartInput
                                    field="signatoryName"
                                    label="שם מלא"
                                    level="B"
                                />
                                <SmartInput
                                    field="signatoryId"
                                    label="תעודת זהות"
                                    level="B"
                                />
                                <SmartInput
                                    field="signatoryTitle"
                                    label="תפקיד בחברה"
                                    level="B"
                                />
                                <SmartInput
                                    field="signatoryPhone"
                                    label="טלפון נייד"
                                    level="B"
                                />
                            </div>
                        </div>

                        {/* Business Information */}
                        <div className="col-span-full pt-3 mt-3 border-t border-[#f5f5f7]">
                            <h4 className="text-[11px] font-semibold text-[#86868b] uppercase tracking-wide mb-4">פעילות עסקית</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-5">
                                <SmartInput
                                    field="businessActivity"
                                    label="תחום פעילות"
                                    options={[
                                        {label: 'טכנולוגיה והייטק', value: 'tech'},
                                        {label: 'מסחר וקמעונאות', value: 'retail'},
                                        {label: 'בנייה ונדל״ן', value: 'construction'},
                                        {label: 'תעשייה וייצור', value: 'manufacturing'},
                                        {label: 'שירותים', value: 'services'},
                                        {label: 'תחבורה ולוגיסטיקה', value: 'transport'},
                                        {label: 'אחר', value: 'other'}
                                    ]}
                                    level="B"
                                />
                                {currentLoan.businessActivity === 'other' && (
                                    <SmartInput
                                        field="businessActivityOther"
                                        label="תיאור תחום פעילות"
                                        level="B"
                                    />
                                )}
                                <SmartInput
                                    field="yearsInBusiness"
                                    label="שנות פעילות"
                                    type="number"
                                    level="B"
                                />
                                <SmartInput
                                    field="numberOfEmployees"
                                    label="מספר עובדים"
                                    type="number"
                                    level="B"
                                />
                                <SmartInput
                                    field="companyRevenue"
                                    label="מחזור שנתי (₪)"
                                    type="number"
                                    level="B"
                                />
                            </div>
                        </div>
                    </CollapsibleSection>
                )}

                {/* ── 2/3. כתובת ודיור (לווה/נציג) ── */}
                <CollapsibleSection
                    id="housing"
                    title={currentLoan.entityType === 'company' ? 'כתובת ודיור של הנציג' : 'כתובת ודיור'}
                    icon={Home}
                    fields={['city', 'street', 'houseNum']}
                    currentLoan={currentLoan} expandedSection={expandedSection} setExpandedSection={setExpandedSection}>
                    {/* Row 1: Main address */}
                    <SmartInput field="city" label="עיר" required level="B" />
                    <SmartInput field="street" label="רחוב" required level="B" />
                    <SmartInput field="houseNum" label="מספר בית" required level="B" />
                    {/* Row 2: Unit details */}
                    <SmartInput field="entrance" label="כניסה" level="B" />
                    <SmartInput field="aptNum" label="דירה" level="B" />
                    {/* Ownership toggles */}
                    <div className="col-span-full grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 mt-3 border-t border-[#f5f5f7]">
                        <SmartInput field="isHomeOwner" label="דירה בבעלות?" type="checkbox" level="B" />
                        <SmartInput field="hasMortgage" label="משלם משכנתא?" type="checkbox" level="B" />
                    </div>
                    {/* Conditional amounts */}
                    {!currentLoan.isHomeOwner && <SmartInput field="rentPayment" label="תשלום שכירות חודשי (₪)" type="number" level="B" />}
                    {currentLoan.hasMortgage && <SmartInput field="mortgageAmount" label="סכום משכנתא חודשי (₪)" type="number" level="B" />}
                </CollapsibleSection>

                {/* ── 3. תעסוקה והכנסות (לווה/נציג) ── */}
                <CollapsibleSection
                    id="employment"
                    title={currentLoan.entityType === 'company' ? 'תעסוקה והכנסות הנציג' : 'תעסוקה והכנסות הלווה'}
                    icon={Briefcase}
                    fields={['employmentType', 'monthlyIncome']}
                    currentLoan={currentLoan} expandedSection={expandedSection} setExpandedSection={setExpandedSection}>
                    {/* Row 1: Employment type + Employer */}
                    <SmartInput field="employmentType" label="סוג תעסוקה" options={[
                        {label: 'שכיר', value: 'salaried'}, {label: 'עצמאי', value: 'self_employed'},
                        {label: 'מובטל', value: 'unemployed'}, {label: 'קצבה', value: 'allowance'}, {label: 'פנסיונר', value: 'retired'}
                    ]} required level="B" />
                    {(currentLoan.employmentType === 'salaried' || currentLoan.employmentType === 'self_employed') && (
                        <SmartInput field="employerName" label="שם מקום עבודה" required level="B" />
                    )}
                    <SmartInput field="occupationField" label="תחום עיסוק" options={[
                        {label: 'הייטק', value: 'hi_tech'}, {label: 'רפואה', value: 'medicine'},
                        {label: 'חינוך', value: 'education'}, {label: 'מסחר', value: 'retail'}, {label: 'אחר', value: 'other'}
                    ]} level="B" />
                    {currentLoan.occupationField === 'other' && <SmartInput field="occupationOtherDescription" label="תיאור תחום עיסוק" level="B" />}
                    <SmartInput field="education" label="השכלה" options={[
                        {label: 'תיכונית', value: 'high_school'}, {label: 'אקדמאית', value: 'degree'}, {label: 'אחר', value: 'other'}
                    ]} level="B" />
                    {/* Income sub-group */}
                    <div className="col-span-full pt-3 mt-3 border-t border-[#f5f5f7]">
                        <h4 className="text-[11px] font-semibold text-[#86868b] uppercase tracking-wide mb-4">הכנסות</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-5">
                            <SmartInput field="monthlyIncome" label="הכנסה חודשית נטו" type="number" required level="B" />
                            <SmartInput field="householdIncome" label="הכנסה נטו משק בית" type="number" level="B" />
                            <SmartInput field="additionalIncomeNet" label="הכנסה נוספת נטו" type="number" level="B" />
                        </div>
                    </div>
                    {/* Payment Day moved from Payment Methods */}
                    <div className="col-span-full pt-3 mt-3 border-t border-[#f5f5f7]">
                        <h4 className="text-[11px] font-semibold text-[#86868b] uppercase tracking-wide mb-4">העדפות תשלום</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-5">
                            <SmartInput field="repaymentDay" label="יום פירעון חודשי" options={[
                                {label: '2 בחודש', value: 2}, {label: '10 בחודש', value: 10}, {label: '15 בחודש', value: 15}
                            ]} required level="B" />
                        </div>
                    </div>
                </CollapsibleSection>

                {/* ── 4. בן/בת זוג (only when married) ── */}
                {currentLoan.maritalStatus === 'married' && (
                    <CollapsibleSection id="spouse" title="בן/בת זוג" icon={User}
                        fields={['spouseName', 'spouseId']}
                        currentLoan={currentLoan} expandedSection={expandedSection} setExpandedSection={setExpandedSection}>
                        <SmartInput field="spouseName" label="שם מלא" level="B" />
                        <SmartInput field="spouseId" label="תעודת זהות" level="B" />
                        <SmartInput field="spousePhone" label="טלפון" level="B" />
                        <SmartInput field="spouseBirthCountry" label="ארץ לידה" level="B" />
                        <SmartInput field="spouseIncome" label="הכנסה חודשית נטו" type="number" level="B" />
                    </CollapsibleSection>
                )}

                {/* ── 5. אמצעי תשלום ── */}
                <CollapsibleSection id="financial" title="אמצעי תשלום" icon={Wallet}
                    fields={['creditCardNum']}
                    currentLoan={currentLoan} expandedSection={expandedSection} setExpandedSection={setExpandedSection}>
                    <div className="col-span-full">
                        <p className="text-[13px] text-[#86868b] mb-4">הזן את פרטי הכרטיס האשראי של הלווה</p>
                        
                        {/* Choice: Enter card or Continue without */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-5">
                            <button
                                onClick={() => updateLoanField('creditCardMode', 'enter')}
                                className={cn(
                                    "p-4 rounded-xl border-2 transition-all text-right",
                                    currentLoan.creditCardMode === 'enter'
                                        ? "border-[#2457F5] bg-[#f0faf5]"
                                        : "border-[#d2d2d7] bg-white hover:border-[#86868b]"
                                )}
                            >
                                <div className="flex items-center gap-3">
                                    <div className={cn(
                                        "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all",
                                        currentLoan.creditCardMode === 'enter'
                                            ? "border-[#2457F5] bg-[#2457F5]"
                                            : "border-[#d2d2d7]"
                                    )}>
                                        {currentLoan.creditCardMode === 'enter' && <Check size={12} className="text-white" strokeWidth={3} />}
                                    </div>
                                    <span className="text-[13px] font-semibold text-[#1d1d1f]">הזן כרטיס אשראי של הלווה</span>
                                </div>
                            </button>
                            <button
                                onClick={() => updateLoanField('creditCardMode', 'skip')}
                                className={cn(
                                    "p-4 rounded-xl border-2 transition-all text-right",
                                    currentLoan.creditCardMode === 'skip'
                                        ? "border-[#2457F5] bg-[#f0faf5]"
                                        : "border-[#d2d2d7] bg-white hover:border-[#86868b]"
                                )}
                            >
                                <div className="flex items-center gap-3">
                                    <div className={cn(
                                        "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all",
                                        currentLoan.creditCardMode === 'skip'
                                            ? "border-[#2457F5] bg-[#2457F5]"
                                            : "border-[#d2d2d7]"
                                    )}>
                                        {currentLoan.creditCardMode === 'skip' && <Check size={12} className="text-white" strokeWidth={3} />}
                                    </div>
                                    <span className="text-[13px] font-semibold text-[#1d1d1f]">המשך ללא כרטיס אשראי</span>
                                </div>
                            </button>
                        </div>

                        <AnimatePresence>
                            {currentLoan.creditCardMode === 'enter' && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="overflow-hidden"
                                >
                                    {/* Credit card sub-group */}
                                    <div className="pt-3 mt-3 border-t border-[#f5f5f7]">
                                        <h4 className="text-[11px] font-semibold text-[#86868b] uppercase tracking-wide mb-4">כרטיס אשראי</h4>
                                        <div className="space-y-5">
                                            <div>
                                                <label className="text-[13px] font-medium text-[#86868b] mb-2 block">סוגי כרטיסים</label>
                                                <div className="flex flex-wrap gap-2">
                                                    {['פלטיניום', 'זהב', 'בינלאומי', 'מקומי', 'דיירקט / נטען'].map(type => (
                                                        <button key={type}
                                                            onClick={() => {
                                                                const current = currentLoan.creditCards || [];
                                                                const next = current.includes(type) ? current.filter(t => t !== type) : [...current, type];
                                                                updateLoanField('creditCards', next);
                                                            }}
                                                            className={cn("px-3 py-1.5 rounded-lg border text-[11px] font-semibold transition-all",
                                                                currentLoan.creditCards?.includes(type) ? "bg-[#2457F5] border-[#2457F5] text-white" : "bg-white border-[#d2d2d7] text-[#1d1d1f] hover:border-[#86868b]"
                                                            )}>
                                                            {type}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-5">
                                                <SmartInput field="creditCardNum" label="מספר כרטיס" level="B" />
                                                <SmartInput field="creditCardExpiry" label="תוקף (MM/YY)" level="B" />
                                                <SmartInput field="creditCardCVV" label="CVV" level="B" />
                                                <SmartInput field="isCardEmbossed" label="פרטי הכרטיס מוטבעים?" type="checkbox" level="B" />
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </CollapsibleSection>

                {/* ── 6. ערב נוסף לעסקה ── */}
                <CollapsibleSection id="guarantor" title="ערב נוסף לעסקה" icon={UserCheck}
                    fields={['isBeneficiarySelf']}
                    currentLoan={currentLoan} expandedSection={expandedSection} setExpandedSection={setExpandedSection}>
                    <div className="col-span-full border border-[#d2d2d7]/30 bg-[#f5f5f7]/50 rounded-xl p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <UserCheck size={16} className="text-[#1d1d1f]" />
                            <span className="text-[13px] font-medium text-[#1d1d1f]">פרטי לווה / ערב</span>
                        </div>
                        <input type="checkbox" checked={!!currentLoan.hasAdditionalPayer} onChange={(e) => updateLoanField('hasAdditionalPayer', e.target.checked)} className="w-4 h-4 accent-[#2457F5] cursor-pointer" />
                    </div>

                    <AnimatePresence>
                        {currentLoan.hasAdditionalPayer && (
                            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="col-span-full mt-2">
                                <div className="border border-[#af52de]/20 rounded-2xl p-5 space-y-4 bg-[#ffffff]">
                                    <div className="flex items-center gap-2 text-[#af52de] font-semibold text-[13px]">
                                        <Sparkles size={14} /> פרטי גורם נוסף
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <SmartInput field="additionalPayerName" label="שם מלא" required level="B" />
                                        <SmartInput field="additionalPayerId" label="תעודת זהות" required level="B" />
                                        <SmartInput field="additionalPayerPhone" label="טלפון נייד" required level="B" />
                                        <SmartInput field="additionalPayerRelation" label="קרבה ללווה" options={[
                                            {label: 'בן/בת זוג', value: 'spouse'}, {label: 'הורה', value: 'parent'},
                                            {label: 'אח/אחות', value: 'sibling'}, {label: 'אחר', value: 'other'}
                                        ]} required level="B" />
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </CollapsibleSection>

                {/* ── 7. הצהרות וציות ── */}
                <CollapsibleSection id="questions" title="הצהרות וציות" icon={ShieldCheck}
                    fields={['isForeignResident', 'isNonUsPerson', 'taxResidency']}
                    currentLoan={currentLoan} expandedSection={expandedSection} setExpandedSection={setExpandedSection}>
                    {/* Beneficiary Self - moved from section 6 */}
                    <div className="col-span-full">
                        <SmartInput field="isBeneficiarySelf" label="האשראי נלקח עבור הלווה עצמו?" type="checkbox" level="B" />
                    </div>
                    {!currentLoan.isBeneficiarySelf && (
                        <div className="col-span-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2 pb-4 border-b border-[#f5f5f7]">
                            <SmartInput field="beneficiaryFirstName" label="שם פרטי (נהנה)" required level="B" />
                            <SmartInput field="beneficiaryLastName" label="שם משפחה (נהנה)" required level="B" />
                            <SmartInput field="beneficiaryId" label="ת.ז (נהנה)" required level="B" />
                            <SmartInput field="beneficiaryBirthDate" label="תאריך לידה" type="date" required level="B" />
                            <SmartInput field="beneficiaryGender" label="מגדר" options={[{label: 'זכר', value: 'male'}, {label: 'נקבה', value: 'female'}]} required level="B" />
                            <SmartInput field="beneficiaryRelation" label="סוג קרבה" required level="B" />
                        </div>
                    )}

                    {/* Repayment Source moved from Payment Methods */}
                    <SmartInput field="repaymentSource" label="מקור הכספים להחזר" options={[
                        {label: 'הכנסה מעבודה', value: 'work'}, {label: 'קצבה/פנסיה', value: 'pension'},
                        {label: 'חסכונות', value: 'savings'}, {label: 'הכנסה מנכס/השקעות', value: 'investments'},
                        {label: 'הלוואה', value: 'loan'}, {label: 'על ידי צד ג׳', value: 'third_party'}, {label: 'אחר', value: 'other'}
                    ]} required level="B" />
                    
                    {/* Tax & Residency */}
                    <SmartInput field="taxResidency" label="תושבות מס" options={[
                        {label: 'ישראל בלבד', value: 'israel_only'}, {label: 'ישראל ומדינה נוספת', value: 'israel_and_other'}
                    ]} level="B" />
                    <SmartInput field="isForeignResident" label="תושב חוץ?" type="checkbox" level="B" />
                    <SmartInput field="isNonUsPerson" label="אני מצהיר כי אינני אדם אמריקאי – Non US person (אינני אזרח ואינני תושב ארה״ב ואינני מחזיק בגרין-קארד)" type="checkbox" level="B" />
                    
                    {/* Legal declarations */}
                    <div className="col-span-full pt-3 mt-3 border-t border-[#f5f5f7]">
                        <h4 className="text-[11px] font-semibold text-[#86868b] uppercase tracking-wide mb-4">הצהרות משפטיות</h4>
                        <div className="space-y-5">
                            <SmartInput field="isPep" label="האם אתה, קרוב משפחה או שותפך העסקיים מחזיקים בתפקיד ציבורי בכיר בישראל או בחול, או בתפקיד בכיר בארגון בינלאומי" type="checkbox" level="B" />
                            {currentLoan.isPep && (
                                <SmartInput field="pepRelationType" label="סוג הקרבה" options={[
                                    {label: 'אני עצמי', value: 'self'}, {label: 'קרוב משפחה', value: 'relative'}, {label: 'שותף עסקי', value: 'partner'}
                                ]} level="B" />
                            )}
                            <SmartInput field="hasCriminalProceedings" label="האם עבור מקבל ההלוואה או מקבל המוצר התנהלו בעבר או בהווה הליכים פליליים" type="checkbox" level="B" />
                            <SmartInput field="actingForCorporation" label="פועל בשם תאגיד?" type="checkbox" level="B" />
                        </div>
                    </div>

                    {/* Additional Questions - Post Broadcast */}
                    {hasResults && (
                        <div className="col-span-full pt-3 mt-3 border-t border-[#f5f5f7]">
                            <h4 className="text-[11px] font-semibold text-[#86868b] uppercase tracking-wide mb-4">שאלות נוספות לאחר שידור</h4>
                            <div className="space-y-5">
                                <SmartInput field="hadDealerCreditReplacement" label="החלפה מאשראי דילרים" options={[
                                    {label: 'כן', value: 'yes'}, {label: 'לא', value: 'no'}
                                ]} level="B" />
                                <SmartInput field="hadAccountReturns" label="האם ללקוח היו החזרים בחשבון" options={[
                                    {label: 'כן', value: 'yes'}, {label: 'לא', value: 'no'}
                                ]} level="B" />
                                <SmartInput field="hadPreviousCreditRejection" label="האם יש סירוב קודם לאשראי" options={[
                                    {label: 'כן', value: 'yes'}, {label: 'לא', value: 'no'}
                                ]} level="B" />
                                <SmartInput field="hadMoneyLaunderingRejection" label="האם יש סירוב קודם לאשראי בגין סיבות הקשורות להלבנת הון" options={[
                                    {label: 'כן', value: 'yes'}, {label: 'לא', value: 'no'}
                                ]} level="B" />
                            </div>
                        </div>
                    )}
                </CollapsibleSection>
            </div>

            <div className="flex justify-end pt-4">
                <button 
                    onClick={() => setActiveStep(3)}
                    className="px-8 py-3 bg-[#2457F5] text-[#002817] rounded-xl font-semibold hover:bg-[#0f44d9] transition-all flex items-center gap-2 shadow-lg">
                    המשך לבחירת מסלול
                    <ArrowLeft size={16} />
                </button>
            </div>
        </motion.div>
    );
};
