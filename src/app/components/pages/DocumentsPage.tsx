import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search, X, FileText, Upload, Download, Eye, Trash2,
  Filter, Clock, CheckCircle2, AlertTriangle, File,
  Image, FileSpreadsheet, MoreHorizontal, ChevronDown,
  ArrowUpDown, Layers, Car, User
} from 'lucide-react';

// ── Types ──
type DocCategory = 'id' | 'vehicle' | 'income' | 'insurance' | 'contract' | 'other';
type DocStatus = 'valid' | 'expired' | 'pending' | 'missing';

interface Document {
  id: string;
  name: string;
  category: DocCategory;
  status: DocStatus;
  customerName: string;
  customerId: string;
  loanId?: string;
  uploadDate: string;
  expiryDate?: string;
  fileType: string;
  fileSize: string;
}

// ── Mock Data ──
const MOCK_DOCUMENTS: Document[] = [
  { id: 'd1', name: 'תעודת זהות — ישראל ישראלי', category: 'id', status: 'valid', customerName: 'ישראל ישראלי', customerId: '012345678', loanId: 'loan-001', uploadDate: '2026-02-15', fileType: 'pdf', fileSize: '1.2 MB' },
  { id: 'd2', name: 'רישיון רכב — 78-234-56', category: 'vehicle', status: 'valid', customerName: 'ישראל ישראלי', customerId: '012345678', loanId: 'loan-001', uploadDate: '2026-02-15', fileType: 'pdf', fileSize: '0.8 MB' },
  { id: 'd3', name: 'תלוש משכורת — ינואר 2026', category: 'income', status: 'valid', customerName: 'ישראל ישראלי', customerId: '012345678', loanId: 'loan-001', uploadDate: '2026-02-10', fileType: 'pdf', fileSize: '0.5 MB' },
  { id: 'd4', name: 'תלוש משכורת — דצמבר 2025', category: 'income', status: 'valid', customerName: 'ישראל ישראלי', customerId: '012345678', loanId: 'loan-001', uploadDate: '2026-01-12', fileType: 'pdf', fileSize: '0.5 MB' },
  { id: 'd5', name: 'פוליסת ביטוח מקיף', category: 'insurance', status: 'expired', customerName: 'ישראל ישראלי', customerId: '012345678', loanId: 'loan-001', uploadDate: '2025-06-01', expiryDate: '2026-01-01', fileType: 'pdf', fileSize: '2.1 MB' },
  { id: 'd6', name: 'תעודת זהות — דנה כהן', category: 'id', status: 'valid', customerName: 'דנה כהן', customerId: '023456789', loanId: 'loan-002', uploadDate: '2026-01-20', fileType: 'jpg', fileSize: '3.4 MB' },
  { id: 'd7', name: 'רישיון רכב — 12-456-78', category: 'vehicle', status: 'valid', customerName: 'דנה כהן', customerId: '023456789', loanId: 'loan-002', uploadDate: '2026-01-20', fileType: 'pdf', fileSize: '0.7 MB' },
  { id: 'd8', name: 'אישור העסקה', category: 'income', status: 'pending', customerName: 'דנה כהן', customerId: '023456789', loanId: 'loan-002', uploadDate: '2026-01-22', fileType: 'pdf', fileSize: '0.3 MB' },
  { id: 'd9', name: 'תעודת זהות — יוסי לוי', category: 'id', status: 'valid', customerName: 'יוסי לוי', customerId: '034567890', loanId: 'loan-003', uploadDate: '2026-02-28', fileType: 'pdf', fileSize: '1.1 MB' },
  { id: 'd10', name: 'דו״ח שמאי', category: 'vehicle', status: 'valid', customerName: 'יוסי לוי', customerId: '034567890', loanId: 'loan-003', uploadDate: '2026-02-28', fileType: 'pdf', fileSize: '4.2 MB' },
  { id: 'd11', name: 'תלוש משכורת — פברואר 2026', category: 'income', status: 'pending', customerName: 'יוסי לוי', customerId: '034567890', uploadDate: '2026-03-02', fileType: 'pdf', fileSize: '0.6 MB' },
  { id: 'd12', name: 'חוזה עבודה', category: 'contract', status: 'valid', customerName: 'רותם אברהם', customerId: '045678901', uploadDate: '2025-11-15', fileType: 'pdf', fileSize: '1.8 MB' },
  { id: 'd13', name: 'דפי חשבון בנק', category: 'income', status: 'missing', customerName: 'מיכל שרון', customerId: '056789012', uploadDate: '', fileType: '', fileSize: '' },
  { id: 'd14', name: 'פוליסת ביטוח חובה', category: 'insurance', status: 'valid', customerName: 'יוסי לוי', customerId: '034567890', loanId: 'loan-003', uploadDate: '2026-02-28', expiryDate: '2027-03-01', fileType: 'pdf', fileSize: '0.9 MB' },
];

