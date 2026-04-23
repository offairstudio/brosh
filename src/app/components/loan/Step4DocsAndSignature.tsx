import React, { useState } from 'react';
import { useLoan, DocumentType } from '@/app/context/LoanContext';
import { cn } from '@/lib/utils';
import {
    Check, FileText, Briefcase, Car, ArrowRight,
    CheckCircle2, User, ExternalLink, ShieldCheck, PenTool,
    DollarSign, FileSpreadsheet, MessageCircle
} from 'lucide-react';
import { motion } from 'motion/react';

// --- Shared sub-components (duplicated for standalone file) ---
const SummarySection = ({ title, icon: Icon, children }: { title: string, icon: any, children: React.ReactNode }) => (
    <div className="bg-white border border-[#d2d2d7]/30 rounded-2xl overflow-hidden shadow-sm">
        <div className="p-5 border-b border-[#f5f5f7] flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#f5f5f7] text-[#2457F5] flex items-center justify-center">
                <Icon size={16} />
            </div>
            <h3 className="font-semibold text-[#1d1d1f]">{title}</h3>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {children}
        </div>
    </div>
);

const SummaryField = ({ label, value }: { label: string, value: any }) => (
    <div className="space-y-1">
        <div className="text-[11px] font-medium text-[#86868b] uppercase tracking-wide">{label}</div>
        <div className="text-[15px] font-semibold text-[#1d1d1f]">{value || '—'}</div>
    </div>
);

const SignaturePad = ({ onSave }: { onSave: (data: string) => void }) => {
    const canvasRef = React.useRef<HTMLCanvasElement>(null);
    const [isDrawing, setIsDrawing] = useState(false);

    React.useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.strokeStyle = '#1d1d1f';
        ctx.lineWidth = 2.5;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
    }, []);

    const getCoords = (e: React.MouseEvent | React.TouchEvent, canvas: HTMLCanvasElement) => {
        const rect = canvas.getBoundingClientRect();
        const x = ('touches' in e) ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
        const y = ('touches' in e) ? e.touches[0].clientY - rect.top : e.clientY - rect.top;
        return { x, y };
    };

    const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
        setIsDrawing(true);
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const { x, y } = getCoords(e, canvas);
        ctx.beginPath();
        ctx.moveTo(x, y);
    };

    const draw = (e: React.MouseEvent | React.TouchEvent) => {
        if (!isDrawing) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const { x, y } = getCoords(e, canvas);
        ctx.lineTo(x, y);
        ctx.stroke();
    };

    const stopDrawing = () => setIsDrawing(false);
    const clear = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        canvas.getContext('2d')?.clearRect(0, 0, canvas.width, canvas.height);
    };

    return (
        <div className="space-y-4">
            <div className="border border-[#d2d2d7] rounded-2xl bg-white relative h-48 cursor-crosshair overflow-hidden">
                <canvas ref={canvasRef} width={500} height={192}
                    onMouseDown={startDrawing} onMouseMove={draw} onMouseUp={stopDrawing} onMouseLeave={stopDrawing}
                    onTouchStart={startDrawing} onTouchMove={draw} onTouchEnd={stopDrawing}
                    className="w-full h-full touch-none" />
                <div className="absolute top-4 right-4 text-[11px] font-semibold text-[#86868b] uppercase tracking-wide pointer-events-none">חתימה</div>
                <button onClick={clear} className="absolute bottom-4 right-4 p-2 bg-[#f5f5f7] rounded-lg text-[#86868b] hover:bg-[#e5e5ea] transition-colors">
                    <Check size={16} />
                </button>
            </div>
            <button onClick={() => onSave(canvasRef.current?.toDataURL() || '')}
                className="w-full py-3.5 bg-[#2457F5] text-[#002817] rounded-xl font-semibold hover:bg-[#0f44d9] transition-all shadow-lg flex items-center justify-center gap-2">
                <Check size={18} /> אישור חתימה וסיום
            </button>
        </div>
    );
};

