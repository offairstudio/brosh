import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router';
import { cn } from '@/lib/utils';
import { useLoan, LoanApplication, LoanStatus } from '@/app/context/LoanContext';
import { getLoanById, MOCK_LOANS } from '@/app/store';
import { useDrafts } from '@/app/context/DraftsContext';
import { SupplierLogo } from '../loan/SupplierLogo';
import { CarBrandLogo } from '../loan/CarBrandLogo';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import {
  ArrowRight, Car, User, Landmark, Briefcase, Home, Heart, Shield, FileText,
  CheckCircle2, XCircle, Clock, Loader2, AlertTriangle, DollarSign,
  Edit2, RotateCcw, Copy, ChevronDown, ChevronUp, Calendar, Phone,
  Mail, MapPin, CreditCard, Building2, Calculator, Scale, Send,
  Banknote, Hash, Baby, PenTool, Eye, EyeOff, Sparkles, ExternalLink
} from 'lucide-react';

/* ─── Status Badge ─── */
const StatusBadge = ({ status, size = 'md' }: { status: string; size?: 'sm' | 'md' | 'lg' }) => {
  const config: Record<string, { bg: string; text: string; dot: string; label: string }> = {
    draft:            { bg: 'bg-[#f5f5f7]',  text: 'text-[#86868b]',  dot: 'bg-[#c7c7cc]', label: 'טיוטה' },
    submitted_first:  { bg: 'bg-[#e6f7ef]',  text: 'text-[#2457F5]',  dot: 'bg-[#2457F5]', label: 'בבדיקה ראשונית' },
    approved_initial: { bg: 'bg-[#ecfdf5]',  text: 'text-[#007a55]',  dot: 'bg-[#00bc7d]', label: 'מאושר עקרונית' },
    submitted_final:  { bg: 'bg-purple-50',   text: 'text-purple-700', dot: 'bg-purple-500', label: 'נשלח לחתימות' },
    funded:           { bg: 'bg-[#ecfdf5]',  text: 'text-[#007a55]',  dot: 'bg-[#00bc7d]', label: 'הועבר כסף' },
    rejected:         { bg: 'bg-[#fef2f2]',  text: 'text-[#e7000b]',  dot: 'bg-[#fb2c36]', label: 'נדחה' },
    signed:           { bg: 'bg-purple-50',   text: 'text-purple-700', dot: 'bg-purple-500', label: 'נחתם' },
  };
  const c = config[status] || config.draft;
  const sizeClasses = {
    sm: 'text-[11px] px-2 py-0.5',
    md: 'text-[12px] px-3 py-1',
    lg: 'text-[13px] px-4 py-1.5',
  };
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full font-medium', c.bg, c.text, sizeClasses[size])}>
      <span className={cn('w-1.5 h-1.5 rounded-full', c.dot)} />
      {c.label}
    </span>
  );
};

/* ─── Info Row ─── */
const InfoRow = ({ label, value, icon: Icon, isAi, mono }: { label: string; value: any; icon?: React.ElementType; isAi?: boolean; mono?: boolean }) => {
  if (value === undefined || value === null || value === '') return null;
  const displayVal = typeof value === 'boolean' ? (value ? 'כן' : 'לא') : typeof value === 'number' ? value.toLocaleString() : String(value);
  return (
    <div className="flex items-start gap-3 py-2.5">
      {Icon && (
        <div className="w-7 h-7 rounded-lg bg-[#f5f5f7] flex items-center justify-center text-[#86868b] shrink-0 mt-0.5">
          <Icon size={13} />
        </div>
      )}
      <div className="flex-1 min-w-0">
        <div className="text-[11px] font-medium text-[#86868b] uppercase tracking-wide">{label}</div>
        <div className={cn("text-[14px] font-semibold text-[#1d1d1f] mt-0.5", mono && "font-mono tracking-wide")}>
          {displayVal}
          {isAi && <Sparkles size={11} className="inline mr-1 text-[#af52de]" />}
        </div>
      </div>
    </div>
  );
};

