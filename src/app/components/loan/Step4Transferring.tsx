import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { useLoan } from '@/app/context/LoanContext';
import { useDrafts } from '@/app/context/DraftsContext';
import { cn } from '@/lib/utils';
import {
    CheckCircle2, ShieldCheck, Lock, Zap, Database,
    FileCheck, ExternalLink, LayoutDashboard
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SupplierLogo } from './SupplierLogo';

// ─── Transfer steps shown sequentially ───────────────────────────────────────

interface TransferStep {
    id: number;
    label: string;
    icon: React.ElementType;
    delay: number; // cumulative ms before this step is marked complete
}

const TRANSFER_STEPS: TransferStep[] = [
    { id: 1, label: 'מאמת זהות הלווה',        icon: ShieldCheck,  delay: 700  },
    { id: 2, label: 'מצפין נתוני הבקשה',       icon: Lock,         delay: 1400 },
    { id: 3, label: 'שולח לגוף המממן',          icon: Zap,          delay: 2200 },
    { id: 4, label: 'מאמת נתוני ערב ורכב',     icon: Database,     delay: 3000 },
    { id: 5, label: 'מקבל אישור ראשוני',        icon: FileCheck,    delay: 3700 },
];

const TOTAL_DURATION = 4300; // ms until status flips to 'completed'

// ─── Brosh logo ───────────────────────────────────────────────────────────────

const BroshLogo = () => (
    <div className="w-20 h-20 rounded-2xl bg-white border border-[#d2d2d7]/40 shadow-lg flex flex-col items-center justify-center gap-0.5 shrink-0">
        <span className="text-[#2457F5] font-extrabold text-[18px] tracking-tighter leading-none italic select-none">
            BROSH
        </span>
        <span className="text-[#86868b] text-[8px] font-medium tracking-widest uppercase leading-none select-none">
            Fintech
        </span>
    </div>
);

// ─── Animated dots strip ──────────────────────────────────────────────────────

const FlowDots = ({ completed }: { completed: boolean }) => (
    <div className="flex items-center gap-1.5 px-3 shrink-0">
        {Array.from({ length: 7 }).map((_, i) => (
            <motion.div
                key={i}
                animate={
                    completed
                        ? { backgroundColor: '#02a95c', scale: 1, opacity: 1 }
                        : {
                            opacity: [0.2, 1, 0.2],
                            scale: [0.7, 1.3, 0.7],
                            backgroundColor: ['#d2d2d7', '#2457F5', '#d2d2d7'],
                        }
                }
                transition={
                    completed
                        ? { delay: i * 0.06, duration: 0.3 }
                        : { duration: 1.3, repeat: Infinity, delay: i * 0.14, ease: 'easeInOut' }
                }
                className="w-2 h-2 rounded-full"
            />
        ))}
    </div>
);

// ─── Main Component ────────────────────────────────────────────────────────────

