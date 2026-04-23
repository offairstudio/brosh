import React from 'react';
import { useLoan } from '@/app/context/LoanContext';
import { cn } from '@/lib/utils';
import {
    User, Car, DollarSign, ArrowRight, Send,
    Building2, CheckCircle2, ShieldCheck
} from 'lucide-react';
import { motion } from 'motion/react';
import { SupplierLogo } from './SupplierLogo';

// ─── Sub-components ───────────────────────────────────────────────────────────

const SummaryCard = ({
    title,
    icon: Icon,
    children,
    accent = false,
}: {
    title: string;
    icon: any;
    children: React.ReactNode;
    accent?: boolean;
}) => (
    <div className={cn(
        'bg-white border rounded-2xl overflow-hidden shadow-sm',
        accent ? 'border-[#2457F5]/20' : 'border-[#d2d2d7]/30',
    )}>
        <div className={cn(
            'px-6 py-4 border-b flex items-center gap-3',
            accent ? 'border-[#2457F5]/10 bg-[#f0f4ff]' : 'border-[#f5f5f7]',
        )}>
            <div className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center shrink-0',
                accent ? 'bg-[#2457F5] text-white' : 'bg-[#f5f5f7] text-[#2457F5]',
            )}>
                <Icon size={16} />
            </div>
            <h3 className="font-semibold text-[#1d1d1f]">{title}</h3>
        </div>
        <div className="p-6 grid grid-cols-2 md:grid-cols-3 gap-5">
            {children}
        </div>
    </div>
);

const Field = ({ label, value }: { label: string; value?: any }) => (
    <div className="space-y-1">
        <div className="text-[11px] font-medium text-[#86868b] uppercase tracking-wide">{label}</div>
        <div className="text-[15px] font-semibold text-[#1d1d1f]">{value ?? '—'}</div>
    </div>
);

const fmtMoney = (n?: number | string | null): string => {
    if (n === undefined || n === null || n === '') return '—';
    const num = typeof n === 'string' ? parseFloat(n) : n;
    if (isNaN(num) || num === 0) return '—';
    return `₪${num.toLocaleString()}`;
};

const employmentLabel: Record<string, string> = {
    salaried: 'שכיר',
    self_employed: 'עצמאי',
    retired: 'פנסיונר',
    student: 'סטודנט',
    unemployed: 'לא עובד',
};

const maritalLabel: Record<string, string> = {
    married: 'נשוי/אה',
    single: 'רווק/ה',
    divorced: 'גרוש/ה',
    widowed: 'אלמן/ה',
};

const conditionLabel: Record<string, string> = {
    new: 'חדש',
    used: 'יד שנייה',
    new_no_plate: 'חדש ללא לוחית',
};

// ─── Main Component ────────────────────────────────────────────────────────────

