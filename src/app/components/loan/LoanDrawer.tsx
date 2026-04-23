import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { LoanDetailPage } from '../pages/LoanDetailPage';

interface LoanDrawerProps {
  loanId: string | null;
  onClose: () => void;
}

export const LoanDrawer = ({ loanId, onClose }: LoanDrawerProps) => {
  return (
    <AnimatePresence>
      {loanId && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/20 backdrop-blur-[2px] z-[100]"
          />
          
          {/* Drawer */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 left-0 w-full max-w-[1200px] bg-white shadow-2xl z-[101] overflow-hidden flex flex-col"
          >
            {/* Header / Close Button */}
            <div className="absolute top-4 right-4 z-[110]">
              <button
                onClick={onClose}
                className="p-2 bg-[#f5f5f7] hover:bg-[#e5e5ea] rounded-full text-[#86868b] transition-colors shadow-sm"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content Container - Use the existing LoanDetailPage */}
            <div className="flex-1 overflow-y-auto">
              <LoanDetailPage drawerMode={true} drawerId={loanId} />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
