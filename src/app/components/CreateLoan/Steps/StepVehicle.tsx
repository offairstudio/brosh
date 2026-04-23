import React, { useState, useEffect } from 'react';
import { useStore } from '../../../store';
import { Car, Search, CheckCircle2, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const StepVehicle = () => {
  const { loanData, updateLoanData, setStep, mode } = useStore();
  const [method, setMethod] = useState('license'); // license, levi_yitzhak, manual
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    // If we have vehicle data from smart assist or previous draft
    if (loanData.vehicle) {
      setResult(loanData.vehicle);
    }
  }, [loanData.vehicle]);

  const handleSearch = () => {
    if (!searchTerm) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      const mockResult = {
        licenseNumber: searchTerm,
        manufacturer: 'יונדאי',
        model: 'איוניק הייבריד Premium',
        year: 2021,
        price: 85000,
        mileage: 45000,
        ownership: 'פרטית',
        ownersCount: 1,
        onRoadDate: '01/2021'
      };
      setResult(mockResult);
      updateLoanData({ vehicle: mockResult });
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <div className="mb-4">
         <h3 className="text-xl font-bold text-slate-800">פרטי רכב</h3>
         <p className="text-slate-500">זיהוי הרכב המשועבד לעסקה</p>
      </div>

      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
         {/* Method Selector */}
         <div className="flex bg-slate-100 p-1 rounded-lg w-fit">
           {['license', 'levi_yitzhak', 'manual'].map((m) => (
             <button
               key={m}
               onClick={() => setMethod(m)}
               className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${method === m ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
             >
               {m === 'license' && 'מספר רישוי'}
               {m === 'levi_yitzhak' && 'קוד דגם'}
               {m === 'manual' && 'ידני'}
             </button>
           ))}
         </div>

         {/* Search Box */}
         <div className="flex gap-4 items-end">
            <div className="flex-1">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                {method === 'license' ? 'הכנס מספר רישוי' : method === 'levi_yitzhak' ? 'הכנס קוד דגם' : 'חיפוש יצרן ודגם'}
              </label>
              <div className="relative">
                <input 
                  type="text" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder={method === 'license' ? '12-345-67' : ''}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-lg tracking-wider"
                  dir="ltr"
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              </div>
            </div>
            <button 
              onClick={handleSearch}
              disabled={!searchTerm || isLoading}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2 h-[52px]"
            >
              {isLoading ? <Loader2 className="animate-spin" /> : 'חפש'}
            </button>
         </div>

         {/* Result Card */}
         <AnimatePresence>
           {result && (
             <motion.div
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               className="bg-slate-50 border border-slate-200 rounded-xl p-6 relative overflow-hidden"
             >
                <div className="absolute top-0 right-0 w-2 h-full bg-green-500" />
                <div className="flex flex-col md:flex-row gap-6">
                   <div className="w-32 h-32 bg-white rounded-lg border border-slate-200 flex items-center justify-center shrink-0">
                     <Car size={48} className="text-slate-300" />
                   </div>
                   <div className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-6">
                      <div>
                        <div className="text-xs text-slate-500">יצרן ודגם</div>
                        <div className="font-bold text-slate-900 text-lg">{result.manufacturer} {result.model}</div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-500">שנת יצור</div>
                        <div className="font-bold text-slate-900 text-lg">{result.year}</div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-500">מחיר מחירון</div>
                        <div className="font-bold text-slate-900 text-lg">₪{result.price.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-500">קילומטרז'</div>
                        <div className="font-medium text-slate-700">{result.mileage.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-500">בעלות</div>
                        <div className="font-medium text-slate-700">{result.ownership} ({result.ownersCount} בעלים)</div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-500">עליה לכביש</div>
                        <div className="font-medium text-slate-700">{result.onRoadDate}</div>
                      </div>
                   </div>
                </div>
                <div className="mt-4 flex justify-end">
                   <div className="flex items-center gap-2 text-green-700 font-bold bg-green-100 px-3 py-1 rounded-full text-sm">
                     <CheckCircle2 size={16} />
                     <span>רכב מאושר למימון</span>
                   </div>
                </div>
             </motion.div>
           )}
         </AnimatePresence>
      </div>

      <div className="flex justify-end pt-4">
        <button
          onClick={() => setStep(6)}
          disabled={!result}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white px-8 py-3 rounded-xl font-medium text-lg shadow-lg shadow-blue-600/20 transition-all"
        >
          אשר והמשך למסלולים
        </button>
      </div>
    </div>
  );
};
