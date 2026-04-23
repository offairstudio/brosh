import React, { useState, useMemo, useCallback } from 'react';
import { useLoan, SupplierResult, SupplierRoute, RouteType } from '@/app/context/LoanContext';
import { cn } from '@/lib/utils';
import {
    ChevronDown, ChevronUp, ArrowRight, Loader2, X,
    Calculator, Sparkles, Clock, Percent,
    DollarSign, BarChart3, Sliders, RotateCcw, Star, Info,
    AlertTriangle, ArrowUpRight, Shield, CheckCircle2,
    ArrowLeft, Plus, Link2, Send, Check, Building2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SupplierLogo } from './SupplierLogo';
import { useAgentPreferences, ALL_SUPPLIERS, GAP_LOAN_SUPPLIERS, type SupplierDefinition } from '@/app/context/AgentPreferencesContext';
import { toast } from 'sonner';

// ═══════════════════════════════════════════════
// Helpers
// ═══════════════════════════════════════════════

const fmt = (n: number) => `₪${n.toLocaleString()}`;

const ROUTE_TYPE_LABELS: Record<RouteType, string> = {
    fixed: 'ריבית קבועה',
    variable: 'ריבית משתנה',
    prime_linked: 'צמוד פריים',
    structured: 'מסלול מובנה',
};

