import React, { useState, useEffect, useMemo } from 'react';
import { useLoan } from '@/app/context/LoanContext';
import { cn } from '@/lib/utils';
import {
  Wallet, Calendar, HelpCircle, Banknote, ArrowUpDown, Check, Car, ShieldCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

/* ═══════════════════════════════════════════════════
   HELPERS
   ═══════════════════════════════════════════════════ */

const fmt = (n: number) => `₪${n.toLocaleString()}`;

const calcMonthlyPayment = (principal: number, rate: number, months: number, balloonPct: number) => {
  if (principal <= 0 || months <= 0) return 0;
  const mr = rate / 100 / 12;
  const balloon = principal * (balloonPct / 100);
  const financed = principal - balloon;
  let pmt = balloon > 0 ? balloon * mr : 0;
  if (financed > 0 && mr > 0) pmt += (financed * mr * Math.pow(1 + mr, months)) / (Math.pow(1 + mr, months) - 1);
  else if (financed > 0 && mr === 0) pmt += financed / months;
  return Math.round(pmt);
};

type BalloonChoice = 'no' | 'allowed' | 'required';

/* ═══════════════════════════════════════════════════
   SHARED UI
   ═══════════════════════════════════════════════════ */

/** Slider with green thumb */
const Slider = ({ value, min, max, step, onChange, disabled }: {
  value: number; min: number; max: number; step: number; onChange: (v: number) => void; disabled?: boolean;
}) => {
  const pct = max > min ? ((value - min) / (max - min)) * 100 : 0;
  return (
    <input type="range" min={min} max={max} step={step} value={value}
      onChange={(e) => onChange(Number(e.target.value))} disabled={disabled}
      className="w-full h-1.5 rounded-full appearance-none cursor-pointer disabled:opacity-40 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-[18px] [&::-webkit-slider-thumb]:h-[18px] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#2457F5] [&::-webkit-slider-thumb]:border-[2.5px] [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-[0_1px_4px_rgba(0,0,0,0.25)] [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:hover:scale-110 [&::-moz-range-thumb]:w-[18px] [&::-moz-range-thumb]:h-[18px] [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-[#2457F5] [&::-moz-range-thumb]:border-[2.5px] [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:shadow-[0_1px_4px_rgba(0,0,0,0.25)] [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-track]:rounded-full [&::-moz-range-track]:h-1.5"
      style={{ background: `linear-gradient(to left, #2457F5 ${pct}%, #e0e0e0 ${pct}%)` }}
    />
  );
};

/** Number input */
const NumInput = ({ value, onChange, placeholder, disabled, prefix, suffix, min, max, className: cls }: {
  value: number | undefined; onChange: (v: number) => void; placeholder?: string; disabled?: boolean;
  prefix?: string; suffix?: string; min?: number; max?: number; className?: string;
}) => (
  <div className={cn("relative flex items-center", cls)}>
    {prefix && <span className="absolute right-3 text-[#767676] text-[13px] pointer-events-none">{prefix}</span>}
    <input
      type="text" inputMode="numeric"
      value={value !== undefined && value > 0 ? value.toLocaleString() : ''}
      onChange={(e) => {
        const raw = Number(e.target.value.replace(/[^\d]/g, '')) || 0;
        onChange(Math.max(min ?? 0, Math.min(max ?? 99999999, raw)));
      }}
      disabled={disabled} placeholder={placeholder}
      className={cn(
        "w-full bg-[#f8f8f8] border border-[#e0e0e0] outline-none h-[44px] rounded-xl text-[#1a1a1a] font-medium placeholder:text-[#767676]/50 focus:bg-white focus:ring-2 focus:ring-[#2457F5]/20 focus:border-[#2457F5]/40 transition-all",
        "[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none",
        prefix ? "pr-8 pl-4" : "px-4", suffix ? "pl-10" : "",
        disabled && "opacity-50 cursor-not-allowed"
      )}
      dir="ltr"
    />
    {suffix && <span className="absolute left-3 text-[#767676] text-[13px] pointer-events-none">{suffix}</span>}
  </div>
);

/** Field card wrapper */
const FieldCard = ({ label, icon: Icon, children }: {
  label: string; icon?: React.ElementType; children: React.ReactNode;
}) => (
  <div className="bg-white border border-[#e0e0e0] rounded-2xl p-5 space-y-3">
    <div className="flex items-center gap-2">
      {Icon && <Icon size={14} className="text-[#86868b]" />}
      <span className="text-[#1a1a1a] text-[13px] font-medium">{label}</span>
    </div>
    {children}
  </div>
);

/* ═══════════════════════════════════════════════════
   LIVE SUMMARY PANEL
   ═══════════════════════════════════════════════════ */

const LiveSummary = ({ vehiclePrice, loanAmount, financingPct, term, monthly, balloonPct, balloonAmount, maxMonthly, isPledged }: {
  vehiclePrice: number; loanAmount: number; financingPct: number;
  term: number; monthly: number; balloonPct: number; balloonAmount: number; maxMonthly: number; isPledged: boolean;
}) => {
  const rows: { label: string; value: string; highlight?: boolean; warn?: boolean }[] = [];

  if (isPledged && vehiclePrice > 0) rows.push({ label: 'מחיר רכב', value: fmt(vehiclePrice) });
  rows.push({ label: 'סכום הלוואה', value: loanAmount > 0 ? fmt(loanAmount) : '—', highlight: true });
  rows.push({ label: 'תקופה', value: term > 0 ? `${term} חודשים` : '—' });
  rows.push({ label: 'החזר חודשי משוער', value: monthly > 0 ? fmt(monthly) : '—', highlight: true });
  if (balloonPct > 0) rows.push({ label: 'בלון', value: `${balloonPct}% (${fmt(balloonAmount)})` });

  return (
    <div className="bg-white border border-[#e0e0e0] rounded-2xl overflow-hidden shadow-sm h-fit sticky top-4">
      <div className="p-5 pb-3 border-b border-[#f0f0f0]">
        <h3 className="text-[15px] font-semibold text-[#1a1a1a]">סיכום בקשה</h3>
      </div>
      
      {/* Featured Monthly Payment */}
      <div className="p-5 pb-4 bg-gradient-to-br from-[#eff6ff] to-blue-50 border-b border-[#f0f0f0]">
        <div className="text-center space-y-1">
          <div className="text-[11px] font-semibold text-stone-600 uppercase tracking-wide">החזר חודשי משוער</div>
          <div className="text-[32px] font-bold text-[#0f44d9] tracking-tight">
            {monthly > 0 ? fmt(monthly) : '—'}
          </div>
          <div className="text-[11px] text-stone-500">לתקופה של {term} חודשים</div>
        </div>
      </div>

      {/* Rest of summary details */}
      <div className="p-5 space-y-3">
        {rows.filter(r => r.label !== 'החזר חודשי משוער').map((r, i) => (
          <div key={i} className="flex items-center justify-between">
            <span className="text-[13px] text-[#767676]">{r.label}</span>
            <span className={cn(
              "text-[13px] font-semibold",
              r.warn ? "text-[#ff3b30]" : r.highlight ? "text-[#2457F5]" : "text-[#1a1a1a]"
            )}>{r.value}</span>
          </div>
        ))}
      </div>
      {!isPledged && (
        <div className="p-5 pt-0">
          <div className="bg-stone-50 border border-stone-200 rounded-xl p-3 flex items-center gap-2">
            <ShieldCheck size={14} className="text-stone-400" />
            <p className="text-[11px] text-stone-500 leading-tight">
              הלוואה ללא שיעבוד אינה דורשת פרטי רכב
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

/* ═══════════════════════════════════════════════════
   MAIN MODULE — MINIMAL
   ═══════════════════════════════════════════════════ */

export const FinancingRequestModule = () => {
  const { currentLoan, updateLoanField, handleFieldEditAttempt, viewMode } = useLoan();

  /* ─── Vehicle / loan values ─── */
  const vehiclePrice = currentLoan.selectedVehicles.find(v => v.status === 'selected')?.price || 0;
  const loanAmount = currentLoan.amountRequested || 0;
  const loanTermMonths = currentLoan.loanTermMonths || 60;
  const balloonPct = currentLoan.balloonPercentage || 0;
  const maxMonthly = currentLoan.constraintMaxMonthlyPayment || 0;
  const financingPct = vehiclePrice > 0 ? Math.round((loanAmount / vehiclePrice) * 100) : 0;

  /* ─── Local balloon mode ─── */
  const [balloon, setBalloon] = useState<BalloonChoice>(
    currentLoan.balloonMode || (balloonPct > 0 ? (balloonPct > 0 ? 'allowed' : 'no') : 'no')
  );

  /* ─── Estimated rate for monthly calc (hidden from UI) ─── */
  const estimatedRate = 6;

  /* ─── Sync balloon mode ─── */
  useEffect(() => {
    updateLoanField('balloonMode', balloon);
    if (balloon === 'no' && balloonPct > 0) handleFieldEditAttempt('balloonPercentage', 'A', 0);
    if (balloon !== 'no' && balloonPct === 0) handleFieldEditAttempt('balloonPercentage', 'A', 20);
  }, [balloon]);

  /* ─── Computed monthly ─── */
  const monthly = useMemo(
    () => calcMonthlyPayment(loanAmount, estimatedRate, loanTermMonths, balloonPct),
    [loanAmount, loanTermMonths, balloonPct]
  );

  useEffect(() => { updateLoanField('calculatedMonthlyPayment', monthly); }, [monthly]);

  const balloonAmount = Math.round(loanAmount * (balloonPct / 100));

  /* ─── Setters ─── */
  const setAmount = (v: number) => { if (!viewMode) handleFieldEditAttempt('amountRequested', 'A', v); };
  const setTerm = (v: number) => { if (!viewMode) handleFieldEditAttempt('loanTermMonths', 'A', v); };
  const setBalloonPct = (v: number) => { if (!viewMode) handleFieldEditAttempt('balloonPercentage', 'A', v); };

  /* ═══ RENDER ═══ */
  return (
    <div className="space-y-4">
      {/* 0. Loan Type Selector (Pledge) */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-5">
        {/* ───── LEFT: FORM FIELDS ───── */}
        <div className="space-y-3">

          {/* 1. Loan Amount — COMPACT: label + value + slider in same card */}
          {currentLoan.isPledged && (
            <div className="bg-white border border-[#e0e0e0] rounded-xl p-4 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Car size={14} className="text-[#86868b]" />
                  <span className="text-[#1a1a1a] text-[13px] font-medium">מחיר רכב</span>
                </div>
                <span className="text-[16px] font-semibold text-[#1d1d1f]">{fmt(vehiclePrice)}</span>
              </div>
            </div>
          )}

          <div className="bg-white border border-[#e0e0e0] rounded-xl p-4 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Wallet size={14} className="text-[#86868b]" />
                <span className="text-[#1a1a1a] text-[13px] font-medium">סכום הלוואה</span>
              </div>
              <span className="text-[20px] font-semibold text-[#2457F5]">{fmt(loanAmount)}</span>
            </div>
            <Slider
              value={loanAmount} min={20000} max={currentLoan.isPledged ? (vehiclePrice || 500000) : 500000} step={5000}
              onChange={setAmount} disabled={viewMode || (currentLoan.isPledged && !vehiclePrice)}
            />
            <div className="flex justify-between text-[11px] text-[#86868b]">
              <span>₪20,000</span>
              <span>{currentLoan.isPledged && vehiclePrice > 0 ? fmt(vehiclePrice) : '₪500,000'}</span>
            </div>
            {!currentLoan.isPledged && (
              <p className="text-[11px] text-amber-600 bg-amber-50 p-2 rounded-lg mt-2">
                הלוואה ללא שיעבוד אינה דורשת פרטי רכב
              </p>
            )}
          </div>

          {/* 2. Term — COMPACT */}
          <div className="bg-white border border-[#e0e0e0] rounded-xl p-4 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar size={14} className="text-[#86868b]" />
                <span className="text-[#1a1a1a] text-[13px] font-medium">תקופה (חודשים)</span>
              </div>
              <span className="text-[20px] font-semibold text-[#1d1d1f]">{loanTermMonths}</span>
            </div>
            <Slider value={loanTermMonths} min={12} max={100} step={1} onChange={setTerm} disabled={viewMode} />
            <div className="flex justify-between text-[11px] text-[#86868b]"><span>12</span><span>100</span></div>
          </div>
        </div>

        {/* ───── RIGHT: LIVE SUMMARY ───── */}
        <LiveSummary
          vehiclePrice={vehiclePrice}
          loanAmount={loanAmount}
          financingPct={financingPct}
          term={loanTermMonths}
          monthly={monthly}
          balloonPct={balloonPct}
          balloonAmount={balloonAmount}
          maxMonthly={maxMonthly}
          isPledged={currentLoan.isPledged}
        />
      </div>
    </div>
  );
};