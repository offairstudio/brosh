import React from 'react';
import { useStore } from '../store';
import { 
  Search, 
  Filter, 
  Plus, 
  ChevronDown, 
  MoreVertical,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Edit2,
  RotateCcw
} from 'lucide-react';
import { useLoan, LoanApplication } from '../context/LoanContext';
import { CarBrandLogo } from './loan/CarBrandLogo';

const MOCK_LOANS = [
  { id: '1001', date: '22/01/2026', client: 'ישראל ישראלי', idNum: '034875612', car: 'יונדאי איוניק 2021', amount: '85,000 ₪', status: 'approved', suppliers: ['מימון ישיר', 'פמה'], lastUpdate: 'לפני 10 דק׳' },
  { id: '1002', date: '22/01/2026', client: 'רונית כהן', idNum: '315648975', car: 'קיה פיקנטו 2023', amount: '60,000 ₪', status: 'pending', suppliers: ['max', 'כלמוביל'], lastUpdate: 'לפני שעה' },
  { id: '1003', date: '21/01/2026', client: 'דוד לוי', idNum: '021548796', car: 'מאזדה 3 2019', amount: '45,000 ₪', status: 'rejected', suppliers: ['ישרכארט'], lastUpdate: 'אתמול' },
  { id: '1004', date: '21/01/2026', client: 'אחמד מסארווה', idNum: '204568791', car: 'טויוטה קורולה 2022', amount: '92,000 ₪', status: 'draft', suppliers: [], lastUpdate: 'לפני יומיים' },
  { id: '1005', date: '20/01/2026', client: 'שרה ביטון', idNum: '056987412', car: 'סקודה אוקטביה 2020', amount: '78,000 ₪', status: 'approved', suppliers: ['מימון ישיר'], lastUpdate: 'לפני 3 ימים' },
];

const StatusBadge = ({ status }: { status: string }) => {
  switch (status) {
    case 'approved':
      return <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 w-fit"><CheckCircle2 size={12} /> אושר</span>;
    case 'pending':
      return <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 w-fit"><Clock size={12} /> בבדיקה</span>;
    case 'rejected':
      return <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 w-fit"><XCircle size={12} /> נדחה</span>;
    case 'draft':
      return <span className="bg-slate-100 text-slate-700 px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 w-fit"><FileTextIcon size={12} /> טיוטה</span>;
    default:
      return null;
  }
};

const FileTextIcon = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>
);