const ROUTE_TYPE_COLORS: Record<RouteType, { bg: string; text: string; border: string }> = {
    fixed: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
    variable: { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
    prime_linked: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
    structured: { bg: 'bg-teal-50', text: 'text-teal-700', border: 'border-teal-200' },
};

const statusLabels: Record<string, string> = {
    go: 'אושר', no_go: 'נדחה', loading: 'ממתין...', referral: 'הפניה',
    error: 'שגיאה', idle: 'לא שודר', queued: 'בתור', stopped: 'הופסק'
};

const calcPayment = (principal: number, rate: number, months: number, balloonPct: number = 0) => {
    if (principal <= 0 || months <= 0) return 0;
    const mr = rate / 100 / 12;
    const balloon = principal * (balloonPct / 100);
    const financed = principal - balloon;
    if (mr === 0) return Math.round(financed / months);
    return Math.round(financed * mr / (1 - Math.pow(1 + mr, -months)));
};

// ═══════════════════════════════════════════════
// Types
// ═══════════════════════════════════════════════

type SortKey = 'rate' | 'payment' | 'months' | 'total_cost';
type ViewMode = 'list' | 'calculator';

interface CalculatorState {
    supplierId: string;
    route: SupplierRoute;
    customAmount: number;
    customMonths: number;
    customBalloonPct: number;
}

// ═══════════════════════════════════════════════
// Route Calculator (inline within supplier card)
// ═══════════════════════════════════════════════

const RouteCalculator = ({ 
    route, 
    supplierId,
    supplierName,
    loanAmount,
    approvedAmount,
    onSelect,
    onClose 
}: { 
    route: SupplierRoute;
    supplierId: string;
    supplierName: string;
    loanAmount: number;
    approvedAmount?: number;
    onSelect: (supplierId: string, routeId: string, customParams: { amount: number; months: number; balloonPct: number; payment: number }, gapLoan?: { enabled: boolean; amount: number; months: number; maxMonthly: number; supplierIds: string[] }) => void;
    onClose: () => void;
}) => {
    const [amount, setAmount] = useState(approvedAmount || loanAmount);
    const [months, setMonths] = useState(route.months);
    const [balloonPct, setBalloonPct] = useState(route.balloonPct || 0);
    
    const effectiveApproved = approvedAmount || loanAmount;
    const minAmount = route.minAmount || Math.round(effectiveApproved * 0.3);
    const maxAmount = route.maxAmount || Math.round(effectiveApproved * 1.2);
    const minMonths = route.minMonths || 12;
    const maxMonths = route.maxMonths || 96;
    const maxBalloon = route.maxBalloonPct || 0;
    
    const payment = calcPayment(amount, route.interestRate, months, balloonPct);
    const totalCost = payment * months;
    const totalInterest = totalCost - amount + (amount * balloonPct / 100);

    // Gap / completion loan
    const isPartial = approvedAmount !== undefined && approvedAmount < loanAmount;
    const gapAmount = isPartial ? loanAmount - approvedAmount : 0;
    const [gapEnabled, setGapEnabled] = useState(false);
    const [gapLoanAmount, setGapLoanAmount] = useState(gapAmount);
    const [gapLoanMonths, setGapLoanMonths] = useState(48);
    const [gapLoanMaxMonthly, setGapLoanMaxMonthly] = useState(0);
    const [selectedGapSuppliers, setSelectedGapSuppliers] = useState<Set<string>>(
        new Set(GAP_LOAN_SUPPLIERS.slice(0, 4).map(s => s.id))
    );
    const gapPaymentEst = gapLoanAmount > 0 && gapLoanMonths > 0 ? Math.round(gapLoanAmount * 0.025) : 0; // Rough estimate
    const combinedMonthly = payment + (gapEnabled ? gapPaymentEst : 0);

    const toggleGapSupplier = (id: string) => {
        setSelectedGapSuppliers(prev => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });
    };
    const toggleAllGapSuppliers = () => {
        if (selectedGapSuppliers.size === GAP_LOAN_SUPPLIERS.length) {
            setSelectedGapSuppliers(new Set());
        } else {
            setSelectedGapSuppliers(new Set(GAP_LOAN_SUPPLIERS.map(s => s.id)));
        }
    };
    
    const resetToDefaults = () => {
        setAmount(effectiveApproved);
        setMonths(route.months);
        setBalloonPct(route.balloonPct || 0);
    };

    return (
        <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
        >
            <div className="bg-white border-t border-[#e5e5ea]/60 p-5">
                {/* Header */}
                <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-2">
                        <Calculator size={16} className="text-[#2457F5]" />
                        <span className="text-[14px] font-semibold text-[#1d1d1f]">התאמת מסלול — {route.routeName}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <button onClick={resetToDefaults} className="flex items-center gap-1 text-[11px] text-[#86868b] hover:text-[#1d1d1f] transition-colors">
                            <RotateCcw size={11} /> איפוס
                        </button>
                        <button onClick={onClose} className="w-7 h-7 rounded-lg bg-white border border-[#e5e5ea] flex items-center justify-center text-[#86868b] hover:text-[#1d1d1f] transition-colors">
                            <X size={14} />
                        </button>
                    </div>
                </div>

                {/* Sliders */}
                <div className="space-y-5">
                    {/* Amount Slider */}
                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-[12px] text-[#86868b]">סכום הלוואה</span>
                            <span className="text-[14px] font-semibold text-[#1d1d1f] font-mono">{fmt(amount)}</span>
                        </div>
                        <input
                            type="range"
                            min={minAmount}
                            max={maxAmount}
                            step={1000}
                            value={amount}
                            onChange={(e) => setAmount(Number(e.target.value))}
                            className="w-full h-1.5 bg-[#e5e5ea] rounded-full appearance-none cursor-pointer accent-[#2457F5] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#2457F5] [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-pointer"
                        />
                        <div className="flex justify-between text-[10px] text-[#c7c7cc] mt-1">
                            <span>{fmt(minAmount)}</span>
                            <span>{fmt(maxAmount)}</span>
                        </div>
                    </div>

                    {/* Months Slider */}
                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-[12px] text-[#86868b]">תקופה</span>
                            <span className="text-[14px] font-semibold text-[#1d1d1f]">{months} חודשים</span>
                        </div>
                        <input
                            type="range"
                            min={minMonths}
                            max={maxMonths}
                            step={6}
                            value={months}
                            onChange={(e) => setMonths(Number(e.target.value))}
                            className="w-full h-1.5 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-[18px] [&::-webkit-slider-thumb]:h-[18px] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#2457F5] [&::-webkit-slider-thumb]:border-[2.5px] [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-[0_1px_4px_rgba(0,0,0,0.25)] [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:duration-150 [&::-webkit-slider-thumb]:hover:scale-110 [&::-moz-range-thumb]:w-[18px] [&::-moz-range-thumb]:h-[18px] [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-[#2457F5] [&::-moz-range-thumb]:border-[2.5px] [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:shadow-[0_1px_4px_rgba(0,0,0,0.25)] [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-track]:rounded-full [&::-moz-range-track]:h-1.5"
                            style={{ background: `linear-gradient(to left, #2457F5 ${maxMonths > minMonths ? ((months - minMonths) / (maxMonths - minMonths)) * 100 : 0}%, #e5e5ea ${maxMonths > minMonths ? ((months - minMonths) / (maxMonths - minMonths)) * 100 : 0}%)` }}
                        />
                        <div className="flex justify-between text-[10px] text-[#c7c7cc] mt-1">
                            <span>{minMonths} חוד׳</span>
                            <span>{maxMonths} חוד׳</span>
                        </div>
                    </div>

                    {/* Balloon Slider (only if allowed) */}
                    {maxBalloon > 0 && (
                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-[12px] text-[#86868b]">בלון</span>
                                <span className="text-[14px] font-semibold text-[#1d1d1f]">{balloonPct}%</span>
                            </div>
                            <input
                                type="range"
                                min={0}
                                max={maxBalloon}
                                step={5}
                                value={balloonPct}
                                onChange={(e) => setBalloonPct(Number(e.target.value))}
                                className="w-full h-1.5 bg-[#e5e5ea] rounded-full appearance-none cursor-pointer accent-[#2457F5] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#2457F5] [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-pointer"
                            />
                            <div className="flex justify-between text-[10px] text-[#c7c7cc] mt-1">
                                <span>0%</span>
                                <span>{maxBalloon}%</span>
                            </div>
                        </div>
                    )}
                </div>

                {/* Results Summary */}
                <div className="mt-5 bg-white rounded-xl border border-[#e5e5ea]/60 p-4">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        <div className="text-center">
                            <div className="text-[10px] text-[#86868b] mb-1">החזר חודשי</div>
                            <div className="text-[16px] font-semibold text-[#2457F5]">{fmt(payment)}</div>
                        </div>
                        <div className="text-center">
                            <div className="text-[10px] text-[#86868b] mb-1">ריבית</div>
                            <div className="text-[16px] font-semibold text-[#1d1d1f]">{route.interestRate}%</div>
                        </div>
                        <div className="text-center">
                            <div className="text-[10px] text-[#86868b] mb-1">עלות כוללת</div>
                            <div className="text-[16px] font-semibold text-[#1d1d1f]">{fmt(totalCost)}</div>
                        </div>
                        <div className="text-center">
                            <div className="text-[10px] text-[#86868b] mb-1">סה״כ ריבית</div>
                            <div className="text-[16px] font-semibold text-amber-600">{fmt(Math.max(0, totalInterest))}</div>
                        </div>
                    </div>
                    {balloonPct > 0 && (
                        <div className="mt-3 pt-3 border-t border-[#e5e5ea]/40 text-center">
                            <span className="text-[11px] text-[#86868b]">תשלום בלון בסוף תקופה: </span>
                            <span className="text-[13px] font-semibold text-[#1d1d1f]">{fmt(Math.round(amount * balloonPct / 100))}</span>
                        </div>
                    )}
                </div>

                {/* ═══ Completion Loan (Gap) Section — only for partial approval ═══ */}
                {isPartial && (
                    <div className="mt-5">
                        {!gapEnabled ? (
                            /* CTA to enable completion loan */
                            <button
                                onClick={() => { setGapEnabled(true); setGapLoanAmount(gapAmount); }}
                                className="w-full flex items-center gap-3 p-4 bg-amber-50 border border-amber-200/60 rounded-xl hover:bg-amber-100/60 transition-all group cursor-pointer"
                            >
                                <div className="w-9 h-9 rounded-lg bg-amber-100 flex items-center justify-center shrink-0 group-hover:bg-amber-200 transition-colors">
                                    <Plus size={16} className="text-amber-700" />
                                </div>
                                <div className="flex-1 text-right">
                                    <div className="text-[13px] font-semibold text-amber-900">הוסף הלוואת השלמה — {fmt(gapAmount)}</div>
                                    <div className="text-[11px] text-amber-700 mt-0.5">
                                        אושר {fmt(approvedAmount!)} מתוך {fmt(loanAmount)} — השלימו את הפער עם הלוואה ללא שיעבוד
                                    </div>
                                </div>
                                <ArrowLeft size={16} className="text-amber-400 group-hover:text-amber-600 transition-colors shrink-0" />
                            </button>
                        ) : (
                            /* Completion loan form */
                            <motion.div
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-white border border-amber-200/60 rounded-xl overflow-hidden"
                            >
                                <div className="px-4 py-3 bg-amber-50 border-b border-amber-200/40 flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Link2 size={13} className="text-amber-700" />
                                        <span className="text-[13px] font-semibold text-amber-900">הלוואת השלמה</span>
                                        <span className="text-[10px] bg-amber-100 text-amber-700 px-2 py-0.5 rounded-md flex items-center gap-1"><Shield size={8} /> ללא שיעבוד</span>
                                    </div>
                                    <button onClick={() => setGapEnabled(false)} className="text-[11px] text-amber-600 hover:text-amber-800 transition-colors flex items-center gap-1">
                                        <X size={11} /> ביטול
                                    </button>
                                </div>
                                <div className="p-4 space-y-4">
                                    {/* Gap amount slider */}
                                    <div>
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-[12px] text-[#86868b]">סכום השלמה</span>
                                            <span className="text-[14px] font-semibold text-amber-700 font-mono">{fmt(gapLoanAmount)}</span>
                                        </div>
                                        <input
                                            type="range"
                                            min={5000}
                                            max={gapAmount}
                                            step={1000}
                                            value={gapLoanAmount}
                                            onChange={e => setGapLoanAmount(Number(e.target.value))}
                                            className="w-full h-1.5 bg-amber-100 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-amber-500 [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-pointer"
                                        />
                                        <div className="flex justify-between text-[10px] text-amber-400 mt-1">
                                            <span>{fmt(5000)}</span>
                                            <span>{fmt(gapAmount)}</span>
                                        </div>
                                    </div>
                                    {/* Term + max monthly */}
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="space-y-1.5">
                                            <label className="text-[12px] text-[#86868b] font-medium">תקופה</label>
                                            <select
                                                value={gapLoanMonths}
                                                onChange={e => setGapLoanMonths(Number(e.target.value))}
                                                className="w-full h-[38px] bg-white border-0 rounded-lg px-3 text-[13px] text-[#1d1d1f] font-medium focus:outline-none focus:ring-2 focus:ring-amber-300/50 appearance-none cursor-pointer"
                                            >
                                                {[12, 24, 36, 48, 60, 72].map(m => (
                                                    <option key={m} value={m}>{m} חודשים</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-[12px] text-[#86868b] font-medium">תקרת החזר (אופציונלי)</label>
                                            <div className="relative">
                                                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[#c7c7cc] text-[12px]">₪</span>
                                                <input
                                                    type="text"
                                                    inputMode="numeric"
                                                    value={gapLoanMaxMonthly > 0 ? gapLoanMaxMonthly.toLocaleString() : ''}
                                                    onChange={e => setGapLoanMaxMonthly(Number(e.target.value.replace(/[^\d]/g, '')) || 0)}
                                                    placeholder="ללא הגבלה"
                                                    className="w-full pr-8 pl-3 h-[38px] bg-white border-0 rounded-lg text-[13px] text-[#1d1d1f] font-medium placeholder:text-[#c7c7cc] focus:outline-none focus:ring-2 focus:ring-amber-300/50"
                                                    dir="ltr"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    {/* ── Supplier Selection ── */}
                                    <div>
                                        <div className="flex items-center justify-between mb-2">
                                            <div className="flex items-center gap-1.5">
                                                <Building2 size={12} className="text-amber-700" />
                                                <span className="text-[12px] font-semibold text-[#1d1d1f]">חברות מימון להשלמה</span>
                                                <span className="text-[10px] text-[#86868b]">({selectedGapSuppliers.size} נבחרו)</span>
                                            </div>
                                            <button onClick={toggleAllGapSuppliers} className="text-[10px] font-medium text-amber-600 hover:text-amber-800 transition-colors">
                                                {selectedGapSuppliers.size === GAP_LOAN_SUPPLIERS.length ? 'בטל הכל' : 'בחר הכל'}
                                            </button>
                                        </div>
                                        <div className="grid grid-cols-2 gap-1.5">
                                            {GAP_LOAN_SUPPLIERS.map(s => {
                                                const selected = selectedGapSuppliers.has(s.id);
                                                return (
                                                    <button
                                                        key={s.id}
                                                        onClick={() => toggleGapSupplier(s.id)}
                                                        className={cn(
                                                            "flex items-center gap-2 px-3 py-2 rounded-lg border transition-all text-right cursor-pointer",
                                                            selected
                                                                ? "bg-amber-50 border-amber-300/60"
                                                                : "bg-white border-transparent hover:border-[#e5e5ea]"
                                                        )}
                                                    >
                                                        <div
                                                            className="w-6 h-6 rounded-md flex items-center justify-center shrink-0 text-[9px] font-bold text-white"
                                                            style={{ background: s.gradient }}
                                                        >
                                                            {s.icon}
                                                        </div>
                                                        <span className={cn("text-[11px] flex-1 truncate", selected ? "font-medium text-[#1d1d1f]" : "text-[#86868b]")}>
                                                            {s.name}
                                                        </span>
                                                        <div className={cn(
                                                            "w-[18px] h-[18px] rounded-full border-2 flex items-center justify-center shrink-0 transition-all",
                                                            selected ? "bg-amber-500 border-amber-500" : "bg-white border-[#d2d2d7]"
                                                        )}>
                                                            {selected && <Check size={10} className="text-white" strokeWidth={3} />}
                                                        </div>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                        <p className="text-[9px] text-amber-500/80 mt-1.5 leading-relaxed">
                                            הלוואת השלמה היא הלוואה לכל מטרה ללא שיעבוד רכב — בנקים וחברות אשראי
                                        </p>
                                    </div>

                                    {/* Estimated combined summary */}
                                    <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
                                        <div className="flex-1 text-center">
                                            <div className="text-[10px] text-[#86868b]">השלמה (הערכה)</div>
                                            <div className="text-[14px] font-semibold text-amber-600">~{fmt(gapPaymentEst)}/חוד׳</div>
                                        </div>
                                        <div className="w-px h-8 bg-[#e5e5ea]" />
                                        <div className="flex-1 text-center">
                                            <div className="text-[10px] text-[#86868b]">הלוואה ראשית</div>
                                            <div className="text-[14px] font-semibold text-[#2457F5]">{fmt(payment)}/חוד׳</div>
                                        </div>
                                        <div className="w-px h-8 bg-[#e5e5ea]" />
                                        <div className="flex-1 text-center">
                                            <div className="text-[10px] text-[#86868b] font-semibold">סה״כ משולב</div>
                                            <div className="text-[14px] font-semibold text-[#1d1d1f]">~{fmt(combinedMonthly)}/חוד׳</div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </div>
                )}

                {/* Action */}
                <div className="flex items-center gap-3 mt-4">
                    <button
                        onClick={() => onSelect(
                            supplierId,
                            route.routeId,
                            { amount, months, balloonPct, payment },
                            gapEnabled && selectedGapSuppliers.size > 0
                                ? { enabled: true, amount: gapLoanAmount, months: gapLoanMonths, maxMonthly: gapLoanMaxMonthly, supplierIds: Array.from(selectedGapSuppliers) }
                                : undefined
                        )}
                        disabled={gapEnabled && selectedGapSuppliers.size === 0}
                        className="flex-1 py-3 bg-[#2457F5] text-white rounded-xl text-[14px] font-semibold hover:bg-[#028a4c] transition-colors shadow-lg flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                        <Send size={15} />
                        {gapEnabled
                            ? selectedGapSuppliers.size > 0
                                ? `המשך עם הלוואה + השלמה ל-${selectedGapSuppliers.size} חברות`
                                : 'בחרו לפחות חברה אחת להשלמה'
                            : 'המשך לסיכום ושליחה'
                        }
                    </button>
                    <button
                        onClick={onClose}
                        className="px-5 py-3 bg-white border border-[#d2d2d7] rounded-xl text-[14px] font-medium text-[#86868b] hover:text-[#1d1d1f] hover:border-[#86868b] transition-colors"
                    >
                        חזור
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

// ═══════════════════════════════════════════════
// Route Row (single route within a supplier)
// ═══════════════════════════════════════════════

const RouteRow = ({ 
    route, 
    isActive,
    isBestRate,
    onOpenCalc 
}: { 
    route: SupplierRoute;
    isActive: boolean;
    isBestRate: boolean;
    onOpenCalc: (route: SupplierRoute) => void;
}) => {
    const colors = ROUTE_TYPE_COLORS[route.routeType];
    
    return (
        <div className={cn(
            "flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all cursor-pointer group flex-wrap sm:flex-nowrap",
            isActive ? "bg-[#e6f7ef] border border-[#2457F5]/20" : "bg-white hover:bg-white border border-transparent"
        )}
        onClick={() => onOpenCalc(route)}
        >
            {/* Route type badge */}
            <div className={cn("px-2 py-0.5 rounded-md text-[10px] font-medium shrink-0", colors.bg, colors.text)}>
                {ROUTE_TYPE_LABELS[route.routeType]}
            </div>

            {/* Rate */}
            <div className="flex items-center gap-1 min-w-[60px]">
                <Percent size={11} className="text-[#86868b]" />
                <span className="text-[13px] font-semibold text-[#1d1d1f]">{route.interestRate}%</span>
                {isBestRate && <Star size={10} className="text-amber-400 fill-amber-400" />}
            </div>

            {/* Months */}
            <div className="flex items-center gap-1 min-w-[100px]">
                <Clock size={11} className="text-[#86868b]" />
                <span className="text-[13px] text-[#1d1d1f]">{route.months} תשלומים</span>
            </div>

            {/* Balloon */}
            {(route.balloonPct || 0) > 0 && (
                <span className="text-[10px] text-[#86868b] bg-white px-1.5 py-0.5 rounded">בלון {route.balloonPct}%</span>
            )}

            {/* Total cost */}
            {route.totalCost && (
                <span className="text-[11px] text-[#86868b] mr-auto">סה״כ {fmt(route.totalCost)}</span>
            )}

            {/* Action */}
            <button className={cn(
                "px-3 py-1 rounded-lg text-[11px] font-medium transition-all shrink-0",
                "bg-[#2457F5]/10 text-[#002817] hover:bg-[#2457F5] hover:text-[#002817]"
            )}>
                <Calculator size={12} className="inline ml-1" />
                התאם
            </button>
        </div>
    );
};

// ═══════════════════════════════════════════════
// Supplier Card (expandable with routes)
// ═══════════════════════════════════════════════

const SupplierCard = ({ 
    supplier,
    isExpanded,
    onToggle,
    activeCalcRouteId,
    onOpenCalc,
    onCloseCalc,
    onSelectRoute,
    globalBestRate,
    loanAmount
}: {
    supplier: SupplierResult;
    isExpanded: boolean;
    onToggle: () => void;
    activeCalcRouteId: string | null;
    onOpenCalc: (route: SupplierRoute) => void;
    onCloseCalc: () => void;
    onSelectRoute: (supplierId: string, routeId: string, params: any, gapLoan?: { enabled: boolean; amount: number; months: number; maxMonthly: number; supplierIds: string[] }) => void;
    globalBestRate: number;
    loanAmount: number;
}) => {
    const routes = supplier.routes || [];
    const bestRoute = routes.length > 0 ? [...routes].sort((a, b) => a.interestRate - b.interestRate)[0] : null;
    const hasRoutes = routes.length > 0;
    const isApproved = supplier.status === 'go';
    const isRejected = supplier.status === 'no_go' || supplier.status === 'error';
    const isLoading = supplier.status === 'loading';

    const statusConfig: Record<string, { bg: string; text: string; label: string }> = {
        go: { bg: 'bg-#eff6ff', text: 'text-#0f44d9', label: 'אושר' },
        no_go: { bg: 'bg-red-50', text: 'text-red-500', label: 'נדחה' },
        loading: { bg: 'bg-blue-50', text: 'text-blue-500', label: 'ממתין...' },
        referral: { bg: 'bg-amber-50', text: 'text-amber-600', label: 'הפניה' },
        error: { bg: 'bg-red-50', text: 'text-red-500', label: 'שגיאה' },
        idle: { bg: 'bg-white', text: 'text-[#86868b]', label: 'לא שודר' },
        queued: { bg: 'bg-white', text: 'text-[#86868b]', label: 'בתור' },
        stopped: { bg: 'bg-white', text: 'text-[#86868b]', label: 'הופסק' },
    };
    const sc = statusConfig[supplier.status] || statusConfig.idle;

    return (
        <div className={cn(
            "bg-white rounded-2xl border overflow-hidden transition-all duration-200",
            isApproved && hasRoutes ? "border-[#2457F5]/20 shadow-[0_1px_6px_rgba(2,169,92,0.08)]" : "border-[#e5e5ea]/60",
            isRejected && "opacity-60"
        )}>
            {/* Supplier header row */}
            <button
                onClick={isApproved && hasRoutes ? onToggle : undefined}
                className={cn(
                    "w-full flex items-center gap-3 px-5 py-4 text-right transition-colors",
                    isApproved && hasRoutes && "hover:bg-white/50 cursor-pointer",
                    (!isApproved || !hasRoutes) && "cursor-default"
                )}
            >
                <SupplierLogo supplier={supplier.id} size="md" muted={isRejected} />
                
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[15px] font-semibold text-[#1d1d1f]">{supplier.name}</span>
                        <span className={cn("px-2 py-0.5 rounded-md text-[10px] font-semibold", sc.bg, sc.text)}>
                            {sc.label}
                        </span>
                        {/* Approved amount badge */}
                        {isApproved && supplier.approvedAmount && (
                            (() => {
                                const approvalPct = loanAmount > 0 ? Math.round((supplier.approvedAmount / loanAmount) * 100) : 100;
                                const isPartial = approvalPct < 100;
                                return (
                                    <span className={cn(
                                        "px-2 py-0.5 rounded-md text-[10px] font-semibold inline-flex items-center gap-1",
                                        isPartial
                                            ? "bg-amber-50 text-amber-700"
                                            : "bg-#eff6ff text-#0f44d9"
                                    )}>
                                        {isPartial ? <AlertTriangle size={9} /> : <CheckCircle2 size={9} />}
                                        {isPartial ? `אישור חלקי ${approvalPct}%` : 'אישור מלא'}
                                    </span>
                                );
                            })()
                        )}
                    </div>
                    
                    {isApproved && bestRoute && (
                        <div className="flex items-center gap-2 sm:gap-3 mt-1 text-[12px] text-[#86868b] flex-wrap">
                            <span>החל מ-<span className="text-[#2457F5] font-semibold">{bestRoute.interestRate}%</span></span>
                            <span className="text-[#e5e5ea]">|</span>
                            <span>{bestRoute.months} תשלומים</span>
                            <span className="text-[#e5e5ea]">|</span>
                            <span>{routes.length} מסלולים</span>
                            {bestRoute.interestRate === globalBestRate && (
                                <span className="flex items-center gap-0.5 text-amber-500">
                                    <Star size={10} className="fill-amber-400" /> הכי טוב
                                </span>
                            )}
                        </div>
                    )}
                    
                    {isLoading && (
                        <div className="flex items-center gap-2 mt-1">
                            <Loader2 size={12} className="text-[#2457F5] animate-spin" />
                            <span className="text-[12px] text-[#86868b]">ממתין לתשובה...</span>
                        </div>
                    )}
                </div>

                {/* Best offer highlight */}
                {isApproved && bestRoute && (
                    <div className="text-left shrink-0 hidden sm:block space-y-1">
                        <div>
                            <div className="text-[16px] font-semibold text-[#2457F5]">{bestRoute.months} תשלומים</div>
                            <div className="text-[10px] text-[#86868b]">תקופת הלוואה</div>
                        </div>
                    </div>
                )}

                {/* Expand chevron */}
                {isApproved && hasRoutes && (
                    <div className="shrink-0 mr-1">
                        {isExpanded ? <ChevronUp size={18} className="text-[#86868b]" /> : <ChevronDown size={18} className="text-[#86868b]" />}
                    </div>
                )}
            </button>

            {/* Expanded routes section */}
            <AnimatePresence>
                {isExpanded && isApproved && hasRoutes && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                    >
                        <div className="px-5 pb-4 pt-1 border-t border-[#e5e5ea]/40">
                            {/* Partial approval banner */}
                            {supplier.approvedAmount && supplier.approvedAmount < loanAmount && (
                                <div className="flex items-center gap-3 p-3 mb-3 bg-amber-50 border border-amber-200/60 rounded-xl">
                                    <AlertTriangle size={14} className="text-amber-500 shrink-0" />
                                    <div className="flex-1 min-w-0">
                                        <div className="text-[12px] font-semibold text-amber-800">אישור חלקי — פער של {fmt(loanAmount - supplier.approvedAmount)}</div>
                                        <div className="text-[11px] text-amber-600 mt-0.5">אושר {fmt(supplier.approvedAmount)} מתוך {fmt(loanAmount)} ({Math.round((supplier.approvedAmount / loanAmount) * 100)}%)</div>
                                    </div>
                                    {/* Progress bar */}
                                    <div className="w-20 h-2 bg-amber-200/60 rounded-full overflow-hidden shrink-0">
                                        <div className="h-full bg-amber-500 rounded-full transition-all" style={{ width: `${Math.round((supplier.approvedAmount / loanAmount) * 100)}%` }} />
                                    </div>
                                </div>
                            )}
                            <div className="flex items-center gap-2 mb-3">
                                <BarChart3 size={13} className="text-[#86868b]" />
                                <span className="text-[12px] font-medium text-[#86868b]">מסלולים זמינים</span>
                            </div>
                            <div className="space-y-1.5">
                                {routes.map(route => (
                                    <RouteRow
                                        key={route.routeId}
                                        route={route}
                                        isActive={activeCalcRouteId === route.routeId}
                                        isBestRate={route.interestRate === globalBestRate}
                                        onOpenCalc={onOpenCalc}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Inline calculator */}
                        <AnimatePresence>
                            {activeCalcRouteId && routes.find(r => r.routeId === activeCalcRouteId) && (
                                <RouteCalculator
                                    route={routes.find(r => r.routeId === activeCalcRouteId)!}
                                    supplierId={supplier.id}
                                    supplierName={supplier.name}
                                    loanAmount={loanAmount}
                                    approvedAmount={supplier.approvedAmount}
                                    onSelect={onSelectRoute}
                                    onClose={onCloseCalc}
                                />
                            )}
                        </AnimatePresence>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

// ═══════════════════════════════════════════════
// Global Filters Bar
// ═══════════════════════════════════════════════

const FiltersBar = ({
    sortBy,
    onSortChange,
    routeTypeFilter,
    onRouteTypeChange,
    maxPaymentFilter,
    onMaxPaymentChange,
    maxRateFilter,
    onMaxRateChange,
    hasFilters,
    onClearFilters,
}: {
    sortBy: SortKey;
    onSortChange: (s: SortKey) => void;
    routeTypeFilter: RouteType | null;
    onRouteTypeChange: (t: RouteType | null) => void;
    maxPaymentFilter: number | null;
    onMaxPaymentChange: (v: number | null) => void;
    maxRateFilter: number | null;
    onMaxRateChange: (v: number | null) => void;
    hasFilters: boolean;
    onClearFilters: () => void;
}) => {
    const [showAdvanced, setShowAdvanced] = useState(false);

    const sortOptions: { key: SortKey; label: string; icon: any }[] = [
        { key: 'rate', label: 'ריבית', icon: Percent },
        { key: 'payment', label: 'החזר', icon: DollarSign },
        { key: 'months', label: 'תקופה', icon: Clock },
        { key: 'total_cost', label: 'עלות כוללת', icon: BarChart3 },
    ];

    return (
        <div className="space-y-3">
            {/* Sort + Quick filters */}
            <div className="flex items-center gap-3 flex-wrap">
                {/* Sort section */}
                <div className="flex items-center gap-2">
                    <span className="text-[11px] text-[#78716C] shrink-0">מיון:</span>
                    <div className="flex items-center gap-1 bg-[#F5F5F4] rounded-xl p-1">
                        {sortOptions.map(opt => (
                            <button
                                key={opt.key}
                                onClick={() => onSortChange(opt.key)}
                                className={cn(
                                    "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium transition-all",
                                    sortBy === opt.key
                                        ? "bg-white text-[#292524] shadow-sm"
                                        : "text-[#A8A29E] hover:text-[#44403C]"
                                )}
                            >
                                <opt.icon size={12} />
                                {opt.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Divider */}
                <div className="w-px h-6 bg-[#E7E5E4]" />

                {/* Route type filter */}
                <div className="flex items-center gap-2">
                    <span className="text-[11px] text-[#78716C] shrink-0">סוג מסלול:</span>
                    <div className="flex items-center gap-1">
                        <button
                            onClick={() => onRouteTypeChange(null)}
                            className={cn(
                                "px-3 py-1.5 rounded-lg text-[11px] font-medium transition-all border",
                                routeTypeFilter === null
                                    ? "bg-[#292524] text-white border-[#292524]"
                                    : "bg-white border-[#E7E5E4] text-[#78716C] hover:border-[#A8A29E]"
                            )}
                        >
                            הכל
                        </button>
                        {(Object.keys(ROUTE_TYPE_LABELS) as RouteType[]).map(type => {
                            const colors = ROUTE_TYPE_COLORS[type];
                            const isActive = routeTypeFilter === type;
                            return (
                                <button
                                    key={type}
                                    onClick={() => onRouteTypeChange(isActive ? null : type)}
                                    className={cn(
                                        "px-3 py-1.5 rounded-lg text-[11px] font-medium transition-all border",
                                        isActive
                                            ? `${colors.bg} ${colors.text} ${colors.border}`
                                            : "bg-white border-[#E7E5E4] text-[#78716C] hover:border-[#A8A29E]"
                                    )}
                                >
                                    {ROUTE_TYPE_LABELS[type]}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Spacer */}
                <div className="flex-1" />

                {/* Advanced toggle + Clear */}
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => setShowAdvanced(!showAdvanced)}
                        className={cn(
                            "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-medium transition-all border",
                            showAdvanced ? "bg-[#059669]/10 text-[#047857] border-[#059669]/30" : "bg-white border-[#E7E5E4] text-[#78716C] hover:border-[#A8A29E]"
                        )}
                    >
                        <Sliders size={12} />
                        סינון מתקדם
                    </button>

                    {hasFilters && (
                        <button onClick={onClearFilters} className="flex items-center gap-1 px-2.5 py-1.5 text-[11px] text-red-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all">
                            <X size={12} /> נקה
                        </button>
                    )}
                </div>
            </div>

            {/* Advanced filters */}
            <AnimatePresence>
                {showAdvanced && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="flex items-center gap-4 bg-white rounded-xl p-3">
                            <div className="flex items-center gap-2">
                                <span className="text-[11px] text-[#86868b]">מקס׳ החזר:</span>
                                <input
                                    type="number"
                                    placeholder="ללא הגבלה"
                                    value={maxPaymentFilter || ''}
                                    onChange={e => onMaxPaymentChange(e.target.value ? Number(e.target.value) : null)}
                                    className="w-24 px-2.5 py-1.5 rounded-lg border border-[#e5e5ea] text-[12px] bg-white focus:outline-none focus:border-[#2457F5] text-left"
                                    dir="ltr"
                                />
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-[11px] text-[#86868b]">מקס׳ ריבית:</span>
                                <input
                                    type="number"
                                    placeholder="ללא הגבלה"
                                    value={maxRateFilter || ''}
                                    onChange={e => onMaxRateChange(e.target.value ? Number(e.target.value) : null)}
                                    className="w-20 px-2.5 py-1.5 rounded-lg border border-[#e5e5ea] text-[12px] bg-white focus:outline-none focus:border-[#2457F5] text-left"
                                    dir="ltr"
                                    step={0.1}
                                />
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

// ═══════════════════════════════════════════════
// Summary Comparison Strip
// ═══════════════════════════════════════════════

const ComparisonStrip = ({ allRoutes, gapLoanActive, gapLoanStatus, gapLoanAmount, gapLoanMonthly }: {
    allRoutes: { supplier: string; route: SupplierRoute }[];
    gapLoanActive?: boolean; gapLoanStatus?: string; gapLoanAmount?: number; gapLoanMonthly?: number;
}) => {
    if (allRoutes.length === 0) return null;

    const bestRate = Math.min(...allRoutes.map(r => r.route.interestRate));
    const bestPayment = Math.min(...allRoutes.map(r => r.route.monthlyPayment));
    const bestTotal = Math.min(...allRoutes.filter(r => r.route.totalCost).map(r => r.route.totalCost!));
    
    return (
        <div className="bg-gradient-to-l from-[#024227] to-[#2457F5] rounded-2xl p-4 text-white">
            <div className="flex items-center gap-2 mb-3">
                <Sparkles size={14} className="text-[#5cdf9f]" />
                <span className="text-[13px] font-semibold">סיכום הצעות — {allRoutes.length} מסלולים מ-{new Set(allRoutes.map(r => r.supplier)).size} מממנים</span>
                {gapLoanActive && (
                    <span className="text-[10px] bg-white/15 px-2 py-0.5 rounded-md mr-auto">
                        {gapLoanStatus === 'approved' ? '✓ כולל הלוואת השלמה' : gapLoanStatus === 'dispatched' ? '⏳ השלמה בהמתנה' : 'השלמה'}
                    </span>
                )}
            </div>
            <div className={cn("grid gap-4", gapLoanActive && gapLoanAmount && gapLoanAmount > 0 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-2 sm:grid-cols-3")}>
                <div>
                    <div className="text-[10px] text-white/50 mb-0.5">ריבית מינימלית</div>
                    <div className="text-[18px] font-semibold text-[#5cdf9f]">{bestRate}%</div>
                </div>
                <div>
                    <div className="text-[10px] text-white/50 mb-0.5">החזר חודשי מינימלי</div>
                    <div className="text-[18px] font-semibold text-[#5cdf9f]">{fmt(bestPayment)}</div>
                </div>
                <div>
                    <div className="text-[10px] text-white/50 mb-0.5">עלות כוללת מינימלית</div>
                    <div className="text-[18px] font-semibold text-white">{bestTotal ? fmt(bestTotal) : '—'}</div>
                </div>
                {gapLoanActive && gapLoanAmount && gapLoanAmount > 0 && (
                    <div>
                        <div className="text-[10px] text-white/50 mb-0.5">השלמה</div>
                        <div className="text-[18px] font-semibold text-[#5cdf9f]">{fmt(gapLoanAmount)}</div>
                        {gapLoanMonthly && gapLoanMonthly > 0 && <div className="text-[10px] text-white/50">{fmt(gapLoanMonthly)}/חוד׳</div>}
                    </div>
                )}
            </div>
        </div>
    );
};

// ═══════════════════════════════════════════════
// Main Step3 Component
// ═══════════════════════════════════════════════

export const Step3OfferSelection = () => {
    const { currentLoan, updateLoanField, setActiveStep } = useLoan();
    const { preferences } = useAgentPreferences();
    
    // State
    const [expandedSuppliers, setExpandedSuppliers] = useState<Set<string>>(new Set());
    const [activeCalc, setActiveCalc] = useState<{ supplierId: string; routeId: string } | null>(null);
    const [sortBy, setSortBy] = useState<SortKey>('rate');
    const [routeTypeFilter, setRouteTypeFilter] = useState<RouteType | null>(null);
    const [maxPaymentFilter, setMaxPaymentFilter] = useState<number | null>(null);
    const [maxRateFilter, setMaxRateFilter] = useState<number | null>(null);

    const loanAmount = currentLoan.amountRequested || 100000;
    const loading = currentLoan.supplierResults.some(s => s.status === 'loading');

    // All routes flattened (for comparison & filtering)
    const allApprovedRoutes = useMemo(() => {
        const routes: { supplier: string; supplierName: string; route: SupplierRoute }[] = [];
        currentLoan.supplierResults
            .filter(s => s.status === 'go' && s.routes && s.routes.length > 0)
            .forEach(s => {
                s.routes!.forEach(r => {
                    // Apply filters
                    if (routeTypeFilter && r.routeType !== routeTypeFilter) return;
                    if (maxPaymentFilter && r.monthlyPayment > maxPaymentFilter) return;
                    if (maxRateFilter && r.interestRate > maxRateFilter) return;
                    routes.push({ supplier: s.id, supplierName: s.name, route: r });
                });
            });
        return routes;
    }, [currentLoan.supplierResults, routeTypeFilter, maxPaymentFilter, maxRateFilter]);

    const globalBestRate = allApprovedRoutes.length > 0 
        ? Math.min(...allApprovedRoutes.map(r => r.route.interestRate)) 
        : 99;

    // Sort suppliers: approved first (by best rate), then loading, then rest
    const sortedSuppliers = useMemo(() => {
        return [...currentLoan.supplierResults].sort((a, b) => {
            // Approved first
            if (a.status === 'go' && b.status !== 'go') return -1;
            if (b.status === 'go' && a.status !== 'go') return 1;
            // Loading next
            if (a.status === 'loading' && b.status !== 'loading') return -1;
            if (b.status === 'loading' && a.status !== 'loading') return 1;

            // Within approved: sort by best route metric
            if (a.status === 'go' && b.status === 'go') {
                const aRoutes = (a.routes || []).filter(r => {
                    if (routeTypeFilter && r.routeType !== routeTypeFilter) return false;
                    if (maxPaymentFilter && r.monthlyPayment > maxPaymentFilter) return false;
                    if (maxRateFilter && r.interestRate > maxRateFilter) return false;
                    return true;
                });
                const bRoutes = (b.routes || []).filter(r => {
                    if (routeTypeFilter && r.routeType !== routeTypeFilter) return false;
                    if (maxPaymentFilter && r.monthlyPayment > maxPaymentFilter) return false;
                    if (maxRateFilter && r.interestRate > maxRateFilter) return false;
                    return true;
                });
                
                const getMetric = (routes: SupplierRoute[]) => {
                    if (routes.length === 0) return 999999;
                    switch (sortBy) {
                        case 'rate': return Math.min(...routes.map(r => r.interestRate));
                        case 'payment': return Math.min(...routes.map(r => r.monthlyPayment));
                        case 'months': return Math.min(...routes.map(r => r.months));
                        case 'total_cost': return Math.min(...routes.filter(r => r.totalCost).map(r => r.totalCost!));
                    }
                };
                return getMetric(aRoutes) - getMetric(bRoutes);
            }
            return 0;
        });
    }, [currentLoan.supplierResults, sortBy, routeTypeFilter, maxPaymentFilter, maxRateFilter]);

    const approvedCount = sortedSuppliers.filter(s => s.status === 'go').length;
    const hasFilters = routeTypeFilter !== null || maxPaymentFilter !== null || maxRateFilter !== null;

    const toggleSupplier = useCallback((id: string) => {
        setExpandedSuppliers(prev => {
            const next = new Set(prev);
            if (next.has(id)) {
                next.delete(id);
                // Close calculator if closing this supplier
                if (activeCalc?.supplierId === id) setActiveCalc(null);
            } else {
                next.add(id);
            }
            return next;
        });
    }, [activeCalc]);

    const handleOpenCalc = useCallback((supplierId: string) => (route: SupplierRoute) => {
        setActiveCalc({ supplierId, routeId: route.routeId });
    }, []);

    const handleCloseCalc = useCallback(() => {
        setActiveCalc(null);
    }, []);

    const handleSelectRoute = useCallback((supplierId: string, routeId: string, params: { amount: number; months: number; balloonPct: number; payment: number }, gapLoan?: { enabled: boolean; amount: number; months: number; maxMonthly: number; supplierIds: string[] }) => {
        updateLoanField('selectedOfferId', supplierId);

        // If user included a completion loan with selected suppliers
        if (gapLoan?.enabled && gapLoan.amount > 0 && gapLoan.supplierIds.length > 0) {
            updateLoanField('hasGapLoan', true);
            updateLoanField('gapAmount', gapLoan.amount);
            updateLoanField('gapLoanRequestedAmount', gapLoan.amount);
            updateLoanField('gapLoanTerm', gapLoan.months);
            updateLoanField('gapLoanMaxMonthly', gapLoan.maxMonthly);
            updateLoanField('gapLoanStatus', 'dispatched');

            // Dispatch to user-selected gap loan suppliers (banks & general lenders)
            const mockResults = gapLoan.supplierIds.map(id => {
                const supplier = GAP_LOAN_SUPPLIERS.find(s => s.id === id);
                return { id, name: supplier?.name || id, status: 'loading' as const };
            });
            updateLoanField('gapLoanSupplierResults', mockResults);

            toast.success('בקשת הלוואת השלמה שודרה', {
                description: `₪${gapLoan.amount.toLocaleString()} ל-${gapLoan.supplierIds.length} חברות (בנקים ואשראי)`,
            });

            // Simulate gap loan responses
            setTimeout(() => {
                const results = mockResults.map(r => ({
                    ...r,
                    status: (Math.random() > 0.4 ? 'go' : 'no_go') as any,
                    offer: Math.random() > 0.4 ? {
                        monthlyPayment: Math.round(gapLoan.amount * 0.025),
                        interestRate: Number((6 + Math.random() * 4).toFixed(1)),
                        months: gapLoan.months,
                    } : undefined,
                }));
                updateLoanField('gapLoanSupplierResults', results);
                const approved = results.some(r => r.status === 'go');
                updateLoanField('gapLoanStatus', approved ? 'approved' : 'rejected');
                if (approved) {
                    const best = results.find(r => r.status === 'go');
                    updateLoanField('gapLoanMonthlyPayment', best?.offer?.monthlyPayment || 0);
                    toast.success('הלוואת השלמה אושרה!');
                } else {
                    toast.error('הלוואת השלמה נדחתה מכל החברות');
                }
            }, 6000 + Math.random() * 4000);
        }

        setActiveStep(4);
    }, [updateLoanField, setActiveStep]);

    const clearFilters = () => {
        setRouteTypeFilter(null);
        setMaxPaymentFilter(null);
        setMaxRateFilter(null);
    };

    // Gap loan calculation
    const maxApprovedAmount = useMemo(() => {
        const approvedOffers = currentLoan.supplierResults.filter(s => s.status === 'go' && s.offer);
        if (approvedOffers.length === 0) return 0;
        // Max approved = highest route max amount or use best offer amount as proxy
        return Math.max(...approvedOffers.map(s => {
            const maxRoute = s.routes?.reduce((max, r) => Math.max(max, r.maxAmount || loanAmount), 0) || loanAmount;
            return maxRoute;
        }));
    }, [currentLoan.supplierResults, loanAmount]);

    const gapAmount = Math.max(0, loanAmount - maxApprovedAmount);
    const hasGap = approvedCount > 0 && gapAmount > 0;
    const gapLoanStatus = currentLoan.gapLoanStatus || 'none';
    const gapLoanActive = gapLoanStatus !== 'none';

    // Gap loan local state
    const [gapLoanRequestAmount, setGapLoanRequestAmount] = useState(gapAmount);
    const [gapLoanTerm, setGapLoanTerm] = useState(currentLoan.gapLoanTerm || 48);
    const [gapLoanMaxMonthly, setGapLoanMaxMonthly] = useState(currentLoan.gapLoanMaxMonthly || 0);
    const [showGapForm, setShowGapForm] = useState(false);

    const handleGapLoanDispatch = () => {
        const clampedAmount = Math.min(gapLoanRequestAmount, gapAmount);
        updateLoanField('hasGapLoan', true);
        updateLoanField('gapAmount', clampedAmount);
        updateLoanField('gapLoanRequestedAmount', clampedAmount);
        updateLoanField('gapLoanTerm', gapLoanTerm);
        updateLoanField('gapLoanMaxMonthly', gapLoanMaxMonthly);
        updateLoanField('gapLoanStatus', 'dispatched');

        // Mock gap loan supplier results — using bank/general lender list
        const gapSupplierIds = preferences.gapLoanSupplierIds.length > 0
            ? preferences.gapLoanSupplierIds
            : GAP_LOAN_SUPPLIERS.slice(0, 4).map(s => s.id);
        const mockResults = gapSupplierIds.map(id => {
            const supplier = GAP_LOAN_SUPPLIERS.find(s => s.id === id);
            return { id, name: supplier?.name || id, status: 'loading' as const };
        });
        updateLoanField('gapLoanSupplierResults', mockResults);

        toast.success('בקשת הלוואת השלמה שודרה', {
            description: `₪${clampedAmount.toLocaleString()} ל-${gapSupplierIds.length} חברות (בנקים ואשראי)`,
        });

        // Simulate responses after delays
        setTimeout(() => {
            const results = mockResults.map(r => ({
                ...r,
                status: (Math.random() > 0.4 ? 'go' : 'no_go') as any,
                offer: Math.random() > 0.4 ? {
                    monthlyPayment: Math.round(clampedAmount * 0.025),
                    interestRate: Number((6 + Math.random() * 4).toFixed(1)),
                    months: gapLoanTerm,
                } : undefined,
            }));
            updateLoanField('gapLoanSupplierResults', results);
            const approved = results.some(r => r.status === 'go');
            updateLoanField('gapLoanStatus', approved ? 'approved' : 'rejected');
            if (approved) {
                const best = results.find(r => r.status === 'go');
                updateLoanField('gapLoanMonthlyPayment', best?.offer?.monthlyPayment || 0);
                toast.success('הלוואת השלמה אושרה!');
            } else {
                toast.error('הלוואת השלמה נדחתה מכל החברות');
            }
        }, 8000 + Math.random() * 5000);
    };

    return (
        <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="space-y-5">
            {/* Header */}
            <div className="flex items-start gap-3">
                <button onClick={() => setActiveStep(2)} className="mt-1 w-9 h-9 rounded-xl bg-white flex items-center justify-center text-[#86868b] hover:text-[#1d1d1f] hover:bg-[#e5e5ea] transition-colors shrink-0">
                    <ArrowRight size={18} />
                </button>
                <div>
                    <h1 className="text-[26px] font-semibold text-[#1d1d1f] tracking-tight mb-1">בחירת מסלול</h1>
                    <p className="text-[#86868b] text-[15px]">
                        {approvedCount > 0 
                            ? `${approvedCount} מממנים אישרו — ${allApprovedRoutes.length} מסלולים זמינו`
                            : 'ממתין לתשובות מחברות המימון'
                        }
                    </p>
                </div>
            </div>

            {/* Loading indicator */}
            {loading && (
                <div className="flex items-center gap-3 bg-[#e6f7ef] border border-[#2457F5]/20 rounded-xl p-3">
                    <Loader2 size={16} className="text-[#2457F5] animate-spin" />
                    <span className="text-[13px] font-medium text-[#2457F5]">ממתין לתשובות נוספות...</span>
                </div>
            )}

            {/* Comparison summary strip */}
            {allApprovedRoutes.length > 0 && (
                <ComparisonStrip
                    allRoutes={allApprovedRoutes}
                    gapLoanActive={gapLoanActive}
                    gapLoanStatus={gapLoanStatus}
                    gapLoanAmount={currentLoan.gapLoanRequestedAmount}
                    gapLoanMonthly={currentLoan.gapLoanMonthlyPayment}
                />
            )}

            {/* Filters */}
            {approvedCount > 0 && (
                <FiltersBar
                    sortBy={sortBy}
                    onSortChange={setSortBy}
                    routeTypeFilter={routeTypeFilter}
                    onRouteTypeChange={setRouteTypeFilter}
                    maxPaymentFilter={maxPaymentFilter}
                    onMaxPaymentChange={setMaxPaymentFilter}
                    maxRateFilter={maxRateFilter}
                    onMaxRateChange={setMaxRateFilter}
                    hasFilters={hasFilters}
                    onClearFilters={clearFilters}
                />
            )}

            {/* Supplier cards */}
            <div className="space-y-3">
                {sortedSuppliers.map(supplier => (
                    <SupplierCard
                        key={supplier.id}
                        supplier={supplier}
                        isExpanded={expandedSuppliers.has(supplier.id)}
                        onToggle={() => toggleSupplier(supplier.id)}
                        activeCalcRouteId={activeCalc?.supplierId === supplier.id ? activeCalc.routeId : null}
                        onOpenCalc={handleOpenCalc(supplier.id)}
                        onCloseCalc={handleCloseCalc}
                        onSelectRoute={handleSelectRoute}
                        globalBestRate={globalBestRate}
                        loanAmount={loanAmount}
                    />
                ))}
            </div>

            {/* Empty state */}
            {!loading && approvedCount === 0 && (
                <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center mx-auto mb-4">
                        <Info size={28} className="text-[#86868b]" />
                    </div>
                    <h3 className="text-[17px] font-semibold text-[#1d1d1f] mb-1">אין הצעות זמינות</h3>
                    <p className="text-[14px] text-[#86868b]">לא התקבלו אישורים מחברות המימון עדיין</p>
                </div>
            )}

            {/* ═══ GAP LOAN SECTION ═══ */}

            {/* Active gap loan indicator */}
            {gapLoanActive && (
                <div className={cn(
                    "rounded-2xl border overflow-hidden",
                    gapLoanStatus === 'approved' ? "border-[#2457F5]/20 bg-[#f0faf5]" :
                    gapLoanStatus === 'rejected' ? "border-red-200 bg-red-50" :
                    "border-amber-200 bg-amber-50"
                )}>
                    <div className="px-5 py-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className={cn(
                                "w-10 h-10 rounded-xl flex items-center justify-center",
                                gapLoanStatus === 'approved' ? "bg-[#2457F5]/10" :
                                gapLoanStatus === 'rejected' ? "bg-red-100" : "bg-amber-100"
                            )}>
                                {gapLoanStatus === 'dispatched' ? <Loader2 size={18} className="text-amber-600 animate-spin" /> :
                                 gapLoanStatus === 'approved' ? <Shield size={18} className="text-[#2457F5]" /> :
                                 <AlertTriangle size={18} className="text-red-500" />}
                            </div>
                            <div>
                                <div className="flex items-center gap-2">
                                    <span className="text-[15px] font-semibold text-[#1d1d1f]">הלוואת השלמה</span>
                                    <span className={cn("px-2 py-0.5 rounded-md text-[10px] font-semibold",
                                        gapLoanStatus === 'approved' ? "bg-[#e6f7ef] text-[#2457F5]" :
                                        gapLoanStatus === 'rejected' ? "bg-red-100 text-red-600" : "bg-amber-100 text-amber-700"
                                    )}>
                                        {gapLoanStatus === 'dispatched' ? 'ממתין לתשובות...' : gapLoanStatus === 'approved' ? 'אושר' : 'נדחה'}
                                    </span>
                                    <span className="text-[10px] text-[#86868b] bg-[#f5f5f7] px-2 py-0.5 rounded-md flex items-center gap-1"><Shield size={9} /> ללא שיעבוד</span>
                                </div>
                                <div className="text-[12px] text-[#86868b] mt-0.5 flex items-center gap-3">
                                    <span>סכום: {fmt(currentLoan.gapLoanRequestedAmount || 0)}</span>
                                    <span className="text-[#e5e5ea]">|</span>
                                    <span>{currentLoan.gapLoanTerm || 0} חודשים</span>
                                    {currentLoan.gapLoanMonthlyPayment && currentLoan.gapLoanMonthlyPayment > 0 && (<><span className="text-[#e5e5ea]">|</span><span className="text-[#2457F5] font-semibold">{fmt(currentLoan.gapLoanMonthlyPayment)}/חוד׳</span></>)}
                                </div>
                            </div>
                        </div>
                    </div>
                    {(currentLoan.gapLoanSupplierResults || []).length > 0 && (
                        <div className="px-5 pb-4 border-t border-[#e5e5ea]/30">
                            <div className="flex items-center gap-2 mt-3 mb-2"><span className="text-[11px] font-medium text-[#86868b]">חברות השלמה</span></div>
                            <div className="flex flex-wrap gap-2">
                                {(currentLoan.gapLoanSupplierResults || []).map(s => (
                                    <div key={s.id} className={cn("flex items-center gap-2 px-3 py-1.5 rounded-lg text-[12px] font-medium border",
                                        s.status === 'go' ? "bg-[#f0faf5] border-[#2457F5]/20 text-[#2457F5]" :
                                        s.status === 'loading' ? "bg-blue-50 border-blue-200 text-blue-600" : "bg-white border-[#e5e5ea] text-[#86868b]"
                                    )}>
                                        <SupplierLogo supplier={s.id} size="sm" muted={s.status !== 'go'} />
                                        {s.name}
                                        {s.status === 'loading' && <Loader2 size={11} className="animate-spin" />}
                                        {s.status === 'go' && s.offer && <span className="text-[10px] font-semibold">{fmt(s.offer.monthlyPayment)}/חוד׳</span>}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Gap detection + CTA */}
            {hasGap && !gapLoanActive && (
                <div className="bg-amber-50 border border-amber-200 rounded-2xl overflow-hidden">
                    <div className="px-5 py-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center"><AlertTriangle size={18} className="text-amber-600" /></div>
                            <div>
                                <div className="text-[15px] font-semibold text-[#1d1d1f]">פער מימון: {fmt(gapAmount)}</div>
                                <p className="text-[12px] text-amber-700 mt-0.5">הסכום המאושר נמוך מהמבוקש — ניתן לבקש הלוואת השלמה ללא שיעבוד רכב</p>
                            </div>
                        </div>
                        {!showGapForm && (
                            <button onClick={() => { setShowGapForm(true); setGapLoanRequestAmount(gapAmount); }}
                                className="px-4 py-2 bg-[#2457F5] text-[#002817] rounded-xl text-[13px] font-semibold hover:bg-[#0f44d9] transition-all shadow-md flex items-center gap-1.5 shrink-0">
                                <ArrowUpRight size={14} /> בקש הלוואת השלמה
                            </button>
                        )}
                    </div>
                    <AnimatePresence>
                        {showGapForm && (
                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                                <div className="px-5 pb-5 pt-2 border-t border-amber-200/60 space-y-4">
                                    <div className="flex items-center gap-2">
                                        <Shield size={14} className="text-amber-600" />
                                        <span className="text-[13px] font-semibold text-[#1d1d1f]">פרטי הלוואת השלמה</span>
                                        <span className="text-[10px] text-amber-600 bg-amber-100 px-2 py-0.5 rounded-md">ללא שיעבוד</span>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                        <div className="space-y-1.5">
                                            <label className="text-[12px] text-[#86868b] font-medium">סכום</label>
                                            <div className="relative">
                                                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[#86868b] text-[13px]">₪</span>
                                                <input type="text" inputMode="numeric" value={gapLoanRequestAmount > 0 ? gapLoanRequestAmount.toLocaleString() : ''} onChange={e => { const v = Math.min(gapAmount, Number(e.target.value.replace(/[^\d]/g, '')) || 0); setGapLoanRequestAmount(v); }} className="w-full pr-8 pl-4 h-[42px] bg-white border border-amber-200 rounded-xl text-[#1d1d1f] font-medium focus:outline-none focus:ring-2 focus:ring-[#2457F5]/20 focus:border-[#2457F5]/40 transition-all" dir="ltr" />
                                            </div>
                                            <p className="text-[10px] text-amber-600">מקסימום {fmt(gapAmount)}</p>
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-[12px] text-[#86868b] font-medium">תקופה (חודשים)</label>
                                            <select value={gapLoanTerm} onChange={e => setGapLoanTerm(Number(e.target.value))} className="w-full h-[42px] bg-white border border-amber-200 rounded-xl px-3 text-[#1d1d1f] font-medium focus:outline-none focus:ring-2 focus:ring-[#2457F5]/20 focus:border-[#2457F5]/40 transition-all appearance-none">
                                                {[12, 24, 36, 48, 60, 72].map(m => (<option key={m} value={m}>{m} חודשים</option>))}
                                            </select>
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-[12px] text-[#86868b] font-medium">תקרת החזר (אופציונלי)</label>
                                            <div className="relative">
                                                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[#86868b] text-[13px]">₪</span>
                                                <input type="text" inputMode="numeric" value={gapLoanMaxMonthly > 0 ? gapLoanMaxMonthly.toLocaleString() : ''} onChange={e => setGapLoanMaxMonthly(Number(e.target.value.replace(/[^\d]/g, '')) || 0)} placeholder="ללא הגבלה" className="w-full pr-8 pl-4 h-[42px] bg-white border border-amber-200 rounded-xl text-[#1d1d1f] font-medium placeholder:text-[#c7c7cc] focus:outline-none focus:ring-2 focus:ring-[#2457F5]/20 focus:border-[#2457F5]/40 transition-all" dir="ltr" />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 pt-2">
                                        <button onClick={handleGapLoanDispatch} disabled={gapLoanRequestAmount <= 0} className="flex-1 py-3 bg-[#2457F5] text-[#002817] rounded-xl text-[14px] font-semibold hover:bg-[#0f44d9] transition-all shadow-lg disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-2"><ArrowUpRight size={16} />שדר הלוואת השלמה — {fmt(gapLoanRequestAmount)}</button>
                                        <button onClick={() => setShowGapForm(false)} className="px-5 py-3 bg-white border border-[#d2d2d7] rounded-xl text-[14px] font-medium text-[#86868b] hover:text-[#1d1d1f] hover:border-[#86868b] transition-colors">ביטול</button>
                                    </div>
                                    <p className="text-[10px] text-amber-600 leading-relaxed">הלוואת השלמה היא הלוואה לכל מטרה ללא שיעבוד רכב. הבקשה תשודר לחברות ייעודיות להשלמה בלבד.</p>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            )}
        </motion.div>
    );
};