export const Step4Summary = () => {
    const { currentLoan, setActiveStep } = useLoan();

    const selectedOffer = currentLoan.supplierResults.find(
        s => s.id === currentLoan.selectedOfferId,
    );
    const selectedVehicle =
        currentLoan.selectedVehicles.find(v => v.id === currentLoan.selectedVehicleId) ??
        currentLoan.selectedVehicles[0];

    const handleSubmit = () => {
        setActiveStep(5);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
        >
            {/* ── Header ── */}
            <div className="flex items-start gap-3">
                <button
                    onClick={() => setActiveStep(3)}
                    className="mt-1 w-9 h-9 rounded-xl bg-[#f5f5f7] flex items-center justify-center text-[#86868b] hover:text-[#1d1d1f] hover:bg-[#e5e5ea] transition-colors shrink-0"
                >
                    <ArrowRight size={18} />
                </button>
                <div>
                    <h1 className="text-[26px] font-semibold text-[#1d1d1f] tracking-tight mb-1">
                        סיכום בקשת המימון
                    </h1>
                    <p className="text-[#86868b] text-[15px]">
                        בדוק את כל הפרטים לפני שליחת הבקשה לאישור סופי.
                    </p>
                </div>
            </div>

            {/* ── Hero: Selected Offer Banner ── */}
            {selectedOffer && (
                <div className="bg-[#1d1d1f] text-white rounded-2xl p-6 relative overflow-hidden shadow-xl">
                    {/* Decorative blobs */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#2457F5]/25 to-transparent pointer-events-none" />
                    <div className="absolute top-0 left-0 w-72 h-72 bg-white/5 rounded-full -translate-y-1/2 -translate-x-1/2 blur-3xl pointer-events-none" />

                    <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 justify-between">
                        {/* Supplier identity */}
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center overflow-hidden shrink-0">
                                <SupplierLogo supplier={selectedOffer.id} size="sm" />
                            </div>
                            <div>
                                <div className="text-white/55 text-[12px] uppercase tracking-wider mb-0.5">גוף מממן נבחר</div>
                                <div className="font-bold text-[20px]">{selectedOffer.name}</div>
                            </div>
                        </div>

                        {/* Key metrics */}
                        <div className="flex gap-8 text-center md:text-right">
                            <div>
                                <div className="text-white/45 text-[10px] uppercase tracking-wider mb-1">החזר חודשי</div>
                                <div className="font-bold text-[22px]">
                                    {fmtMoney(selectedOffer.offer?.monthlyPayment)}
                                </div>
                            </div>
                            <div>
                                <div className="text-white/45 text-[10px] uppercase tracking-wider mb-1">ריבית שנתית</div>
                                <div className="font-bold text-[22px]">
                                    {selectedOffer.offer?.interestRate ?? '—'}%
                                </div>
                            </div>
                            <div>
                                <div className="text-white/45 text-[10px] uppercase tracking-wider mb-1">תקופה</div>
                                <div className="font-bold text-[22px]">
                                    {selectedOffer.offer?.months ?? '—'}
                                </div>
                                <div className="text-white/45 text-[10px]">חודשים</div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* ── Borrower Details ── */}
            <SummaryCard title="פרטי הלווה" icon={User}>
                <Field
                    label="שם מלא"
                    value={[currentLoan.firstName, currentLoan.lastName].filter(Boolean).join(' ') || undefined}
                />
                <Field label="תעודת זהות" value={currentLoan.customerId} />
                <Field label="טלפון" value={currentLoan.customerPhone} />
                <Field
                    label="כתובת"
                    value={
                        currentLoan.city
                            ? `${currentLoan.city}${currentLoan.street ? `, ${currentLoan.street} ${currentLoan.houseNum ?? ''}`.trim() : ''}`
                            : undefined
                    }
                />
                <Field
                    label="מצב תעסוקה"
                    value={employmentLabel[currentLoan.employmentType] ?? currentLoan.employmentType}
                />
                <Field
                    label="הכנסה נטו לחודש"
                    value={fmtMoney(currentLoan.monthlyIncome)}
                />
                {currentLoan.employerName && <Field label="מעסיק" value={currentLoan.employerName} />}
                {currentLoan.bankName && <Field label="בנק" value={currentLoan.bankName} />}
                {currentLoan.maritalStatus && (
                    <Field
                        label="מצב משפחתי"
                        value={maritalLabel[currentLoan.maritalStatus] ?? currentLoan.maritalStatus}
                    />
                )}
            </SummaryCard>

            {/* ── Vehicle Details ── */}
            {selectedVehicle && (
                <SummaryCard title="פרטי הרכב" icon={Car}>
                    <Field
                        label="יצרן ודגם"
                        value={[selectedVehicle.brand, selectedVehicle.model, selectedVehicle.variant]
                            .filter(Boolean)
                            .join(' ')}
                    />
                    <Field label="שנה" value={selectedVehicle.year} />
                    <Field label="לוחית רישוי" value={selectedVehicle.plate} />
                    <Field label="מחיר מחירון" value={fmtMoney(selectedVehicle.price)} />
                    <Field
                        label="מצב"
                        value={conditionLabel[selectedVehicle.condition] ?? selectedVehicle.condition}
                    />
                    {(selectedVehicle.mileage ?? 0) > 0 && (
                        <Field
                            label="קילומטרים"
                            value={`${selectedVehicle.mileage!.toLocaleString()} ק"מ`}
                        />
                    )}
                    {selectedVehicle.chassisNum && (
                        <Field label="מספר שילדה" value={selectedVehicle.chassisNum} />
                    )}
                </SummaryCard>
            )}

            {/* ── Financing Terms ── */}
            <SummaryCard title="תנאי מימון" icon={DollarSign} accent>
                <Field label="סכום מבוקש" value={fmtMoney(currentLoan.amountRequested)} />
                {(currentLoan.dealAmount ?? 0) > 0 && (
                    <Field label="שווי עסקה" value={fmtMoney(currentLoan.dealAmount)} />
                )}
                {(currentLoan.downPayment ?? 0) > 0 && (
                    <Field label="הון עצמי" value={fmtMoney(currentLoan.downPayment)} />
                )}
                {selectedOffer?.offer && (
                    <>
                        <Field label="החזר חודשי" value={fmtMoney(selectedOffer.offer.monthlyPayment)} />
                        <Field label="ריבית שנתית" value={`${selectedOffer.offer.interestRate}%`} />
                        <Field label="מספר תשלומים" value={`${selectedOffer.offer.months} חודשים`} />
                        <Field
                            label="עלות כוללת"
                            value={fmtMoney(selectedOffer.offer.monthlyPayment * selectedOffer.offer.months)}
                        />
                    </>
                )}
                {(currentLoan.balloonPercentage ?? 0) > 0 && (
                    <Field label="בלון" value={`${currentLoan.balloonPercentage}%`} />
                )}
            </SummaryCard>

            {/* ── Declarations ── */}
            <div className="bg-white border border-[#d2d2d7]/30 rounded-2xl p-5 space-y-3">
                <div className="flex items-center gap-2 mb-1">
                    <ShieldCheck size={16} className="text-[#02a95c]" />
                    <span className="font-semibold text-[#1d1d1f] text-[14px]">הצהרות</span>
                </div>
                {[
                    'אני מצהיר/ה כי כל הפרטים שהוזנו נכונים ומדויקים.',
                    'אני מסכים/ה למסירת הנתונים לגוף המממן לצורך חיתום.',
                    'אני מאשר/ת את בדיקת היסטוריית האשראי שלי.',
                ].map((text, i) => (
                    <label key={i} className="flex items-center gap-3 p-3 bg-[#f5f5f7] rounded-xl cursor-pointer hover:bg-[#e5e5ea] transition-colors">
                        <input
                            type="checkbox"
                            defaultChecked
                            className="w-4 h-4 accent-[#02a95c] rounded shrink-0"
                        />
                        <span className="text-[13px] text-[#1d1d1f]">{text}</span>
                    </label>
                ))}
            </div>

            {/* ── Submit Bar ── */}
            <div className="bg-[#f5f5f7] border border-[#d2d2d7]/30 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
                <div>
                    <h3 className="font-semibold text-[#1d1d1f] mb-1">מוכן לשליחה?</h3>
                    <p className="text-[#86868b] text-[13px]">
                        לאחר השליחה, הבקשה תועבר ל
                        {selectedOffer?.name ?? 'גוף המממן'} לאישור סופי ו
                        חתימות דיגיטליות.
                    </p>
                </div>
                <button
                    onClick={handleSubmit}
                    className="flex-shrink-0 flex items-center gap-2 px-8 py-3.5 bg-[#2457F5] text-white rounded-2xl font-bold hover:bg-[#1a3dd0] active:scale-95 transition-all shadow-lg shadow-[#2457F5]/20 text-[15px]"
                >
                    <Send size={18} />
                    שלח בקשה
                </button>
            </div>
        </motion.div>
    );
};
