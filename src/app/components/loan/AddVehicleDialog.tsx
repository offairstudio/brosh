import React, { useState } from 'react';
import { useLoan, Vehicle, VehicleStatus } from '@/app/context/LoanContext';
import { 
    Car, Search, Hash, QrCode, ClipboardList, Info, Check, 
    AlertCircle, ChevronRight, Calculator, Calendar, Gauge, UserCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { CarBrandLogo } from './CarBrandLogo';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
  DialogFooter,
} from "@/app/components/ui/dialog";
import { toast } from 'sonner';

type IdentificationMethod = 'plate' | 'levi_itzhak' | 'transport_ministry' | 'manual';

export const AddVehicleDialog = ({ children }: { children: React.ReactNode }) => {
    const { addCustomVehicle } = useLoan();
    const [open, setOpen] = useState(false);
    const [step, setStep] = useState<'identify' | 'details'>('identify');
    const [method, setMethod] = useState<IdentificationMethod>('plate');
    const [inputValue, setInputValue] = useState('');
    const [isSearching, setIsSearching] = useState(false);
    
    // Draft vehicle data
    const [vehicleDraft, setVehicleDraft] = useState<Partial<Vehicle> | null>(null);
    const [saveToDatabase, setSaveToDatabase] = useState(true);

    const methods = [
        { id: 'plate' as const, label: 'מספר רישוי', icon: Hash },
        { id: 'levi_itzhak' as const, label: 'קוד לוי יצחק', icon: Calculator },
        { id: 'transport_ministry' as const, label: 'קוד משרד התחבורה', icon: QrCode },
        { id: 'manual' as const, label: 'בחירה מרשימה', icon: ClipboardList },
    ];

    const handleSearch = () => {
        if (!inputValue && method !== 'manual') {
            toast.error('נא להזין ערך לחיפוש');
            return;
        }

        setIsSearching(true);
        // Simulate API call
        setTimeout(() => {
            const mockVehicle: Partial<Vehicle> = {
                brand: 'טויוטה',
                model: 'קורולה',
                variant: 'GLI 1.6',
                year: 2022,
                engineSize: '1598',
                gearType: 'אוטומטי',
                plate: method === 'plate' ? inputValue : '12-345-67',
                chassisNum: 'TR765432109876543',
                price: 125000,
                image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=400&auto=format&fit=crop',
                condition: 'used',
                vehicleType: 'פרטי',
                prevOwnership: 'private',
                prevOwnersCount: 0,
                registrationMonth: 5,
                mileage: 15000,
                identificationMethod: method
            };
            setVehicleDraft(mockVehicle);
            setStep('details');
            setIsSearching(false);
        }, 1200);
    };

    const handleAdd = () => {
        if (vehicleDraft) {
            addCustomVehicle(vehicleDraft);
            setOpen(false);
            reset();
            toast.success(saveToDatabase ? 'הרכב נוסף ונשמר במאגר המערכת' : 'הרכב נוסף לבדיקה הנוכחית');
        }
    };

    const reset = () => {
        setStep('identify');
        setInputValue('');
        setVehicleDraft(null);
    };

    return (
        <Dialog open={open} onOpenChange={(val) => { setOpen(val); if (!val) reset(); }}>
            <DialogTrigger asChild>
                {children}
            </DialogTrigger>
            <DialogContent className="max-w-2xl p-0 overflow-hidden border-none shadow-2xl bg-slate-50">
                <DialogHeader className="p-6 bg-white border-b border-slate-100">
                    <DialogTitle className="text-xl font-black text-slate-800 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                            <Car size={20} />
                        </div>
                        {step === 'identify' ? 'זיהוי רכב לבדיקה' : 'פרטי רכב ותנאי שוק'}
                    </DialogTitle>
                    <DialogDescription className="sr-only">
                        תהליך הוספת רכב למערכת לצורך בדיקת זכאות להלוואה.
                    </DialogDescription>
                </DialogHeader>

                <div className="p-6 max-h-[70vh] overflow-y-auto">
                    {step === 'identify' ? (
                        <div className="space-y-6">
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                {methods.map((m) => (
                                    <button
                                        key={m.id}
                                        onClick={() => setMethod(m.id)}
                                        className={cn(
                                            "flex flex-col items-center gap-3 p-4 rounded-2xl border-2 transition-all group",
                                            method === m.id 
                                                ? "bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-100" 
                                                : "bg-white border-slate-200 text-slate-500 hover:border-slate-300 hover:bg-slate-50"
                                        )}
                                    >
                                        <m.icon size={24} className={cn(
                                            "transition-transform",
                                            method === m.id ? "scale-110" : "group-hover:scale-105"
                                        )} />
                                        <span className="text-[11px] font-black text-center leading-tight">{m.label}</span>
                                    </button>
                                ))}
                            </div>

                            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                                <label className="text-xs font-black text-slate-500 uppercase tracking-widest block">
                                    {methods.find(m => m.id === method)?.label}
                                </label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        value={inputValue}
                                        onChange={(e) => setInputValue(e.target.value)}
                                        placeholder={method === 'plate' ? 'למשל: 12-345-67' : 'הזן ערך לזיהוי...'}
                                        className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl px-4 py-3 text-lg font-black text-slate-800 focus:outline-none focus:border-blue-500 transition-colors"
                                    />
                                    <div className="absolute left-3 top-1/2 -translate-y-1/2">
                                        {isSearching ? (
                                            <div className="animate-spin text-blue-500"><Search size={20} /></div>
                                        ) : (
                                            <Search size={20} className="text-slate-300" />
                                        )}
                                    </div>
                                </div>
                                <p className="text-[10px] text-slate-400 font-medium italic">
                                    * זיהוי הרכב יבצע שליפה אוטומטית של נתוני משרד התחבורה ומחירון לוי יצחק
                                </p>
                            </div>

                            <button
                                onClick={handleSearch}
                                disabled={isSearching || (!inputValue && method !== 'manual')}
                                className="w-full py-4 bg-slate-900 text-white rounded-xl font-black text-lg shadow-xl shadow-slate-200 hover:bg-slate-800 transition-all disabled:opacity-50 flex items-center justify-center gap-3"
                            >
                                {isSearching ? 'מזהה רכב...' : 'המשך לפרטי רכב'}
                                <ChevronRight size={20} className="rotate-180" />
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            {/* Auto-Fetched Fields (Read Only) */}
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                {[
                                    { label: 'יצרן', value: vehicleDraft?.brand },
                                    { label: 'דגם', value: vehicleDraft?.model },
                                    { label: 'רמת גימור', value: vehicleDraft?.variant },
                                    { label: 'שנת ייצור', value: vehicleDraft?.year },
                                    { label: 'נפח מנוע', value: vehicleDraft?.engineSize },
                                    { label: 'סוג גיר', value: vehicleDraft?.gearType },
                                    { label: 'מספר רישוי', value: vehicleDraft?.plate },
                                    { label: 'מספר שילדה', value: vehicleDraft?.chassisNum },
                                ].map((field, i) => (
                                    <div key={i} className="bg-white p-3 rounded-xl border border-slate-100">
                                        <div className="text-[9px] font-black text-slate-400 uppercase tracking-tighter mb-1">{field.label}</div>
                                        <div className="text-sm font-black text-slate-800 truncate">{field.value}</div>
                                    </div>
                                ))}
                            </div>

                            {/* Price (Read Only - Calculated) */}
                            <div className="bg-blue-600 rounded-2xl p-6 text-white shadow-lg shadow-blue-100 flex items-center justify-between">
                                <div>
                                    <div className="text-xs font-bold opacity-80 mb-1 flex items-center gap-2">
                                        <Calculator size={14} /> מחירון לוי יצחק (משוקלל)
                                    </div>
                                    <div className="text-3xl font-black">₪{vehicleDraft?.price?.toLocaleString()}</div>
                                </div>
                                <div className="flex items-center gap-3">
                                    {vehicleDraft?.brand && <CarBrandLogo brand={vehicleDraft.brand} size="lg" className="!rounded-xl !w-12 !h-12 !text-[14px] ring-2 ring-white/30" />}
                                    <div className="bg-white/20 p-3 rounded-xl backdrop-blur-md">
                                        <Check size={24} strokeWidth={3} />
                                    </div>
                                </div>
                            </div>

                            {/* Manual Inputs / Selection */}
                            <div className="space-y-4 bg-white p-6 rounded-2xl border border-slate-200">
                                <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
                                    <Info size={14} className="text-blue-500" /> השלמת פרטי מצב רכב
                                </h4>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-black text-slate-500 uppercase">מצב הרכב</label>
                                        <select 
                                            value={vehicleDraft?.condition}
                                            onChange={(e) => setVehicleDraft(prev => ({ ...prev!, condition: e.target.value as any }))}
                                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-bold focus:outline-none focus:border-blue-500"
                                        >
                                            <option value="used">משומש</option>
                                            <option value="new">חדש</option>
                                            <option value="new_no_plate">חדש ללא מספר רישוי</option>
                                        </select>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-black text-slate-500 uppercase">בעלות קודמת</label>
                                        <select 
                                            value={vehicleDraft?.prevOwnership}
                                            onChange={(e) => setVehicleDraft(prev => ({ ...prev!, prevOwnership: e.target.value }))}
                                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-bold focus:outline-none focus:border-blue-500"
                                        >
                                            <option value="private">פרטית</option>
                                            <option value="company">חברה</option>
                                            <option value="rental">השכרה / חברה</option>
                                            <option value="leasing">ליסינג</option>
                                        </select>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-black text-slate-500 uppercase flex items-center gap-1.5">
                                            <Calendar size={10} /> חודש עליה לכביש
                                        </label>
                                        <input 
                                            type="number"
                                            min="1" max="12"
                                            value={vehicleDraft?.registrationMonth}
                                            onChange={(e) => setVehicleDraft(prev => ({ ...prev!, registrationMonth: parseInt(e.target.value) }))}
                                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-bold focus:outline-none focus:border-blue-500"
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-black text-slate-500 uppercase flex items-center gap-1.5">
                                            <Gauge size={10} /> קילומטראז׳
                                        </label>
                                        <input 
                                            type="number"
                                            value={vehicleDraft?.mileage}
                                            onChange={(e) => setVehicleDraft(prev => ({ ...prev!, mileage: parseInt(e.target.value) }))}
                                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-bold focus:outline-none focus:border-blue-500"
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-black text-slate-500 uppercase flex items-center gap-1.5">
                                            <UserCircle size={10} /> מספר בעלים קודמים
                                        </label>
                                        <input 
                                            type="number"
                                            min="0"
                                            value={vehicleDraft?.prevOwnersCount}
                                            onChange={(e) => setVehicleDraft(prev => ({ ...prev!, prevOwnersCount: parseInt(e.target.value) }))}
                                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-bold focus:outline-none focus:border-blue-500"
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] font-black text-slate-500 uppercase">סוג כלי רכב</label>
                                        <input 
                                            type="text"
                                            readOnly
                                            value="פרטי"
                                            className="w-full bg-slate-100 border border-slate-200 rounded-lg px-3 py-2 text-xs font-bold text-slate-400"
                                        />
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-slate-100 mt-2">
                                    <label className="flex items-center gap-3 cursor-pointer group">
                                        <div className={cn(
                                            "w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all",
                                            saveToDatabase ? "bg-blue-600 border-blue-600 shadow-sm shadow-blue-100" : "bg-white border-slate-200 group-hover:border-slate-300"
                                        )}>
                                            <input 
                                                type="checkbox" 
                                                checked={saveToDatabase}
                                                onChange={(e) => setSaveToDatabase(e.target.checked)}
                                                className="sr-only"
                                            />
                                            {saveToDatabase && <Check size={14} className="text-white" strokeWidth={4} />}
                                        </div>
                                        <div className="flex-1">
                                            <div className="text-[11px] font-black text-slate-700">שמור רכב זה במאגר המערכת</div>
                                            <div className="text-[9px] text-slate-400 font-medium leading-none mt-0.5">הרכב יהיה זמין לחיפוש מהיר בבדיקות עתידיות</div>
                                        </div>
                                    </label>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                <DialogFooter className="p-6 bg-white border-t border-slate-100 flex-row gap-3">
                    {step === 'details' && (
                        <button
                            onClick={() => setStep('identify')}
                            className="flex-1 py-3 border-2 border-slate-200 text-slate-600 rounded-xl font-black text-sm hover:bg-slate-50 transition-all"
                        >
                            חזור לזיהוי
                        </button>
                    )}
                    <button
                        onClick={step === 'identify' ? handleSearch : handleAdd}
                        disabled={isSearching}
                        className={cn(
                            "flex-[2] py-3 rounded-xl font-black text-sm shadow-lg transition-all flex items-center justify-center gap-2",
                            step === 'identify' ? "bg-slate-900 text-white" : "bg-blue-600 text-white shadow-blue-100 hover:bg-blue-700"
                        )}
                    >
                        {step === 'identify' ? (
                            <>
                                {isSearching ? 'מזהה...' : 'זיהוי רכב'}
                                <Search size={16} />
                            </>
                        ) : (
                            <>
                                הוסף רכב לבדיקה
                                <Check size={16} strokeWidth={3} />
                            </>
                        )}
                    </button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};
