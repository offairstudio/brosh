import React, { useEffect, useState, useRef } from 'react';
import { useLoan, LoanApplication, SupplierStatus, DocumentType, FieldLevel, STEPS, FieldState } from '@/app/context/LoanContext';
import { cn } from '@/lib/utils';
import { 
    Check, FileText, Lock, Edit2, Upload, Briefcase, Scale, Wallet, ChevronDown, ChevronUp, ArrowLeft, ArrowRight,
    Car, DollarSign, AlertTriangle, Building2, Loader2, CheckCircle2,
    Plus, Info, LayoutDashboard, FileSpreadsheet, Sparkles, User, Home, UserCheck, RotateCcw, Baby, Heart, Calculator, Mic, Send, Settings,
    Trash2, ExternalLink, ShieldCheck, PenTool, Smartphone, Mail, HelpCircle, Landmark,
    Calendar, CreditCard, Search, Filter, X, Radio, Zap, MessageCircle, ArrowUpRight, SortAsc, EyeOff, Eye, RotateCw
} from 'lucide-react';
import {
  Dialog, DialogContent, DialogTrigger, DialogTitle, DialogDescription, DialogHeader, DialogFooter
} from "@/app/components/ui/dialog";
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import {
  Tooltip, TooltipContent, TooltipProvider, TooltipTrigger,
} from "@/app/components/ui/tooltip";
import { useAgentPreferences, ALL_SUPPLIERS } from '@/app/context/AgentPreferencesContext';
import { Step2CompletionDetails } from './Step2CompletionDetails';
import { Step4Summary } from './Step4Summary';
import { Step4Transferring } from './Step4Transferring';
import { SupplierLogo } from './SupplierLogo';
import { CarBrandLogo } from './CarBrandLogo';
import { FinancingRequestModule } from './FinancingRequestModule';
import { Step3OfferSelection } from './Step3OfferSelection';
import svgPaths from "../../../imports/Container-4/svg-2o22tdqgxu";
import svgPathsAi from "../../../imports/Step1InitialDetails/svg-w11puvjxbz";
import imgStep1InitialDetails from "figma:asset/0954f6c001fd3e200c642bcc960549d4d9de0eb3.png";
import imgButtonAi from "figma:asset/335e2fb78a034c7097d2db5d306bbba3003decde.png";

// Simple QR code placeholder component
const QRPlaceholder = ({ value, size = 160 }: { value: string; size?: number }) => {
    // Generate a deterministic pattern from the value string
    const hash = value.split('').reduce((a, c) => ((a << 5) - a + c.charCodeAt(0)) | 0, 0);
    const cells = 21;
    const cellSize = size / cells;
    const rects: React.ReactElement[] = [];
    for (let r = 0; r < cells; r++) {
        for (let c = 0; c < cells; c++) {
            // Fixed finder patterns (top-left, top-right, bottom-left)
            const inTL = r < 7 && c < 7;
            const inTR = r < 7 && c >= cells - 7;
            const inBL = r >= cells - 7 && c < 7;
            const isFinder = inTL || inTR || inBL;
            const isFinderBorder = isFinder && (r === 0 || r === 6 || c === 0 || c === 6 || (r >= cells-7 && (r === cells-7 || r === cells-1)) || (c >= cells-7 && (c === cells-7 || c === cells-1)));
            const isFinderInner = (isFinder && r >= 2 && r <= 4 && c >= 2 && c <= 4 && inTL) || (isFinder && r >= 2 && r <= 4 && c >= cells-5 && c <= cells-3) || (isFinder && r >= cells-5 && r <= cells-3 && c >= 2 && c <= 4);
            // Data area
            const dataHash = ((hash * (r + 1) * (c + 1) + r * 31 + c * 17) >>> 0) % 100;
            const filled = isFinder ? (isFinderBorder || isFinderInner) : dataHash < 45;
            if (filled) {
                rects.push(<rect key={`${r}-${c}`} x={c * cellSize} y={r * cellSize} width={cellSize} height={cellSize} fill="#1d1d1f" />);
            }
        }
    }
    return (
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} xmlns="http://www.w3.org/2000/svg">
            <rect width={size} height={size} fill="white" />
            {rects}
        </svg>
    );
};

// ═══════════════════════════════════════════════
// Shared Components
// ═══════════════════════════════════════════════