export const Dashboard = () => {
  const { setView, resetLoanProcess } = useStore();
  const { loadExistingLoan } = useLoan();

  const handleNewLoan = () => {
    resetLoanProcess();
    setView('create-loan');
  };

  const handleEditLoan = (loanId: string) => {
    const loan = MOCK_LOANS.find(l => l.id === loanId);
    if (!loan) return;

    // Parse mock data into LoanApplication structure
    const [firstName, ...lastNames] = loan.client.split(' ');
    const lastName = lastNames.join(' ');
    const amount = parseInt(loan.amount.replace(/[^\d]/g, ''));
    
    // Parse car string "Mazda 3 2019" -> brand model year
    // This is rough parsing for demo purposes
    const yearMatch = loan.car.match(/\d{4}/);
    const year = yearMatch ? parseInt(yearMatch[0]) : 2023;
    const modelStr = loan.car.replace(/\d{4}/, '').trim();
    
    // Create a mock vehicle object
    const mockVehicle = {
        id: `v-${loanId}`,
        brand: modelStr.split(' ')[0],
        model: modelStr.substring(modelStr.indexOf(' ') + 1),
        year: year,
        price: Math.floor(amount * 1.2), // Assess value higher than loan
        plate: '12-345-67',
        status: 'selected' as const,
        condition: 'used' as const,
        vehicleType: 'private',
        prevOwnership: 'private',
        prevOwnersCount: 1,
        image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=300'
    };

    const loanApp: LoanApplication = {
        id: loan.id,
        status: 'draft', // Reset to draft for editing
        lastUpdated: new Date(),
        customerId: loan.idNum,
        customerName: loan.client,
        firstName,
        lastName,
        customerPhone: '050-0000000',
        amountRequested: amount,
        loanTermMonths: 60,
        balloonPercentage: 0,
        calculatedMonthlyPayment: Math.floor(amount / 50),
        
        selectedVehicles: [mockVehicle],
        selectedVehicleId: mockVehicle.id,
        vehicleModel: modelStr,
        vehicleYear: year.toString(),
        vehiclePrice: mockVehicle.price.toString(),
        licensePlate: mockVehicle.plate,
        dealAmount: mockVehicle.price,
        
        // Default initialized fields
        documents: [],
        signatures: [],
        selectedSuppliers: [],
        supplierResults: [],
        fieldSources: {},
        missingFields: [],
        aiPopulatedFields: [],
        settings: {
            dispatchMode: 'manual',
            visibilityMode: 'show_customer',
            priorityList: []
        },
        
        // Defaults for Level B
        employmentType: 'salaried',
        maritalStatus: 'single',
        monthlyIncome: '12000',
        isBeneficiarySelf: true,
        parsingConfidence: 'high'
    };

    loadExistingLoan(loanApp);
    setView('create-loan');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">סטטוס בקשות</h2>
          <p className="text-slate-500 text-sm">ניהול ומעקב אחר בקשות להלוואה</p>
        </div>
        <button 
          onClick={handleNewLoan}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 font-medium transition-colors shadow-sm"
        >
          <Plus size={20} />
          <span>הקמת הלוואה חדשה</span>
        </button>
      </div>

      {/* Filters Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="חיפוש לפי שם לקוח, ת.ז או מספר רכב..." 
            className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 pr-10 pl-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
          <button className="flex items-center gap-2 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 whitespace-nowrap hover:bg-slate-100">
            <Filter size={16} />
            <span>סטטוס</span>
            <ChevronDown size={14} />
          </button>
          <button className="flex items-center gap-2 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 whitespace-nowrap hover:bg-slate-100">
            <Clock size={16} />
            <span>תאריך</span>
            <ChevronDown size={14} />
          </button>
          <button className="flex items-center gap-2 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 whitespace-nowrap hover:bg-slate-100">
            <AlertCircle size={16} />
            <span>חברה מממנת</span>
            <ChevronDown size={14} />
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-sm">
            <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
              <tr>
                <th className="px-6 py-4">לקוח</th>
                <th className="px-6 py-4">רכב</th>
                <th className="px-6 py-4">סכום</th>
                <th className="px-6 py-4">סטטוס</th>
                <th className="px-6 py-4">חברות מימון</th>
                <th className="px-6 py-4">עודכן לאחרונה</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_LOANS.map((loan) => (
                <tr key={loan.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-slate-900">{loan.client}</div>
                    <div className="text-xs text-slate-500">{loan.idNum}</div>
                  </td>
                  <td className="px-6 py-4 text-slate-700"><div className="flex items-center gap-2"><CarBrandLogo brand={loan.car.split(' ')[0]} size="xs" /><span>{loan.car}</span></div></td>
                  <td className="px-6 py-4 font-medium text-slate-900">{loan.amount}</td>
                  <td className="px-6 py-4">
                    <StatusBadge status={loan.status} />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-1 flex-wrap">
                      {loan.suppliers.map(s => (
                        <span key={s} className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-xs border border-slate-200">
                          {s}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-500 text-xs">
                    {loan.lastUpdate}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                        <button 
                            onClick={() => handleEditLoan(loan.id)}
                            className="p-2 hover:bg-blue-50 hover:text-blue-600 rounded-full text-slate-400 transition-colors"
                            title="עריכה והגשה מחדש"
                        >
                            <Edit2 size={16} />
                        </button>
                        <button className="p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600">
                            <MoreVertical size={16} />
                        </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
