import React, { useState, useMemo } from 'react';
import { useLoan, Vehicle } from '@/app/context/LoanContext';
import { cn } from '@/lib/utils';
import {
  Car, Search, ArrowLeft, Plus, Check, Building2, Warehouse,
  Calendar, Gauge, DollarSign, Hash, AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AddVehicleDialog } from './AddVehicleDialog';
import { CarBrandLogo } from './CarBrandLogo';

type VehicleSource = 'inventory' | 'importer';

// Mock data for demonstration
const MOCK_INVENTORY_VEHICLES: Vehicle[] = [
  {
    id: 'inv-1',
    brand: 'טויוטה',
    model: 'קורולה',
    variant: 'GLI 1.6',
    year: 2022,
    plate: '12-345-67',
    price: 125000,
    image: '',
    status: 'evaluating',
    condition: 'used',
    mileage: 15000,
    vehicleType: 'פרטי',
    prevOwnership: 'פרטית',
    prevOwnersCount: 1,
    engineSize: '1598',
    gearType: 'אוטומטי',
    registrationMonth: 5,
  },
  {
    id: 'inv-2',
    brand: 'מאזדה',
    model: 'CX-5',
    variant: 'Luxury',
    year: 2023,
    plate: '23-456-78',
    price: 185000,
    image: '',
    status: 'evaluating',
    condition: 'new',
    mileage: 0,
    vehicleType: 'פרטי',
    prevOwnership: 'פרטית',
    prevOwnersCount: 0,
    engineSize: '2000',
    gearType: 'אוטומטי',
    registrationMonth: 3,
  },
];

const MOCK_IMPORTER_VEHICLES: Vehicle[] = [
  {
    id: 'imp-1',
    brand: 'יונדאי',
    model: 'טוסון',
    variant: 'Premium',
    year: 2024,
    plate: 'חדש',
    price: 195000,
    image: '',
    status: 'evaluating',
    condition: 'new_no_plate',
    mileage: 0,
    vehicleType: 'פרטי',
    prevOwnership: 'פרטית',
    prevOwnersCount: 0,
    engineSize: '1999',
    gearType: 'אוטומטי',
  },
  {
    id: 'imp-2',
    brand: 'קיה',
    model: 'ספורטאז׳',
    variant: 'EX',
    year: 2024,
    plate: 'חדש',
    price: 175000,
    image: '',
    status: 'evaluating',
    condition: 'new_no_plate',
    mileage: 0,
    vehicleType: 'פרטי',
    prevOwnership: 'פרטית',
    prevOwnersCount: 0,
    engineSize: '1998',
    gearType: 'אוטומטי',
  },
];