const SignaturePad = ({ onSave }: { onSave: (data: string) => void }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isDrawing, setIsDrawing] = useState(false);
    useEffect(() => {
        const canvas = canvasRef.current; if (!canvas) return;
        const ctx = canvas.getContext('2d'); if (!ctx) return;
        ctx.strokeStyle = '#1d1d1f'; ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    }, []);
    const getXY = (e: React.MouseEvent | React.TouchEvent) => {
        const rect = canvasRef.current!.getBoundingClientRect();
        return ('touches' in e)
            ? { x: e.touches[0].clientX - rect.left, y: e.touches[0].clientY - rect.top }
            : { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const startDrawing = (e: React.MouseEvent | React.TouchEvent) => { setIsDrawing(true); const ctx = canvasRef.current?.getContext('2d'); if (!ctx) return; const {x,y}=getXY(e); ctx.beginPath(); ctx.moveTo(x,y); };
    const draw = (e: React.MouseEvent | React.TouchEvent) => { if(!isDrawing) return; const ctx=canvasRef.current?.getContext('2d'); if(!ctx) return; const {x,y}=getXY(e); ctx.lineTo(x,y); ctx.stroke(); };
    const stopDrawing = () => setIsDrawing(false);
    const clear = () => { const c=canvasRef.current; if(!c) return; c.getContext('2d')?.clearRect(0,0,c.width,c.height); };
    return (
        <div className="space-y-4">
            <div className="border border-[#d2d2d7] rounded-2xl bg-white relative h-48 cursor-crosshair overflow-hidden">
                <canvas ref={canvasRef} width={500} height={192} onMouseDown={startDrawing} onMouseMove={draw} onMouseUp={stopDrawing} onMouseLeave={stopDrawing} onTouchStart={startDrawing} onTouchMove={draw} onTouchEnd={stopDrawing} className="w-full h-full touch-none" />
                <div className="absolute top-4 right-4 text-[11px] font-semibold text-[#86868b] uppercase tracking-wide pointer-events-none">חתימה</div>
                <button onClick={clear} className="absolute bottom-4 right-4 p-2 bg-[#f5f5f7] rounded-lg text-[#86868b] hover:bg-[#e5e5ea] transition-colors"><RotateCcw size={16} /></button>
            </div>
            <button onClick={() => onSave(canvasRef.current?.toDataURL() || '')} className="w-full py-3.5 bg-[#27f353] text-[#002817] rounded-xl font-semibold hover:bg-[#22e04c] transition-all shadow-lg flex items-center justify-center gap-2"><Check size={18} />אישור חתימה וסיום</button>
        </div>
    );
};

const FormSection = ({ title, icon: Icon, children, badge }: { title: string, icon?: any, children: React.ReactNode, badge?: string }) => (
    <div className="bg-white border border-[#d2d2d7]/30 rounded-2xl overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
        <div className="px-6 py-4 border-b border-[#f5f5f7] flex justify-between items-center">
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#f5f5f7] flex items-center justify-center text-[#02a95c]">{Icon && <Icon size={15} strokeWidth={2} />}</div>
                <h3 className="font-semibold text-[16px] text-[#1d1d1f] tracking-tight">{title}</h3>
            </div>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-5">{children}</div>
    </div>
);

const SummarySection = ({ title, icon: Icon, children }: { title: string, icon: any, children: React.ReactNode }) => (
    <div className="bg-white border border-[#d2d2d7]/30 rounded-2xl overflow-hidden shadow-sm">
        <div className="p-5 border-b border-[#f5f5f7] flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#f5f5f7] text-[#02a95c] flex items-center justify-center"><Icon size={16} /></div>
            <h3 className="font-semibold text-[#1d1d1f]">{title}</h3>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">{children}</div>
    </div>
);

const SummaryField = ({ label, value }: { label: string, value: any }) => (
    <div className="space-y-1">
        <div className="text-[11px] font-medium text-[#86868b] uppercase tracking-wide">{label}</div>
        <div className="text-[15px] font-semibold text-[#1d1d1f]">{value || '���'}</div>
    </div>
);

const InputWrapper = ({ children, label, required, isAi, sourceDoc, isWarning, localHighlight, helperText }: { children: React.ReactNode; label: string; required?: boolean; isAi?: boolean; sourceDoc?: string; isWarning?: boolean; localHighlight?: boolean; helperText?: string; }) => (
    <div className={cn("space-y-2 w-full relative group transition-all duration-500", localHighlight && "scale-[1.02]")}>
        <div className="flex justify-between items-center px-1">
            <div className="flex items-center gap-1">
                <label className="text-[13px] font-medium text-[#86868b]">{label}</label>
                {required && <span className="text-[#ff3b30] text-xs">*</span>}
{/* AI tag removed — indicator already shown inside the field */}
            </div>
        </div>
        {children}
        {helperText && <p className="text-[11px] text-[#86868b] px-1 leading-relaxed">{helperText}</p>}
        {isWarning && <div className="hidden group-hover:block absolute z-10 bottom-full right-0 mb-2 p-2 bg-[#fff8e6] text-[#b36b00] text-[11px] rounded-lg border border-[#ffdda1] shadow-lg whitespace-nowrap font-medium">שינוי זה עשוי לדרוש שידור מחדש</div>}
    </div>
);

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
  useEffect(() => { if (isHighlighted) { setLocalHighlight(true); const t = setTimeout(() => setLocalHighlight(false), 2000); return () => clearTimeout(t); } }, [isHighlighted]);
  const handleChange = async (e: any) => {
      const newValue = type === 'checkbox' ? e.target.checked : type === 'number' ? (e.target.value === '' ? '' : Number(e.target.value)) : e.target.value;
      if (viewMode) return;
      await handleFieldEditAttempt(field, level as FieldLevel, newValue);
  };
  const baseInputClasses = cn(
      "w-full bg-[#f5f5f7] border-0 outline-none transition-all text-[#1d1d1f] font-medium placeholder:text-[#86868b]/50 focus:bg-white focus:ring-2 focus:ring-[#02a95c]/20 focus:shadow-sm h-[44px]",
      type === 'checkbox' ? "rounded-xl p-4 flex items-center gap-3 cursor-pointer h-auto bg-white border border-[#d2d2d7]/50 hover:border-[#02a95c]/50" : "px-4 rounded-xl",
      isLocked && "opacity-50 cursor-not-allowed bg-[#f5f5f7]",
      isAi && "focus:ring-[#af52de]/20",
      localHighlight && "ring-2 ring-[#af52de] ring-offset-2",
      isWarning && "pr-10",
      (isLocked || isAi) && "pl-10"
  );
  if (type === 'checkbox') {
      return (
        <InputWrapper label={label} required={required} isAi={isAi} sourceDoc={sourceDoc} isWarning={isWarning} localHighlight={localHighlight} helperText={helperText}>
            <label className={cn(baseInputClasses, value && "bg-[#f0faf5] border-[#02a95c]/30")}>
                <div className="relative flex items-center justify-center">
                    <input type="checkbox" checked={!!value} onChange={handleChange} disabled={isLocked} className="peer appearance-none w-5 h-5 border-2 border-[#d2d2d7] rounded-md focus:ring-0 checked:bg-[#02a95c] checked:border-[#02a95c] transition-all" />
                    <Check size={12} className="absolute text-white opacity-0 peer-checked:opacity-100 pointer-events-none" strokeWidth={3} />
                </div>
                <span className="text-[13px] font-medium text-[#1d1d1f]">{label}</span>
                {isAi && (<TooltipProvider><Tooltip><TooltipTrigger asChild><span className="mr-auto cursor-help flex items-center"><Sparkles size={14} className="text-[#af52de]" /></span></TooltipTrigger><TooltipContent className="bg-[#1d1d1f] text-white border-0"><p>הוזן אוטומטית מתוך: {sourceDoc}</p></TooltipContent></Tooltip></TooltipProvider>)}
            </label>
        </InputWrapper>
      );
  }
  if (options) {
      return (
        <InputWrapper label={label} required={required} isAi={isAi} sourceDoc={sourceDoc} isWarning={isWarning} localHighlight={localHighlight} helperText={helperText}>
            <div className="relative">
                <select value={value || ''} onChange={handleChange} disabled={isLocked} className={cn(baseInputClasses, "appearance-none pr-4 pl-10")}>
                    <option value="">בחר...</option>
                    {options.map((opt: any) => (<option key={opt.value} value={opt.value}>{opt.label}</option>))}
                </select>
                <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-2 text-[#86868b]">
                     <ChevronDown size={16} className="pointer-events-none" />
                     {isAi && (<TooltipProvider><Tooltip><TooltipTrigger asChild><span className="cursor-help flex items-center"><Sparkles size={14} className="text-[#af52de]" /></span></TooltipTrigger><TooltipContent className="bg-[#1d1d1f] text-white border-0"><p>הוזן אוטומטית מתוך: {sourceDoc}</p></TooltipContent></Tooltip></TooltipProvider>)}
                </div>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none">{isWarning && <AlertTriangle size={14} className="text-[#ff9f0a]" />}</div>
            </div>
        </InputWrapper>
      );
  }
  return (
    <InputWrapper label={label} required={required} isAi={isAi} sourceDoc={sourceDoc} isWarning={isWarning} localHighlight={localHighlight} helperText={helperText}>
      <div className="relative">
          <input required={required} type={type} disabled={isLocked} placeholder={placeholder} className={baseInputClasses} value={value || ''} onChange={handleChange} {...props} />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none">{isWarning && <AlertTriangle size={14} className="text-[#ff9f0a]" />}</div>
          <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-2 text-[#86868b]">
               {isLocked && <Lock size={14} className="pointer-events-none" />}
               {isAi && (<TooltipProvider><Tooltip><TooltipTrigger asChild><span className="cursor-help flex items-center"><Sparkles size={14} className="text-[#af52de]" /></span></TooltipTrigger><TooltipContent className="bg-[#1d1d1f] text-white border-0"><p>הוזן אוטומטית מתוך: {sourceDoc}</p></TooltipContent></Tooltip></TooltipProvider>)}
          </div>
      </div>
    </InputWrapper>
  );
};

// ═══════════════════════════════════════════════
// (FinancingCalculator removed — replaced by FinancingRequestModule)
// ═══════════════════════════════════════════════

const EditableValue = ({ value, suffix, prefix, onCommit, disabled, size = 'lg', className: cls }: {
    value: number | string; suffix?: string; prefix?: string; onCommit: (v: string) => void; disabled?: boolean; size?: 'lg' | 'md' | 'sm'; className?: string;
}) => {
    const [editing, setEditing] = useState(false);
    const [temp, setTemp] = useState('');
    const sizeClasses = { lg: 'text-[28px]', md: 'text-[20px]', sm: 'text-[15px]' };
    const inputW = { lg: 'w-[140px] text-[22px]', md: 'w-[64px] text-[18px]', sm: 'w-[52px] text-[14px]' };
    if (editing) return (
        <div className="flex items-center gap-1">
            {prefix && <span className={cn(sizeClasses[size], "font-semibold text-[#02a95c]")}>{prefix}</span>}
            <input autoFocus type="text" value={temp} onChange={(e) => setTemp(e.target.value)}
                onBlur={() => { onCommit(temp); setEditing(false); }}
                onKeyDown={(e) => { if (e.key === 'Enter') { onCommit(temp); setEditing(false); } if (e.key === 'Escape') setEditing(false); }}
                className={cn(inputW[size], "text-center bg-[#f5f5f7] border border-[#02a95c]/30 rounded-lg px-2 py-1 font-semibold text-[#1d1d1f] outline-none focus:ring-2 focus:ring-[#02a95c]/20")} dir="ltr" />
            {suffix && <span className="text-[#86868b] text-[13px]">{suffix}</span>}
        </div>
    );
    return (
        <div className={cn("group/ev cursor-pointer flex items-center gap-1 transition-all hover:bg-[#f5f5f7] rounded-lg px-2 py-0.5 -mx-2 -my-0.5", cls)}
            onClick={() => { if (!disabled) { setEditing(true); setTemp(String(value)); } }}>
            <Edit2 size={11} className="text-[#86868b] opacity-0 group-hover/ev:opacity-100 transition-opacity shrink-0" />
            <p className={cn(sizeClasses[size], "font-semibold tracking-tight leading-none")}>{prefix}{typeof value === 'number' ? value.toLocaleString() : value}{suffix}</p>
        </div>
    );
};

// ═══════════════════════════════════════════════
// Step 0: Car Selection
// ═══════════════════════════════════════════════

const MOCK_CARS = [
    { id: 'c1', brand: 'טויוטה', model: 'קורולה', variant: 'GLI 1.6', year: 2022, price: 125000, plate: '12-345-67', status: 'זמין', color: 'white', mileage: 15000, source: 'inventory' },
    { id: 'c2', brand: 'מאזדה', model: 'CX-5', variant: 'Luxury', year: 2023, price: 185000, plate: '23-456-78', status: 'חדש', color: 'silver', mileage: 0, source: 'inventory' },
    { id: 'c3', brand: 'הונדה', model: 'סיוויק', variant: 'EX 1.5T', year: 2021, price: 140000, plate: '34-567-89', status: 'זמין', color: 'red', mileage: 25000, source: 'inventory' },
    { id: 'c4', brand: 'פורד', model: 'פוקוס', variant: 'Titanium', year: 2019, price: 95000, plate: '45-678-90', status: 'בשימוש', color: 'black', mileage: 40000, source: 'inventory' },
    { id: 'c5', brand: 'יונדאי', model: 'איוניק', variant: 'Prime', year: 2023, price: 170000, plate: '56-789-01', status: 'חדש', color: 'blue', mileage: 0, source: 'inventory' },
    { id: 'c6', brand: 'סקודה', model: 'אוקטביה', variant: 'Ambition', year: 2020, price: 110000, plate: '67-890-12', status: 'זמין', color: 'gray', mileage: 30000, source: 'inventory' },
    { id: 'i1', brand: 'טסלה', model: 'Model 3', variant: 'RWD', year: 2024, price: 205000, plate: '89-012-34', status: 'חדש', color: 'white', mileage: 0, source: 'importer' },
    { id: 'i2', brand: 'BYD', model: 'Atto 3', variant: 'Design', year: 2024, price: 175000, plate: '90-123-45', status: 'חדש', color: 'blue', mileage: 0, source: 'importer' },
];

const IDENTIFICATION_METHODS = [
    { id: 'plate' as const, label: 'לוחית רישוי', desc: 'זיהוי לפי מספר רישוי', icon: Car },
    { id: 'levi_itzhak' as const, label: 'מחירון לוי יצחק', desc: 'חיפוש במחירון רכב', icon: Search },
    { id: 'transport_ministry' as const, label: 'משרד התחבורה', desc: 'שאילתה ממאגר ממשלתי', icon: Building2 },
    { id: 'manual' as const, label: 'הזנה ידנית', desc: 'מילוי כל הפרטים ידנית', icon: Edit2 },
];

const EMPTY_NEW_VEHICLE = {
    brand: '', model: '', variant: '', year: new Date().getFullYear(), engineSize: '', gearType: 'אוטומטי',
    plate: '', chassisNum: '', price: 0, mileage: 0,
    condition: 'used' as const, vehicleType: 'פרטי', prevOwnership: 'פרטית', prevOwnersCount: 1,
};

const Step0CarSelection = () => {
    const { currentLoan, setActiveStep, selectVehicleForFinancing, addCustomVehicle, updateLoanField, highestStepReached } = useLoan();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCarId, setSelectedCarId] = useState<string | null>(currentLoan.selectedVehicleId || null);
    const [showAddForm, setShowAddForm] = useState(false);
    const [idMethod, setIdMethod] = useState<'plate' | 'levi_itzhak' | 'transport_ministry' | 'manual' | null>(null);
    const [newVehicle, setNewVehicle] = useState({ ...EMPTY_NEW_VEHICLE });
    const [isLookingUp, setIsLookingUp] = useState(false);
    const [activeTab, setActiveTab] = useState<'inventory' | 'importer'>('inventory');

    const filteredCars = MOCK_CARS.filter(car => 
        car.source === activeTab && 
        (car.model.includes(searchTerm) || car.brand.includes(searchTerm) || car.plate.includes(searchTerm))
    );
    
    const canAdd = searchTerm.trim().length > 0;

    const handleOpenAdd = () => {
        setShowAddForm(true);
        const isPlate = /^\d/.test(searchTerm.trim());
        if (isPlate) {
            setNewVehicle(prev => ({ ...prev, plate: searchTerm.trim() }));
            setIdMethod('plate');
        } else {
            setNewVehicle(prev => ({ ...prev, model: searchTerm.trim() }));
            setIdMethod(null);
        }
    };
    const handleCloseAdd = () => { setShowAddForm(false); setIdMethod(null); setNewVehicle({ ...EMPTY_NEW_VEHICLE }); setIsLookingUp(false); };

    const handleLookup = () => {
        if (!idMethod || idMethod === 'manual') return;
        setIsLookingUp(true);
        setTimeout(() => {
            setNewVehicle(prev => ({ ...prev, brand: prev.brand || 'טויוטה', model: prev.model || 'קאמרי', variant: 'Hybrid Premium', year: 2024, engineSize: '2500cc', gearType: 'CVT', price: 198000, mileage: 3200, condition: 'used' as const, vehicleType: 'פרטי', prevOwnership: 'פרטית', prevOwnersCount: 1 }));
            setIsLookingUp(false);
            toast.success('הרכב זוהה בהצלחה', { icon: <CheckCircle2 className="text-emerald-500" size={16} /> });
        }, 1500);
    };

    const handleAddVehicle = () => {
        if (!newVehicle.brand || !newVehicle.model || !newVehicle.price) { toast.error('נא למלא לפחות יצרן, דגם ומחיר'); return; }
        const id = `custom_${Date.now()}`;
        addCustomVehicle({ id, brand: newVehicle.brand, model: newVehicle.model, variant: newVehicle.variant, year: newVehicle.year, engineSize: newVehicle.engineSize, gearType: newVehicle.gearType, plate: newVehicle.plate, chassisNum: newVehicle.chassisNum, price: newVehicle.price, image: '', status: 'selected', condition: newVehicle.condition, mileage: newVehicle.mileage, vehicleType: newVehicle.vehicleType, prevOwnership: newVehicle.prevOwnership, prevOwnersCount: newVehicle.prevOwnersCount, identificationMethod: idMethod || 'manual' });
        selectVehicleForFinancing(id);
        toast.success(`${newVehicle.brand} ${newVehicle.model} נוסף בהצלחה`);
        handleCloseAdd();
        setActiveStep(1);
    };

    const handleContinue = () => {
        if (!selectedCarId) return;
        const car = MOCK_CARS.find(c => c.id === selectedCarId);
        if (car) {
            addCustomVehicle({ ...car, variant: car.variant || '', engineSize: '', gearType: 'Auto', image: '', status: 'selected', condition: 'used', prevOwnership: 'private', prevOwnersCount: 1, vehicleType: 'private' });
            selectVehicleForFinancing(car.id);
            setActiveStep(1);
        }
    };

    const updateNew = (field: string, value: any) => setNewVehicle(prev => ({ ...prev, [field]: value }));
    const isFormReady = newVehicle.brand && newVehicle.model && newVehicle.price > 0;

    return (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">

            <div className="text-right space-y-2">
                <h1 className="text-[28px] font-bold text-[#1d1d1f] tracking-tight">בחירת רכב</h1>
                <p className="text-[#86868b] text-[15px]">בחר רכב ממאגר המגרש, מיבואנים, או הוסף רכב חדש</p>
            </div>

            <div className="bg-white border border-[#d2d2d7]/30 rounded-[24px] p-6 shadow-sm space-y-6">
                {/* Search and Tabs Row */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <button onClick={handleOpenAdd} className="flex items-center gap-2 text-[#2457F5] font-semibold text-[14px] hover:opacity-80 transition-opacity">
                        <Plus size={18} strokeWidth={2.5} />
                        הוסף רכב
                    </button>

                    <div className="flex-1 max-w-md relative">
                        <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-[#86868b]" size={18} />
                        <input 
                            type="text" 
                            placeholder="חיפוש לפי מספר רישוי או דגם..." 
                            value={searchTerm} 
                            onChange={(e) => setSearchTerm(e.target.value)} 
                            className="w-full h-11 pr-11 pl-4 bg-[#f5f5f7] rounded-full border-none outline-none font-medium text-[#1d1d1f] focus:bg-white focus:ring-2 focus:ring-[#2457F5]/20 transition-all text-[14px]" 
                        />
                    </div>

                    <div className="flex bg-[#f5f5f7] p-1 rounded-2xl">
                        <button 
                            onClick={() => setActiveTab('inventory')}
                            className={cn(
                                "flex items-center gap-2 px-4 py-2 rounded-xl text-[13px] font-semibold transition-all",
                                activeTab === 'inventory' ? "bg-white text-[#2457F5] shadow-sm" : "text-[#86868b] hover:text-[#1d1d1f]"
                            )}
                        >
                            <LayoutDashboard size={16} />
                            רכבי מגרש
                        </button>
                        <button 
                            onClick={() => setActiveTab('importer')}
                            className={cn(
                                "flex items-center gap-2 px-4 py-2 rounded-xl text-[13px] font-semibold transition-all",
                                activeTab === 'importer' ? "bg-white text-[#2457F5] shadow-sm" : "text-[#86868b] hover:text-[#1d1d1f]"
                            )}
                        >
                            <Building2 size={16} />
                            רכבים מיבואנים
                        </button>
                    </div>
                </div>

                {/* Add Vehicle Form */}
                <AnimatePresence>
                    {showAddForm && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                            <div className="bg-[#f5f5f7]/50 border border-[#2457F5]/20 rounded-2xl p-5 space-y-5">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-[15px] font-semibold text-[#1d1d1f]">הוספת רכב חדש</h3>
                                    <button onClick={handleCloseAdd} className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#86868b] hover:bg-[#e5e5ea] transition-colors"><X size={16} /></button>
                                </div>

                                {/* Identification Method */}
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                    {IDENTIFICATION_METHODS.map(m => {
                                        const active = idMethod === m.id;
                                        return (
                                            <button key={m.id} onClick={() => setIdMethod(m.id)} className={cn(
                                                "p-3 rounded-xl border-2 text-right transition-all flex flex-col items-end gap-2",
                                                active ? "border-[#2457F5] bg-white shadow-sm" : "border-transparent bg-white/50 hover:bg-white"
                                            )}>
                                                <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center", active ? "bg-[#2457F5] text-white" : "bg-[#f5f5f7] text-[#86868b]")}><m.icon size={16} /></div>
                                                <span className={cn("text-[12px] font-bold", active ? "text-[#2457F5]" : "text-[#1d1d1f]")}>{m.label}</span>
                                                <span className="text-[10px] text-[#86868b] leading-tight">{m.desc}</span>
                                            </button>
                                        );
                                    })}
                                </div>

                                {/* Form Fields would go here if needed, keeping it simple as per screenshot context which focuses on the table */}
                                {idMethod && (
                                     <div className="flex items-center gap-3">
                                        <input 
                                            type="text" 
                                            placeholder={idMethod === 'plate' ? "הזן מספר רישוי..." : "הזן פרטים..."} 
                                            className="flex-1 h-11 px-4 bg-white rounded-xl border border-[#d2d2d7]/50 outline-none text-[14px]" 
                                            value={idMethod === 'plate' ? newVehicle.plate : ''}
                                            onChange={(e) => idMethod === 'plate' && updateNew('plate', e.target.value)}
                                        />
                                        <button onClick={handleAddVehicle} className="h-11 px-6 bg-[#2457F5] text-white rounded-xl text-[14px] font-semibold">אישור</button>
                                     </div>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-right border-collapse">
                        <thead>
                            <tr className="text-[#86868b] text-[13px] border-b border-[#f5f5f7]">
                                <th className="pb-4 font-medium pr-4 w-[60px] text-right">בחירה</th>
                                <th className="pb-4 font-medium text-right">דגם</th>
                                <th className="pb-4 font-medium text-right">שנה</th>
                                <th className="pb-4 font-medium text-right">רישוי</th>
                                <th className="pb-4 font-medium text-right">ק״מ</th>
                                <th className="pb-4 font-medium text-right">מחיר</th>
                                <th className="pb-4 font-medium text-center">סטטוס</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#f5f5f7]">
                            {filteredCars.map(car => {
                                const sel = selectedCarId === car.id;
                                return (
                                    <tr 
                                        key={car.id} 
                                        onClick={() => setSelectedCarId(car.id)} 
                                        className={cn(
                                            "group cursor-pointer transition-colors hover:bg-[#f5f5f7]/50",
                                            sel && "bg-[#EEF3FF]/30"
                                        )}
                                    >
                                        <td className="py-5 pr-4">
                                            <div className={cn(
                                                "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all",
                                                sel ? "border-[#2457F5] bg-[#2457F5]" : "border-[#d2d2d7]"
                                            )}>
                                                {sel && <div className="w-2 h-2 rounded-full bg-white" />}
                                            </div>
                                        </td>
                                        <td className="py-5">
                                            <div className="flex items-center gap-3">
                                                <CarBrandLogo brand={car.brand} size="md" />
                                                <div className="text-right">
                                                    <p className="font-bold text-[#1d1d1f] text-[15px] leading-tight">{car.brand} {car.model}</p>
                                                    {car.variant && <p className="text-[11px] text-[#86868b] mt-0.5">{car.variant}</p>}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-5 font-bold text-[#1d1d1f]">{car.year}</td>
                                        <td className="py-5 text-[#86868b] font-mono text-[13px]">{car.plate}</td>
                                        <td className="py-5 text-[#86868b]">{car.mileage > 0 ? car.mileage.toLocaleString() : '—'}</td>
                                        <td className="py-5 font-bold text-[#1d1d1f]">₪{car.price.toLocaleString()}</td>
                                        <td className="py-5 pl-4 text-center">
                                            <span className={cn(
                                                "px-3 py-1.5 rounded-lg text-[11px] font-bold inline-block min-w-[54px]",
                                                car.status === 'זמין' ? "bg-[#f5f5f7] text-[#86868b]" :
                                                (car.status === 'חדש' || car.status === 'בשימוש') ? "bg-[#eefcf5] text-[#02a95c]" :
                                                "bg-blue-50 text-blue-600"
                                            )}>
                                                {car.status}
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                    {filteredCars.length === 0 && (
                        <div className="py-12 text-center">
                            <p className="text-[#86868b]">לא נמצאו רכבים תואמים לחיפוש שלך</p>
                        </div>
                    )}
                </div>
            </div>

            <div className="flex justify-end mt-4">
                <button 
                    onClick={handleContinue} 
                    disabled={!selectedCarId} 
                    className="px-10 py-3.5 bg-[#2457F5] text-white rounded-xl font-bold hover:bg-[#1a45d4] transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-lg"
                >
                    המשך לפרטים
                </button>
            </div>
        </motion.div>
    );
};


// ═══════════════════════════════════════════════
// Step 1: Initial Details + Calculator + Dispatch
// ═══════════════���═══════════════════════════════

const Step1InitialDetails = () => {
    const { currentLoan, setActiveStep, updateLoanField, startBackgroundDispatch } = useLoan();
    const { preferences, updatePreferences, toggleSupplierActive } = useAgentPreferences();
    const activeSuppliers = ALL_SUPPLIERS.filter(s => preferences.activeSupplierIds.includes(s.id));
    const [showQuickSettings, setShowQuickSettings] = useState(false);
    const quickSettingsRef = useRef<HTMLDivElement>(null);

    // Default: all active suppliers selected
    const loanSelectedSuppliers: string[] = (currentLoan as any).selectedSupplierIds ?? activeSuppliers.map(s => s.id);
    // Per-supplier declarations
    const [supplierDeclarations, setSupplierDeclarations] = useState<Record<string, boolean>>({});

    const allSelectedDeclared = loanSelectedSuppliers.length > 0 && loanSelectedSuppliers.every(id => supplierDeclarations[id]);
    const isReady = currentLoan.firstName && currentLoan.lastName && currentLoan.customerId && currentLoan.amountRequested > 0 && allSelectedDeclared;
    const selectedVehicle = currentLoan.selectedVehicles.find(v => v.status === 'selected');

    // Initialize default supplier selection on mount
    useEffect(() => {
        if (!(currentLoan as any).selectedSupplierIds) {
            updateLoanField('selectedSupplierIds' as any, activeSuppliers.map(s => s.id));
        }
    }, []);

    const toggleSupplierDeclaration = (id: string) => {
        const newVal = !supplierDeclarations[id];
        setSupplierDeclarations(prev => ({ ...prev, [id]: newVal }));
        // Auto-select supplier when declaring, auto-deselect when un-declaring
        if (newVal && !loanSelectedSuppliers.includes(id)) {
            updateLoanField('selectedSupplierIds' as any, [...loanSelectedSuppliers, id]);
        }
        if (!newVal && loanSelectedSuppliers.includes(id)) {
            updateLoanField('selectedSupplierIds' as any, loanSelectedSuppliers.filter(sid => sid !== id));
        }
    };
    const toggleAllDeclarations = () => {
        const allDeclared = activeSuppliers.every(s => supplierDeclarations[s.id]);
        if (allDeclared) {
            setSupplierDeclarations({});
            updateLoanField('selectedSupplierIds' as any, []);
        } else {
            const allDecl: Record<string, boolean> = {};
            activeSuppliers.forEach(s => { allDecl[s.id] = true; });
            setSupplierDeclarations(allDecl);
            updateLoanField('selectedSupplierIds' as any, activeSuppliers.map(s => s.id));
        }
    };

    return (
        <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
            {/* Header */}
            <div className="flex items-start gap-3">
                <button onClick={() => setActiveStep(0)} className="mt-1 w-9 h-9 rounded-xl bg-[#f5f5f7] flex items-center justify-center text-[#86868b] hover:text-[#1d1d1f] hover:bg-[#e5e5ea] transition-colors shrink-0"><ArrowRight size={18} /></button>
                <div><h1 className="text-[26px] font-semibold text-[#1d1d1f] tracking-tight mb-1">פרטים בסיסיים</h1></div>
            </div>

            {/* Request Type and Pledge Selectors (Segmented Control) */}
            <div className="bg-white border border-[#d2d2d7]/30 rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
                <div className="flex flex-col gap-4 w-full md:w-auto">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#f5f5f7] flex items-center justify-center text-[#1d1d1f]">
                            <UserCheck size={20} strokeWidth={1.5} />
                        </div>
                        <div>
                            <h3 className="font-semibold text-[15px] text-[#1d1d1f]">הגדרות בסיסיות</h3>
                            <p className="text-[12px] text-[#86868b]">סוג לווה וסוג הלוואה</p>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
                    {/* Entity Selector */}
                    <div className="bg-[#f5f5f7] p-[4px] rounded-[34px] flex items-center gap-[8px] w-full sm:w-auto">
                        <button
                            onClick={() => updateLoanField('entityType', 'private')}
                            className={cn(
                                "flex-1 sm:flex-none flex items-center justify-center gap-[4px] px-[20px] py-[10px] rounded-[40px] text-[13px] font-semibold transition-all",
                                currentLoan.entityType === 'private' 
                                    ? "bg-white text-[#2457f5] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_0px_rgba(0,0,0,0.1)]" 
                                    : "text-[#86868b] hover:text-[#1d1d1f]"
                            )}
                        >
                            <span>אדם פרטי</span>
                            <div className="relative shrink-0 size-[15px]">
                                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
                                    <g id="Icon">
                                        <path d={svgPaths.p3d7f5400} id="Vector" stroke={currentLoan.entityType === 'private' ? "#2457f5" : "#86868b"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
                                        <path d="M3.75 11.25H11.25" id="Vector_2" stroke={currentLoan.entityType === 'private' ? "#2457f5" : "#86868b"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
                                        <path d="M3.75 8.75H11.25" id="Vector_3" stroke={currentLoan.entityType === 'private' ? "#2457f5" : "#86868b"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
                                        <path d={svgPaths.p2f379a00} id="Vector_4" stroke={currentLoan.entityType === 'private' ? "#2457f5" : "#86868b"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
                                    </g>
                                </svg>
                            </div>
                        </button>
                        <button
                            onClick={() => updateLoanField('entityType', 'company')}
                            className={cn(
                                "flex-1 sm:flex-none flex items-center justify-center gap-[3px] px-[16px] py-[10px] rounded-[50px] text-[13px] font-semibold transition-all",
                                currentLoan.entityType === 'company' 
                                    ? "bg-white text-[#2457f5] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_0px_rgba(0,0,0,0.1)]" 
                                    : "text-[#86868b] hover:text-[#1d1d1f]"
                            )}
                        >
                            <span>חברה בע"מ</span>
                            <div className="relative shrink-0 size-[15px]">
                                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
                                    <g id="Icon">
                                        <path d={svgPaths.p23143900} id="Vector" stroke={currentLoan.entityType === 'company' ? "#2457f5" : "#86868B"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
                                        <path d={svgPaths.p2f5fe380} id="Vector_2" stroke={currentLoan.entityType === 'company' ? "#2457f5" : "#86868B"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
                                        <path d={svgPaths.p5b00d00} id="Vector_3" stroke={currentLoan.entityType === 'company' ? "#2457f5" : "#86868B"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
                                        <path d="M6.25 3.75H8.75" id="Vector_4" stroke={currentLoan.entityType === 'company' ? "#2457f5" : "#86868B"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
                                        <path d="M6.25 6.25H8.75" id="Vector_5" stroke={currentLoan.entityType === 'company' ? "#2457f5" : "#86868B"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
                                        <path d="M6.25 8.75H8.75" id="Vector_6" stroke={currentLoan.entityType === 'company' ? "#2457f5" : "#86868B"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
                                        <path d="M6.25 11.25H8.75" id="Vector_7" stroke={currentLoan.entityType === 'company' ? "#2457f5" : "#86868B"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
                                    </g>
                                </svg>
                            </div>
                        </button>
                    </div>

                    {/* Pledge Selector */}
                    
                </div>
            </div>

            {/* AI Auto-Fill Banner */}
                        <div className="relative flex items-center gap-[16px] px-[17px] py-[12px] rounded-[16px] overflow-hidden min-h-[64px] group cursor-default">
                {/* Background Image & Overlay */}
                <img alt="" className="absolute inset-0 w-full h-full object-cover pointer-events-none" src={imgStep1InitialDetails} />
                <div aria-hidden="true" className="absolute border border-[rgba(175,82,222,0.2)] border-solid inset-0 pointer-events-none rounded-[16px]" />
                
                {/* Button Section (Left side in RTL) */}
                <button 
                    onClick={() => window.dispatchEvent(new CustomEvent('open-ai-assistant'))}
                    className="relative group/btn shrink-0 cursor-pointer overflow-hidden rounded-[14px] transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                    <div className="absolute inset-0 pointer-events-none">
                        <img alt="" className="w-full h-full object-cover" src={imgButtonAi} />
                        <div className="absolute inset-0 bg-[#9d2ded]" />
                    </div>
                    <div className="relative flex items-center gap-[4px] px-[16px] py-[8px] text-white">
                        <span className="font-semibold text-[12px] leading-[18px] whitespace-nowrap">
                            העלאת מסמכים עכשיו
                        </span>
                        <div className="relative size-[13px] shrink-0">
                            <svg className="absolute inset-0 size-full" fill="none" viewBox="0 0 13 13">
                                <g id="Icon">
                                    <path d={svgPathsAi.p2b89e180} id="Vector" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.08333" />
                                    <path d={svgPathsAi.p7363180} id="Vector_2" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.08333" />
                                    <path d="M6.5 1.625V8.125" id="Vector_3" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.08333" />
                                </g>
                            </svg>
                        </div>
                    </div>
                </button>

                {/* Text & Icon Section (Right side in RTL) */}
                <div className="flex-1 flex items-center gap-[8px] justify-end">
                    <div className="flex flex-col items-end gap-[2px]">
                        <p className="font-semibold text-[#1d1d1f] text-[14px] tracking-[-0.1504px] leading-[21px] whitespace-nowrap">
                            השלמה אוטומטית עם AI
                        </p>
                        <p className="font-normal text-[#86868b] text-[12px] leading-[19.5px] whitespace-nowrap text-right">
                            העלו מסמכים והמערכת תמשוך מהם מידע ותמלא את השדות עבורך, כדי להאיץ את הזנת הפרטים.
                        </p>
                    </div>
                    <div className="flex items-center justify-center size-[44px] shrink-0 rounded-[14px]">
                        <div className="size-[20px] relative">
                            <svg className="absolute inset-0 size-full" fill="none" viewBox="0 0 20 20">
                                <g clipPath="url(#clip0_ai_sparkles)" id="Icon">
                                    <path d={svgPathsAi.p24941500} id="Vector" stroke="#9D2DED" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                                    <path d="M16.6667 2.5V5.83333" id="Vector_2" stroke="#9D2DED" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                                    <path d="M18.3333 4.16667H15" id="Vector_3" stroke="#9D2DED" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                                    <path d="M3.33333 14.1667V15.8333" id="Vector_4" stroke="#9D2DED" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                                    <path d="M4.16667 15H2.5" id="Vector_5" stroke="#9D2DED" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                                </g>
                                <defs>
                                    <clipPath id="clip0_ai_sparkles">
                                        <rect fill="white" height="20" width="20" />
                                    </clipPath>
                                </defs>
                            </svg>
                        </div>
                    </div>
                </div>
            </div>

            {/* Selected Vehicle Badge */}
            {selectedVehicle && (
                null
            )}

            {/* Borrower Details */}
            <FormSection title="פרטי לווה" icon={User}>
                <SmartInput field="firstName" label="שם פרטי" required level="A" />
                <SmartInput field="lastName" label="שם משפחה" required level="A" />
                <SmartInput field="customerId" label="תעודת זהות" required level="A" />
                <SmartInput field="customerPhone" label="טלפון נייד" required level="A" />
                <SmartInput field="birthDate" label="תאריך לידה" type="date" level="A" />

                {/* Company Association - Only if EntityType = company */}
                {currentLoan.entityType === 'company' && (
                    <div className="col-span-full pt-4 mt-2 border-t border-[#f5f5f7]">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-6 h-6 rounded-md bg-[#f5f5f7] flex items-center justify-center text-[#1d1d1f]">
                                <Building2 size={13} />
                            </div>
                            <h4 className="text-[13px] font-semibold text-[#1d1d1f]">שיוך חברה</h4>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                            <SmartInput field="companyId" label="מספר ח.פ" placeholder="הזן ח.פ חברה" level="A" />
                            <SmartInput field="companyName" label="שם חברה" placeholder="הזן שם חברה מלא" level="A" />
                        </div>
                    </div>
                )}

                {/* Guarantor Details */}
                <div className="col-span-full pt-4 mt-2 border-t border-[#f5f5f7]">
                    <div className="flex items-center gap-2 mb-4">
                        <div className="w-6 h-6 rounded-md bg-[#f5f5f7] flex items-center justify-center text-[#1d1d1f]">
                            <UserCheck size={13} />
                        </div>
                        <h4 className="text-[13px] font-semibold text-[#1d1d1f]">פרטי ערב</h4>
                    </div>
                    <div className="mb-4">
                        <SmartInput field="isGuarantorSelf" label="הלווה הוא גם ערב" type="checkbox" level="A" />
                    </div>
                    
                    {!currentLoan.isGuarantorSelf && (
                        <motion.div 
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-4 overflow-hidden"
                        >
                            <SmartInput field="guarantorName" label="שם הערב" level="A" />
                            <SmartInput field="guarantorId" label="ת.ז ערב" level="A" />
                            <SmartInput field="guarantorPhone" label="טלפון ערב" level="A" />
                        </motion.div>
                    )}

                    <div className="flex flex-wrap gap-4">
                        <SmartInput field="isSignatoryAndOwner10Plus" label="מורשה חתימה ובעלים 10%+" type="checkbox" level="A" />
                        <SmartInput field="isOwner" label="בעלים" type="checkbox" level="A" />
                    </div>
                </div>
            </FormSection>

            {/* Bank Details */}
            <FormSection title="פרטי בנק" icon={Landmark}>
                <SmartInput field="bankName" label="שם הבנק" level="A" placeholder="לדוגמה: לאומי" />
                <SmartInput field="bankBranch" label="סניף" level="A" placeholder="מספר סניף" />
                <SmartInput field="bankAccountNum" label="מספר חשבון" level="A" placeholder="מספר חשבון" />

                {/* Company Bank - Only if EntityType = company */}
                {currentLoan.entityType === 'company' && (
                    <div className="col-span-full pt-4 mt-2 border-t border-[#f5f5f7]">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-6 h-6 rounded-md bg-[#f5f5f7] flex items-center justify-center text-[#1d1d1f]">
                                <Building2 size={13} />
                            </div>
                            <h4 className="text-[13px] font-semibold text-[#1d1d1f]">בנק חברה</h4>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                            <SmartInput field="companyBankName" label="בנק חברה" level="A" placeholder="לדוגמה: פועלים" />
                            <SmartInput field="companyBankBranch" label="סניף" level="A" placeholder="מספר סניף" />
                            <SmartInput field="companyBankAccountNum" label="חשבון" level="A" placeholder="מספר חשבון" />
                        </div>
                    </div>
                )}
            </FormSection>

            {/* Financing Request Module */}
            <FormSection title="בקשת מימון" icon={Calculator}>
                {!currentLoan.isPledged && (
                    <div className="col-span-full mb-2">
                        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-center gap-2">
                            <ShieldCheck size={16} className="text-amber-600" />
                            <p className="text-[13px] text-amber-800 font-medium">
                                הלוואה ללא שיעבוד אינה דורשת פרטי רכב
                            </p>
                        </div>
                    </div>
                )}
                <div className="col-span-full"><FinancingRequestModule /></div>
            </FormSection>

            {/* Supplier Selection — List with per-supplier declarations */}
            {preferences.visibilityMode === 'show_customer' && (
                <div className="bg-white border border-[#d2d2d7]/30 rounded-2xl overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
                    <div className="px-6 py-4 border-b border-[#f5f5f7] flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-[#f5f5f7] flex items-center justify-center text-[#02a95c]"><Building2 size={15} strokeWidth={2} /></div>
                            <div>
                                <h3 className="font-semibold text-[16px] text-[#1d1d1f] tracking-tight">הצהרת סוכן</h3>
                                <p className="text-[11px] text-[#86868b]">יש לאשר הצהרה עבור כל חברת מימון</p>
                            </div>
                        </div>
                        <div className="relative" ref={quickSettingsRef}>
                            

                            <AnimatePresence>
                                {showQuickSettings && (
                                    <>
                                        {/* Backdrop */}
                                        <div className="fixed inset-0 z-40" onClick={() => setShowQuickSettings(false)} />
                                        <motion.div
                                            initial={{ opacity: 0, y: -4, scale: 0.97 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: -4, scale: 0.97 }}
                                            transition={{ duration: 0.15 }}
                                            className="absolute left-0 top-full mt-2 z-50 w-[320px] bg-white rounded-xl border border-[#e5e5ea]/80 shadow-[0_8px_30px_rgba(0,0,0,0.12)] overflow-hidden"
                                            dir="rtl"
                                        >
                                            {/* Header */}
                                            <div className="px-4 py-3 bg-[#fafafa] border-b border-[#f0f0f2] flex items-center gap-2">
                                                <div className="w-6 h-6 rounded-md bg-[#02a95c] flex items-center justify-center">
                                                    <Settings size={12} className="text-white" />
                                                </div>
                                                <span className="text-[13px] font-semibold text-[#1d1d1f]">הגדרות מהירות</span>
                                            </div>

                                            <div className="p-3 space-y-2">
                                                {/* Broadcast Mode */}
                                                <div className="flex items-center justify-between p-2.5 bg-[#f9f9fb] rounded-lg">
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-6 h-6 rounded-md bg-[#02a95c] flex items-center justify-center">
                                                            <Radio size={11} className="text-white" />
                                                        </div>
                                                        <div>
                                                            <div className="text-[12px] font-medium text-[#1d1d1f]">שידור לפי סדר</div>
                                                            <div className="text-[10px] text-[#86868b]">{preferences.broadcastMode === 'sequential' ? 'גוף אחד בכל פעם' : 'כל הגופים במקביל'}</div>
                                                        </div>
                                                    </div>
                                                    <button
                                                        onClick={() => updatePreferences({ broadcastMode: preferences.broadcastMode === 'parallel' ? 'sequential' : 'parallel' })}
                                                        dir="ltr"
                                                        className={cn(
                                                            "w-[38px] h-[22px] rounded-full p-[2px] transition-colors duration-200 shrink-0 cursor-pointer flex items-center",
                                                            preferences.broadcastMode === 'sequential' ? "bg-[#34C759]" : "bg-[#e5e5ea]"
                                                        )}
                                                    >
                                                        <motion.div
                                                            className="w-[18px] h-[18px] rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.15)]"
                                                            animate={{ x: preferences.broadcastMode === 'sequential' ? 16 : 0 }}
                                                            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                                                        />
                                                    </button>
                                                </div>

                                                {/* Stop after first approval (only if sequential) */}
                                                <AnimatePresence>
                                                    {preferences.broadcastMode === 'sequential' && (
                                                        <motion.div
                                                            initial={{ height: 0, opacity: 0 }}
                                                            animate={{ height: 'auto', opacity: 1 }}
                                                            exit={{ height: 0, opacity: 0 }}
                                                            className="overflow-hidden"
                                                        >
                                                            <div className="flex items-center justify-between p-2.5 bg-[#f9f9fb] rounded-lg">
                                                                <div className="flex items-center gap-2">
                                                                    <div className="w-6 h-6 rounded-md bg-violet-500 flex items-center justify-center">
                                                                        <Zap size={11} className="text-white" />
                                                                    </div>
                                                                    <div>
                                                                        <div className="text-[12px] font-medium text-[#1d1d1f]">עצירה אחרי אישור</div>
                                                                        <div className="text-[10px] text-[#86868b]">{preferences.stopAfterFirstApproval ? '��עצור אחרי אישור ראשון' : 'ישדר לכולן'}</div>
                                                                    </div>
                                                                </div>
                                                                <button
                                                                    onClick={() => updatePreferences({ stopAfterFirstApproval: !preferences.stopAfterFirstApproval })}
                                                                    dir="ltr"
                                                                    className={cn(
                                                                        "w-[38px] h-[22px] rounded-full p-[2px] transition-colors duration-200 shrink-0 cursor-pointer flex items-center",
                                                                        preferences.stopAfterFirstApproval ? "bg-[#34C759]" : "bg-[#e5e5ea]"
                                                                    )}
                                                                >
                                                                    <motion.div
                                                                        className="w-[18px] h-[18px] rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.15)]"
                                                                        animate={{ x: preferences.stopAfterFirstApproval ? 16 : 0 }}
                                                                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                                                                    />
                                                                </button>
                                                            </div>
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>

                                                {/* Visibility Mode */}
                                                <div className="flex items-center justify-between p-2.5 bg-[#f9f9fb] rounded-lg">
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-6 h-6 rounded-md bg-emerald-500 flex items-center justify-center">
                                                            {preferences.visibilityMode === 'show_customer' ? <Eye size={11} className="text-white" /> : <EyeOff size={11} className="text-white" />}
                                                        </div>
                                                        <div>
                                                            <div className="text-[12px] font-medium text-[#1d1d1f]">נראות ללקוח</div>
                                                            <div className="text-[10px] text-[#86868b]">{preferences.visibilityMode === 'show_customer' ? 'הלקוח רואה מממנים' : 'סוכן בלבד'}</div>
                                                        </div>
                                                    </div>
                                                    <button
                                                        onClick={() => updatePreferences({ visibilityMode: preferences.visibilityMode === 'show_customer' ? 'agent_only' : 'show_customer' })}
                                                        dir="ltr"
                                                        className={cn(
                                                            "w-[38px] h-[22px] rounded-full p-[2px] transition-colors duration-200 shrink-0 cursor-pointer flex items-center",
                                                            preferences.visibilityMode === 'show_customer' ? "bg-[#34C759]" : "bg-[#e5e5ea]"
                                                        )}
                                                    >
                                                        <motion.div
                                                            className="w-[18px] h-[18px] rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.15)]"
                                                            animate={{ x: preferences.visibilityMode === 'show_customer' ? 16 : 0 }}
                                                            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                                                        />
                                                    </button>
                                                </div>

                                                {/* Divider */}
                                                <div className="border-t border-[#f0f0f2] my-1" />

                                                {/* Quick supplier toggles */}
                                                <div>
                                                    <div className="flex items-center justify-between mb-2 px-1">
                                                        <span className="text-[11px] font-semibold text-[#1d1d1f]">חברות מימון פעילות</span>
                                                        <span className="text-[10px] text-[#86868b] tabular-nums bg-[#f5f5f7] px-1.5 py-0.5 rounded">
                                                            {preferences.activeSupplierIds.length}/{ALL_SUPPLIERS.length}
                                                        </span>
                                                    </div>
                                                    <div className="grid grid-cols-2 gap-1.5">
                                                        {ALL_SUPPLIERS.map(s => {
                                                            const isActive = preferences.activeSupplierIds.includes(s.id);
                                                            return (
                                                                <button
                                                                    key={s.id}
                                                                    onClick={() => toggleSupplierActive(s.id)}
                                                                    className={cn(
                                                                        "flex items-center gap-2 px-2.5 py-2 rounded-lg text-right transition-all",
                                                                        isActive
                                                                            ? "bg-[#f0faf5] border border-[#02a95c]/20"
                                                                            : "bg-[#f9f9fb] border border-transparent hover:border-[#e5e5ea]"
                                                                    )}
                                                                >
                                                                    <div className={cn(
                                                                        "w-4 h-4 rounded border-[1.5px] flex items-center justify-center shrink-0 transition-all",
                                                                        isActive ? "bg-[#02a95c] border-[#02a95c]" : "bg-white border-[#d2d2d7]"
                                                                    )}>
                                                                        {isActive && <Check size={9} className="text-white" strokeWidth={3} />}
                                                                    </div>
                                                                    <span className={cn("text-[11px] font-medium transition-colors truncate", isActive ? "text-[#1d1d1f]" : "text-[#a1a1a6]")}>
                                                                        {s.name}
                                                                    </span>
                                                                </button>
                                                            );
                                                        })}
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    </>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                    <div className="divide-y divide-[#f5f5f7]">
                        {activeSuppliers.map(s => {
                            const isDeclared = !!supplierDeclarations[s.id];
                            return (
                                <label
                                    key={s.id}
                                    className={cn(
                                        "flex items-center gap-4 px-6 py-4 cursor-pointer transition-all duration-200 group",
                                        isDeclared ? "bg-[#f0faf5]/60" : "bg-white hover:bg-[#fafafa]"
                                    )}
                                >
                                    {/* Right side: Logo + Name */}
                                    <SupplierLogo supplier={s.id} size="md" muted={!isDeclared} />
                                    <div className="flex flex-col min-w-[80px]">
                                        <span className={cn("text-[14px] font-semibold transition-colors", isDeclared ? "text-[#1d1d1f]" : "text-[#86868b]")}>{s.name}</span>
                                        {isDeclared && <span className="text-[10px] text-[#02a95c] font-medium">הצהרה אושרה</span>}
                                    </div>

                                    {/* Left side: Declaration checkbox + text */}
                                    <div className="flex-1 flex items-start gap-3 mr-auto border-r border-[#f0f0f2] pr-4">
                                        <div className="relative flex items-center justify-center mt-0.5 shrink-0">
                                            <input
                                                type="checkbox"
                                                checked={isDeclared}
                                                onChange={() => toggleSupplierDeclaration(s.id)}
                                                className="peer appearance-none w-5 h-5 border-2 border-[#d2d2d7] rounded-md focus:ring-0 checked:bg-[#02a95c] checked:border-[#02a95c] transition-all cursor-pointer"
                                            />
                                            <Check size={12} className="absolute text-white opacity-0 peer-checked:opacity-100 pointer-events-none" strokeWidth={3} />
                                        </div>
                                        <span className={cn("text-[12px] leading-relaxed transition-colors", isDeclared ? "text-[#1d1d1f]" : "text-[#86868b]")}>
                                            אני מאשר/ת כי זיהיתי את הלקוח בהתאם לנהלי החברה, וידאתי את נכונות הפרטים שהוזנו, והלקוח הסכים להגשת בקשה לבדיקת זכאות מול גופי המימון הנבחרים.
                                        </span>
                                    </div>
                                </label>
                            );
                        })}
                    </div>
                    <div className="flex items-center justify-between px-6 py-3 border-t border-[#f5f5f7] bg-[#fafafa]">
                        <button onClick={toggleAllDeclarations} className="text-[12px] font-medium text-[#02a95c] hover:underline transition-all">
                            {activeSuppliers.every(s => supplierDeclarations[s.id]) ? 'בטל הכל' : 'אשר הכל'}
                        </button>
                        <span className="text-[11px] text-[#86868b]">
                            {activeSuppliers.filter(s => supplierDeclarations[s.id]).length} מתוך {activeSuppliers.length} אושרו
                        </span>
                    </div>
                </div>
            )}

            {/* Submit Button */}
            <div className="flex flex-col items-end gap-2 pt-4">
                <button onClick={() => {
                    const declaredSuppliers = activeSuppliers.filter(s => supplierDeclarations[s.id]).map(s => s.id);
                    startBackgroundDispatch({ mode: preferences.broadcastMode, targets: declaredSuppliers.length > 0 ? declaredSuppliers : activeSuppliers.map(s => s.id), priorityOrder: preferences.priorityOrder, stopAfterFirst: preferences.stopAfterFirstApproval });
                    setActiveStep(2);
                }} disabled={!isReady} className="px-8 py-3 bg-[#27f353] text-[#002817] rounded-xl font-semibold hover:bg-[#22e04c] transition-all disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-2 shadow-lg">שדר ועבור לשלב הבא<Send size={16} /></button>
                <p className="text-[11px] text-[#86868b] text-left max-w-[360px] leading-relaxed">
                    הערכים שהוגדרו כאן משמשים כמסגרת לבקשה. התנאים הסופיים — ריבית, עמלות ולוח סילוקין — ייקבעו ישירות מול חברת המימון.
                </p>
            </div>
        </motion.div>
    );
};

// ═══════════════════════════════════════════════
// Step 3: Offer Selection — imported from Step3OfferSelection.tsx

// ═══════════════════════════════════════════════
// Success View
// ═══════════════════════════════════════════════

const SuccessView = () => {
    const { resetLoan } = useLoan();
    const appNum = useRef(`BR-${Math.floor(100000 + Math.random() * 900000)}`);
    return (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-xl mx-auto py-20 text-center space-y-8">
            <div className="w-20 h-20 bg-[#e6f7ef] text-[#02a95c] rounded-full flex items-center justify-center mx-auto"><Check size={36} strokeWidth={3} /></div>
            <div className="space-y-3">
                <h2 className="text-[32px] font-semibold text-[#1d1d1f] tracking-tight">הבקשה נשלחה בהצלחה!</h2>
                <div className="inline-block px-4 py-1.5 bg-[#f5f5f7] text-[#1d1d1f] rounded-full font-medium text-[14px]">מספר בקשה: {appNum.current}</div>
                <p className="text-[#86868b] text-[16px] max-w-sm mx-auto">הבקשה הועברה לטיפול סופי. נציג יצור קשר תוך 24 שעות.</p>
            </div>
            <div className="pt-6 grid grid-cols-2 gap-3 max-w-sm mx-auto">
                <button onClick={() => window.location.reload()} className="py-3.5 px-5 bg-[#27f353] text-[#002817] rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-[#22e04c] transition-colors shadow-lg"><Plus size={18} /> בקשה חדשה</button>
                <button onClick={() => window.location.href='/'} className="py-3.5 px-5 bg-white border border-[#d2d2d7] text-[#1d1d1f] rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-[#f5f5f7] transition-colors"><LayoutDashboard size={18} /> לוח בק��ה</button>
            </div>
        </motion.div>
    );
};

// ═══════════════════════════════════════════════
// Floating AI Assistant
// ═══════════════════════════════════════════════

type AssistantTab = 'qr' | 'upload' | 'text' | 'voice' | 'whatsapp';

const FloatingAiAssistant = () => {
    const { currentLoan, simulateDocumentUpload, setHighlightedField, updateLoanField } = useLoan();
    const [isOpen, setIsOpen] = useState(false);
    const [activeTab, setActiveTab] = useState<AssistantTab>('qr');
    const [inputText, setInputText] = useState('');
    const [isRecording, setIsRecording] = useState(false);
    const [recordingSeconds, setRecordingSeconds] = useState(0);
    const [isFilling, setIsFilling] = useState(false);
    const [fillProgress, setFillProgress] = useState(0);
    const [fillTotal, setFillTotal] = useState(0);
    const [currentFieldName, setCurrentFieldName] = useState('');
    const [qrStatus, setQrStatus] = useState<'waiting' | 'scanned' | 'received'>('waiting');
    const [whatsappPhone, setWhatsappPhone] = useState('');
    const [whatsappSent, setWhatsappSent] = useState(false);
    const recordingTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const qrSessionId = useRef(`BR-${currentLoan.id.slice(0,6)}-${Date.now().toString(36)}`);

    const documents = [
        { type: 'id_card', label: 'תעודת זהות', icon: User, fields: ['firstName','lastName','customerId','birthDate','city'] },
        { type: 'payslip', label: '3 תלושי שכר', icon: Briefcase, fields: ['employerName','monthlyIncome','workSeniorityMonths'] },
        { type: 'bank_statement', label: 'תדפיס עו״ש', icon: FileSpreadsheet, fields: ['bankName','bankAccountNum'] },
        { type: 'vehicle_license', label: 'רישיון רכב', icon: Car, fields: ['vehicleModel','licensePlate','vehicleYear'] },
    ];

    const MOCK_FILL_DATA: { field: keyof LoanApplication; value: any; label: string }[] = [
        { field: 'firstName', value: 'יוסי', label: 'שם פרטי' },
        { field: 'lastName', value: 'כהן', label: 'שם משפחה' },
        { field: 'customerId', value: '302456789', label: 'ת.ז.' },
        { field: 'customerPhone', value: '052-3456789', label: 'טלפון' },
        { field: 'birthDate', value: '1985-03-15', label: 'תאריך לידה' },
        { field: 'bankName', value: 'לאומי', label: 'שם בנק' },
        { field: 'bankBranch', value: '456', label: 'סניף' },
        { field: 'bankAccountNum', value: '1234567', label: 'מספר חשבון' },
        { field: 'amountRequested', value: currentLoan.selectedVehicles.find(v => v.status === 'selected')?.price ? Math.round(currentLoan.selectedVehicles.find(v => v.status === 'selected')!.price * 0.75) : 120000, label: 'סכום הלוואה' },
        { field: 'loanTermMonths', value: 60, label: 'תקופה' },
        { field: 'balloonPercentage', value: 20, label: 'בלון' },
        { field: 'gender', value: 'male', label: 'מגדר' },
        { field: 'idIssueDate', value: '2020-01-10', label: 'תאריך הנפקת ת.ז.' },
        { field: 'maritalStatus', value: 'married', label: 'מצב משפחתי' },
        { field: 'childrenCount', value: 2, label: 'מספר ילדים' },
        { field: 'spouseName', value: 'שירה כהן', label: 'שם בן/בת זוג' },
        { field: 'spouseId', value: '304567890', label: 'ת.ז. בן/בת זוג' },
        { field: 'spousePhone', value: '054-7654321', label: 'טלפון בן/בת זוג' },
        { field: 'spouseIncome', value: 12000, label: 'הכנסת בן/בת זוג' },
        { field: 'city', value: 'תל אביב', label: 'עיר' },
        { field: 'street', value: 'רוטשילד', label: 'רחוב' },
        { field: 'houseNum', value: '45', label: 'מספר בית' },
        { field: 'aptNum', value: '12', label: 'די��ה' },
        { field: 'postalCode', value: '6578901', label: 'מיקוד' },
        { field: 'yearsAtAddress', value: 5, label: 'שנים בכתובת' },
        { field: 'isHomeOwner', value: false, label: 'בעלות על דירה' },
        { field: 'rentPayment', value: 4500, label: 'שכ״ד חודשי' },
        { field: 'employmentType', value: 'salaried', label: 'סוג העסקה' },
        { field: 'employerName', value: 'סייבר-טק בע״מ', label: 'שם מעסיק' },
        { field: 'employerPhone', value: '03-9876543', label: 'טלפון מעסיק' },
        { field: 'jobTitle', value: 'מפתח Full Stack', label: 'תפקיד' },
        { field: 'workSeniorityMonths', value: 36, label: 'ותק בעבודה' },
        { field: 'monthlyIncome', value: '18500', label: 'הכנסה נטו' },
        { field: 'monthlyIncomeGross', value: '24000', label: 'הכנסה ברוטו' },
        { field: 'education', value: 'academic', label: 'השכלה' },
        { field: 'occupationField', value: 'tech', label: 'תחום עיסוק' },
        { field: 'householdIncome', value: 30500, label: 'הכנסת משק בית' },
        { field: 'repaymentDay', value: 10, label: 'יום החיוב' },
        { field: 'totalCreditLimit', value: 25000, label: 'מסגרת אשראי' },
        { field: 'monthlyCreditCardUsage', value: 6500, label: 'שימוש בכרטיס' },
        { field: 'hasCheques', value: true, label: 'צ\'קים' },
        { field: 'bouncedChequesLast3Months', value: false, label: 'צ\'קים חוזרים' },
        { field: 'otherLoansMonthlyPayment', value: 1200, label: 'החזר הלוואות' },
        { field: 'isForeignResident', value: false, label: 'תושב חוץ' },
        { field: 'isNonUsPerson', value: true, label: 'לא אזרח ארה״ב' },
        { field: 'taxResidency', value: 'israel_only', label: 'תושבות מס' },
        { field: 'hasCriminalProceedings', value: false, label: 'הליכים פליליים' },
        { field: 'isPep', value: false, label: 'איש ציבור' },
        { field: 'actingForCorporation', value: false, label: 'פועל עבור תאגיד' },
        { field: 'amlAccountRejections', value: false, label: 'סירוב חשבון' },
        { field: 'priorCreditRefusal', value: false, label: 'סירוב אשראי' },
        { field: 'repaymentSource', value: 'salary', label: 'מקור החזר' },
        { field: 'isBeneficiarySelf', value: true, label: 'נהנה עצמי' },
    ];

    // Listen for open event from banner
    useEffect(() => {
        const handler = () => { setIsOpen(true); setActiveTab('upload'); };
        window.addEventListener('open-ai-assistant', handler);
        return () => window.removeEventListener('open-ai-assistant', handler);
    }, []);

    // Recording timer
    useEffect(() => {
        if (isRecording) {
            setRecordingSeconds(0);
            recordingTimerRef.current = setInterval(() => setRecordingSeconds(s => s + 1), 1000);
        } else {
            if (recordingTimerRef.current) clearInterval(recordingTimerRef.current);
        }
        return () => { if (recordingTimerRef.current) clearInterval(recordingTimerRef.current); };
    }, [isRecording]);

    const runAutoFill = () => {
        setIsFilling(true);
        setFillProgress(0);
        setFillTotal(MOCK_FILL_DATA.length);
        setCurrentFieldName('מאתחל...');
        toast('מחלץ מידע מהמסמכים...', { description: `${MOCK_FILL_DATA.length} שדות ימולאו`, icon: <Zap className="text-[#af52de]" size={16} /> });
        MOCK_FILL_DATA.forEach((item, index) => {
            setTimeout(() => {
                updateLoanField(item.field, item.value);
                setFillProgress(index + 1);
                setCurrentFieldName(item.label);
                setHighlightedField(item.field as any);
                setTimeout(() => setHighlightedField(null), 350);
                if (index === MOCK_FILL_DATA.length - 1) {
                    setTimeout(() => {
                        setIsFilling(false);
                        setFillProgress(0);
                        setCurrentFieldName('');
                        toast.success('הושלם!', { description: `${MOCK_FILL_DATA.length} שדות מולאו בהצלחה`, icon: <CheckCircle2 className="text-emerald-500" size={16} /> });
                    }, 400);
                }
            }, 55 * (index + 1));
        });
    };

    const handleSendText = () => {
        if (!inputText.trim() || isFilling) return;
        setInputText('');
        runAutoFill();
    };

    const handleQrSimulateScan = () => {
        setQrStatus('scanned');
        toast('הטלפון סרק את הקוד', { description: 'ממתין להעלאת מסמכים...', icon: <Smartphone className="text-[#af52de]" size={16} /> });
        setTimeout(() => {
            setQrStatus('received');
            toast.success('התקבלו מסמכים מהטלפון!', { description: '4 קבצים — מחלץ מידע...' });
            setTimeout(() => runAutoFill(), 1200);
        }, 4000);
    };

    const handleVoiceStop = () => {
        setIsRecording(false);
        toast.success('ההקלטה הסתיימה', { description: `${recordingSeconds} שניות — מפענח...` });
        setTimeout(() => runAutoFill(), 1500);
    };

    const handleWhatsappSend = () => {
        if (!whatsappPhone.trim()) return;
        setWhatsappSent(true);
        toast.success('לינק נשלח בוואטסאפ', { description: `ל-${whatsappPhone}` });
    };

    const TABS: { id: AssistantTab; label: string; icon: any }[] = [
        { id: 'qr', label: 'QR', icon: Smartphone },
        { id: 'upload', label: 'מסמכים', icon: Upload },
        { id: 'text', label: 'טקסט', icon: MessageCircle },
        { id: 'voice', label: 'קול', icon: Mic },
        { id: 'whatsapp', label: 'וואטסאפ', icon: Send },
    ];

    return (
        <div className="fixed bottom-6 left-4 sm:bottom-8 sm:left-8 z-50 flex flex-col items-start gap-4">
            <AnimatePresence>
                {isOpen && (
                    <motion.div initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.95 }} className="bg-white border border-[#d2d2d7]/50 rounded-[20px] shadow-2xl w-[calc(100vw-2rem)] sm:w-[360px] max-w-[360px] overflow-hidden flex flex-col">
                        {/* Header */}
                        <div className="bg-[#1d1d1f] p-4 text-white flex items-center justify-between">
                            <div className="flex items-center gap-2"><Sparkles size={16} className="text-[#af52de]" /><span className="font-semibold text-[14px]">השלמה אוטומטית AI</span></div>
                            <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded-full transition-colors"><ChevronDown size={16} /></button>
                        </div>

                        {/* Tabs */}
                        <div className="flex border-b border-[#f5f5f7] bg-[#fafafa]">
                            {TABS.map(tab => (
                                <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                                    className={cn("flex-1 flex flex-col items-center gap-0.5 py-2 px-1 text-[10px] font-medium transition-all relative",
                                        activeTab === tab.id ? "text-[#af52de]" : "text-[#86868b] hover:text-[#1d1d1f]"
                                    )}>
                                    <tab.icon size={14} />
                                    <span>{tab.label}</span>
                                    {activeTab === tab.id && <motion.div layoutId="active-tab-indicator" className="absolute bottom-0 left-1 right-1 h-[2px] bg-[#af52de] rounded-full" />}
                                </button>
                            ))}
                        </div>

                        {/* Content */}
                        <div className="p-4 max-h-[50vh] overflow-y-auto custom-scrollbar">
                            <AnimatePresence mode="wait">
                                <motion.div key={activeTab} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.12 }}>

                                    {/* ── QR Tab ── */}
                                    {activeTab === 'qr' && (
                                        <div className="space-y-4 text-center">
                                            <div className="bg-white border border-[#e5e5ea] rounded-2xl p-5 inline-block mx-auto shadow-sm">
                                                {qrStatus === 'waiting' && (
                                                    <div onClick={handleQrSimulateScan} className="cursor-pointer group">
                                                        <QRPlaceholder value={`https://brosh.app/upload/${qrSessionId.current}`} size={160} />
                                                        <p className="text-[10px] text-[#86868b] mt-2 group-hover:text-[#af52de] transition-colors">לחץ לסימולציית סריקה</p>
                                                    </div>
                                                )}
                                                {qrStatus === 'scanned' && (
                                                    <div className="w-[160px] h-[160px] flex flex-col items-center justify-center gap-3">
                                                        <Loader2 size={32} className="text-[#af52de] animate-spin" />
                                                        <span className="text-[13px] text-[#af52de] font-medium">ממתין להעלאה...</span>
                                                    </div>
                                                )}
                                                {qrStatus === 'received' && (
                                                    <div className="w-[160px] h-[160px] flex flex-col items-center justify-center gap-3">
                                                        <div className="w-14 h-14 rounded-full bg-[#e6f7ef] flex items-center justify-center"><CheckCircle2 size={28} className="text-[#02a95c]" /></div>
                                                        <span className="text-[13px] text-[#02a95c] font-semibold">התקבלו מסמכים!</span>
                                                    </div>
                                                )}
                                            </div>
                                            <div className="space-y-1">
                                                <p className="text-[12px] font-medium text-[#1d1d1f]">סרוק כדי להעלות מסמכים מהטלפון</p>
                                                <p className="text-[11px] text-[#86868b] leading-relaxed">הלקוח סורק את הקוד, מצלם מסמכים ושולח — המערכת תמלא שדות אוטומטית.</p>
                                            </div>
                                            {qrStatus === 'received' && (
                                                <button onClick={() => { setQrStatus('waiting'); qrSessionId.current = `BR-${currentLoan.id.slice(0,6)}-${Date.now().toString(36)}`; }}
                                                    className="text-[11px] text-[#af52de] hover:underline flex items-center gap-1 mx-auto"><RotateCcw size={10} /> אתחל QR חדש</button>
                                            )}
                                        </div>
                                    )}

                                    {/* ── Upload Tab ── */}
                                    {activeTab === 'upload' && (
                                        <div className="space-y-3">
                                            <div className="bg-[#fbf5ff] p-2.5 rounded-xl text-center"><p className="text-[#af52de] text-[11px] font-medium leading-relaxed">העלו צילום מסמך והמערכת תמלא שדות אוטומטית.</p></div>
                                            <div className="space-y-2">
                                                {documents.map((doc: any) => {
                                                    const isUploaded = currentLoan.documents.some(d => d.type === doc.type);
                                                    return (
                                                        <div key={doc.type} onClick={() => { if (isUploaded) { const f = doc.fields.find((fl: string) => currentLoan.fieldSources?.[fl]); if(f) { setHighlightedField(f); setTimeout(()=>setHighlightedField(null),2000); } } }}
                                                            className={cn("group relative bg-white border rounded-xl p-2.5 flex items-center justify-between transition-all select-none cursor-pointer hover:border-[#af52de]/50", isUploaded ? "border-[#02a95c]/30 bg-[#f0faf5]/30" : "border-[#d2d2d7]/50")}>
                                                            <button onClick={(e) => { e.stopPropagation(); if(!isUploaded) simulateDocumentUpload(doc.type); }} disabled={isUploaded}
                                                                className={cn("w-7 h-7 rounded-full flex items-center justify-center transition-all shrink-0", isUploaded ? "bg-[#e6f7ef] text-[#02a95c]" : "bg-[#f5f5f7] text-[#86868b] hover:bg-[#af52de] hover:text-white")}>
                                                                {isUploaded ? <Check size={12} /> : <Upload size={12} />}
                                                            </button>
                                                            <div className="flex items-center gap-2 flex-1 justify-end text-right">
                                                                <div>
                                                                    <div className="text-[12px] font-medium text-[#1d1d1f]">{doc.label}</div>
                                                                    {isUploaded && <div className="text-[9px] text-[#02a95c] flex items-center gap-0.5 justify-end"><Sparkles size={8} /> מולא אוטומטית</div>}
                                                                </div>
                                                                <div className={cn("w-7 h-7 rounded-full flex items-center justify-center shrink-0", isUploaded ? "bg-[#e6f7ef] text-[#02a95c]" : "bg-[#f5f5f7] text-[#1d1d1f]")}><doc.icon size={14} /></div>
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    )}

                                    {/* ── Text Tab ── */}
                                    {activeTab === 'text' && (
                                        <div className="space-y-3">
                                            <div className="bg-[#fbf5ff] p-2.5 rounded-xl"><p className="text-[#af52de] text-[11px] font-medium leading-relaxed text-center">הדביקו טקסט מכל מקור — המערכת תחלץ מידע ותמלא שדות.</p></div>
                                            <textarea value={inputText} onChange={(e) => setInputText(e.target.value)}
                                                placeholder={"הדביקו כאן טקסט חופשי, למשל:\nיוסי כהן, ת.ז. 302456789\nעובד בסייבר-טק, הכנסה 18,500₪\nכתובת: רוטשילד 45, תל אביב"}
                                                className="w-full h-[120px] bg-[#f5f5f7] rounded-xl p-3 text-[12px] text-[#1d1d1f] placeholder:text-[#86868b]/50 resize-none outline-none focus:bg-white focus:ring-2 focus:ring-[#af52de]/20 transition-all" dir="rtl" disabled={isFilling} />
                                            <button onClick={handleSendText} disabled={!inputText.trim() || isFilling}
                                                className="w-full py-2.5 bg-[#af52de] text-white rounded-xl text-[13px] font-semibold hover:bg-[#9b3dc8] transition-all disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                                                {isFilling ? <><Loader2 size={14} className="animate-spin" /> מחלץ מידע...</> : <><Zap size={14} /> חלץ ומלא שדות</>}
                                            </button>
                                        </div>
                                    )}

                                    {/* ── Voice Tab ── */}
                                    {activeTab === 'voice' && (
                                        <div className="space-y-4 text-center py-4">
                                            <div className="bg-[#fbf5ff] p-2.5 rounded-xl"><p className="text-[#af52de] text-[11px] font-medium leading-relaxed">הקליטו שיחה או הכתבה — המערכת תמלל ותמלא שדות.</p></div>
                                            <button onClick={() => { if (isRecording) handleVoiceStop(); else setIsRecording(true); }}
                                                className={cn("w-20 h-20 rounded-full flex items-center justify-center mx-auto transition-all",
                                                    isRecording ? "bg-[#ff3b30] text-white shadow-[0_0_0_6px_rgba(255,59,48,0.15)] animate-pulse" : "bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#af52de] hover:text-white hover:shadow-lg"
                                                )}>
                                                <Mic size={28} />
                                            </button>
                                            {isRecording ? (
                                                <div className="space-y-1">
                                                    <div className="text-[16px] font-semibold text-[#ff3b30] font-mono">{Math.floor(recordingSeconds / 60)}:{(recordingSeconds % 60).toString().padStart(2, '0')}</div>
                                                    <p className="text-[12px] text-[#86868b]">מקליט... לחצו שוב לעצירה</p>
                                                </div>
                                            ) : (
                                                <p className="text-[12px] text-[#86868b]">לחצו להקלטה</p>
                                            )}
                                        </div>
                                    )}

                                    {/* ── WhatsApp Tab ── */}
                                    {activeTab === 'whatsapp' && (
                                        <div className="space-y-4">
                                            <div className="bg-[#e8fce8] p-2.5 rounded-xl"><p className="text-[#128C7E] text-[11px] font-medium leading-relaxed text-center">שלחו לינק בוואטסאפ — הלקוח יעלה מסמכים מהטלפון והמידע ימולא אוטומטית.</p></div>
                                            {!whatsappSent ? (
                                                <>
                                                    <div className="space-y-1.5">
                                                        <label className="text-[12px] text-[#86868b] font-medium">מספר טלפון</label>
                                                        <input type="tel" value={whatsappPhone} onChange={e => setWhatsappPhone(e.target.value)}
                                                            placeholder="050-1234567" dir="ltr"
                                                            className="w-full h-[44px] bg-[#f5f5f7] rounded-xl px-4 text-[#1d1d1f] font-medium outline-none focus:bg-white focus:ring-2 focus:ring-[#128C7E]/20 transition-all placeholder:text-[#86868b]/50" />
                                                    </div>
                                                    <button onClick={handleWhatsappSend} disabled={!whatsappPhone.trim()}
                                                        className="w-full py-2.5 bg-[#25D366] text-white rounded-xl text-[13px] font-semibold hover:bg-[#20bd5a] transition-all disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                                                        <Send size={14} /> שלח לינק בוואטסאפ
                                                    </button>
                                                    <p className="text-[10px] text-[#86868b] leading-relaxed text-center">הלינק יפתח ממשק העלאת מסמכים המשויך לבקשה זו. זהה לסריקת QR.</p>
                                                </>
                                            ) : (
                                                <div className="text-center space-y-3 py-4">
                                                    <div className="w-14 h-14 rounded-full bg-[#e8fce8] flex items-center justify-center mx-auto"><CheckCircle2 size={28} className="text-[#25D366]" /></div>
                                                    <div>
                                                        <p className="text-[13px] font-semibold text-[#1d1d1f]">לינק נשלח ל-{whatsappPhone}</p>
                                                        <p className="text-[11px] text-[#86868b] mt-1">ממתין להעלאת מסמכים מהלקוח...</p>
                                                    </div>
                                                    <button onClick={() => { setWhatsappSent(false); setWhatsappPhone(''); }}
                                                        className="text-[11px] text-[#128C7E] hover:underline flex items-center gap-1 mx-auto"><RotateCcw size={10} /> שלח שוב</button>
                                                </div>
                                            )}
                                        </div>
                                    )}

                                </motion.div>
                            </AnimatePresence>

                            {/* Filling Progress — shown across all tabs */}
                            {isFilling && (
                                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="bg-[#1d1d1f] rounded-xl p-3 space-y-2.5 overflow-hidden mt-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[10px] font-mono text-[#af52de]">{currentFieldName}</span>
                                        <span className="text-[10px] font-mono text-emerald-400">{fillProgress}/{fillTotal}</span>
                                    </div>
                                    <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                                        <motion.div className="h-full bg-gradient-to-l from-[#af52de] to-[#02a95c] rounded-full" animate={{ width: `${(fillProgress / fillTotal) * 100}%` }} transition={{ duration: 0.15, ease: 'easeOut' }} />
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" /><span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" /></span>
                                        <span className="text-[10px] text-white/60 font-mono">מחלץ מידע ומילוי שדות...</span>
                                    </div>
                                </motion.div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
            <button onClick={() => setIsOpen(!isOpen)} className="w-[52px] h-[52px] rounded-full bg-[#b99cfa] shadow-[0px_25px_50px_0px_rgba(0,0,0,0.25)] flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95">
                {isOpen ? <ChevronDown size={20} className="text-[#2C233F]" /> : <Sparkles size={20} className="text-[#2C233F]" />}
            </button>
        </div>
    );
};

// ═══════════════════════════════════════════════
// Main Component
// ═══════════════════════════════════════════════

export const ManualFormView = () => {
    const { activeStep, highestStepReached, setActiveStep } = useLoan();
    const isRevisiting = activeStep < highestStepReached;

    return (
        <div className="flex h-full bg-[#F7F5F4] overflow-hidden relative" dir="rtl">
            <div className="flex-1 flex flex-col min-w-0 overflow-y-auto custom-scrollbar bg-[#ffffff]">
                {/* "Return to latest step" floating banner */}
                {isRevisiting && (
                    <div className="sticky top-0 z-50 bg-[#EEF3FF]/95 backdrop-blur-md border-b border-[#2457F5]/20 px-6 py-3 flex items-center justify-between shadow-sm">
                        <div className="flex items-center gap-3 text-[#2457F5]">
                            <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center shadow-sm">
                                <Info size={14} />
                            </div>
                            <span className="text-[13px] font-medium leading-[19.5px]">
                                אתה צופה בשלב קודם — ניתן לערוך ולחזור
                            </span>
                        </div>
                        <button 
                            onClick={() => setActiveStep(highestStepReached)}
                            className="px-4 py-1.5 bg-[#1250ff] text-white rounded-xl text-[12px] font-semibold hover:bg-[#0040e6] transition-all flex items-center gap-1.5 shadow-sm"
                        >
                            חזור לשלב {highestStepReached < 5 ? STEPS[highestStepReached]?.label || highestStepReached : 'אחרון'}
                            <ArrowLeft size={13} strokeWidth={2.5} />
                        </button>
                    </div>
                )}
                <div className="max-w-4xl mx-auto w-full px-4 sm:px-8 py-6 sm:py-8 pb-32">
                    {activeStep === 0 && <Step0CarSelection />}
                    {activeStep === 1 && <Step1InitialDetails />}
                    {activeStep === 2 && <Step2CompletionDetails />}
                    {activeStep === 3 && <Step3OfferSelection />}
                    {activeStep === 4 && <Step4Summary />}
                    {activeStep === 5 && <Step4Transferring />}
                    {activeStep > 5 && <SuccessView />}
                </div>
            </div>
            <FloatingAiAssistant />
        </div>
    );
};

export default ManualFormView;