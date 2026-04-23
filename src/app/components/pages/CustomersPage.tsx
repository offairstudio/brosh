import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router';
import { cn } from '@/lib/utils';
import { motion } from 'motion/react';
import {
  Search, X, Plus, Phone, Mail, MapPin,
  User, Car, FileText, ChevronLeft, Clock,
  CheckCircle2, AlertTriangle, Eye, MoreHorizontal,
  TrendingUp, Banknote
} from 'lucide-react';

// ── Types ──
type CustomerStatus = 'active' | 'pending' | 'completed' | 'inactive';

interface Customer {
  id: string;
  name: string;
  idNumber: string;
  phone: string;
  email: string;
  city: string;
  status: CustomerStatus;
  totalLoans: number;
  activeLoans: number;
  totalVolume: number;
  lastActivity: string;
  vehicleCount: number;
}

// ── Mock Data ──
const MOCK_CUSTOMERS: Customer[] = [
  { id: 'c1', name: 'ישראל ישראלי', idNumber: '012345678', phone: '050-1234567', email: 'israel@example.com', city: 'תל אביב', status: 'active', totalLoans: 3, activeLoans: 1, totalVolume: 385000, lastActivity: '2026-03-01', vehicleCount: 2 },
  { id: 'c2', name: 'דנה כהן', idNumber: '023456789', phone: '052-9876543', email: 'dana@example.com', city: 'הרצליה', status: 'active', totalLoans: 2, activeLoans: 1, totalVolume: 240000, lastActivity: '2026-02-28', vehicleCount: 1 },
  { id: 'c3', name: 'יוסי לוי', idNumber: '034567890', phone: '054-5551234', email: 'yossi@example.com', city: 'ירושלים', status: 'pending', totalLoans: 1, activeLoans: 1, totalVolume: 150000, lastActivity: '2026-03-02', vehicleCount: 1 },
  { id: 'c4', name: 'רותם אברהם', idNumber: '045678901', phone: '050-7778899', email: 'rotem@example.com', city: 'באר שבע', status: 'completed', totalLoans: 2, activeLoans: 0, totalVolume: 310000, lastActivity: '2025-12-10', vehicleCount: 2 },
  { id: 'c5', name: 'מיכל שרון', idNumber: '056789012', phone: '053-1112233', email: 'michal@example.com', city: 'חיפה', status: 'pending', totalLoans: 1, activeLoans: 1, totalVolume: 95000, lastActivity: '2026-02-20', vehicleCount: 1 },
  { id: 'c6', name: 'אבי גולן', idNumber: '067890123', phone: '058-4445566', email: 'avi@example.com', city: 'רמת גן', status: 'active', totalLoans: 4, activeLoans: 2, totalVolume: 520000, lastActivity: '2026-03-03', vehicleCount: 3 },
  { id: 'c7', name: 'ליאור מזרחי', idNumber: '078901234', phone: '050-6667788', email: 'lior@example.com', city: 'רעננה', status: 'inactive', totalLoans: 1, activeLoans: 0, totalVolume: 120000, lastActivity: '2025-08-15', vehicleCount: 1 },
  { id: 'c8', name: 'שירה בן דוד', idNumber: '089012345', phone: '054-2223344', email: 'shira@example.com', city: 'נתניה', status: 'completed', totalLoans: 2, activeLoans: 0, totalVolume: 280000, lastActivity: '2025-10-22', vehicleCount: 2 },
  { id: 'c9', name: 'עמית פרידמן', idNumber: '090123456', phone: '052-8889900', email: 'amit@example.com', city: 'פתח תקווה', status: 'active', totalLoans: 2, activeLoans: 1, totalVolume: 195000, lastActivity: '2026-02-25', vehicleCount: 1 },
];

const STATUS_CONFIG: Record<CustomerStatus, { label: string; bg: string; text: string; dot: string }> = {
  active: { label: 'פעיל', bg: 'bg-#eff6ff', text: 'text-#0f44d9', dot: 'bg-#eff6ff0' },
  pending: { label: 'בטיפול', bg: 'bg-amber-50', text: 'text-amber-600', dot: 'bg-amber-500' },
  completed: { label: 'הושלם', bg: 'bg-blue-50', text: 'text-blue-600', dot: 'bg-blue-500' },
  inactive: { label: 'לא פעיל', bg: 'bg-stone-100', text: 'text-stone-500', dot: 'bg-stone-400' },
};

type TabFilter = 'all' | CustomerStatus;

const TABS: { id: TabFilter; label: string }[] = [
  { id: 'all', label: 'הכל' },
  { id: 'active', label: 'פעילים' },
  { id: 'pending', label: 'בטיפול' },
  { id: 'completed', label: 'הושלמו' },
  { id: 'inactive', label: 'לא פעילים' },
];

const fmt = (n: number) => `${n.toLocaleString()}`;