export const Step0VehicleSelection = () => {
  const { currentLoan, setActiveStep, selectVehicleForFinancing } = useLoan();
  const [source, setSource] = useState<VehicleSource>('inventory');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedVehicleId, setSelectedVehicleId] = useState<string | null>(
    currentLoan.selectedVehicleId || null
  );

  // Combine mock data with actual vehicles from loan
  const inventoryVehicles = useMemo(() => {
    const userVehicles = currentLoan.selectedVehicles.filter(
      v => !v.id.startsWith('imp-')
    );
    return [...MOCK_INVENTORY_VEHICLES, ...userVehicles];
  }, [currentLoan.selectedVehicles]);

  const importerVehicles = MOCK_IMPORTER_VEHICLES;

  const activeVehicles = source === 'inventory' ? inventoryVehicles : importerVehicles;

  // Filter vehicles based on search term
  const filteredVehicles = useMemo(() => {
    if (!searchTerm) return activeVehicles;
    const term = searchTerm.toLowerCase();
    return activeVehicles.filter(
      v =>
        v.model.toLowerCase().includes(term) ||
        v.brand.toLowerCase().includes(term) ||
        v.plate.toLowerCase().includes(term)
    );
  }, [activeVehicles, searchTerm]);

  const selectedVehicle = activeVehicles.find(v => v.id === selectedVehicleId);

  const handleSelectVehicle = (vehicleId: string) => {
    setSelectedVehicleId(vehicleId);
  };

  const handleContinue = () => {
    if (selectedVehicleId) {
      selectVehicleForFinancing(selectedVehicleId);
      setActiveStep(1);
    }
  };

  const getStatusBadge = (vehicle: Vehicle) => {
    if (vehicle.condition === 'new' || vehicle.condition === 'new_no_plate') {
      return { label: 'חדש', className: 'bg-blue-50 text-blue-700 border-blue-200' };
    }
    return { label: 'בשימוש', className: 'bg-cyan-50 text-cyan-700 border-cyan-200' };
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      {/* Header */}
      <div>
        <h1 className="text-[26px] font-semibold text-[#1d1d1f] tracking-tight mb-1">
          בחירת רכב
        </h1>
        <p className="text-[#86868b] text-[15px]">
          בחר רכב ממאגר המגרש, מיבואנים, או הוסף רכב חדש
        </p>
      </div>

      {/* Search & Source Tabs */}
      <div className="bg-white border border-[#d2d2d7]/30 rounded-2xl p-5 space-y-4 shadow-sm">
        {/* Source Tabs */}
        <div className="flex items-center gap-2 bg-[#f5f5f7] p-1 rounded-xl w-fit">
          <button
            onClick={() => setSource('inventory')}
            className={cn(
              'px-5 py-2.5 rounded-lg text-[13px] font-semibold transition-all flex items-center gap-2',
              source === 'inventory'
                ? 'bg-[#1d1d1f] text-white shadow-sm'
                : 'bg-white text-[#86868b] hover:text-[#1d1d1f]'
            )}
          >
            <Warehouse size={15} />
            רכבי מגרש
          </button>
          <button
            onClick={() => setSource('importer')}
            className={cn(
              'px-5 py-2.5 rounded-lg text-[13px] font-semibold transition-all flex items-center gap-2',
              source === 'importer'
                ? 'bg-[#1d1d1f] text-white shadow-sm'
                : 'bg-white text-[#86868b] hover:text-[#1d1d1f]'
            )}
          >
            <Building2 size={15} />
            רכבים מיבואנים
          </button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#86868b]" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="חיפוש לפי מספר רישוי או דגם..."
            className="w-full bg-[#f5f5f7] border-0 rounded-xl pr-12 pl-4 py-3 text-[14px] text-[#1d1d1f] placeholder:text-[#86868b]/50 focus:bg-white focus:ring-2 focus:ring-[#2457F5]/20 outline-none transition-all"
          />
        </div>
      </div>

      {/* Vehicles Table */}
      <div className="bg-white border border-[#d2d2d7]/30 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#f5f5f7] bg-[#fafaf9]">
                <th className="text-right px-6 py-4 text-[11px] font-semibold text-[#86868b] uppercase tracking-wide">
                  בחירה
                </th>
                <th className="text-right px-6 py-4 text-[11px] font-semibold text-[#86868b] uppercase tracking-wide">
                  דגם
                </th>
                <th className="text-right px-6 py-4 text-[11px] font-semibold text-[#86868b] uppercase tracking-wide">
                  שנה
                </th>
                <th className="text-right px-6 py-4 text-[11px] font-semibold text-[#86868b] uppercase tracking-wide">
                  רישוי
                </th>
                <th className="text-right px-6 py-4 text-[11px] font-semibold text-[#86868b] uppercase tracking-wide">
                  ק״מ
                </th>
                <th className="text-right px-6 py-4 text-[11px] font-semibold text-[#86868b] uppercase tracking-wide">
                  מחיר
                </th>
                <th className="text-right px-6 py-4 text-[11px] font-semibold text-[#86868b] uppercase tracking-wide">
                  סטטוס
                </th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence mode="popLayout">
                {filteredVehicles.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-6 py-12 text-center">
                      <div className="flex flex-col items-center gap-3 text-[#86868b]">
                        <Car size={40} className="opacity-30" />
                        <p className="text-[14px] font-medium">
                          {searchTerm ? 'לא נמצאו רכבים התואמים לחיפוש' : 'אין רכבים זמינים'}
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredVehicles.map(vehicle => {
                    const isSelected = vehicle.id === selectedVehicleId;
                    const statusBadge = getStatusBadge(vehicle);

                    return (
                      <motion.tr
                        key={vehicle.id}
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => handleSelectVehicle(vehicle.id)}
                        className={cn(
                          'border-b border-[#f5f5f7] cursor-pointer transition-all',
                          isSelected
                            ? 'bg-[#eff6ff]/50 hover:bg-[#eff6ff]/70'
                            : 'hover:bg-[#fafaf9]'
                        )}
                      >
                        <td className="px-6 py-4">
                          <div
                            className={cn(
                              'w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all',
                              isSelected
                                ? 'border-[#2457F5] bg-[#2457F5]'
                                : 'border-[#d2d2d7] bg-white'
                            )}
                          >
                            {isSelected && <Check size={12} className="text-white" strokeWidth={3} />}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <CarBrandLogo brand={vehicle.brand} size="sm" />
                            <div>
                              <div className="text-[14px] font-semibold text-[#1d1d1f]">
                                {vehicle.brand} {vehicle.model}
                              </div>
                              {vehicle.variant && (
                                <div className="text-[12px] text-[#86868b]">{vehicle.variant}</div>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-[14px] font-medium text-[#1d1d1f]">
                            {vehicle.year}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-[13px] font-mono text-[#86868b]" dir="ltr">
                            {vehicle.plate}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-[13px] text-[#86868b]">
                            {vehicle.mileage ? vehicle.mileage.toLocaleString() : '—'}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-[15px] font-semibold text-[#1d1d1f]">
                            ₪{vehicle.price.toLocaleString()}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={cn(
                              'inline-block px-3 py-1 rounded-lg text-[11px] font-semibold border',
                              statusBadge.className
                            )}
                          >
                            {statusBadge.label}
                          </span>
                        </td>
                      </motion.tr>
                    );
                  })
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>

      {/* Selected Vehicle Summary (if selected) */}
      <AnimatePresence>
        {selectedVehicle && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="bg-gradient-to-br from-[#eff6ff] to-blue-50 border border-[#2457F5]/20 rounded-2xl p-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#2457F5] text-white flex items-center justify-center shrink-0">
                  <Check size={20} strokeWidth={3} />
                </div>
                <div>
                  <div className="text-[13px] font-semibold text-[#2457F5] mb-1">
                    רכב נבחר
                  </div>
                  <div className="text-[16px] font-bold text-[#1d1d1f]">
                    {selectedVehicle.brand} {selectedVehicle.model} {selectedVehicle.variant}
                  </div>
                  <div className="text-[13px] text-[#86868b] mt-1">
                    שנה: {selectedVehicle.year} • מחיר: ₪{selectedVehicle.price.toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Actions */}
      <div className="flex items-center justify-between gap-4 pt-4">
        <AddVehicleDialog>
          <button className="px-6 py-3 bg-white border-2 border-[#d2d2d7] text-[#1d1d1f] rounded-xl font-semibold hover:bg-[#f5f5f7] hover:border-stone-400 transition-all flex items-center gap-2">
            <Plus size={18} />+ הוסף רכב
          </button>
        </AddVehicleDialog>

        <button
          onClick={handleContinue}
          disabled={!selectedVehicleId}
          className={cn(
            'px-8 py-3 rounded-xl font-semibold transition-all flex items-center gap-2 shadow-lg',
            selectedVehicleId
              ? 'bg-[#2457F5] text-white hover:bg-[#0f44d9]'
              : 'bg-[#e7e5e4] text-stone-400 cursor-not-allowed'
          )}
        >
          המשך לפרטים
          <ArrowLeft size={16} />
        </button>
      </div>
    </motion.div>
  );
};
