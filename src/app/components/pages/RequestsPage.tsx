import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router';
import { useDrafts, DraftEntry } from '@/app/context/DraftsContext';
import { useLoan, STEPS } from '@/app/context/LoanContext';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import {
  Plus, Search, X, ChevronDown,
  MoreHorizontal, Eye, Trash2, Pencil,
  Car, Clock, CheckCircle2, AlertTriangle, XCircle,
  Send, Banknote, User, ArrowUpRight,
  Columns3, ArrowUpDown, ArrowUp, ArrowDown,
  Layers, TrendingUp,
} from 'lucide-react';

// ─── Status Config ───
const STATUS_CONFIG: Record<string, { bg: string; text: string; dot: string; label: string; sortOrder: number }> = {
  draft:            { bg: 'bg-[#f5f5f7]',    text: 'text-[#6e6e73]',    dot: 'bg-[#c7c7cc]',   label: 'טיוטה', sortOrder: 1 },
  submitted_first:  { bg: 'bg-[#e6f7ef]',    text: 'text-[#2457F5]',    dot: 'bg-[#2457F5]',   label: 'בבדיקה', sortOrder: 2 },
  approved_initial: { bg: 'bg-[#ecfdf5]',    text: 'text-[#007a55]',    dot: 'bg-[#00bc7d]',   label: 'אושר עקרונית', sortOrder: 3 },
  submitted_final:  { bg: 'bg-purple-50',     text: 'text-purple-700',   dot: 'bg-purple-500',  label: 'בחתימות', sortOrder: 4 },
  signed:           { bg: 'bg-purple-50',     text: 'text-purple-700',   dot: 'bg-purple-500',  label: 'נחתם', sortOrder: 5 },
  funded:           { bg: 'bg-[#ecfdf5]',    text: 'text-[#007a55]',    dot: 'bg-[#00bc7d]',   label: 'מומן', sortOrder: 6 },
  rejected:         { bg: 'bg-[#fef2f2]',    text: 'text-[#e7000b]',    dot: 'bg-[#fb2c36]',   label: 'נדחה', sortOrder: 7 },
};

const StatusBadge = ({ status }: { status: string }) => {
  const c = STATUS_CONFIG[status] || STATUS_CONFIG.draft;
  return (
    <span className={cn('inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap', c.bg, c.text)}>
      <span className={cn('w-1.5 h-1.5 rounded-full shrink-0', c.dot)} />
      {c.label}
    </span>
  );
};

// ─── Step Progress Dots ───
const StepProgress = ({ stepReached }: { stepReached: number }) => (
  <div className="flex items-center gap-1" title={`שלב ${stepReached + 1} מתוך ${STEPS.length}`}>
    {STEPS.map((step, i) => (
      <div key={step.id} className={cn('w-[6px] h-[6px] rounded-full transition-all', i <= stepReached ? 'bg-[#00bc7d]' : 'bg-[#e5e5ea]')} />
    ))}
  </div>
);

// ─── Filter Tabs ───
type TabId = 'all' | 'drafts' | 'active' | 'approved' | 'completed' | 'rejected';

const TABS: { id: TabId; label: string; icon: React.ElementType }[] = [
  { id: 'all', label: 'הכל', icon: Layers },
  { id: 'drafts', label: 'טיוטות', icon: Pencil },
  { id: 'active', label: 'פעילות', icon: Send },
  { id: 'approved', label: 'מאושרות', icon: CheckCircle2 },
  { id: 'completed', label: 'הושלמו', icon: Banknote },
  { id: 'rejected', label: 'נדחו', icon: XCircle },
];

const filterByTab = (entry: DraftEntry, tab: TabId): boolean => {
  const s = entry.loan.status;
  switch (tab) {
    case 'all': return true;
    case 'drafts': return s === 'draft';
    case 'active': return s === 'submitted_first';
    case 'approved': return s === 'approved_initial' || s === 'submitted_final';
    case 'completed': return s === 'funded' || s === 'signed';
    case 'rejected': return s === 'rejected';
    default: return true;
  }
};

