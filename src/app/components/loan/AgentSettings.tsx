import React, { useState } from 'react';
import { useAgentPreferences, ALL_SUPPLIERS } from '@/app/context/AgentPreferencesContext';
import { cn } from '@/lib/utils';
import { 
    Settings, Eye, EyeOff, Check, Save, GripVertical,
    ChevronUp, ChevronDown, Layers, ListOrdered, AlertCircle, Hand, Calculator, RotateCcw,
    Building2, Radio, Sliders, Filter, Shield, Monitor, Wallet, Calendar, SlidersHorizontal
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { SupplierLogo } from './SupplierLogo';

// ─── iOS-style Toggle ───
const IOSToggle = ({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) => (
    <button
        onClick={() => onChange(!checked)}
        dir="ltr"
        className={cn(
            "w-[42px] h-[25px] rounded-full p-[2px] transition-colors duration-200 shrink-0 cursor-pointer flex items-center",
            checked ? "bg-[#34C759]" : "bg-[#e5e5ea]"
        )}
    >
        <motion.div
            className="w-[21px] h-[21px] rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.15)]"
            animate={{ x: checked ? 17 : 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        />
    </button>
);

// ─── Settings Row (macOS style) ───
const SettingsRow = ({ icon: Icon, iconBg, title, description, trailing, noBorder }: {
    icon: any; iconBg: string; title: string; description: string; trailing: React.ReactNode; noBorder?: boolean;
}) => (
    <div className={cn("flex items-center justify-between px-4 py-3 gap-3", !noBorder && "border-b border-[#e5e5ea]/60 last:border-b-0")}>
        <div className="flex items-center gap-3 min-w-0">
            <div className={cn("w-[28px] h-[28px] rounded-[7px] flex items-center justify-center shrink-0", iconBg)}>
                <Icon size={14} className="text-white" />
            </div>
            <div className="min-w-0">
                <div className="text-[13px] text-[#1d1d1f] font-medium leading-tight">{title}</div>
                <div className="text-[11px] text-[#86868b] leading-tight mt-0.5">{description}</div>
            </div>
        </div>
        {trailing}
    </div>
);

// ─── Section types ───
type SectionId = 'general' | 'broadcast' | 'suppliers' | 'gap_suppliers' | 'financing';

const SECTIONS: { id: SectionId; label: string; icon: any; iconBg: string }[] = [
    { id: 'general', label: 'כללי', icon: Monitor, iconBg: 'bg-[#86868b]' },
    { id: 'broadcast', label: 'שידור', icon: Radio, iconBg: 'bg-[#2457F5]' },
    { id: 'suppliers', label: 'מימון רכב', icon: Building2, iconBg: 'bg-#eff6ff0' },
    { id: 'gap_suppliers', label: 'הלוואת השלמה', icon: Shield, iconBg: 'bg-amber-500' },
    { id: 'financing', label: 'בקשת מימון', icon: Calculator, iconBg: 'bg-violet-500' },
];

export const AgentSettingsPanel = () => {
    const { preferences, updatePreferences, toggleSupplierActive, reorderPriority, toggleGapSupplierActive, reorderGapPriority, savePreferences, isSaved } = useAgentPreferences();
    const [activeSection, setActiveSection] = useState<SectionId>('general');
    const [dragIndex, setDragIndex] = useState<number | null>(null);
    const [dragOverIdx, setDragOverIdx] = useState<number | null>(null);

    const hasActiveSuppliers = preferences.activeSupplierIds.length > 0;
    const isSequential = preferences.broadcastMode === 'sequential';
    const activeCount = preferences.activeSupplierIds.length;

    const orderedSuppliers = preferences.priorityOrder
        .map(id => ALL_SUPPLIERS.find(s => s.id === id)!)
        .filter(Boolean);

    const handleSave = () => {
        if (!hasActiveSuppliers) {
            toast.error('חייב לבחור לפחות חברת מימון אחת פעילה');
            return;
        }
        savePreferences();
        toast.success('ההעדפות נשמרו בהצלחה', { description: 'יחולו על כל בקשה חדשה מעכשיו' });
    };

    // ── Drag handlers ──
    const handleDragStart = (e: React.DragEvent, index: number) => { setDragIndex(index); e.dataTransfer.effectAllowed = 'move'; };
    const handleDragOver = (e: React.DragEvent, index: number) => { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; setDragOverIdx(index); };
    const handleDrop = (e: React.DragEvent, index: number) => { e.preventDefault(); if (dragIndex !== null && dragIndex !== index) reorderPriority(dragIndex, index); setDragIndex(null); setDragOverIdx(null); };
    const handleDragEnd = () => { setDragIndex(null); setDragOverIdx(null); };

    // ═══════════════════════════════════════
    // Section content renderers
    // ═══════════════════════════════════════

    const GeneralSection = () => (
        <div className="space-y-5">
            <SectionHeader title="כללי" description="הגדרות תצוגה ונראות כלליות" />
            <div className="bg-white rounded-xl border border-[#e5e5ea]/80 overflow-hidden">
                <SettingsRow
                    icon={preferences.visibilityMode === 'show_customer' ? Eye : EyeOff}
                    iconBg="bg-#eff6ff0"
                    title="נראות ללקוח"
                    description={preferences.visibilityMode === 'show_customer' ? 'הלקוח רואה פרטי מממנים והצעות' : 'סוכן בלבד — מוסתר מהלקוח'}
                    trailing={
                        <IOSToggle
                            checked={preferences.visibilityMode === 'show_customer'}
                            onChange={(on) => updatePreferences({ visibilityMode: on ? 'show_customer' : 'agent_only' })}
                        />
                    }
                    noBorder
                />
            </div>
            <p className="text-[11px] text-[#86868b] px-1 leading-relaxed">
                כאשר הנראות מופעלת, הלקוח יוכל לראות את שמות חברות המימון, סטטוס שידור ופרטי הצעות. כאשר כבויה — רק הסוכן רואה את המידע.
            </p>
        </div>
    );

    const BroadcastSection = () => (
        <div className="space-y-5">
            <SectionHeader title="שידור" description="אופן שליחת הבקשות לחברות המימון" />
            <div className="bg-white rounded-xl border border-[#e5e5ea]/80 overflow-hidden">
                <SettingsRow
                    icon={isSequential ? ListOrdered : Layers}
                    iconBg="bg-[#2457F5]"
                    title="שידור לפי סדר"
                    description={isSequential ? 'שליחה לגוף אחד בכל פעם לפי סדר עדיפות' : 'שליחה לכל הגופים הנבחרים במקביל'}
                    trailing={
                        <IOSToggle
                            checked={isSequential}
                            onChange={(on) => updatePreferences({ broadcastMode: on ? 'sequential' : 'parallel' })}
                        />
                    }
                />
                <AnimatePresence initial={false}>
                    {isSequential && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                        >
                            <SettingsRow
                                icon={Hand}
                                iconBg="bg-violet-500"
                                title="עצירה אחרי אישור"
                                description={preferences.stopAfterFirstApproval ? 'יעצור אוטומטית אחרי אישור ראשון' : 'ימשיך לשדר לכל הגופים גם אחרי אישור'}
                                trailing={
                                    <IOSToggle
                                        checked={preferences.stopAfterFirstApproval}
                                        onChange={(on) => updatePreferences({ stopAfterFirstApproval: on })}
                                    />
                                }
                                noBorder
                            />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
            <div className="bg-[#f5f5f7] rounded-xl p-3.5">
                <p className="text-[11px] text-[#86868b] leading-relaxed">
                    <span className="font-semibold text-[#1d1d1f]">שידור במקביל</span> — מהיר יותר, כל הגופים מקבלים את הבקשה בו-זמנית.
                </p>
                <p className="text-[11px] text-[#86868b] leading-relaxed mt-1.5">
                    <span className="font-semibold text-[#1d1d1f]">שידור לפי סדר</span> — שליטה מלאה, פנייה לגוף הבא רק אם הקודם לא אישר. ניתן לגרור ולסדר את סדר העדיפות ברשימת חברות המימון.
                </p>
            </div>
        </div>
    );

    const SuppliersSection = () => (
        <div className="space-y-5">
            <SectionHeader
                title="חברות מימון"
                description="בחירת חברות פעילות וסדר עדיפות"
                trailing={
                    <span className="text-[11px] text-[#86868b] font-semibold tabular-nums bg-[#f5f5f7] px-2 py-0.5 rounded-md">
                        {activeCount}/{ALL_SUPPLIERS.length} פעילות
                    </span>
                }
            />

            {!hasActiveSuppliers && (
                <div className="flex items-center gap-2 bg-red-50 border border-red-200/60 rounded-xl p-3">
                    <AlertCircle size={13} className="text-red-500 shrink-0" />
                    <p className="text-[11px] text-red-600 font-medium">חייב לבחור לפחות חברת מימון אחת</p>
                </div>
            )}

            <div className="bg-white rounded-xl border border-[#e5e5ea]/80 overflow-hidden divide-y divide-[#e5e5ea]/40">
                {orderedSuppliers.map((supplier, index) => {
                    const isActive = preferences.activeSupplierIds.includes(supplier.id);
                    const isDragging = dragIndex === index;
                    const isDragOver = dragOverIdx === index && dragIndex !== index;

                    return (
                        <div
                            key={supplier.id}
                            draggable={isSequential}
                            onDragStart={(e) => handleDragStart(e, index)}
                            onDragOver={(e) => handleDragOver(e, index)}
                            onDrop={(e) => handleDrop(e, index)}
                            onDragEnd={handleDragEnd}
                            className={cn(
                                "flex items-center gap-2.5 px-3 py-2.5 transition-all group",
                                isDragging && "opacity-40 scale-[0.98] bg-[#f5f5f7]",
                                isDragOver && "bg-[#e6f7ef]/30",
                                !isDragging && !isDragOver && "hover:bg-[#f5f5f7]/50"
                            )}
                        >
                            {/* Drag handle */}
                            {isSequential ? (
                                <div className="cursor-grab active:cursor-grabbing text-[#c7c7cc] hover:text-[#86868b] transition-colors shrink-0 touch-none">
                                    <GripVertical size={14} />
                                </div>
                            ) : (
                                <div className="w-[14px] shrink-0" />
                            )}

                            {/* Toggle */}
                            <button
                                onClick={(e) => { e.stopPropagation(); toggleSupplierActive(supplier.id); }}
                                className={cn(
                                    "w-[18px] h-[18px] rounded border-[1.5px] flex items-center justify-center shrink-0 transition-all",
                                    isActive ? "bg-[#2457F5] border-[#2457F5]" : "bg-white border-[#d2d2d7] hover:border-[#86868b]"
                                )}
                            >
                                {isActive && <Check size={11} className="text-white" strokeWidth={3} />}
                            </button>

                            {/* Priority badge */}
                            {isSequential && (
                                <div className={cn(
                                    "text-[10px] font-bold w-[20px] h-[20px] rounded-full flex items-center justify-center shrink-0 tabular-nums",
                                    isActive ? "bg-[#2457F5] text-white" : "bg-[#e5e5ea] text-[#c7c7cc]"
                                )}>
                                    {index + 1}
                                </div>
                            )}

                            {/* Logo + Name */}
                            <SupplierLogo supplier={supplier} size="sm" muted={!isActive} />
                            <span className={cn("flex-1 text-[13px] font-medium transition-colors", isActive ? "text-[#1d1d1f]" : "text-[#c7c7cc]")}>
                                {supplier.name}
                            </span>

                            {/* Reorder arrows */}
                            {isSequential && (
                                <div className="flex items-center gap-px opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                                    <button onClick={(e) => { e.stopPropagation(); if (index > 0) reorderPriority(index, index - 1); }}
                                        disabled={index === 0}
                                        className="p-0.5 rounded hover:bg-[#e5e5ea] text-[#86868b] disabled:opacity-20 transition-all"
                                    ><ChevronUp size={13} /></button>
                                    <button onClick={(e) => { e.stopPropagation(); if (index < orderedSuppliers.length - 1) reorderPriority(index, index + 1); }}
                                        disabled={index === orderedSuppliers.length - 1}
                                        className="p-0.5 rounded hover:bg-[#e5e5ea] text-[#86868b] disabled:opacity-20 transition-all"
                                    ><ChevronDown size={13} /></button>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
            {isSequential && (
                <p className="text-[11px] text-[#86868b] px-1 leading-relaxed flex items-center gap-1.5">
                    <GripVertical size={11} className="shrink-0" />
                    ניתן לגרור את החברות לשינוי סדר העדיפות בשידור לפי סדר.
                </p>
            )}
        </div>
    );

    const GapSuppliersSection = () => {
        const gapCount = preferences.gapLoanSupplierIds.length;
        const isGapSequential = preferences.gapLoanBroadcastMode === 'sequential';
        const orderedGapSuppliers = preferences.gapLoanPriorityOrder
            .map(id => ALL_SUPPLIERS.find(s => s.id === id)!)
            .filter(Boolean);

        return (
            <div className="space-y-5">
                <SectionHeader
                    title="חברות הלוואת השלמה"
                    description="חברות ייעודיות להלוואה ללא שיעבוד רכב"
                    trailing={
                        <span className="text-[11px] text-[#86868b] font-semibold tabular-nums bg-amber-50 text-amber-700 px-2 py-0.5 rounded-md">
                            {gapCount}/{ALL_SUPPLIERS.length} פעילות
                        </span>
                    }
                />

                <div className="bg-amber-50 border border-amber-200/60 rounded-xl p-3">
                    <p className="text-[11px] text-amber-700 leading-relaxed flex items-center gap-1.5">
                        <Shield size={11} className="shrink-0" />
                        חברות אלו ישמשו רק לבקשות הלוואת השלמה (ללא שיעבוד). רשימה נפרדת מחברות מימון הרכב.
                    </p>
                </div>

                <div className="bg-white rounded-xl border border-[#e5e5ea]/80 overflow-hidden">
                    <SettingsRow
                        icon={isGapSequential ? ListOrdered : Layers}
                        iconBg="bg-amber-500"
                        title="שידור לפי סדר"
                        description={isGapSequential ? 'שליחה לגוף אחד בכל פעם' : 'שליחה לכולן במקביל'}
                        trailing={
                            <IOSToggle
                                checked={isGapSequential}
                                onChange={(on) => updatePreferences({ gapLoanBroadcastMode: on ? 'sequential' : 'parallel' })}
                            />
                        }
                    />
                    <SettingsRow
                        icon={Hand}
                        iconBg="bg-amber-500"
                        title="עצירה אחרי אישור"
                        description={preferences.gapLoanStopAfterFirst ? 'יעצור אחרי אישור ראשון' : 'ישדר לכולן'}
                        trailing={
                            <IOSToggle
                                checked={preferences.gapLoanStopAfterFirst}
                                onChange={(on) => updatePreferences({ gapLoanStopAfterFirst: on })}
                            />
                        }
                        noBorder
                    />
                </div>

                <div className="bg-white rounded-xl border border-[#e5e5ea]/80 overflow-hidden divide-y divide-[#e5e5ea]/40">
                    {orderedGapSuppliers.map((supplier, index) => {
                        const isActive = preferences.gapLoanSupplierIds.includes(supplier.id);
                        return (
                            <div key={supplier.id} className="flex items-center gap-2.5 px-3 py-2.5 transition-all hover:bg-[#f5f5f7]/50 group">
                                <div className="w-[14px] shrink-0" />
                                <button
                                    onClick={(e) => { e.stopPropagation(); toggleGapSupplierActive(supplier.id); }}
                                    className={cn(
                                        "w-[18px] h-[18px] rounded border-[1.5px] flex items-center justify-center shrink-0 transition-all",
                                        isActive ? "bg-amber-500 border-amber-500" : "bg-white border-[#d2d2d7] hover:border-[#86868b]"
                                    )}
                                >
                                    {isActive && <Check size={11} className="text-white" strokeWidth={3} />}
                                </button>
                                <SupplierLogo supplier={supplier} size="sm" muted={!isActive} />
                                <span className={cn("flex-1 text-[13px] font-medium transition-colors", isActive ? "text-[#1d1d1f]" : "text-[#c7c7cc]")}>
                                    {supplier.name}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>
        );
    };

    const FinancingSection = () => (
        <div className="space-y-5">
            <SectionHeader
                title="בקשת מימון"
                description="מצב כוונה המוצג כברירת מחדל בפתיחת בקשת מימון חדשה"
                trailing={
                    preferences.financingRequestMode !== 'basic' ? (
                        <button onClick={() => updatePreferences({ financingRequestMode: 'basic' })}
                            className="text-[11px] text-[#2457F5] hover:underline flex items-center gap-1 shrink-0">
                            <RotateCcw size={10} />ברירת מחדל
                        </button>
                    ) : null
                }
            />

            <div className="space-y-2">
                {([
                    {
                        key: 'basic' as const,
                        label: 'לפי מקדמה',
                        desc: 'הסוכן מזין מקדמה ותקופה — система מחשבת החזר חודשי.',
                        icon: Wallet,
                        iconBg: 'bg-#eff6ff0',
                    },
                    {
                        key: 'advanced' as const,
                        label: 'לפי החזר חודשי',
                        desc: 'הסוכן מזין החזר חודשי רצוי — система מחשבת מקדמה ותקופה.',
                        icon: Calculator,
                        iconBg: 'bg-[#2457F5]',
                    },
                    {
                        key: 'constraints' as const,
                        label: 'סינון לפי גבולות',
                        desc: 'הגדרת טווחים (מקדמה, החזר, תקופה) — סינון אוטומטי של מסלולים.',
                        icon: Filter,
                        iconBg: 'bg-violet-500',
                    },
                ]).map(m => {
                    const isSelected = preferences.financingRequestMode === m.key;
                    return (
                        <button key={m.key}
                            onClick={() => updatePreferences({ financingRequestMode: m.key })}
                            className={cn(
                                "w-full flex items-start gap-3.5 p-4 rounded-xl border transition-all text-right",
                                isSelected
                                    ? "border-[#2457F5]/30 bg-[#f0faf5] shadow-[0_1px_4px_rgba(2,169,92,0.08)]"
                                    : "border-[#e5e5ea]/80 bg-white hover:border-[#d2d2d7] hover:bg-white"
                            )}>
                            {/* Radio */}
                            <div className={cn(
                                "w-[18px] h-[18px] rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 transition-all",
                                isSelected ? "border-[#2457F5]" : "border-[#d2d2d7]"
                            )}>
                                {isSelected && (
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="w-[9px] h-[9px] rounded-full bg-[#2457F5]"
                                    />
                                )}
                            </div>
                            {/* Icon */}
                            <div className={cn("w-[28px] h-[28px] rounded-[7px] flex items-center justify-center shrink-0", m.iconBg)}>
                                <m.icon size={14} className="text-white" />
                            </div>
                            {/* Text */}
                            <div className="min-w-0 flex-1">
                                <div className={cn("text-[13px] font-medium leading-tight",
                                    isSelected ? "text-[#2457F5]" : "text-[#1d1d1f]"
                                )}>{m.label}</div>
                                <div className="text-[11px] text-[#86868b] leading-relaxed mt-0.5">{m.desc}</div>
                            </div>
                        </button>
                    );
                })}
            </div>

            <div className="bg-[#f5f5f7] rounded-xl p-3.5 space-y-1.5">
                <p className="text-[11px] text-[#86868b] leading-relaxed">
                    <span className="font-semibold text-[#1d1d1f]">טיפ:</span> ניתן לשנות מצב כוונה בכל רגע מתוך הבקשה עצמה. ההגדרה כאן קובעת רק את ברירת המחדל.
                </p>
                <p className="text-[11px] text-[#86868b] leading-relaxed">
                    כל המצבים כוללים גם אפשרויות "לפי תקופה" ו"מתקדם" שנגישות ישירות מתוך המודול.
                </p>
            </div>
        </div>
    );

    // ═══════════════════════════════════════
    // Shared section header
    // ═══════════════════════════════════════
    const SectionHeader = ({ title, description, trailing }: { title: string; description: string; trailing?: React.ReactNode }) => (
        <div className="flex items-start justify-between gap-3">
            <div>
                <h3 className="text-[17px] font-semibold text-[#1d1d1f] tracking-tight">{title}</h3>
                <p className="text-[12px] text-[#86868b] mt-0.5">{description}</p>
            </div>
            {trailing}
        </div>
    );

    // ═══════════════════════════════════════
    // Render
    // ═══════════════════════════════════════
    const renderContent = () => {
        switch (activeSection) {
            case 'general': return <GeneralSection />;
            case 'broadcast': return <BroadcastSection />;
            case 'suppliers': return <SuppliersSection />;
            case 'gap_suppliers': return <GapSuppliersSection />;
            case 'financing': return <FinancingSection />;
        }
    };

    return (
        <div className="bg-[#f5f5f7] rounded-2xl border border-[#d2d2d7]/30 shadow-xl overflow-hidden w-full max-w-[680px]" dir="rtl">
            {/* ── Header ── */}
            <div className="bg-[#1d1d1f] px-5 py-4 text-white flex items-center gap-3">
                <div className="w-[32px] h-[32px] rounded-[8px] bg-[#2c2c2e] flex items-center justify-center shrink-0">
                    <Settings size={17} className="text-[#98989d]" />
                </div>
                <div className="flex-1 min-w-0">
                    <h2 className="text-[16px] font-semibold leading-tight">הגדרות סוכן</h2>
                    <p className="text-[#98989d] text-[11px] mt-0.5">העדפות ברירת מחדל לכל בקשה חדשה</p>
                </div>
            </div>

            {/* ── Body: Sidebar + Content ── */}
            <div className="flex min-h-[420px] max-h-[65vh]">
                {/* Sidebar */}
                <div className="w-[180px] bg-[#f5f5f7] border-l border-[#e5e5ea]/70 py-2 px-2 shrink-0">
                    <div className="space-y-0.5">
                        {SECTIONS.map(section => {
                            const isActive = activeSection === section.id;
                            return (
                                <button
                                    key={section.id}
                                    onClick={() => setActiveSection(section.id)}
                                    className={cn(
                                        "w-full flex items-center gap-2.5 px-2.5 py-[7px] rounded-lg transition-all text-right",
                                        isActive
                                            ? "bg-[#2457F5] text-white shadow-[0_1px_3px_rgba(2,169,92,0.3)]"
                                            : "text-[#1d1d1f] hover:bg-black/[0.04]"
                                    )}
                                >
                                    <div className={cn(
                                        "w-[24px] h-[24px] rounded-[6px] flex items-center justify-center shrink-0 transition-all",
                                        isActive ? "bg-white/20" : section.iconBg
                                    )}>
                                        <section.icon size={13} className={cn(isActive ? "text-white" : "text-white")} />
                                    </div>
                                    <span className={cn("text-[13px] font-medium", isActive && "text-white")}>
                                        {section.label}
                                    </span>

                                    {/* Badge for suppliers */}
                                    {section.id === 'suppliers' && !isActive && (
                                        <span className="mr-auto text-[10px] font-semibold text-[#86868b] bg-[#e5e5ea] w-[20px] h-[20px] rounded-full flex items-center justify-center tabular-nums">
                                            {activeCount}
                                        </span>
                                    )}
                                    {section.id === 'gap_suppliers' && !isActive && (
                                        <span className="mr-auto text-[10px] font-semibold text-amber-700 bg-amber-100 w-[20px] h-[20px] rounded-full flex items-center justify-center tabular-nums">
                                            {preferences.gapLoanSupplierIds.length}
                                        </span>
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto custom-scrollbar bg-white">
                    <div className="p-5">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeSection}
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -6 }}
                                transition={{ duration: 0.15 }}
                            >
                                {renderContent()}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            {/* ── Footer: Save ── */}
            <div className="px-5 py-3 border-t border-[#e5e5ea]/70 bg-[#f5f5f7] flex flex-col items-center gap-2">
                <button
                    onClick={handleSave}
                    disabled={!hasActiveSuppliers}
                    className={cn(
                        "w-full py-2.5 rounded-xl font-semibold text-[13px] flex items-center justify-center gap-2 transition-all",
                        isSaved
                            ? "bg-#eff6ff0 text-white"
                            : "bg-[#2457F5] text-[#002817] hover:bg-[#0f44d9] shadow-lg",
                        !hasActiveSuppliers && "opacity-40 cursor-not-allowed"
                    )}>
                    {isSaved ? (
                        <><Check size={14} /> נשמר</>
                    ) : (
                        <><Save size={14} /> שמור העדפות</>
                    )}
                </button>
                <p className="text-[9px] text-[#86868b] leading-tight text-center">
                    שינויים יחולו על כל בקשה חדשה מעכשיו
                </p>
            </div>
        </div>
    );
};