const CATEGORY_CONFIG: Record<DocCategory, { label: string; icon: React.ElementType; bg: string; text: string }> = {
  id: { label: 'זיהוי', icon: User, bg: 'bg-blue-50', text: 'text-blue-600' },
  vehicle: { label: 'רכב', icon: Car, bg: 'bg-#eff6ff', text: 'text-#0f44d9' },
  income: { label: 'הכנסות', icon: FileSpreadsheet, bg: 'bg-purple-50', text: 'text-purple-600' },
  insurance: { label: 'ביטוח', icon: CheckCircle2, bg: 'bg-amber-50', text: 'text-amber-600' },
  contract: { label: 'חוזים', icon: FileText, bg: 'bg-teal-50', text: 'text-teal-600' },
  other: { label: 'אחר', icon: File, bg: 'bg-stone-100', text: 'text-stone-500' },
};

const STATUS_CONFIG: Record<DocStatus, { label: string; bg: string; text: string; dot: string }> = {
  valid: { label: 'תקף', bg: 'bg-#eff6ff', text: 'text-#0f44d9', dot: 'bg-#eff6ff0' },
  expired: { label: 'פג תוקף', bg: 'bg-red-50', text: 'text-red-500', dot: 'bg-red-500' },
  pending: { label: 'ממתין', bg: 'bg-amber-50', text: 'text-amber-600', dot: 'bg-amber-500' },
  missing: { label: 'חסר', bg: 'bg-stone-100', text: 'text-stone-500', dot: 'bg-stone-400' },
};

type TabFilter = 'all' | DocCategory;

const TABS: { id: TabFilter; label: string }[] = [
  { id: 'all', label: 'הכל' },
  { id: 'id', label: 'זיהוי' },
  { id: 'vehicle', label: 'רכב' },
  { id: 'income', label: 'הכנסות' },
  { id: 'insurance', label: 'ביטוח' },
  { id: 'contract', label: 'חוזים' },
];

