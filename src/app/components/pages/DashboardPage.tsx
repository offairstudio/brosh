import React, { useState } from 'react';
import {
  Plus, Search, X, ChevronDown, ChevronLeft, MoreHorizontal,
  RotateCcw, ArrowUpRight, AlertTriangle, FileText, Clock,
  CheckCircle2, TrendingUp, Send, Bell, Shield, Car, BarChart3,
  ClipboardList, Eye
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLoan } from '@/app/context/LoanContext';
import { MOCK_LOANS } from '@/app/store';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import imgMainContent from "figma:asset/6d60e8f07d9124a94e560fdbd3993555400c2ffc.png";

/* ─── Status Badge ─── */
const StatusBadge = ({ status }: { status: string }) => {
  const config: Record<string, { bg: string; text: string; label: string; dot: string }> = {
    draft:            { bg: 'bg-[#f5f5f7]',     text: 'text-[#86868b]',     dot: 'bg-[#c7c7cc]',    label: 'טיוטה' },
    submitted_first:  { bg: 'bg-[#eff6ff]',     text: 'text-[#2457F5]',     dot: 'bg-[#2457F5]',    label: 'בבדיקה ראשונית' },
    approved_initial: { bg: 'bg-[#ecfdf5]',     text: 'text-[#10b981]',     dot: 'bg-[#10b981]',    label: 'מאושר עקרונית' },
    submitted_final:  { bg: 'bg-purple-50',      text: 'text-purple-700',    dot: 'bg-purple-500',   label: 'נשלח לחתימות' },
    funded:           { bg: 'bg-[#ecfdf5]',     text: 'text-[#10b981]',     dot: 'bg-[#10b981]',    label: 'הועבר כסף' },
    rejected:         { bg: 'bg-[#fef2f2]',     text: 'text-[#e7000b]',     dot: 'bg-[#fb2c36]',    label: 'נדחה' },
  };
  const c = config[status] || config.draft;
  return (
    <span className={cn('inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium', c.bg, c.text)}>
      <span className={cn('w-1.5 h-1.5 rounded-full', c.dot)} />
      {c.label}
    </span>
  );
};

/* ─── Icon Badge ─── */
const IconBadge = ({ icon: Icon, count, color }: { icon: React.ElementType; count: number; color: string }) => {
  const colorMap: Record<string, { bg: string; text: string; badge: string }> = {
    blue:   { bg: 'bg-[#eff6ff]',  text: 'text-[#155dfc]',  badge: 'bg-[#155dfc]' },
    green:  { bg: 'bg-[#ecfdf5]',  text: 'text-[#096]',     badge: 'bg-[#096]' },
    purple: { bg: 'bg-[#faf5ff]',  text: 'text-[#9810fa]',  badge: 'bg-[#9810fa]' },
    orange: { bg: 'bg-[#fff7ed]',  text: 'text-[#f54900]',  badge: 'bg-[#f54900]' },
    red:    { bg: 'bg-[#fef2f2]',  text: 'text-[#e7000b]',  badge: 'bg-[#fb2c36]' },
    teal:   { bg: 'bg-[#f0fdfa]',  text: 'text-[#009689]',  badge: 'bg-[#009689]' },
  };
  const c = colorMap[color] || colorMap.blue;
  return (
    <div className="relative">
      <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', c.bg)}>
        <Icon size={18} className={c.text} />
      </div>
      {count > 0 && (
        <span className={cn('absolute -top-1.5 -left-1.5 min-w-[18px] h-[18px] rounded-full flex items-center justify-center text-[9px] font-bold text-white px-1', c.badge)}>
          {count}
        </span>
      )}
    </div>
  );
};