// --- Step 4: Documents + Signature ---
export const Step4DocsAndSignature = () => {
    const { currentLoan, simulateDocumentUpload, setActiveStep, addSignature, finalizeApplication } = useLoan();
    const selectedOffer = currentLoan.supplierResults.find(s => s.id === currentLoan.selectedOfferId);

    const requiredDocs = [
        { type: 'id_card' as DocumentType, label: 'תעודת זהות', icon: User, description: 'צילום ברור של ת.ז משני הצדדים', mandatory: true },
        { type: 'vehicle_license' as DocumentType, label: 'רישיון רכב', icon: Car, description: 'צילום רישיון הרכב', mandatory: true },
        { type: 'payslip' as DocumentType, label: 'תלושי שכר', icon: Briefcase, description: '3 תלושים אחרונים', mandatory: true },
        { type: 'bank_statement' as DocumentType, label: 'מסמכי בנק', icon: FileSpreadsheet, description: 'תדפיס עו"ש 3 חודשים', mandatory: true },
        { type: 'other' as DocumentType, label: 'מסמכים רגולטוריים', icon: ShieldCheck, description: 'טפסי הצהרה ונספחים', mandatory: true },
    ];

    const isDocUploaded = (type: DocumentType) => currentLoan.documents.some(d => d.type === type);

    return (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            {/* Header */}
            <div className="flex items-start gap-3">
                <button onClick={() => setActiveStep(3)} className="mt-1 w-9 h-9 rounded-xl bg-[#f5f5f7] flex items-center justify-center text-[#86868b] hover:text-[#1d1d1f] hover:bg-[#e5e5ea] transition-colors shrink-0">
                    <ArrowRight size={18} />
                </button>
                <div>
                    <h1 className="text-[26px] font-semibold text-[#1d1d1f] tracking-tight mb-1">מסמכים, חתימה וסיכום</h1>
                    <p className="text-[#86868b] text-[15px]">העלאת מסמכים, סיכום פרטים וחתימה לסיום התהליך.</p>
                </div>
            </div>

            {/* ── Card 1: Documents ── */}
            <div className="bg-white border border-[#d2d2d7]/30 rounded-2xl overflow-hidden shadow-sm">
                <div className="p-5 border-b border-[#f5f5f7] flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#f5f5f7] text-[#2457F5] flex items-center justify-center">
                        <FileText size={16} />
                    </div>
                    <h3 className="font-semibold text-[#1d1d1f]">מסמכים נדרשים</h3>
                </div>
                <div className="p-5 space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {requiredDocs.map((doc) => {
                            const uploaded = isDocUploaded(doc.type);
                            return (
                                <div key={doc.type} className={cn("bg-white border rounded-xl p-4 flex items-center gap-4 transition-all",
                                    uploaded ? "border-[#2457F5]/20 bg-[#f0faf5]" : "border-[#e5e5ea] hover:border-[#d2d2d7]"
                                )}>
                                    <div className={cn("w-10 h-10 rounded-full flex items-center justify-center shrink-0",
                                        uploaded ? "bg-[#e6f7ef] text-[#2457F5]" : "bg-[#f0f0f2] text-[#86868b]"
                                    )}>
                                        <doc.icon size={18} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2">
                                            <h3 className="font-medium text-[14px] text-[#1d1d1f]">{doc.label}</h3>
                                            {uploaded && <CheckCircle2 size={13} className="text-[#2457F5]" />}
                                        </div>
                                        <p className="text-[11px] text-[#86868b]">{doc.description}</p>
                                    </div>
                                    {!uploaded ? (
                                        <button onClick={() => simulateDocumentUpload(doc.type, true)}
                                            className="px-3 py-1.5 bg-[#1d1d1f] text-white rounded-lg text-[12px] font-medium hover:bg-black transition-all">
                                            העלאה
                                        </button>
                                    ) : (
                                        <button className="p-1.5 bg-white text-[#86868b] rounded-lg hover:bg-[#e5e5ea] transition-all border border-[#e5e5ea]">
                                            <ExternalLink size={14} />
                                        </button>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    {/* WhatsApp Future Placeholder */}
                    <div className="bg-white border border-[#e5e5ea] rounded-xl p-4 flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-blue-100 text-#0f44d9 flex items-center justify-center shrink-0">
                            <MessageCircle size={18} />
                        </div>
                        <div className="flex-1">
                            <div className="text-[13px] font-medium text-[#1d1d1f]">בוט וואטסאפ לאיסוף מסמכים</div>
                            <div className="text-[11px] text-[#86868b]">כיוון עתידי - שליחת קישור ללקוח להעלאת מסמכים כולל תמיכה בערבית</div>
                        </div>
                        <span className="text-[10px] font-medium text-[#86868b] bg-white px-2 py-1 rounded-md border border-[#e5e5ea]">בקרוב</span>
                    </div>
                </div>
            </div>

            {/* ── Card 2: Summary – Borrower ── */}
            <SummarySection title="פרטי לווה" icon={User}>
                <SummaryField label="שם מלא" value={`${currentLoan.firstName} ${currentLoan.lastName}`} />
                <SummaryField label="תעודת זהות" value={currentLoan.customerId} />
                <SummaryField label="טלפון" value={currentLoan.customerPhone} />
                <SummaryField label="כתובת" value={currentLoan.city ? `${currentLoan.city}, ${currentLoan.street} ${currentLoan.houseNum}` : undefined} />
                <SummaryField label="תעסוקה" value={currentLoan.employmentType} />
                <SummaryField label="הכנסה חודשית" value={currentLoan.monthlyIncome ? `₪${Number(currentLoan.monthlyIncome).toLocaleString()}` : undefined} />
            </SummarySection>

            {/* ── Card 3: Summary – Loan Terms ── */}
            {selectedOffer && (
                <SummarySection title="תנאי הלוואה" icon={DollarSign}>
                    <SummaryField label="גוף מממן" value={selectedOffer.name} />
                    <SummaryField label="סכום הלוואה" value={`₪${currentLoan.amountRequested.toLocaleString()}`} />
                    <SummaryField label="החזר חודשי" value={`₪${selectedOffer.offer?.monthlyPayment.toLocaleString()}`} />
                    <SummaryField label="ריבית שנתית" value={`${selectedOffer.offer?.interestRate}%`} />
                    <SummaryField label="תקופה" value={`${selectedOffer.offer?.months} חודשים`} />
                </SummarySection>
            )}

            {/* ── Card 4: Signature ── */}
            <div className="bg-white border border-[#d2d2d7]/30 rounded-2xl overflow-hidden shadow-sm">
                <div className="p-5 border-b border-[#f5f5f7] flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#1d1d1f] text-white flex items-center justify-center">
                        <PenTool size={16} />
                    </div>
                    <div>
                        <h3 className="font-semibold text-[#1d1d1f]">חתימה ואישור בקשה</h3>
                        <p className="text-[#86868b] text-[12px] mt-0.5">אשרו את ההצהרות וחתму להשלמת התהליך.</p>
                    </div>
                </div>
                <div className="p-5 space-y-5">
                    <div className="space-y-2">
                        {[
                            "אני חותם על חתימת הסמכה ומאשר את נכונות כל הפרטים שהוזנו.",
                            "אני מאשר את תנאי ההלוואה כפי שהוצגו בסיכום זה.",
                            "אני נותן הסכמתי למסירת נתוני אשראי לצורך חיתום."
                        ].map((text, i) => (
                            <div key={i} className="flex items-center gap-3 p-3 bg-white rounded-xl border border-[#e5e5ea]">
                                <input type="checkbox" className="w-4 h-4 accent-[#2457F5] rounded cursor-pointer shrink-0" />
                                <span className="text-[13px] text-[#1d1d1f]">{text}</span>
                            </div>
                        ))}
                    </div>

                    <div className="max-w-md">
                        <SignaturePad onSave={(data) => {
                            addSignature(data, `${currentLoan.firstName} ${currentLoan.lastName}`);
                            finalizeApplication();
                        }} />
                    </div>
                </div>
            </div>
        </motion.div>
    );
};