/* ─── Section Card ─── */
const Section = ({ title, icon: Icon, children, defaultOpen = true, badge, actions }: {
  title: string; icon: React.ElementType; children: React.ReactNode; defaultOpen?: boolean; badge?: React.ReactNode; actions?: React.ReactNode;
}) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="bg-white border border-[#e5e5ea] rounded-2xl overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
      <button onClick={() => setOpen(!open)} className="w-full px-6 py-4 flex items-center gap-3 hover:bg-white transition-colors text-right">
        <div className="w-8 h-8 rounded-xl bg-[#f5f5f7] flex items-center justify-center text-[#2457F5] shrink-0">
          <Icon size={16} />
        </div>
        <span className="font-semibold text-[15px] text-[#1d1d1f] flex-1">{title}</span>
        {badge}
        {actions && <div onClick={(e) => e.stopPropagation()}>{actions}</div>}
        <div className={cn("text-[#86868b] transition-transform", open && "rotate-180")}>
          <ChevronDown size={16} />
        </div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
            <div className="px-6 pb-5 pt-1 border-t border-[#f5f5f7]">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* ─── Supplier Status Row ─── */
const SupplierRow = ({ result }: { result: any }) => {
  const statusConfig: Record<string, { bg: string; text: string; label: string }> = {
    go:      { bg: 'bg-#eff6ff', text: 'text-#0f44d9', label: 'אושר' },
    no_go:   { bg: 'bg-red-50',     text: 'text-red-500',     label: 'נדחה' },
    loading: { bg: 'bg-blue-50',    text: 'text-blue-500',    label: 'ממתין...' },
    error:   { bg: 'bg-red-50',     text: 'text-red-500',     label: 'שגיאה' },
    idle:    { bg: 'bg-[#f5f5f7]',  text: 'text-[#86868b]',   label: 'לא שודר' },
    queued:  { bg: 'bg-amber-50',   text: 'text-amber-600',   label: 'בתור' },
    stopped: { bg: 'bg-[#f5f5f7]',  text: 'text-[#86868b]',   label: 'הופסק' },
    referral:{ bg: 'bg-amber-50',   text: 'text-amber-600',   label: 'הפניה' },
    active_loan:{ bg: 'bg-purple-50', text: 'text-purple-600', label: 'הלוואה פעילה' },
  };
  const sc = statusConfig[result.status] || statusConfig.idle;

  return (
    <div className={cn("flex items-center gap-3 p-3 rounded-xl transition-colors", result.status === 'go' ? 'bg-#eff6ff/50' : 'hover:bg-white')}>
      <SupplierLogo supplier={result.id} size="sm" muted={result.status === 'no_go' || result.status === 'error'} />
      <span className="font-medium text-[13px] text-[#1d1d1f] flex-1">{result.name}</span>
      <span className={cn("px-2 py-0.5 rounded-md text-[11px] font-semibold", sc.bg, sc.text)}>{sc.label}</span>
      {result.offer && (
        <div className="flex items-center gap-4 text-[12px] text-[#1d1d1f]">
          <span>{result.offer.interestRate}%</span>
          <span className="font-semibold">₪{result.offer.monthlyPayment.toLocaleString()}</span>
          <span className="text-[#86868b]">{result.offer.months}ח׳</span>
        </div>
      )}
    </div>
  );
};

/* ═══════════════════════════════════════════════
   Main Component
   ═══════════════════════════════════════════════ */