/* ─── Main Dashboard ─── */
export const DashboardPage = () => {
  const { resetLoan, loadExistingLoan } = useLoan();
  const navigate = useNavigate();
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  const loans = MOCK_LOANS.map(l => {
    const v = l.selectedVehicles?.[0];
    const supplierNames = l.supplierResults.filter(s => s.status !== 'idle').map(s => s.name);
    return {
      loanId: l.id,
      id: l.id,
      date: l.lastUpdated.toLocaleDateString('he-IL', { day: '2-digit', month: '2-digit', year: 'numeric' }),
      name: `${l.firstName} ${l.lastName}`,
      id_num: l.customerId,
      car: v ? `${v.brand} ${v.model} ${v.year}` : '—',
      amount: l.amountRequested,
      status: l.status,
      suppliers: supplierNames,
      approvedAmount: l.approvedAmount || 0,
      pendingDocs: l.missingFields?.length || 0,
      _full: l,
    };
  });

  const activeLoanCount = loans.filter(l => !['funded', 'rejected'].includes(l.status)).length;
  const totalPendingAmount = loans.filter(l => !['funded', 'rejected'].includes(l.status)).reduce((s, l) => s + l.amount, 0);
  const totalApprovedAmount = loans.filter(l => l.approvedAmount > 0).reduce((s, l) => s + l.approvedAmount, 0);
  const urgentLoans = loans.filter(l => l.pendingDocs > 0);

  const filteredLoans = loans.filter(l => {
    const matchesSearch = !searchQuery ||
      l.name.includes(searchQuery) ||
      l.id_num.includes(searchQuery) ||
      l.car.includes(searchQuery);
    const matchesTab = activeTab === 'all' ||
      (activeTab === 'draft' && l.status === 'draft') ||
      (activeTab === 'active' && !['funded', 'rejected', 'draft'].includes(l.status)) ||
      (activeTab === 'pending' && l.pendingDocs > 0);
    return matchesSearch && matchesTab;
  });

  const tabs = [
    { id: 'all', label: 'הכל', count: loans.length },
    { id: 'draft', label: 'טיוטה', count: loans.filter(l => l.status === 'draft').length },
    { id: 'active', label: 'בקשות פעילות', count: loans.filter(l => !['funded', 'rejected', 'draft'].includes(l.status)).length },
    { id: 'pending', label: 'לטיפול', count: loans.filter(l => l.pendingDocs > 0).length },
  ];

  const todayItems = [
    { icon: FileText, label: 'מסמכים ממתינים להעלאה', count: loans.reduce((s, l) => s + l.pendingDocs, 0), color: 'blue', action: 'צפייה' },
    { icon: Send, label: 'בקשות לשידור חוזר', count: loans.filter(l => l.status === 'rejected').length, color: 'purple', action: 'צפייה' },
    { icon: CheckCircle2, label: 'אישורים עקרוניים לטיפול', count: loans.filter(l => l.status === 'approved_initial').length, color: 'green', action: 'צפייה' },
    { icon: AlertTriangle, label: 'פערי מימון (השלמה)', count: loans.filter(l => l.approvedAmount > 0 && l.approvedAmount < l.amount).length, color: 'orange', action: 'צפייה' },
    { icon: ClipboardList, label: 'טיוטות לא גמורות', count: loans.filter(l => l.status === 'draft').length, color: 'teal', action: 'צפייה' },
    { icon: Shield, label: 'חתימות ממתינות', count: 2, color: 'red', action: 'צפייה' },
  ];

  const handleRebroadcast = (loan: any) => {
    resetLoan();
    toast.success('הבקשה נטענה לשידור מחדש', { description: `${loan.name} — ניתן לשנות רכב ופרטים` });
    navigate('/loans/new');
    setOpenMenuId(null);
  };

  const handleTopUp = (loan: any) => {
    const gap = loan.amount - loan.approvedAmount;
    resetLoan();
    toast.info(`נפתחה בקשת השלמה ע״ס ₪${gap.toLocaleString()}`, { description: 'בקשה ללא שיעבוד רכב' });
    navigate('/loans/new');
    setOpenMenuId(null);
  };

  return (
    <div className="min-h-full pb-12 bg-white" dir="rtl">
      {/* ─── Content ─── */}
      <div className="relative flex flex-col gap-6 px-[0px] py-[12px]">

        {/* ─── Top Section: Title + New Request Button ─── */}
        <div className="px-[24px] py-[0px]">
          <div className="flex items-center justify-between w-full">
            <div className="flex flex-col items-start">
              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="text-[26px] font-bold text-[#1d1d1f] tracking-[-0.4342px] leading-[39px] text-right"
              >דף הבית</motion.h1>
              <p className="text-[15px] text-[#86868b] tracking-[-0.2344px] leading-[22.5px] text-right">היי אבי, הנה כל בקשות המימון האחרונות שיצרת:</p>
            </div>
            <button
              onClick={() => { resetLoan(); navigate('/loans/new'); }}
              className="bg-[#2457F5] hover:bg-[#0f44d9] text-white px-4 h-[44px] rounded-[12px] flex items-center gap-1 font-medium shadow-lg transition-all text-[13px] leading-[19.5px]"
            >
              <Plus size={20} />
              בקשה חדשה
            </button>
          </div>
        </div>

        {/* ─── Recent Loans Cards ─── */}
        <div className="px-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="flex gap-3 overflow-x-auto pb-2 no-scrollbar"
          >
            {loans.slice(0, 5).map((loan, i) => (
              <div
                key={loan.id}
                onClick={() => navigate(`/loans/${loan.loanId}`)}
                className="bg-white border border-[#f0f0f2] rounded-[16px] shadow-[0_1px_3px_rgba(0,0,0,0.04)] min-w-[200px] shrink-0 p-4 cursor-pointer hover:shadow-md transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="w-7 h-7 bg-[#f5f5f7] rounded flex items-center justify-center text-[10px] font-semibold text-[#86868b]">
                    {loan.suppliers[0]?.[0] || '—'}
                  </div>
                  <StatusBadge status={loan.status} />
                </div>
                <div className="text-[20px] font-bold text-[#1d1d1f] mb-1">
                  ₪{loan.amount.toLocaleString()}
                </div>
                <div className="text-[11px] text-[#86868b] mb-2">{loan.car}</div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-[#1d1d1f] font-medium">{loan.name}</span>
                  <span className="text-[#86868b]">{loan.id_num}</span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ─── Main Content Area ─── */}
        <div className="px-6">

          {/* ═══ Loans Table Card ═══ */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-[16px] border border-[#e5e5ea] shadow-[0_1px_3px_rgba(0,0,0,0.04)] overflow-hidden"
          >
            {/* Header: Title */}
            <div className="flex items-center gap-2.5 px-4 sm:px-5 pt-5 pb-0">
              <div className="w-8 h-8 rounded-xl bg-[#f5f5f7] flex items-center justify-center">
                <Car size={16} className="text-[#002817]" />
              </div>
              <div>
                <h2 className="text-[16px] font-semibold text-[#002817]">בקשות מימון</h2>
                <p className="text-[11px] text-[#86868b]">
                  {filteredLoans.length} בקשות {activeTab !== 'all' ? '(מסוננות)' : ''}
                </p>
              </div>
            </div>

            {/* Tab Filters + Search (inside the card) */}
            <div className="flex items-center gap-2.5 px-4 sm:px-6 py-4 flex-wrap">
              {/* Tabs */}
              <div className="flex items-center gap-2 overflow-x-auto shrink-0">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      'px-[17px] py-[9px] rounded-[33554400px] text-[13px] font-medium transition-all duration-200 h-[47px] flex items-center whitespace-nowrap',
                      activeTab === tab.id
                        ? 'bg-black text-white shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_0px_rgba(0,0,0,0.1)]'
                        : 'bg-white text-[#2c2c2c] border border-[#e5e5ea] hover:bg-[#f5f5f7]'
                    )}
                  >
                    <span className="leading-[19.5px]">{tab.label} </span>
                    <span className={cn(
                      "text-[11px] leading-[16.5px] ml-1",
                      activeTab === tab.id ? "text-[rgba(255,255,255,0.7)]" : "text-[#86868b]"
                    )}>{tab.count}</span>
                  </button>
                ))}
              </div>

              {/* Search */}
              <div className="flex-1 relative min-w-[200px]">
                <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-[#86868b]" size={18} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="חיפוש לפי שם לקוח, ת.ז, רכב..."
                  className="w-full pr-11 pl-10 py-3 bg-white border border-[#e5e5ea] rounded-[43px] text-[14px] placeholder:text-[#c7c7cc] focus:outline-none focus:border-[#2457F5] focus:ring-2 focus:ring-[#2457F5]/10 transition-all"
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery('')} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#c7c7cc] hover:text-[#86868b] transition-colors">
                    <X size={16} />
                  </button>
                )}
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-[13px] text-right">
                <thead className="bg-white border-y border-[#f0f0f0] text-[#86868b] text-[11px] uppercase tracking-wide">
                  <tr>
                    <th className="px-5 py-2.5 font-medium">לקוח</th>
                    <th className="px-5 py-2.5 font-medium">רכב</th>
                    <th className="px-5 py-2.5 font-medium">סכום</th>
                    <th className="px-5 py-2.5 font-medium">מממנים</th>
                    <th className="px-5 py-2.5 font-medium">סטטוס</th>
                    <th className="px-5 py-2.5 font-medium">תאריך</th>
                    <th className="px-5 py-2.5 font-medium w-10"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f5f5f7]">
                  {filteredLoans.map((loan) => {
                    const hasGap = loan.approvedAmount > 0 && loan.approvedAmount < loan.amount;
                    return (
                      <tr key={loan.id} className="hover:bg-white transition-colors group cursor-pointer" onClick={() => navigate(`/loans/${loan.loanId}`)}>
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#e5e5ea] to-[#d2d2d7] flex items-center justify-center text-[12px] font-semibold text-[#6e6e73]">
                              {loan.name[0]}
                            </div>
                            <div>
                              <div className="font-medium text-[#002817]">{loan.name}</div>
                              <div className="text-[10px] text-[#86868b]">{loan.id_num}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3.5 text-[#002817] font-medium">{loan.car}</td>
                        <td className="px-5 py-3.5">
                          <div className="font-semibold text-[#002817]">₪{loan.amount.toLocaleString()}</div>
                          {hasGap && (
                            <div className="flex items-center gap-1 text-[10px] text-[#e17100] mt-0.5">
                              <AlertTriangle size={10} />
                              פער ₪{(loan.amount - loan.approvedAmount).toLocaleString()}
                            </div>
                          )}
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="flex -space-x-1.5 space-x-reverse">
                            {loan.suppliers.slice(0, 3).map((s, i) => (
                              <div key={i} className="w-6 h-6 rounded-full bg-[#f5f5f7] border-2 border-white flex items-center justify-center text-[9px] text-[#86868b] font-semibold" title={s}>
                                {s[0]}
                              </div>
                            ))}
                            {loan.suppliers.length === 0 && <span className="text-[#c7c7cc] text-[11px]">—</span>}
                          </div>
                        </td>
                        <td className="px-5 py-3.5">
                          <StatusBadge status={loan.status} />
                        </td>
                        <td className="px-5 py-3.5 text-[#86868b] text-[12px]">{loan.date}</td>
                        <td className="px-5 py-3.5 relative">
                          <button
                            onClick={(e) => { e.stopPropagation(); setOpenMenuId(openMenuId === loan.id ? null : loan.id); }}
                            className="p-1.5 hover:bg-[#f5f5f7] rounded-lg text-[#c7c7cc] hover:text-[#86868b] opacity-0 group-hover:opacity-100 transition-all"
                          >
                            <MoreHorizontal size={16} />
                          </button>

                          <AnimatePresence>
                            {openMenuId === loan.id && (
                              <>
                                <div className="fixed inset-0 z-30" onClick={() => setOpenMenuId(null)} />
                                <motion.div
                                  initial={{ opacity: 0, scale: 0.95, y: -4 }}
                                  animate={{ opacity: 1, scale: 1, y: 0 }}
                                  exit={{ opacity: 0, scale: 0.95, y: -4 }}
                                  transition={{ duration: 0.12 }}
                                  className="absolute left-0 top-full mt-1 bg-white border border-[#e5e5ea] rounded-xl shadow-lg z-40 w-48 py-1.5 text-right"
                                >
                                  <button onClick={() => { navigate(`/loans/${loan.loanId}`); setOpenMenuId(null); }}
                                    className="w-full px-4 py-2.5 text-right text-[13px] hover:bg-[#f5f5f7] transition-colors flex items-center gap-2.5 text-[#002817]">
                                    <Eye size={14} className="text-[#86868b]" />
                                    צפייה בבקשה
                                  </button>
                                  <button onClick={() => { loadExistingLoan({ ...loan._full, status: 'draft' }); navigate('/loans/new'); setOpenMenuId(null); }}
                                    className="w-full px-4 py-2.5 text-right text-[13px] hover:bg-[#f5f5f7] transition-colors flex items-center gap-2.5 text-[#002817]">
                                    <RotateCcw size={14} className="text-[#2457F5]" />
                                    ערוך והגש מחדש
                                  </button>
                                  {hasGap && (
                                    <button onClick={() => handleTopUp(loan)}
                                      className="w-full px-4 py-2.5 text-right text-[13px] hover:bg-[#f5f5f7] transition-colors flex items-center gap-2.5 text-[#002817]">
                                      <ArrowUpRight size={14} className="text-amber-500" />
                                      בקשת השלמה
                                    </button>
                                  )}
                                </motion.div>
                              </>
                            )}
                          </AnimatePresence>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {filteredLoans.length === 0 && (
              <div className="py-12 text-center">
                <Search size={32} className="mx-auto text-[#d2d2d7] mb-3" />
                <p className="text-[14px] text-[#86868b]">לא נמצאו תוצאות</p>
                <p className="text-[12px] text-[#c7c7cc] mt-1">נסה לשנות את מילות החיפוש או הסינון</p>
              </div>
            )}

            <div className="bg-white px-5 py-3 border-t border-[#f0f0f0] flex items-center justify-center">
              <button
                onClick={() => navigate('/requests')}
                className="text-[12px] font-medium text-[#2457F5] hover:text-[#0f44d9] flex items-center gap-1 transition-colors"
              >
                הצג את כל הבקשות <ChevronLeft size={12} />
              </button>
            </div>
          </motion.div>

          {/* ═══ Two-Column Bottom Section ═══ */}
          
        </div>
      </div>
    </div>
  );
};