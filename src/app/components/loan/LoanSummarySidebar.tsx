import React from 'react';
import { useLoan } from '@/app/context/LoanContext';
import { CarBrandLogo } from './CarBrandLogo';
import { User, ChevronDown, ChevronUp, Car, X, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useNavigate } from 'react-router';

export const LoanSummarySidebar = () => {
  const { currentLoan } = useLoan();
  const [expandedSections, setExpandedSections] = React.useState<Record<string, boolean>>({
    vehicle: false,
    financing: false,
    customer: false,
  });

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  // Get selected vehicle
  const vehicle = currentLoan.selectedVehicles?.find(v => v.id === currentLoan.selectedVehicleId) || currentLoan.selectedVehicles?.[0];

  // Customer info
  const customerName = currentLoan.firstName && currentLoan.lastName
    ? `${currentLoan.firstName} ${currentLoan.lastName}`
    : currentLoan.customerName || 'לקוח';
  const customerId = currentLoan.customerId || '';

  // Calculate financial details
  const loanAmount = currentLoan.amountRequested || 0;
  const vehiclePrice = vehicle?.price || 0;
  const downPayment = vehiclePrice > 0 && loanAmount > 0 ? vehiclePrice - loanAmount : 0;
  const term = currentLoan.loanTermMonths || 60;

  // Calculate monthly payment
  const monthlyPayment = (() => {
    if (loanAmount === 0 || term === 0) return 0;
    const balloonPct = currentLoan.balloonPercentage || 0;
    const rate = currentLoan.estimatedInterestRate || 6; // default 6%
    const mr = rate / 100 / 12;
    const ba = loanAmount * (balloonPct / 100);
    const fa = loanAmount - ba;
    let p = ba * mr;
    if (fa > 0) p += (fa * mr * Math.pow(1 + mr, term)) / (Math.pow(1 + mr, term) - 1);
    return Math.round(p);
  })();

  // Risk assessment
  const getRiskLevel = () => {
    const ltv = vehiclePrice > 0 ? (loanAmount / vehiclePrice) * 100 : 0;
    if (ltv < 70) return { label: 'סיכון נמוך', color: 'bg-[#009768]' };
    if (ltv < 85) return { label: 'סיכון בינוני', color: 'bg-[#f59e0b]' };
    return { label: 'סיכון גבוה', color: 'bg-[#ef4444]' };
  };

  const risk = getRiskLevel();

  const navigate = useNavigate();

  const handleExit = () => {
    if (window.confirm('האם אתה בטוח שברצונך לצאת? השינויים שלך עשויים לאבד.')) {
      navigate('/');
    }
  };

  return (
    <aside className="w-[299px] shrink-0 bg-white shadow-[-2px_0_12px_0_rgba(0,0,0,0.02)] overflow-y-auto" dir="rtl">
      <div className="px-[20px] pt-[20px] pb-[24px]">
        {/* Exit Button */}
        <div className="sticky top-0 z-20 bg-white pt-5 -mt-5 mb-6 flex items-center justify-end">
          <button
            onClick={handleExit}
            className="bg-[#f5f5f7] h-[36px] px-[9px] rounded-[14px] flex items-center gap-[2px] hover:bg-[#e5e5ea] transition-colors relative z-10"
          >
            <p className="text-[11px] font-medium text-[#86868b] leading-[16.5px]">יציאה</p>
            <X size={18} className="text-[#86868b]" strokeWidth={1.5} />
          </button>
          <div className="absolute left-[-20px] right-[-20px] -bottom-10 h-10 bg-gradient-to-b from-white via-white/90 to-transparent pointer-events-none" />
        </div>

        {/* Header - Customer Info */}
        {(currentLoan.firstName || currentLoan.lastName || currentLoan.customerName || customerId) && (
          <div className="flex flex-col items-center gap-2 mb-6">
            <div className="w-12 h-12 rounded-full bg-[#f5f5f7] flex items-center justify-center">
              <User size={24} className="text-[#292524]" />
            </div>
            <div className="text-center">
              <p className="text-[14px] font-semibold text-[#292524] leading-[21px] tracking-[-0.15px]">
                {customerName}
              </p>
              {customerId && (
                <p className="text-[11px] text-[#78716c] leading-[16.5px] font-mono">
                  {customerId}
                </p>
              )}
            </div>
          </div>
        )}

  {(vehicle || loanAmount > 0) && (
    <div className="bg-[rgba(255,255,255,0.8)] border border-[#e5e5ea] rounded-[16px] p-3 mb-3">
      {/* Car Info */}
      {vehicle && (
        <div className="flex flex-col items-center gap-3 pb-3">
          <CarBrandLogo brand={vehicle.brand} size="md" />
          <div className="text-center">
            <p className="text-[13px] font-semibold text-[#292524] leading-[19.5px] tracking-[-0.076px]">
              {vehicle.brand} {vehicle.model} {vehicle.year}
            </p>
            <div className="flex items-center gap-1.5 justify-center mt-2 text-[10px] text-[#454545]">
              {vehicle.plate && (
                <>
                  <span className="font-mono">{vehicle.plate}</span>
                  <span className="text-[#d6d3d1]">|</span>
                </>
              )}
              <span>{vehicle.mileage?.toLocaleString() || '0'} ק״מ</span>
            </div>
          </div>
        </div>
      )}

      {/* Financial Data */}
      {loanAmount > 0 && (
        <div className={cn("pt-3", vehicle && "border-t border-[#e5e5ea]")}>
          <div className="text-center mb-3">
            <p className="text-[20px] font-semibold text-black leading-[21px] tracking-[-0.15px]">
              ₪{loanAmount.toLocaleString()}
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-3 mb-3">
            <div className="bg-[#f5f5f7] rounded-[8px] px-3 py-2 text-center">
              <p className="text-[10px] text-[#353535] leading-[15px] mb-1">תקופה</p>
              <p className="text-[13px] font-semibold text-[#292524] leading-[19.5px] tracking-[-0.076px]">{term} חוד׳</p>
            </div>
            <div className="bg-[#f5f5f7] rounded-[8px] px-3 py-2 text-center">
              <p className="text-[10px] text-[#353535] leading-[15px] mb-1">הלוואה</p>
              <p className="text-[13px] font-semibold text-[#292524] leading-[19.5px] tracking-[-0.076px]">₪{loanAmount.toLocaleString()}</p>
            </div>
          </div>

          {monthlyPayment > 0 && (
            <div className="bg-[#f5f5f7] rounded-[8px] px-3 py-2 text-center mb-3">
              <p className="text-[10px] text-[#353535] leading-[15px] mb-1">החזר חודשי</p>
              <p className="text-[13px] font-semibold text-[#292524] leading-[19.5px] tracking-[-0.076px]">₪{monthlyPayment.toLocaleString()}</p>
            </div>
          )}

          {/* Risk Indicator */}
          {currentLoan.isPledged && (
            null
          )}

          {/* Financing Info */}
          {currentLoan.isPledged && vehiclePrice > 0 && (
            null
          )}

          {/* Unpledged Label */}
          {!currentLoan.isPledged && (
            <div className="mt-2 p-2 bg-amber-50 rounded-lg border border-amber-100 flex gap-2">
               <ShieldCheck size={12} className="text-amber-500 shrink-0 mt-0.5" />
               <p className="text-[9px] text-amber-700 leading-tight font-medium">הלוואה ללא שיעבוד אינה דורשת רכב כבטוחה</p>
            </div>
          )}
        </div>
      )}
    </div>
  )}

  {/* Expandable Sections - Only show sections with content */}
  <div className="space-y-3">
    {/* Vehicle Details - Show if vehicle exists */}
    {vehicle && (
      <div className="bg-[rgba(255,255,255,0.8)] border border-[#e5e5ea] rounded-[16px] overflow-hidden">
              <button
                onClick={() => toggleSection('vehicle')}
                className="w-full flex items-center justify-between px-[17px] py-3.5 hover:bg-[#fafafa] transition-colors border-b border-[#e8e8ed]"
              >
                <div className="flex items-center gap-2.5">
                  <div className="bg-[#f5f5f7] rounded-[10px] size-[26px] flex items-center justify-center">
                    <Car size={14} className="text-black" strokeWidth={1.17} />
                  </div>
                  <span className="text-[13px] font-semibold text-[#1d1d1f] leading-[19.5px] tracking-[-0.076px]">רכב</span>
                  {!currentLoan.isPledged && <span className="text-[10px] font-medium text-amber-600 leading-[15px] tracking-[0.117px] bg-amber-50 px-1.5 rounded-full">ללא שיעבוד</span>}
                </div>
                <div className={cn("transition-transform", expandedSections.vehicle && "rotate-180")}>
                  <ChevronDown size={14} className="text-[#86868b]" strokeWidth={1.17} />
                </div>
              </button>

              {expandedSections.vehicle && (
                <div className="px-4 py-3 text-[12px] grid grid-cols-2 gap-x-3 gap-y-2">
                  {vehicle.plate && (
                    <div className="flex flex-col items-start">
                      <p className="text-[#8e8e93] font-normal leading-[18px]">רישוי</p>
                      <p className="text-[#1d1d1f] font-mono text-[11px] leading-[16.5px]">{vehicle.plate}</p>
                    </div>
                  )}
                  {vehicle.year && (
                    <div className="flex flex-col items-start">
                      <p className="text-[#8e8e93] font-normal leading-[18px]">שנתון</p>
                      <p className="text-[#1d1d1f] font-normal leading-[18px]">{vehicle.year}</p>
                    </div>
                  )}
                  {vehicle.gearType && (
                    <div className="flex flex-col items-start">
                      <p className="text-[#8e8e93] font-normal leading-[18px]">גיר</p>
                      <p className="text-[#1d1d1f] font-normal leading-[18px]">{vehicle.gearType}</p>
                    </div>
                  )}
                  {vehicle.mileage !== undefined && (
                    <div className="flex flex-col items-start">
                      <p className="text-[#8e8e93] font-normal leading-[18px]">ק״מ</p>
                      <p className="text-[#1d1d1f] font-normal leading-[18px]">{vehicle.mileage?.toLocaleString()}</p>
                    </div>
                  )}
                  {vehicle.vehicleType && (
                    <div className="flex flex-col items-start">
                      <p className="text-[#8e8e93] font-normal leading-[18px]">סוג</p>
                      <p className="text-[#1d1d1f] font-normal leading-[18px]">{vehicle.vehicleType}</p>
                    </div>
                  )}
                  <div className="flex flex-col items-start">
                    <p className="text-[#8e8e93] font-normal leading-[18px]">יד</p>
                    <p className="text-[#1d1d1f] font-normal leading-[18px]">{vehicle.prevOwnersCount || 1}</p>
                  </div>
                  {vehicle.prevOwnership && (
                    <div className="flex flex-col items-start col-span-2">
                      <p className="text-[#8e8e93] font-normal leading-[18px]">בעלות</p>
                      <p className="text-[#1d1d1f] font-normal leading-[18px]">{vehicle.prevOwnership}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Financing Details - Only show if there's financial data */}
          {loanAmount > 0 && (
            <div className="bg-[rgba(255,255,255,0.8)] border border-[#f0f0f2] rounded-[16px] overflow-hidden">
              <button
                onClick={() => toggleSection('financing')}
                className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-[#fafafa] transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <div className="bg-[#f5f5f7] rounded-[10px] size-[26px] flex items-center justify-center">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <rect x="1.75" y="5.25" width="10.5" height="7" rx="0.875" stroke="black" strokeWidth="1.17" />
                      <path d="M7 5.25V3.5C7 2.53203 7.78203 1.75 8.75 1.75C9.71797 1.75 10.5 2.53203 10.5 3.5V5.25" stroke="black" strokeWidth="1.17" strokeLinecap="round" />
                    </svg>
                  </div>
                  <span className="text-[13px] font-semibold text-[#1d1d1f] leading-[19.5px] tracking-[-0.076px]">בקשת מימון</span>
                </div>
                <div className={cn("transition-transform", expandedSections.financing && "rotate-180")}>
                  <ChevronDown size={14} className="text-[#86868b]" strokeWidth={1.17} />
                </div>
              </button>

              {expandedSections.financing && (
                <div className="px-4 py-3 text-[12px] grid grid-cols-2 gap-x-3 gap-y-2 border-t border-[#f0f0f2]">
                  <div className="flex flex-col items-start">
                    <p className="text-[#8e8e93] font-normal leading-[18px]">סכום הלוואה</p>
                    <p className="text-[#1d1d1f] font-normal leading-[18px]">₪{loanAmount.toLocaleString()}</p>
                  </div>
                  {vehiclePrice > 0 && (
                    <div className="flex flex-col items-start">
                      <p className="text-[#8e8e93] font-normal leading-[18px]">מחיר רכב</p>
                      <p className="text-[#1d1d1f] font-normal leading-[18px]">₪{vehiclePrice.toLocaleString()}</p>
                    </div>
                  )}
                  <div className="flex flex-col items-start">
                    <p className="text-[#8e8e93] font-normal leading-[18px]">תקופה</p>
                    <p className="text-[#1d1d1f] font-normal leading-[18px]">{term} חוד׳</p>
                  </div>
                  {monthlyPayment > 0 && (
                    <div className="flex flex-col items-start">
                      <p className="text-[#8e8e93] font-normal leading-[18px]">החזר חודשי</p>
                      <p className="text-[#1d1d1f] font-normal leading-[18px]">₪{monthlyPayment.toLocaleString()}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Customer Details - Only show if customer has real data */}
          {(currentLoan.firstName || currentLoan.lastName || customerId) && (
            <div className="bg-[rgba(255,255,255,0.8)] border border-[#f0f0f2] rounded-[16px] overflow-hidden">
              <button
                onClick={() => toggleSection('customer')}
                className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-[#fafafa] transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <div className="bg-[#f0f0f2] rounded-[10px] size-[26px] flex items-center justify-center">
                    <User size={14} className="text-[#86868b]" strokeWidth={1.17} />
                  </div>
                  <span className="text-[13px] font-semibold text-[#1d1d1f] leading-[19.5px] tracking-[-0.076px]">לווה</span>
                  <span className="text-[10px] font-medium text-[#86868b] leading-[15px] tracking-[0.117px]">{customerName}</span>
                </div>
                <ChevronDown size={14} className="text-[#c7c7cc]" strokeWidth={1.17} />
              </button>

              {expandedSections.customer && (
                <div className="px-4 py-3 text-[12px] space-y-2 border-t border-[#f0f0f2]">
                  {currentLoan.entityType === 'company' && currentLoan.companyName && (
                    <div className="flex justify-between font-semibold text-[#2457F5] mb-2">
                      <span className="text-[#8e8e93]">חברה</span>
                      <span>{currentLoan.companyName}</span>
                    </div>
                  )}
                  {(currentLoan.firstName || currentLoan.lastName) && (
                    <div className="flex justify-between">
                      <span className="text-[#8e8e93] font-normal leading-[18px]">
                        {currentLoan.entityType === 'company' ? 'נציג' : 'שם'}
                      </span>
                      <span className="text-[#1d1d1f] font-normal leading-[18px]">{customerName}</span>
                    </div>
                  )}
                  {customerId && (
                    <div className="flex justify-between">
                      <span className="text-[#8e8e93] font-normal leading-[18px]">
                        {currentLoan.entityType === 'company' ? 'ת.ז נציג' : 'ת.ז'}
                      </span>
                      <span className="text-[#1d1d1f] font-mono font-normal leading-[18px]">{customerId}</span>
                    </div>
                  )}
                  {currentLoan.entityType === 'company' && currentLoan.companyId && (
                    <div className="flex justify-between">
                      <span className="text-[#8e8e93] font-normal leading-[18px]">ח.פ חברה</span>
                      <span className="text-[#1d1d1f] font-mono font-normal leading-[18px]">{currentLoan.companyId}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};