export const LoanDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { loadExistingLoan, resetLoan } = useLoan();
  const { getDraft } = useDrafts();

  // Look in mock store first, then fall back to DraftsContext (for newly created loans)
  const loan = useMemo(() => {
    return getLoanById(id || '') ?? getDraft(id || '')?.loan;
  }, [id, getDraft]);

  if (!loan) {
    return (
      <div className="min-h-full flex items-center justify-center" dir="rtl">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-[#f5f5f7] rounded-full flex items-center justify-center mx-auto">
            <FileText size={28} className="text-[#86868b]" />
          </div>
          <h2 className="text-[20px] font-semibold text-[#1d1d1f]">בקשה לא נמצאה</h2>
          <p className="text-[14px] text-[#86868b]">מספר בקשה: {id}</p>
          <button onClick={() => navigate('/dashboard')} className="px-6 py-2.5 bg-[#2457F5] text-[#002817] rounded-xl font-semibold hover:bg-[#0f44d9] transition-all text-[13px] shadow-lg">
            חזרה ללוח הבקרה
          </button>
        </div>
      </div>
    );
  }

  const vehicle = loan.selectedVehicles?.[0];
  const approvedOffers = loan.supplierResults.filter(s => s.status === 'go' && s.offer);
  const bestOffer = approvedOffers.sort((a, b) => (a.offer?.interestRate || 99) - (b.offer?.interestRate || 99))[0];
  const hasGap = loan.approvedAmount && loan.approvedAmount < loan.amountRequested;
  const formatDate = (d: Date | string | undefined) => {
    if (!d) return '—';
    const date = typeof d === 'string' ? new Date(d) : d;
    return date.toLocaleDateString('he-IL', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  const handleEditAndResubmit = () => {
    // Load loan into creation context and navigate to the wizard
    loadExistingLoan({ ...loan, status: 'draft' });
    navigate('/loans/new');
  };

  const handleDuplicateAsNew = () => {
    // Create a copy with new ID and draft status
    const newLoan: LoanApplication = {
      ...loan,
      id: `loan-${Date.now()}`,
      status: 'draft',
      lastUpdated: new Date(),
      supplierResults: loan.supplierResults.map(s => ({ ...s, status: 'idle' as const, offer: undefined, lastUpdated: undefined })),
      documents: [],
      signatures: [],
      selectedOfferId: undefined,
      approvedAmount: undefined,
    };
    loadExistingLoan(newLoan);
    toast.success('הבקשה שוכפלה', { description: 'נפתחה כטיוטה חדשה עם כל הפרטים' });
    navigate('/loans/new');
  };

  const canResubmit = ['rejected', 'draft', 'submitted_first', 'approved_initial'].includes(loan.status);

  return (
    <div className="min-h-full pb-16 relative" dir="rtl">
      {/* ─── Top Bar ─── */}
      <div className="sticky top-0 z-20 bg-white/80 backdrop-blur-xl border-b border-[#e5e5ea]/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-4">
          <button onClick={() => navigate('/dashboard')} className="w-9 h-9 rounded-xl bg-[#f5f5f7] flex items-center justify-center text-[#86868b] hover:text-[#1d1d1f] hover:bg-[#e5e5ea] transition-colors shrink-0">
            <ArrowRight size={18} />
          </button>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2.5">
              <h1 className="text-[16px] font-semibold text-[#1d1d1f] truncate">
                {loan.firstName} {loan.lastName}
              </h1>
              <StatusBadge status={loan.status} size="sm" />
            </div>
            <p className="text-[11px] text-[#86868b]">
              בקשה #{loan.id} · {formatDate(loan.lastUpdated)}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {canResubmit && (
              <button onClick={handleEditAndResubmit} className="px-4 py-2 bg-[#2457F5] text-[#002817] rounded-xl text-[13px] font-semibold hover:bg-[#0f44d9] transition-all flex items-center gap-2 shadow-lg">
                <Edit2 size={14} />
                <span className="hidden sm:inline">ערוך והגש מחדש</span>
              </button>
            )}
            <button onClick={handleDuplicateAsNew} className="px-4 py-2 bg-white border border-[#e5e5ea] text-[#1d1d1f] rounded-xl text-[13px] font-semibold hover:bg-[#f5f5f7] transition-all flex items-center gap-2">
              <Copy size={14} />
              <span className="hidden sm:inline">שכפל</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 space-y-4">

        {/* ─── Hero Summary ─── */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="bg-white border border-[#e5e5ea] rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Customer + Vehicle */}
            <div className="flex-1 space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#e5e5ea] to-[#d2d2d7] flex items-center justify-center text-[20px] font-bold text-[#6e6e73]">
                  {loan.firstName?.[0]}
                </div>
                <div>
                  <h2 className="text-[22px] font-semibold text-[#1d1d1f] tracking-tight">{loan.firstName} {loan.lastName}</h2>
                  <div className="flex items-center gap-3 text-[13px] text-[#86868b]">
                    <span>ת.ז. {loan.customerId}</span>
                    <span>·</span>
                    <span>{loan.customerPhone}</span>
                    {loan.email && <><span>·</span><span>{loan.email}</span></>}
                  </div>
                </div>
              </div>
              {vehicle && (
                <div className="flex items-center gap-3 bg-[#f5f5f7] rounded-xl p-3">
                  <CarBrandLogo brand={vehicle.brand} size="md" />
                  <div className="flex-1">
                    <div className="text-[14px] font-semibold text-[#1d1d1f]">
                      {vehicle.brand} {vehicle.model} {vehicle.variant || ''}
                    </div>
                    <div className="text-[12px] text-[#86868b]">
                      {vehicle.year} · {vehicle.plate || 'ללא רישוי'} · {(vehicle.mileage || 0).toLocaleString()} ק״מ
                    </div>
                  </div>
                  <div className="text-left">
                    <div className="text-[18px] font-bold text-[#1d1d1f]">₪{vehicle.price.toLocaleString()}</div>
                    <div className="text-[11px] text-[#86868b]">מחיר מחירון</div>
                  </div>
                </div>
              )}
            </div>

            {/* Financial Summary */}
            <div className="w-full md:w-[280px] shrink-0 space-y-3">
              <div className="bg-[#2457F5]/5 border border-[#2457F5]/15 rounded-xl p-4 space-y-2">
                <div className="flex justify-between items-baseline">
                  <span className="text-[12px] text-[#2457F5] font-medium">סכום הלוואה</span>
                  <span className="text-[22px] font-bold text-[#2457F5]">₪{loan.amountRequested.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-[12px] text-[#86868b]">
                  <span>{loan.loanTermMonths || 60} תשלומים</span>
                  <span>בלון {loan.balloonPercentage || 0}%</span>
                </div>
                {loan.calculatedMonthlyPayment ? (
                  <div className="flex justify-between items-baseline pt-2 border-t border-[#2457F5]/10">
                    <span className="text-[11px] text-[#86868b]">החזר חודשי</span>
                    <span className="text-[16px] font-bold text-[#1d1d1f]">₪{loan.calculatedMonthlyPayment.toLocaleString()}</span>
                  </div>
                ) : null}
              </div>

              {bestOffer && (
                <div className="bg-#eff6ff border border-blue-200 rounded-xl p-3 flex items-center gap-3">
                  <SupplierLogo supplier={bestOffer.id} size="sm" />
                  <div className="flex-1">
                    <div className="text-[12px] font-semibold text-#2457F5">הצעה מובילה</div>
                    <div className="text-[11px] text-#0f44d9">
                      {bestOffer.offer!.interestRate}% · ₪{bestOffer.offer!.monthlyPayment.toLocaleString()}/חודש
                    </div>
                  </div>
                  <CheckCircle2 size={16} className="text-#eff6ff0" />
                </div>
              )}

              {hasGap && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-center gap-2">
                  <AlertTriangle size={14} className="text-amber-600 shrink-0" />
                  <span className="text-[12px] font-medium text-amber-700">
                    פער ₪{((loan.amountRequested) - (loan.approvedAmount || 0)).toLocaleString()}
                  </span>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* ─── Vehicle Details ─── */}
        {vehicle && (
          <Section title="פרטי רכב" icon={Car} badge={
            <span className={cn("px-2 py-0.5 rounded-md text-[10px] font-semibold",
              vehicle.condition === 'new' ? 'bg-#eff6ff text-#0f44d9' : 'bg-[#f5f5f7] text-[#86868b]'
            )}>
              {vehicle.condition === 'new' ? 'חדש' : vehicle.condition === 'new_no_plate' ? 'חדש ללא רישוי' : 'יד שניה'}
            </span>
          }>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-1">
              <InfoRow label="יצרן" value={vehicle.brand} icon={Car} />
              <InfoRow label="דגם" value={vehicle.model} />
              <InfoRow label="תת-דגם" value={vehicle.variant} />
              <InfoRow label="שנתון" value={vehicle.year} icon={Calendar} />
              <InfoRow label="נפח מנוע" value={vehicle.engineSize} />
              <InfoRow label="סוג גיר" value={vehicle.gearType} />
              <InfoRow label="מספר רישוי" value={vehicle.plate} icon={Hash} mono />
              <InfoRow label="מספר שילדה" value={vehicle.chassisNum} icon={Hash} mono />
              <InfoRow label="מחיר מחירון" value={`₪${vehicle.price.toLocaleString()}`} icon={DollarSign} />
              <InfoRow label="ק״מ" value={(vehicle.mileage || 0).toLocaleString()} />
              <InfoRow label="סוג רכב" value={vehicle.vehicleType} />
              <InfoRow label="בעלות קודמת" value={vehicle.prevOwnership} />
              <InfoRow label="יד" value={vehicle.prevOwnersCount} />
              <InfoRow label="שיטת זיהוי" value={
                vehicle.identificationMethod === 'plate' ? 'לוחית רישוי' :
                vehicle.identificationMethod === 'levi_itzhak' ? 'מחירון לוי יצחק' :
                vehicle.identificationMethod === 'transport_ministry' ? 'משרד התחבורה' : 'הזנה ידנית'
              } />
            </div>
          </Section>
        )}

        {/* ─── Borrower / Customer Details ─── */}
        <Section title="פרטי לווה" icon={User}>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-1">
            <InfoRow label="שם פרטי" value={loan.firstName} icon={User} isAi={loan.aiPopulatedFields?.includes('firstName')} />
            <InfoRow label="שם משפחה" value={loan.lastName} isAi={loan.aiPopulatedFields?.includes('lastName')} />
            <InfoRow label="תעודת זהות" value={loan.customerId} icon={Hash} mono isAi={loan.aiPopulatedFields?.includes('customerId')} />
            <InfoRow label="טלפון" value={loan.customerPhone} icon={Phone} />
            <InfoRow label="דוא״ל" value={loan.email} icon={Mail} />
            <InfoRow label="תאריך לידה" value={loan.birthDate} icon={Calendar} />
            <InfoRow label="מגדר" value={loan.gender === 'male' ? 'זכר' : loan.gender === 'female' ? 'נקבה' : loan.gender} />
            <InfoRow label="מצב משפחתי" value={
              loan.maritalStatus === 'single' ? 'רווק/ה' :
              loan.maritalStatus === 'married' ? 'נשוי/אה' :
              loan.maritalStatus === 'divorced' ? 'גרוש/ה' : loan.maritalStatus
            } icon={Heart} />
            <InfoRow label="ילדים" value={loan.childrenCount} icon={Baby} />
          </div>
        </Section>

        {/* ─── Spouse (if married) ─── */}
        {loan.maritalStatus === 'married' && (loan.spouseName || loan.spouseId) && (
          <Section title="פרטי בן/בת זוג" icon={Heart} defaultOpen={false}>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-1">
              <InfoRow label="שם" value={loan.spouseName} icon={User} />
              <InfoRow label="ת.ז." value={loan.spouseId} icon={Hash} mono />
              <InfoRow label="טלפון" value={loan.spousePhone} icon={Phone} />
              <InfoRow label="הכנסה" value={loan.spouseIncome ? `₪${loan.spouseIncome.toLocaleString()}` : undefined} icon={DollarSign} />
            </div>
          </Section>
        )}

        {/* ─── Address ─── */}
        {(loan.city || loan.street) && (
          <Section title="כתובת מגורים" icon={Home} defaultOpen={false}>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-1">
              <InfoRow label="עיר" value={loan.city} icon={MapPin} />
              <InfoRow label="רחוב" value={loan.street} />
              <InfoRow label="מספר בית" value={loan.houseNum} />
              <InfoRow label="כניסה" value={loan.entrance} />
              <InfoRow label="דירה" value={loan.aptNum} />
              <InfoRow label="מיקוד" value={loan.postalCode} mono />
              <InfoRow label="שנים בכתובת" value={loan.yearsAtAddress} />
              <InfoRow label="בעלות על דירה" value={loan.isHomeOwner} />
              <InfoRow label="שכ״ד חודשי" value={loan.rentPayment ? `₪${loan.rentPayment.toLocaleString()}` : undefined} icon={DollarSign} />
              <InfoRow label="משכנתא" value={loan.hasMortgage} />
              <InfoRow label="סכום משכנתא" value={loan.mortgageAmount ? `₪${loan.mortgageAmount.toLocaleString()}` : undefined} />
            </div>
          </Section>
        )}

        {/* ─── Employment ─── */}
        <Section title="תעסוקה והכנסות" icon={Briefcase} defaultOpen={false}>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-1">
            <InfoRow label="סוג העסקה" value={
              loan.employmentType === 'salaried' ? 'שכיר' :
              loan.employmentType === 'self_employed' ? 'עצמאי' : loan.employmentType
            } icon={Briefcase} />
            <InfoRow label="שם מעסיק" value={loan.employerName} icon={Building2} />
            <InfoRow label="טלפון מעסיק" value={loan.employerPhone} icon={Phone} />
            <InfoRow label="תפקיד" value={loan.jobTitle} />
            <InfoRow label="ותק (חודשים)" value={loan.workSeniorityMonths} />
            <InfoRow label="הכנסה נטו" value={loan.monthlyIncome ? `₪${Number(loan.monthlyIncome).toLocaleString()}` : undefined} icon={DollarSign} />
            <InfoRow label="הכנסה ברוטו" value={loan.monthlyIncomeGross ? `₪${Number(loan.monthlyIncomeGross).toLocaleString()}` : undefined} />
            <InfoRow label="השכלה" value={
              loan.education === 'academic' ? 'אקדמאי' :
              loan.education === 'high_school' ? 'תיכונית' : loan.education
            } />
            <InfoRow label="תחום עיסוק" value={loan.occupationField} />
            <InfoRow label="הכנסת משק בית" value={loan.householdIncome ? `₪${loan.householdIncome.toLocaleString()}` : undefined} />
            <InfoRow label="הכנסה נוספת" value={loan.additionalIncomeNet ? `₪${loan.additionalIncomeNet.toLocaleString()}` : undefined} />
          </div>
        </Section>

        {/* ─── Bank Details ─── */}
        {(loan.bankName || loan.bankBranch) && (
          <Section title="פרטי בנק" icon={Landmark} defaultOpen={false}>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-1">
              <InfoRow label="שם בנק" value={loan.bankName} icon={Landmark} />
              <InfoRow label="סניף" value={loan.bankBranch} mono />
              <InfoRow label="מספר חשבון" value={loan.bankAccountNum} icon={Hash} mono />
              <InfoRow label="חשבון מוגבל" value={loan.isAccountRestricted} />
            </div>
          </Section>
        )}

        {/* ─── Financial Profile ─── */}
        <Section title="פרופיל פיננסי" icon={CreditCard} defaultOpen={false}>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-1">
            <InfoRow label="מסגרת אשראי" value={loan.totalCreditLimit ? `₪${loan.totalCreditLimit.toLocaleString()}` : undefined} icon={CreditCard} />
            <InfoRow label="שימוש בכרטיס" value={loan.monthlyCreditCardUsage ? `₪${loan.monthlyCreditCardUsage.toLocaleString()}` : undefined} />
            <InfoRow label="צ׳קים" value={loan.hasCheques} />
            <InfoRow label="צ׳קים חוזרים (3 חודשים)" value={loan.bouncedChequesLast3Months} />
            <InfoRow label="החזר הלוואות אחרות" value={loan.otherLoansMonthlyPayment ? `₪${loan.otherLoansMonthlyPayment.toLocaleString()}` : undefined} icon={Banknote} />
            <InfoRow label="יום החיוב" value={loan.repaymentDay} icon={Calendar} />
            <InfoRow label="חשבונות בחו״ל" value={loan.hasForeignAccounts} />
            <InfoRow label="מקור החזר" value={loan.repaymentSource === 'salary' ? 'משכורת' : loan.repaymentSource} />
          </div>
        </Section>

        {/* ─── Financing Terms ─── */}
        <Section title="תנאי מימון" icon={Calculator}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-[#f5f5f7] rounded-xl p-4 text-center">
              <div className="text-[11px] text-[#86868b] font-medium mb-1">סכום הלוואה</div>
              <div className="text-[20px] font-bold text-[#2457F5]">₪{loan.amountRequested.toLocaleString()}</div>
            </div>
            <div className="bg-[#f5f5f7] rounded-xl p-4 text-center">
              <div className="text-[11px] text-[#86868b] font-medium mb-1">תשלומים</div>
              <div className="text-[20px] font-bold text-[#1d1d1f]">{loan.loanTermMonths || 60}</div>
            </div>
            <div className="bg-[#f5f5f7] rounded-xl p-4 text-center">
              <div className="text-[11px] text-[#86868b] font-medium mb-1">בלון</div>
              <div className="text-[20px] font-bold text-[#1d1d1f]">{loan.balloonPercentage || 0}%</div>
            </div>
            <div className="bg-[#f5f5f7] rounded-xl p-4 text-center">
              <div className="text-[11px] text-[#86868b] font-medium mb-1">הון עצמי</div>
              <div className="text-[20px] font-bold text-[#1d1d1f]">₪{(loan.downPayment || 0).toLocaleString()}</div>
            </div>
          </div>
          {loan.hasGapLoan && (
            <div className="mt-4 bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-center gap-3">
              <AlertTriangle size={16} className="text-amber-600 shrink-0" />
              <div className="flex-1">
                <div className="text-[13px] font-semibold text-amber-700">בקשת השלמה</div>
                <div className="text-[12px] text-amber-600">סכום: ₪{(loan.gapAmount || 0).toLocaleString()} · {loan.gapLoanTerm || 36} תשלומים · ללא שיעבוד רכב</div>
              </div>
            </div>
          )}
        </Section>

        {/* ─── Supplier Results ─── */}
        <Section title="תוצאות שידור" icon={Scale} badge={
          <span className="text-[11px] font-medium text-[#86868b] bg-[#f5f5f7] px-2 py-0.5 rounded-md">
            {approvedOffers.length} אישורים
          </span>
        }>
          <div className="space-y-1.5">
            {loan.supplierResults.filter(s => s.status !== 'idle').length === 0 ? (
              <div className="text-center py-6 text-[#86868b] text-[14px]">
                <Send size={24} className="mx-auto mb-2 text-[#d2d2d7]" />
                לא בוצע שידור עדיין
              </div>
            ) : (
              loan.supplierResults
                .filter(s => s.status !== 'idle')
                .sort((a, b) => {
                  const order: Record<string, number> = { go: 0, loading: 1, referral: 2, no_go: 3, error: 4, queued: 5, stopped: 6 };
                  return (order[a.status] ?? 9) - (order[b.status] ?? 9);
                })
                .map(s => <SupplierRow key={s.id} result={s} />)
            )}
          </div>
        </Section>

        {/* ─── Documents ─── */}
        <Section title="מסמכים" icon={FileText} defaultOpen={false} badge={
          <span className="text-[11px] font-medium text-[#86868b] bg-[#f5f5f7] px-2 py-0.5 rounded-md">
            {loan.documents.length} מסמכים
          </span>
        }>
          {loan.documents.length === 0 ? (
            <div className="text-center py-6 text-[#86868b] text-[14px]">
              <FileText size={24} className="mx-auto mb-2 text-[#d2d2d7]" />
              טרם הועלו מסמכים
            </div>
          ) : (
            <div className="space-y-2">
              {loan.documents.map(doc => (
                <div key={doc.id} className="flex items-center gap-3 p-3 bg-white rounded-xl">
                  <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center",
                    doc.status === 'complete' ? 'bg-#eff6ff text-#0f44d9' :
                    doc.status === 'error' ? 'bg-red-50 text-red-500' : 'bg-blue-50 text-blue-500'
                  )}>
                    {doc.status === 'complete' ? <CheckCircle2 size={16} /> :
                     doc.status === 'error' ? <XCircle size={16} /> : <Clock size={16} />}
                  </div>
                  <div className="flex-1">
                    <div className="text-[13px] font-medium text-[#1d1d1f]">{doc.name}</div>
                    <div className="text-[11px] text-[#86868b]">
                      {formatDate(doc.uploadedAt)} {doc.isAiUploaded && '· AI'}
                    </div>
                  </div>
                  <span className={cn("px-2 py-0.5 rounded-md text-[10px] font-semibold",
                    doc.status === 'complete' ? 'bg-#eff6ff text-#0f44d9' :
                    doc.status === 'error' ? 'bg-red-50 text-red-500' : 'bg-blue-50 text-blue-500'
                  )}>
                    {doc.status === 'complete' ? 'הושלם' : doc.status === 'error' ? 'שגיאה' : 'ממתין'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </Section>

        {/* ─── Regulatory / Compliance ─── */}
        <Section title="רגולציה והצהרות" icon={Shield} defaultOpen={false}>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-1">
            <InfoRow label="תושב חוץ" value={loan.isForeignResident} icon={Shield} />
            <InfoRow label="לא אזרח ארה״ב" value={loan.isNonUsPerson} />
            <InfoRow label="תושבות מס" value={
              loan.taxResidency === 'israel_only' ? 'ישראל בלבד' :
              loan.taxResidency === 'israel_and_other' ? 'ישראל + נוסף' : loan.taxResidency
            } />
            <InfoRow label="הליכים פליליים" value={loan.hasCriminalProceedings} />
            <InfoRow label="איש ציבור (PEP)" value={loan.isPep} />
            <InfoRow label="פועל עבור תאגיד" value={loan.actingForCorporation} />
            <InfoRow label="סירוב חשבון קודם" value={loan.amlAccountRejections} />
            <InfoRow label="סירוב אשראי קודם" value={loan.priorCreditRefusal} />
            <InfoRow label="נהנה עצמי" value={loan.isBeneficiarySelf} />
          </div>
        </Section>

        {/* ─── Signatures ─── */}
        {loan.signatures.length > 0 && (
          <Section title="חתימות" icon={PenTool} defaultOpen={false}>
            <div className="space-y-3">
              {loan.signatures.map(sig => (
                <div key={sig.id} className="flex items-center gap-3 p-3 bg-white rounded-xl">
                  <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
                    <PenTool size={16} />
                  </div>
                  <div className="flex-1">
                    <div className="text-[13px] font-medium text-[#1d1d1f]">{sig.signerName}</div>
                    <div className="text-[11px] text-[#86868b]">
                      {formatDate(sig.timestamp)} · {new Date(sig.timestamp).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                  <CheckCircle2 size={16} className="text-purple-500" />
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* ─── Missing Fields Warning ─── */}
        {loan.missingFields && loan.missingFields.length > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle size={16} className="text-amber-600" />
              <span className="text-[14px] font-semibold text-amber-700">שדות חסרים ({loan.missingFields.length})</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {loan.missingFields.map(f => (
                <span key={f} className="px-2.5 py-1 bg-white border border-amber-200 rounded-lg text-[12px] font-medium text-amber-700">
                  {f}
                </span>
              ))}
            </div>
            {canResubmit && (
              <button onClick={handleEditAndResubmit} className="mt-4 px-5 py-2 bg-amber-600 text-white rounded-xl text-[13px] font-semibold hover:bg-amber-700 transition-all flex items-center gap-2">
                <Edit2 size={14} />
                השלם פרטים והגש מחדש
              </button>
            )}
          </div>
        )}

        {/* ─── Bottom Actions ─── */}
        <div className="flex items-center justify-between pt-4 pb-8 border-t border-[#e5e5ea]">
          <button onClick={() => navigate('/dashboard')} className="px-6 py-2.5 bg-[#2457F5] text-[#002817] rounded-xl font-semibold hover:bg-[#0f44d9] transition-all text-[13px] shadow-lg">
            חזרה ללוח הבקרה
          </button>
          <div className="flex items-center gap-2">
            <button onClick={handleDuplicateAsNew} className="px-4 py-2 bg-white border border-[#e5e5ea] text-[#1d1d1f] rounded-xl text-[13px] font-semibold hover:bg-[#f5f5f7] transition-all flex items-center gap-2">
              <Copy size={14} />
              שכפל כבקשה חדשה
            </button>
            {canResubmit && (
              <button onClick={handleEditAndResubmit} className="px-4 py-2 bg-[#2457F5] text-[#002817] rounded-xl text-[13px] font-semibold hover:bg-[#0f44d9] transition-all flex items-center gap-2 shadow-lg">
                <Edit2 size={14} />
                ערוך והגש מחדש
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};