export const Step4Transferring = () => {
    const { currentLoan, finalizeApplication } = useLoan();
    const { saveDraft } = useDrafts();
    const navigate = useNavigate();
    const [status, setStatus] = useState<'transferring' | 'completed'>('transferring');
    const [completedStepIds, setCompletedStepIds] = useState<Set<number>>(new Set());
    const [requestId] = useState(
        `BR-${Math.floor(100000 + Math.random() * 900000)}`,
    );

    const selectedOffer = currentLoan.supplierResults.find(
        s => s.id === currentLoan.selectedOfferId,
    );

    // Kick off the animated step sequence
    useEffect(() => {
        const timers: ReturnType<typeof setTimeout>[] = [];

        TRANSFER_STEPS.forEach(step => {
            timers.push(
                setTimeout(() => {
                    setCompletedStepIds(prev => new Set([...prev, step.id]));
                }, step.delay),
            );
        });

        timers.push(
            setTimeout(() => {
                setStatus('completed');
                // Finalize when animation completes
                finalizeApplication();
            }, TOTAL_DURATION),
        );

        return () => timers.forEach(clearTimeout);
    }, []);

    const progressPct =
        status === 'completed'
            ? 100
            : (completedStepIds.size / TRANSFER_STEPS.length) * 100;

    return (
        <div className="max-w-2xl mx-auto py-10 px-4 space-y-8">
            <AnimatePresence mode="wait">

                {/* ═══ TRANSFERRING STATE ═══ */}
                {status === 'transferring' && (
                    <motion.div
                        key="transferring"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="space-y-10 text-center"
                    >
                        {/* Logo strip */}
                        <div className="flex items-center justify-center">
                            {/* Brosh - right side (RTL: first) */}
                            <motion.div
                                animate={{
                                    boxShadow: [
                                        '0 0 0 0 rgba(36,87,245,0)',
                                        '0 0 0 14px rgba(36,87,245,0.1)',
                                        '0 0 0 0 rgba(36,87,245,0)',
                                    ],
                                }}
                                transition={{ duration: 2.2, repeat: Infinity }}
                            >
                                <BroshLogo />
                            </motion.div>

                            <FlowDots completed={false} />

                            {/* Supplier logo - left side */}
                            <motion.div
                                animate={{
                                    boxShadow: [
                                        '0 0 0 0 rgba(36,87,245,0)',
                                        '0 0 0 18px rgba(36,87,245,0.12)',
                                        '0 0 0 0 rgba(36,87,245,0)',
                                    ],
                                }}
                                transition={{ duration: 2.2, repeat: Infinity, delay: 1.1 }}
                                className="w-24 h-24 rounded-3xl bg-white border-2 border-[#2457F5]/15 shadow-2xl flex items-center justify-center shrink-0 overflow-hidden"
                            >
                                {selectedOffer ? (
                                    <SupplierLogo supplier={selectedOffer.id} size="md" />
                                ) : (
                                    <div className="text-[#86868b] font-bold text-sm">?</div>
                                )}
                            </motion.div>
                        </div>

                        {/* Headline */}
                        <div className="space-y-2">
                            <h1 className="text-[28px] font-bold text-[#1d1d1f] tracking-tight">
                                מעבירים ל{selectedOffer?.name ?? 'חברת המימון'}…
                            </h1>
                            <p className="text-[#86868b] text-[16px] max-w-md mx-auto">
                                הבקשה מועברת בצורה מאובטחת ומוצפנת להמשך חתימות וסגירת העסקה.
                            </p>
                        </div>

                        {/* Security badge */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#f0faf5] border border-[#02a95c]/20 rounded-full">
                            <ShieldCheck size={14} className="text-[#02a95c]" />
                            <span className="text-[12px] font-semibold text-[#02a95c]">
                                חיבור מאובטח ומוצפן — SSL 256-bit
                            </span>
                        </div>

                        {/* Step list */}
                        <div className="bg-white border border-[#d2d2d7]/30 rounded-2xl overflow-hidden shadow-sm text-right">
                            {TRANSFER_STEPS.map((step, idx) => {
                                const isDone = completedStepIds.has(step.id);
                                const isActive = !isDone && completedStepIds.size === step.id - 1;
                                const Icon = step.icon;

                                return (
                                    <motion.div
                                        key={step.id}
                                        initial={{ opacity: 0.35 }}
                                        animate={{ opacity: isDone || isActive ? 1 : 0.35 }}
                                        transition={{ duration: 0.3 }}
                                        className={cn(
                                            'flex items-center gap-3 px-5 py-3.5',
                                            idx < TRANSFER_STEPS.length - 1 && 'border-b border-[#f5f5f7]',
                                        )}
                                    >
                                        {/* Status indicator */}
                                        <div className={cn(
                                            'w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all duration-400',
                                            isDone
                                                ? 'bg-[#02a95c] text-white'
                                                : isActive
                                                ? 'bg-[#2457F5]/10 text-[#2457F5]'
                                                : 'bg-[#f5f5f7] text-[#c7c7cc]',
                                        )}>
                                            {isDone ? (
                                                <CheckCircle2 size={14} strokeWidth={2.5} />
                                            ) : isActive ? (
                                                <motion.div
                                                    animate={{ rotate: 360 }}
                                                    transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                                                    className="w-3.5 h-3.5 border-[2.5px] border-[#2457F5] border-t-transparent rounded-full"
                                                />
                                            ) : (
                                                <Icon size={13} />
                                            )}
                                        </div>

                                        <span className={cn(
                                            'text-[14px] font-medium transition-colors duration-300',
                                            isDone
                                                ? 'text-[#02a95c]'
                                                : isActive
                                                ? 'text-[#2457F5]'
                                                : 'text-[#c7c7cc]',
                                        )}>
                                            {step.label}
                                        </span>

                                        {isDone && (
                                            <motion.span
                                                initial={{ opacity: 0, x: 8 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                className="mr-auto text-[11px] font-semibold text-[#02a95c]"
                                            >
                                                הושלם
                                            </motion.span>
                                        )}
                                    </motion.div>
                                );
                            })}
                        </div>

                        {/* Progress bar */}
                        <div className="space-y-2">
                            <div className="w-full h-2 bg-[#f5f5f7] rounded-full overflow-hidden">
                                <motion.div
                                    animate={{ width: `${progressPct}%` }}
                                    transition={{ duration: 0.5, ease: 'easeOut' }}
                                    className="h-full bg-[#2457F5] rounded-full"
                                />
                            </div>
                            <p className="text-[12px] text-[#86868b]">
                                {completedStepIds.size} מתוך {TRANSFER_STEPS.length} שלבים הושלמו
                            </p>
                        </div>
                    </motion.div>
                )}

                {/* ═══ COMPLETED STATE ═══ */}
                {status === 'completed' && (
                    <motion.div
                        key="completed"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="space-y-8 text-center"
                    >
                        {/* Success logos row */}
                        <div className="flex items-center justify-center gap-3">
                            <BroshLogo />
                            <FlowDots completed />
                            <div className="w-24 h-24 rounded-3xl bg-white border-2 border-[#02a95c]/20 shadow-xl flex items-center justify-center overflow-hidden">
                                {selectedOffer && <SupplierLogo supplier={selectedOffer.id} size="md" />}
                            </div>
                        </div>

                        {/* Big success icon */}
                        <motion.div
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ type: 'spring', stiffness: 220, damping: 16, delay: 0.1 }}
                            className="mx-auto w-24 h-24 rounded-full bg-[#02a95c] flex items-center justify-center shadow-2xl shadow-[#02a95c]/30"
                        >
                            <CheckCircle2 size={48} className="text-white" strokeWidth={2} />
                        </motion.div>

                        {/* Headline */}
                        <div className="space-y-3">
                            <h1 className="text-[32px] font-bold text-[#1d1d1f] tracking-tight">
                                הבקשה הועברה בהצלחה!
                            </h1>
                            <p className="text-[#86868b] text-[17px] max-w-lg mx-auto leading-relaxed">
                                כל הפרטים והמסמכים הועברו ל{selectedOffer?.name}.
                                <br />
                                נציג יצור איתך קשר בהקדם, או שתקבל הודעת SMS להמשך חתימה דיגיטלית.
                            </p>
                        </div>

                        {/* Summary receipt card */}
                        <div className="bg-[#f5f5f7] border border-[#d2d2d7]/30 rounded-2xl p-6 max-w-md mx-auto space-y-4 text-right">
                            <Row label="מספר בקשה" value={<span className="font-mono">{requestId}</span>} />
                            <div className="h-px bg-[#d2d2d7]/50" />
                            <Row label="גוף מממן" value={selectedOffer?.name} />
                            <div className="h-px bg-[#d2d2d7]/50" />
                            {selectedOffer?.offer && (
                                <>
                                    <Row
                                        label="החזר חודשי"
                                        value={
                                            <span className="text-[#2457F5]">
                                                ₪{selectedOffer.offer.monthlyPayment.toLocaleString()}
                                            </span>
                                        }
                                    />
                                    <div className="h-px bg-[#d2d2d7]/50" />
                                    <Row
                                        label="תקופת הלוואה"
                                        value={`${selectedOffer.offer.months} חודשים`}
                                    />
                                </>
                            )}
                        </div>

                        {/* Actions */}
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                            <button
                                onClick={() => {
                                    // Save the finalized loan to DraftsContext so it's accessible from dashboard
                                    const finalLoan = {
                                        ...currentLoan,
                                        status: 'submitted_final' as const,
                                        lastUpdated: new Date(),
                                    };
                                    saveDraft(finalLoan, 5);
                                    // Navigate to the loan's detail page if it has a real ID, otherwise dashboard
                                    const targetId = currentLoan.id !== 'new' ? currentLoan.id : null;
                                    navigate(targetId ? `/loans/${targetId}` : '/dashboard');
                                }}
                                className="w-full sm:w-auto px-10 py-4 bg-[#1d1d1f] text-white rounded-2xl font-bold hover:bg-black transition-all shadow-lg text-[15px] flex items-center justify-center gap-2"
                            >
                                <LayoutDashboard size={17} />
                                פתח את הבקשה שנוצרה
                            </button>
                            <button
                                onClick={() => navigate('/dashboard')}
                                className="w-full sm:w-auto px-8 py-4 bg-white text-[#1d1d1f] border border-[#d2d2d7] rounded-2xl font-bold hover:bg-[#f5f5f7] transition-all flex items-center justify-center gap-2 text-[15px]"
                            >
                                <ExternalLink size={17} />
                                חזרה לדשבורד
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

// ─── Tiny helper ─────────────────────────────────────────────────────────────

const Row = ({
    label,
    value,
}: {
    label: string;
    value: React.ReactNode;
}) => (
    <div className="flex items-center justify-between gap-2">
        <span className="font-semibold text-[#1d1d1f] text-[14px]">{value}</span>
        <span className="text-[#86868b] text-[13px]">{label}</span>
    </div>
);