export const CustomersPage = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState<TabFilter>('all');

  const filtered = useMemo(() => {
    let customers = [...MOCK_CUSTOMERS];
    if (tab !== 'all') customers = customers.filter(c => c.status === tab);
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      customers = customers.filter(c =>
        c.name.includes(q) || c.idNumber.includes(q) || c.phone.includes(q) || c.city.includes(q)
      );
    }
    customers.sort((a, b) => b.lastActivity.localeCompare(a.lastActivity));
    return customers;
  }, [tab, search]);

  const stats = useMemo(() => ({
    total: MOCK_CUSTOMERS.length,
    active: MOCK_CUSTOMERS.filter(c => c.status === 'active').length,
    totalVolume: MOCK_CUSTOMERS.reduce((s, c) => s + c.totalVolume, 0),
    avgLoans: Math.round(MOCK_CUSTOMERS.reduce((s, c) => s + c.totalLoans, 0) / MOCK_CUSTOMERS.length * 10) / 10,
  }), []);

  return (
    <div className="p-6 md:p-8 max-w-[1200px] mx-auto" dir="rtl">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-[24px] font-semibold text-[#1d1d1f] tracking-tight">לקוחות</h1>
          <p className="text-[14px] text-[#86868b] mt-0.5">ניהול לקוחות, מעקב בקשות ופעילות</p>
        </div>
        <button
          onClick={() => navigate('/loans/new')}
          className="flex items-center gap-2 px-4 py-2.5 bg-[#2457F5] text-white rounded-xl text-[13px] font-semibold hover:bg-[#028a4c] transition-colors shadow-sm"
        >
          <Plus size={15} />
          לקוח חדש
        </button>
      </div>

      {/* Stats strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: 'סה״כ לקוחות', value: stats.total, icon: User, color: 'text-[#1d1d1f]' },
          { label: 'פעילים', value: stats.active, icon: CheckCircle2, color: 'text-#0f44d9' },
          { label: 'סך מימון', value: `${fmt(stats.totalVolume)}`, icon: Banknote, color: 'text-[#2457F5]', prefix: '₪' },
          { label: 'ממוצע בקשות', value: stats.avgLoans, icon: TrendingUp, color: 'text-blue-600' },
        ].map(s => {
          const IconComp = s.icon;
          return (
            <div key={s.label} className="bg-white rounded-xl border border-[#e5e5ea]/60 p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shrink-0">
                <IconComp size={18} className="text-[#86868b]" />
              </div>
              <div>
                <div className={cn("text-[18px] font-semibold", s.color)}>{s.prefix || ''}{s.value}</div>
                <div className="text-[11px] text-[#86868b]">{s.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Search + Tabs */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-5">
        <div className="relative flex-1 max-w-[320px]">
          <Search size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#c7c7cc]" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="חיפוש לפי שם, ת.ז, טלפון, עיר..."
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
      </div>

      {/* Customer Cards Grid */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center bg-white rounded-2xl border border-[#e5e5ea]/60">
          <User size={32} className="mx-auto mb-3 text-[#c7c7cc]" />
          <p className="text-[14px] font-medium text-[#1d1d1f]">לא נמצאו לקוחות</p>
          <p className="text-[12px] text-[#86868b] mt-0.5">נסו לשנות את מילות החיפוש או הסינון</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {filtered.map((customer, i) => {
            const st = STATUS_CONFIG[customer.status];
            return (
              <motion.div
                key={customer.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className="bg-white rounded-2xl border border-[#e5e5ea]/60 hover:border-[#2457F5]/20 hover:shadow-[0_1px_6px_rgba(2,169,92,0.08)] transition-all cursor-pointer overflow-hidden"
              >
                {/* Card header */}
                <div className="p-4 pb-3">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2457F5] to-[#027a45] flex items-center justify-center text-white text-[13px] font-bold shrink-0">
                        {customer.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <div className="text-[14px] font-semibold text-[#1d1d1f]">{customer.name}</div>
                        <div className="text-[11px] text-[#86868b] font-mono" dir="ltr">{customer.idNumber}</div>
                      </div>
                    </div>
                    <span className={cn("inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-medium", st.bg, st.text)}>
                      <span className={cn("w-1.5 h-1.5 rounded-full", st.dot)} />
                      {st.label}
                    </span>
                  </div>

                  {/* Contact info */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#86868b]">
                    <span className="flex items-center gap-1"><Phone size={10} />{customer.phone}</span>
                    <span className="flex items-center gap-1"><MapPin size={10} />{customer.city}</span>
                  </div>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-3 border-t border-[#e5e5ea]/30">
                  <div className="px-3 py-2.5 text-center border-l border-[#e5e5ea]/30">
                    <div className="text-[14px] font-semibold text-[#1d1d1f]">{customer.totalLoans}</div>
                    <div className="text-[9px] text-[#86868b]">בקשות</div>
                  </div>
                  <div className="px-3 py-2.5 text-center border-l border-[#e5e5ea]/30">
                    <div className="text-[14px] font-semibold text-[#2457F5]">{customer.activeLoans}</div>
                    <div className="text-[9px] text-[#86868b]">פעילות</div>
                  </div>
                  <div className="px-3 py-2.5 text-center">
                    <div className="text-[14px] font-semibold text-[#1d1d1f]" dir="ltr">{fmt(customer.totalVolume)}</div>
                    <div className="text-[9px] text-[#86868b]">סך מימון</div>
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between px-4 py-2.5 bg-white/50 border-t border-[#e5e5ea]/30">
                  <div className="flex items-center gap-1.5 text-[10px] text-[#86868b]">
                    <Clock size={10} />
                    <span>פעילות אחרונה: {customer.lastActivity}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] text-[#86868b]">
                    <Car size={10} />
                    <span>{customer.vehicleCount} רכבים</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between mt-4 text-[12px] text-[#86868b]">
        <span>{filtered.length} לקוחות</span>
      </div>
    </div>
  );
};