// ─── Column Definitions ───
type ColumnId = 'customer' | 'vehicle' | 'amount' | 'approved' | 'monthly' | 'term' | 'suppliers' | 'status' | 'step' | 'updated' | 'created' | 'actions';
type SortKey = 'name' | 'vehicle' | 'amount' | 'approved' | 'monthly' | 'term' | 'status' | 'step' | 'updated' | 'created';
type SortDir = 'asc' | 'desc';

interface ColumnDef {
  id: ColumnId;
  label: string;
  sortKey?: SortKey;
  defaultVisible: boolean;
  minWidth?: string;
}

const ALL_COLUMNS: ColumnDef[] = [
  { id: 'customer',  label: 'לקוח',          sortKey: 'name',     defaultVisible: true,  minWidth: 'min-w-[180px]' },
  { id: 'vehicle',   label: 'רכב',           sortKey: 'vehicle',  defaultVisible: true,  minWidth: 'min-w-[160px]' },
  { id: 'amount',    label: 'סכום מבוקש',    sortKey: 'amount',   defaultVisible: true,  minWidth: 'min-w-[110px]' },
  { id: 'approved',  label: 'אושר',          sortKey: 'approved', defaultVisible: true,  minWidth: 'min-w-[110px]' },
  { id: 'monthly',   label: 'החזר חודשי',    sortKey: 'monthly',  defaultVisible: false, minWidth: 'min-w-[100px]' },
  { id: 'term',      label: 'תקופה',         sortKey: 'term',     defaultVisible: false, minWidth: 'min-w-[80px]' },
  { id: 'suppliers', label: 'מממנים',                              defaultVisible: true,  minWidth: 'min-w-[100px]' },
  { id: 'status',    label: 'סטטוס',         sortKey: 'status',   defaultVisible: true,  minWidth: 'min-w-[120px]' },
  { id: 'step',      label: 'שלב',           sortKey: 'step',     defaultVisible: true,  minWidth: 'min-w-[90px]' },
  { id: 'updated',   label: 'עודכן',         sortKey: 'updated',  defaultVisible: true,  minWidth: 'min-w-[100px]' },
  { id: 'created',   label: 'נוצר',          sortKey: 'created',  defaultVisible: false, minWidth: 'min-w-[100px]' },
  { id: 'actions',   label: '',                                    defaultVisible: true,  minWidth: 'min-w-[44px]' },
];

// ─── Group By ───
type GroupBy = 'none' | 'status' | 'step';

// ─── Dropdown ───
const Dropdown = ({ open, onClose, children, className }: { open: boolean; onClose: () => void; children: React.ReactNode; className?: string }) => (
  <AnimatePresence>
    {open && (
      <>
        <div className="fixed inset-0 z-30" onClick={onClose} />
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -4 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -4 }}
          transition={{ duration: 0.12 }}
          className={cn("absolute z-40 bg-white border border-[#e5e5ea] rounded-xl shadow-lg", className)}
        >
          {children}
        </motion.div>
      </>
    )}
  </AnimatePresence>
);