export const DocumentsPage = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState<TabFilter>('all');
  const [sortBy, setSortBy] = useState<'date' | 'name' | 'customer'>('date');

  const filtered = useMemo(() => {
    let docs = [...MOCK_DOCUMENTS];
    if (tab !== 'all') docs = docs.filter(d => d.category === tab);
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      docs = docs.filter(d =>
        d.name.includes(q) || d.customerName.includes(q) || d.customerId.includes(q)
      );
    }
    docs.sort((a, b) => {
      if (sortBy === 'date') return (b.uploadDate || '').localeCompare(a.uploadDate || '');
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return a.customerName.localeCompare(b.customerName);
    });
    return docs;
  }, [tab, search, sortBy]);

  const stats = useMemo(() => ({
    total: MOCK_DOCUMENTS.length,
    valid: MOCK_DOCUMENTS.filter(d => d.status === 'valid').length,
    expired: MOCK_DOCUMENTS.filter(d => d.status === 'expired').length,
    pending: MOCK_DOCUMENTS.filter(d => d.status === 'pending').length,
    missing: MOCK_DOCUMENTS.filter(d => d.status === 'missing').length,
  }), []);

  return (
    <div className="p-6 md:p-8 max-w-[1200px] mx-auto" dir="rtl">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-[24px] font-semibold text-[#1d1d1f] tracking-tight">מסמכים</h1>
          <p className="text-[14px] text-[#86868b] mt-0.5">ניהול מסמכים, קבצים וצרופות של לקוחות ובקשות</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-[#2457F5] text-white rounded-xl text-[13px] font-semibold hover:bg-[#028a4c] transition-colors shadow-sm">
          <Upload size={15} />
          העלאת מסמך
        </button>
      </div>

      {/* Stats strip */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
        {[
          { label: 'סה״כ', value: stats.total, color: 'text-[#1d1d1f]' },
          { label: 'תקפים', value: stats.valid, color: 'text-#0f44d9' },
          { label: 'ממתינים', value: stats.pending, color: 'text-amber-600' },
          { label: 'פגי תוקף', value: stats.expired, color: 'text-red-500' },
          { label: 'חסרים', value: stats.missing, color: 'text-stone-500' },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-xl border border-[#e5e5ea]/60 p-3.5 text-center">
            <div className={cn("text-[20px] font-semibold", s.color)}>{s.value}</div>
            <div className="text-[11px] text-[#86868b] mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Search + Tabs + Sort */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-5">
        <div className="relative flex-1 max-w-[320px]">
          <Search size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#c7c7cc]" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="חיפוש לפי שם מסמך, לקוח או ת.ז..."
            className="w-full pr-9 pl-3 h-[38px] bg-white border border-[#e5e5ea] rounded-xl text-[13px] text-[#1d1d1f] placeholder:text-[#c7c7cc] focus:outline-none focus:border-[#2457F5]/40 focus:ring-2 focus:ring-[#2457F5]/10 transition-all"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#c7c7cc] hover:text-[#1d1d1f]">
              <X size={13} />
            </button>
          )}
        </div>
        <div className="flex items-center gap-1 bg-white rounded-xl p-1">
          {TABS.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-[11px] font-medium transition-all",
                tab === t.id ? "bg-white text-[#1d1d1f] shadow-sm" : "text-[#86868b] hover:text-[#1d1d1f]"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1 mr-auto">
          {(['date', 'name', 'customer'] as const).map(s => (
            <button
              key={s}
              onClick={() => setSortBy(s)}
              className={cn(
                "px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-all border",
                sortBy === s ? "bg-white border-[#e5e5ea] text-[#1d1d1f] shadow-sm" : "border-transparent text-[#86868b] hover:text-[#1d1d1f]"
              )}
            >
              {s === 'date' ? 'תאריך' : s === 'name' ? 'שם' : 'לקוח'}
            </button>
          ))}
        </div>
      </div>

      {/* Documents Table */}
      <div className="bg-white rounded-2xl border border-[#e5e5ea]/60 overflow-hidden">
        {/* Table header */}
        <div className="hidden sm:grid grid-cols-[1fr_100px_130px_110px_90px_70px] gap-3 px-5 py-3 border-b border-[#e5e5ea]/40 text-[11px] font-medium text-[#86868b]">
          <span>מסמך</span>
          <span>קטגוריה</span>
          <span>לקוח</span>
          <span>תאריך העלאה</span>
          <span>סטטוס</span>
          <span></span>
        </div>

        {/* Rows */}
        {filtered.length === 0 ? (
          <div className="py-16 text-center text-[#86868b]">
            <FileText size={32} className="mx-auto mb-3 text-[#c7c7cc]" />
            <p className="text-[14px] font-medium text-[#1d1d1f]">לא נמצאו מסמכים</p>
            <p className="text-[12px] mt-0.5">נסו לשנות את מילות החיפוש או הסינון</p>
          </div>
        ) : (
          <div>
            {filtered.map((doc, i) => {
              const cat = CATEGORY_CONFIG[doc.category];
              const st = STATUS_CONFIG[doc.status];
              const CatIcon = cat.icon;
              return (
                <motion.div
                  key={doc.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.02 }}
                  className={cn(
                    "grid grid-cols-1 sm:grid-cols-[1fr_100px_130px_110px_90px_70px] gap-2 sm:gap-3 px-5 py-3.5 border-b border-[#e5e5ea]/30 hover:bg-white/50 transition-colors items-center cursor-pointer"
                  )}
                >
                  {/* Name */}
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={cn("w-9 h-9 rounded-lg flex items-center justify-center shrink-0", cat.bg)}>
                      <CatIcon size={16} className={cat.text} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[13px] font-medium text-[#1d1d1f] truncate">{doc.name}</div>
                      {doc.fileSize && <div className="text-[10px] text-[#c7c7cc]">{doc.fileType.toUpperCase()} &middot; {doc.fileSize}</div>}
                    </div>
                  </div>
                  {/* Category */}
                  <span className={cn("text-[11px] font-medium px-2 py-0.5 rounded-md w-fit", cat.bg, cat.text)}>
                    {cat.label}
                  </span>
                  {/* Customer */}
                  <div className="text-[12px] text-[#1d1d1f]">
                    {doc.customerName}
                    <div className="text-[10px] text-[#c7c7cc] font-mono" dir="ltr">{doc.customerId}</div>
                  </div>
                  {/* Date */}
                  <span className="text-[12px] text-[#86868b]" dir="ltr">
                    {doc.uploadDate || '—'}
                  </span>
                  {/* Status */}
                  <span className={cn("inline-flex items-center gap-1.5 text-[11px] font-medium px-2 py-0.5 rounded-full w-fit", st.bg, st.text)}>
                    <span className={cn("w-1.5 h-1.5 rounded-full", st.dot)} />
                    {st.label}
                  </span>
                  {/* Actions */}
                  <div className="flex items-center gap-1 justify-end">
                    {doc.status !== 'missing' && (
                      <>
                        <button className="w-7 h-7 rounded-lg hover:bg-[#e5e5ea]/50 flex items-center justify-center text-[#86868b] hover:text-[#1d1d1f] transition-colors" title="הצג">
                          <Eye size={14} />
                        </button>
                        <button className="w-7 h-7 rounded-lg hover:bg-[#e5e5ea]/50 flex items-center justify-center text-[#86868b] hover:text-[#1d1d1f] transition-colors" title="הורד">
                          <Download size={14} />
                        </button>
                      </>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-4 text-[12px] text-[#86868b]">
        <span>{filtered.length} מסמכים</span>
        <span>מוצגים כל המסמכים</span>
      </div>
    </div>
  );
};