// ═══════════════════════════════════════
// Main Page
// ═══════════════════════════════════════
export const RequestsPage = () => {
  const navigate = useNavigate();
  const { allRequests, removeDraft } = useDrafts();
  const { resetLoan, loadExistingLoan } = useLoan();

  // State
  const [activeTab, setActiveTab] = useState<TabId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortKey>('updated');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [groupBy, setGroupBy] = useState<GroupBy>('none');
  const [visibleCols, setVisibleCols] = useState<Set<ColumnId>>(
    new Set(ALL_COLUMNS.filter(c => c.defaultVisible).map(c => c.id))
  );
  const [colMenuOpen, setColMenuOpen] = useState(false);
  const [groupMenuOpen, setGroupMenuOpen] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  // Toggle column
  const toggleCol = (id: ColumnId) => {
    setVisibleCols(prev => {
      const next = new Set(prev);
      if (next.has(id)) { if (id !== 'customer' && id !== 'actions') next.delete(id); }
      else next.add(id);
      return next;
    });
  };

  // Toggle sort
  const handleSort = (key: SortKey) => {
    if (sortBy === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortBy(key); setSortDir('desc'); }
  };

  // ── Extract row data from entry ──
  const getRow = (entry: DraftEntry) => {
    const l = entry.loan;
    const v = l.selectedVehicles?.[0];
    const goCount = l.supplierResults.filter(s => s.status === 'go').length;
    const sentCount = l.supplierResults.filter(s => s.status !== 'idle').length;
    return {
      id: l.id,
      name: l.firstName && l.lastName ? `${l.firstName} ${l.lastName}` : 'לקוח חדש',
      idNum: l.customerId || '',
      phone: l.customerPhone || '',
      vehicle: v ? `${v.brand} ${v.model}` : '',
      vehicleYear: v?.year || 0,
      plate: v?.plate || '',
      amount: l.amountRequested || 0,
      approved: l.approvedAmount || 0,
      monthly: l.calculatedMonthlyPayment || 0,
      term: l.loanTermMonths || 0,
      goCount,
      sentCount,
      status: l.status,
      step: entry.stepReached,
      updated: entry.updatedAt,
      created: entry.createdAt,
      hasGap: (l.approvedAmount || 0) > 0 && (l.approvedAmount || 0) < l.amountRequested,
      gapLoanStatus: l.gapLoanStatus || 'none',
      isDraft: l.status === 'draft',
      pendingDocs: l.missingFields?.length || 0,
      entry,
    };
  };

  // ── Filter + Sort ──
  const filtered = useMemo(() => {
    let result = allRequests.filter(e => filterByTab(e, activeTab));

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      result = result.filter(e => {
        const l = e.loan;
        return (
          l.firstName?.toLowerCase().includes(q) ||
          l.lastName?.toLowerCase().includes(q) ||
          l.customerId?.includes(q) ||
          l.customerPhone?.includes(q) ||
          l.selectedVehicles?.[0]?.brand?.toLowerCase().includes(q) ||
          l.selectedVehicles?.[0]?.model?.toLowerCase().includes(q) ||
          l.selectedVehicles?.[0]?.plate?.includes(q) ||
          l.id?.includes(q)
        );
      });
    }

    const rows = result.map(getRow);

    rows.sort((a, b) => {
      let cmp = 0;
      switch (sortBy) {
        case 'name': cmp = (a.name).localeCompare(b.name, 'he'); break;
        case 'vehicle': cmp = (a.vehicle).localeCompare(b.vehicle, 'he'); break;
        case 'amount': cmp = a.amount - b.amount; break;
        case 'approved': cmp = a.approved - b.approved; break;
        case 'monthly': cmp = a.monthly - b.monthly; break;
        case 'term': cmp = a.term - b.term; break;
        case 'status': cmp = (STATUS_CONFIG[a.status]?.sortOrder || 0) - (STATUS_CONFIG[b.status]?.sortOrder || 0); break;
        case 'step': cmp = a.step - b.step; break;
        case 'updated': cmp = a.updated.getTime() - b.updated.getTime(); break;
        case 'created': cmp = a.created.getTime() - b.created.getTime(); break;
      }
      return sortDir === 'desc' ? -cmp : cmp;
    });

    return rows;
  }, [allRequests, activeTab, searchQuery, sortBy, sortDir]);

  // ── Group ──
  const groups = useMemo(() => {
    if (groupBy === 'none') return [{ key: '__all__', label: '', rows: filtered }];

    const map = new Map<string, typeof filtered>();
    filtered.forEach(row => {
      let key = '';
      if (groupBy === 'status') key = row.status;
      else if (groupBy === 'step') key = String(row.step);
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(row);
    });

    return Array.from(map.entries()).map(([key, rows]) => ({
      key,
      label: groupBy === 'status'
        ? (STATUS_CONFIG[key]?.label || key)
        : `שלב ${Number(key) + 1} — ${STEPS[Number(key)]?.label || ''}`,
      rows,
    }));
  }, [filtered, groupBy]);

  // Tab counts
  const tabCounts = useMemo(() => {
    const counts: Record<TabId, number> = { all: 0, drafts: 0, active: 0, approved: 0, completed: 0, rejected: 0 };
    allRequests.forEach(e => {
      counts.all++;
      TABS.forEach(t => { if (t.id !== 'all' && filterByTab(e, t.id)) counts[t.id]++; });
    });
    return counts;
  }, [allRequests]);

  // Stats
  const totalAmount = allRequests.reduce((s, e) => s + (e.loan.amountRequested || 0), 0);
  const totalApproved = allRequests.reduce((s, e) => s + (e.loan.approvedAmount || 0), 0);
  const activeCount = allRequests.filter(e => !['funded', 'rejected', 'draft'].includes(e.loan.status)).length;

  // Handlers
  const handleNewRequest = () => { resetLoan(); navigate('/loans/new'); };
  const handleView = (row: ReturnType<typeof getRow>) => {
    if (row.isDraft) { loadExistingLoan(row.entry.loan); navigate('/loans/new'); }
    else navigate(`/loans/${row.id}`);
  };
  const handleContinue = (row: ReturnType<typeof getRow>) => { loadExistingLoan(row.entry.loan); navigate('/loans/new'); };
  const handleDelete = (id: string) => { removeDraft(id); toast.success('הטיוטה נמחקה'); };

  const visibleColumns = ALL_COLUMNS.filter(c => visibleCols.has(c.id));

  // Sort icon
  const SortIcon = ({ colKey }: { colKey?: SortKey }) => {
    if (!colKey) return null;
    if (sortBy !== colKey) return <ArrowUpDown size={10} className="text-[#c7c7cc] opacity-0 group-hover/th:opacity-100 transition-opacity" />;
    return sortDir === 'asc' ? <ArrowUp size={10} className="text-[#2457F5]" /> : <ArrowDown size={10} className="text-[#2457F5]" />;
  };

  // Format date
  const fmtDate = (d: Date) => d.toLocaleDateString('he-IL', { day: '2-digit', month: '2-digit', year: '2-digit' });
  const fmtTime = (d: Date) => d.toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="min-h-full pb-12" dir="rtl">
      {/* ─── Hero Header (Dashboard Style) ─── */}
      <div className="pt-6 pb-2 px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-[24px] font-semibold text-[#1d1d1f] tracking-tight">בקשות מימון</h1>
              <p className="text-[14px] text-[#86868b] mt-0.5">ניהול וצפייה בכל בקשות המימון</p>
            </div>
          </motion.div>

          {/* Stat Cards */}
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
            <div className="bg-white rounded-xl border border-[#e5e5ea]/60 p-3.5 text-center">
              <div className="flex items-center justify-center gap-1.5 text-[#86868b] mb-1"><Layers size={12} /><span className="text-[11px] font-medium">סה״כ בקשות</span></div>
              <span className="text-[20px] font-semibold text-[#1d1d1f]">{allRequests.length}</span>
            </div>
            <div className="bg-white rounded-xl border border-[#e5e5ea]/60 p-3.5 text-center">
              <div className="flex items-center justify-center gap-1.5 text-[#86868b] mb-1"><Clock size={12} /><span className="text-[11px] font-medium">בטיפול</span></div>
              <span className="text-[20px] font-semibold text-amber-600">{activeCount}</span>
            </div>
            <div className="bg-white rounded-xl border border-[#e5e5ea]/60 p-3.5 text-center">
              <div className="flex items-center justify-center gap-1.5 text-[#86868b] mb-1"><TrendingUp size={12} /><span className="text-[11px] font-medium">סכום מבוקש</span></div>
              <span className="text-[20px] font-semibold text-[#1d1d1f]">₪{(totalAmount / 1000).toFixed(0)}K</span>
            </div>
            <div className="bg-white rounded-xl border border-[#e5e5ea]/60 p-3.5 text-center">
              <div className="flex items-center justify-center gap-1.5 text-[#86868b] mb-1"><CheckCircle2 size={12} /><span className="text-[11px] font-medium">אושר</span></div>
              <span className="text-[20px] font-semibold text-#0f44d9">₪{(totalApproved / 1000).toFixed(0)}K</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ─── Main Content ─── */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="bg-white rounded-[16px] border border-[#e5e5ea] shadow-[0_1px_3px_rgba(0,0,0,0.04)] overflow-hidden">

          {/* ── Card Header: Title + Search + New ── */}
          <div className="flex items-center justify-between px-5 pt-5 pb-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#f5f5f7] flex items-center justify-center">
                <Car size={16} className="text-[#002817]" />
              </div>
              <div>
                <h2 className="text-[16px] font-semibold text-[#002817]">כל הבקשות</h2>
                <p className="text-[11px] text-[#86868b]">{filtered.length} מתוך {allRequests.length} בקשות</p>
              </div>
            </div>
            <button onClick={handleNewRequest}
              className="bg-[#2457F5] hover:bg-[#0f44d9] text-[#002817] px-4 py-2 rounded-[14px] flex items-center gap-2 font-medium shadow-[0_1px_3px_rgba(0,0,0,0.1)] transition-all text-[13px]">
              <Plus size={15} /> בקשה חדשה
            </button>
          </div>

          {/* ── Toolbar: Tabs + Search + Controls ── */}
          <div className="px-4 sm:px-5 py-4 flex items-center gap-3 border-b border-[#f0f0f0] flex-wrap">
            {/* Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto shrink-0 no-scrollbar">
              {TABS.map(tab => {
                const isActive = activeTab === tab.id;
                const count = tabCounts[tab.id];
                return (
                  <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      'flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[12px] font-medium transition-all whitespace-nowrap border',
                      isActive
                        ? 'bg-[#024227] text-white border-[#024227] shadow-sm'
                        : 'bg-white text-[#6e6e73] border-[#e5e5ea] hover:border-[#d2d2d7] hover:text-[#1d1d1f]'
                    )}>
                    <tab.icon size={12} />
                    {tab.label}
                    {count > 0 && (
                      <span className={cn('text-[10px] font-semibold tabular-nums', isActive ? 'text-white/60' : 'text-[#c7c7cc]')}>{count}</span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Spacer */}
            <div className="hidden sm:block flex-1" />

            {/* Search */}
            <div className="relative w-full sm:w-[260px] shrink-0 order-last sm:order-none">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-[#86868b]" size={15} />
              <input
                type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                placeholder="חיפוש..."
                className="w-full pr-9 pl-8 py-2 bg-[#f5f5f7] border border-[#e5e5ea] rounded-xl text-[13px] placeholder:text-[#c7c7cc] focus:outline-none focus:border-[#2457F5] focus:ring-2 focus:ring-[#2457F5]/10 transition-all"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#c7c7cc] hover:text-[#86868b]"><X size={14} /></button>
              )}
            </div>

            {/* Group By */}
            <div className="relative shrink-0 hidden sm:block">
              <button onClick={() => setGroupMenuOpen(!groupMenuOpen)}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-2 rounded-xl text-[12px] font-medium border transition-all",
                  groupBy !== 'none'
                    ? "bg-[#e6f7ef] text-[#2457F5] border-[#2457F5]/20"
                    : "bg-white text-[#6e6e73] border-[#e5e5ea] hover:border-[#d2d2d7]"
                )}>
                <Layers size={13} />
                {groupBy === 'none' ? 'קיבוץ' : groupBy === 'status' ? 'לפי סטטוס' : 'לפי שלב'}
                <ChevronDown size={11} />
              </button>
              <Dropdown open={groupMenuOpen} onClose={() => setGroupMenuOpen(false)} className="left-0 top-full mt-1 w-40 py-1.5">
                {[
                  { key: 'none' as GroupBy, label: 'ללא קיבוץ' },
                  { key: 'status' as GroupBy, label: 'לפי סטטוס' },
                  { key: 'step' as GroupBy, label: 'לפי שלב' },
                ].map(opt => (
                  <button key={opt.key} onClick={() => { setGroupBy(opt.key); setGroupMenuOpen(false); }}
                    className={cn(
                      "w-full px-3.5 py-2 text-right text-[12px] hover:bg-[#f5f5f7] transition-colors",
                      groupBy === opt.key ? "text-[#2457F5] font-semibold" : "text-[#1d1d1f]"
                    )}>
                    {opt.label}
                  </button>
                ))}
              </Dropdown>
            </div>

            {/* Column Visibility */}
            <div className="relative shrink-0 hidden sm:block">
              <button onClick={() => setColMenuOpen(!colMenuOpen)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-[12px] font-medium border border-[#e5e5ea] bg-white text-[#6e6e73] hover:border-[#d2d2d7] transition-all">
                <Columns3 size={13} />
                עמודות
                <ChevronDown size={11} />
              </button>
              <Dropdown open={colMenuOpen} onClose={() => setColMenuOpen(false)} className="left-0 top-full mt-1 w-48 py-2 px-2">
                <p className="text-[10px] text-[#86868b] font-medium uppercase tracking-wide px-2 mb-1.5">הצג עמודות</p>
                {ALL_COLUMNS.filter(c => c.id !== 'actions').map(col => (
                  <label key={col.id} className="flex items-center gap-2.5 px-2 py-1.5 rounded-lg hover:bg-[#f5f5f7] cursor-pointer transition-colors">
                    <input type="checkbox" checked={visibleCols.has(col.id)} onChange={() => toggleCol(col.id)}
                      className="w-3.5 h-3.5 accent-[#2457F5] rounded cursor-pointer" />
                    <span className="text-[12px] text-[#1d1d1f]">{col.label}</span>
                  </label>
                ))}
              </Dropdown>
            </div>
          </div>

          {/* ── Table ── */}
          <div className="overflow-x-auto">
            {groups.map(group => (
              <div key={group.key}>
                {/* Group Header */}
                {groupBy !== 'none' && (
                  <div className="bg-white px-5 py-2.5 border-b border-[#f0f0f0] flex items-center gap-2">
                    {groupBy === 'status' && <StatusBadge status={group.key} />}
                    <span className="text-[12px] font-semibold text-[#1d1d1f]">
                      {groupBy === 'step' ? group.label : ''}
                    </span>
                    <span className="text-[11px] text-[#86868b]">({group.rows.length})</span>
                  </div>
                )}

                <table className="w-full text-[13px] text-right">
                  {/* Only show header for first group or non-grouped */}
                  {(groupBy === 'none' || group.key === groups[0].key) && (
                    <thead className="bg-white border-b border-[#f0f0f0] text-[#86868b] text-[11px] uppercase tracking-wide">
                      <tr>
                        {visibleColumns.map(col => (
                          <th key={col.id} className={cn('px-4 py-2.5 font-medium group/th', col.minWidth, col.sortKey && 'cursor-pointer select-none hover:text-[#1d1d1f]')}
                            onClick={() => col.sortKey && handleSort(col.sortKey)}>
                            <div className="flex items-center gap-1">
                              <span>{col.label}</span>
                              <SortIcon colKey={col.sortKey} />
                            </div>
                          </th>
                        ))}
                      </tr>
                    </thead>
                  )}
                  <tbody className="divide-y divide-[#f5f5f7]">
                    {group.rows.map(row => (
                      <tr key={row.id} className="hover:bg-white transition-colors group cursor-pointer" onClick={() => handleView(row)}>
                        {visibleColumns.map(col => {
                          switch (col.id) {
                            case 'customer':
                              return (
                                <td key={col.id} className="px-4 py-3">
                                  <div className="flex items-center gap-2.5">
                                    <div className={cn(
                                      "w-8 h-8 rounded-full flex items-center justify-center text-[12px] font-semibold shrink-0",
                                      row.isDraft
                                        ? "bg-[#f5f5f7] text-[#86868b] border-2 border-dashed border-[#d2d2d7]"
                                        : "bg-gradient-to-br from-[#e5e5ea] to-[#d2d2d7] text-[#6e6e73]"
                                    )}>
                                      {row.name[0] !== 'ל' ? row.name[0] : <User size={14} />}
                                    </div>
                                    <div className="min-w-0">
                                      <div className="font-medium text-[#002817] truncate">{row.name}</div>
                                      <div className="text-[10px] text-[#86868b]">
                                        {row.idNum}{row.phone && ` · ${row.phone}`}
                                      </div>
                                    </div>
                                  </div>
                                </td>
                              );
                            case 'vehicle':
                              return (
                                <td key={col.id} className="px-4 py-3">
                                  {row.vehicle ? (
                                    <div>
                                      <div className="font-medium text-[#002817]">{row.vehicle}</div>
                                      <div className="text-[10px] text-[#86868b]">
                                        {row.vehicleYear > 0 && row.vehicleYear}
                                        {row.plate && ` · ${row.plate}`}
                                      </div>
                                    </div>
                                  ) : (
                                    <span className="text-[#c7c7cc]">—</span>
                                  )}
                                </td>
                              );
                            case 'amount':
                              return (
                                <td key={col.id} className="px-4 py-3">
                                  <div className="font-semibold text-[#002817]">
                                    {row.amount > 0 ? `₪${row.amount.toLocaleString()}` : '—'}
                                  </div>
                                  {row.hasGap && (
                                    <div className="flex items-center gap-1 text-[10px] text-[#e17100] mt-0.5">
                                      <AlertTriangle size={10} />
                                      פער ₪{(row.amount - row.approved).toLocaleString()}
                                    </div>
                                  )}
                                </td>
                              );
                            case 'approved':
                              return (
                                <td key={col.id} className="px-4 py-3">
                                  <span className={cn("font-semibold", row.approved > 0 ? "text-[#007a55]" : "text-[#c7c7cc]")}>
                                    {row.approved > 0 ? `₪${row.approved.toLocaleString()}` : '—'}
                                  </span>
                                </td>
                              );
                            case 'monthly':
                              return (
                                <td key={col.id} className="px-4 py-3 text-[#002817] font-medium">
                                  {row.monthly > 0 ? `₪${row.monthly.toLocaleString()}` : '—'}
                                </td>
                              );
                            case 'term':
                              return (
                                <td key={col.id} className="px-4 py-3 text-[#002817]">
                                  {row.term > 0 ? `${row.term} חו׳` : '—'}
                                </td>
                              );
                            case 'suppliers':
                              return (
                                <td key={col.id} className="px-4 py-3">
                                  {row.sentCount > 0 ? (
                                    <div className="flex items-center gap-1.5">
                                      <div className="flex items-center gap-0.5">
                                        <span className="text-[12px] font-semibold text-[#007a55]">{row.goCount}</span>
                                        <span className="text-[10px] text-[#86868b]">/{row.sentCount}</span>
                                      </div>
                                      <div className="w-[40px] h-1.5 bg-[#e5e5ea] rounded-full overflow-hidden">
                                        <div className="h-full bg-[#00bc7d] rounded-full" style={{ width: `${row.sentCount > 0 ? (row.goCount / row.sentCount) * 100 : 0}%` }} />
                                      </div>
                                    </div>
                                  ) : (
                                    <span className="text-[#c7c7cc] text-[11px]">—</span>
                                  )}
                                </td>
                              );
                            case 'status':
                              return (
                                <td key={col.id} className="px-4 py-3">
                                  <div className="flex items-center gap-1.5">
                                    <StatusBadge status={row.status} />
                                    {row.hasGap && row.gapLoanStatus === 'none' && (
                                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[9px] font-semibold bg-amber-50 text-amber-600 border border-amber-200">
                                        <AlertTriangle size={8} /> פער
                                      </span>
                                    )}
                                    {row.gapLoanStatus === 'dispatched' && (
                                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[9px] font-semibold bg-blue-50 text-blue-600 border border-blue-200">השלמה ⏳</span>
                                    )}
                                    {row.gapLoanStatus === 'approved' && (
                                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[9px] font-semibold bg-[#e6f7ef] text-[#2457F5] border border-[#2457F5]/20">השלמה ✓</span>
                                    )}
                                  </div>
                                </td>
                              );
                            case 'step':
                              return <td key={col.id} className="px-4 py-3"><StepProgress stepReached={row.step} /></td>;
                            case 'updated':
                              return (
                                <td key={col.id} className="px-4 py-3 text-[#86868b] text-[12px]">
                                  <div>{fmtDate(row.updated)}</div>
                                  <div className="text-[10px] text-[#c7c7cc]">{fmtTime(row.updated)}</div>
                                </td>
                              );
                            case 'created':
                              return (
                                <td key={col.id} className="px-4 py-3 text-[#86868b] text-[12px]">
                                  {fmtDate(row.created)}
                                </td>
                              );
                            case 'actions':
                              return (
                                <td key={col.id} className="px-4 py-3 relative">
                                  <button
                                    onClick={e => { e.stopPropagation(); setOpenMenuId(openMenuId === row.id ? null : row.id); }}
                                    className="p-1.5 hover:bg-[#f5f5f7] rounded-lg text-[#c7c7cc] hover:text-[#86868b] opacity-0 group-hover:opacity-100 transition-all">
                                    <MoreHorizontal size={16} />
                                  </button>
                                  <Dropdown open={openMenuId === row.id} onClose={() => setOpenMenuId(null)} className="left-0 top-full mt-1 w-48 py-1.5 text-right">
                                    <button onClick={e => { e.stopPropagation(); setOpenMenuId(null); handleView(row); }}
                                      className="w-full px-4 py-2.5 text-right text-[13px] hover:bg-[#f5f5f7] flex items-center gap-2.5 text-[#002817]">
                                      <Eye size={14} className="text-[#86868b]" /> צפייה בבקשה
                                    </button>
                                    {(row.isDraft || row.status === 'submitted_first') && (
                                      <button onClick={e => { e.stopPropagation(); setOpenMenuId(null); handleContinue(row); }}
                                        className="w-full px-4 py-2.5 text-right text-[13px] hover:bg-[#f5f5f7] flex items-center gap-2.5 text-[#002817]">
                                        <Pencil size={14} className="text-[#2457F5]" /> המשך עריכה
                                      </button>
                                    )}
                                    {row.hasGap && row.gapLoanStatus === 'none' && (
                                      <button onClick={e => { e.stopPropagation(); setOpenMenuId(null); handleView(row); }}
                                        className="w-full px-4 py-2.5 text-right text-[13px] hover:bg-amber-50 flex items-center gap-2.5 text-amber-700">
                                        <ArrowUpRight size={14} className="text-amber-500" /> בקש הלוואת השלמה
                                      </button>
                                    )}
                                    {row.isDraft && (
                                      <button onClick={e => { e.stopPropagation(); setOpenMenuId(null); handleDelete(row.id); }}
                                        className="w-full px-4 py-2.5 text-right text-[13px] hover:bg-[#fef2f2] flex items-center gap-2.5 text-[#e7000b]">
                                        <Trash2 size={14} /> מחק טיוטה
                                      </button>
                                    )}
                                  </Dropdown>
                                </td>
                              );
                            default:
                              return <td key={col.id} />;
                          }
                        })}
                      </tr>
                    ))}
                    {group.rows.length === 0 && (
                      <tr>
                        <td colSpan={visibleColumns.length} className="py-12 text-center">
                          <Search size={28} className="mx-auto text-[#d2d2d7] mb-3" />
                          <p className="text-[14px] text-[#86868b]">לא נמצאו בקשות</p>
                          <p className="text-[12px] text-[#c7c7cc] mt-1">{searchQuery ? 'נסה לשנות את החיפוש' : 'אין בקשות בקטגוריה זו'}</p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="bg-white px-5 py-3 border-t border-[#f0f0f0] flex items-center justify-between">
            <span className="text-[11px] text-[#86868b]">
              מציג {filtered.length} מתוך {allRequests.length} בקשות
              {sortBy && ` · ממוין לפי ${ALL_COLUMNS.find(c => c.sortKey === sortBy)?.label || sortBy}`}
            </span>
            <button onClick={handleNewRequest}
              className="text-[12px] font-medium text-[#2457F5] hover:text-[#0f44d9] flex items-center gap-1 transition-colors">
              <Plus size={12} /> בקשה חדשה
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};