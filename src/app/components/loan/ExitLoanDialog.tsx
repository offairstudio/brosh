import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/app/components/ui/dialog";
import { AlertTriangle, X } from 'lucide-react';
import { useNavigate } from 'react-router';

interface ExitLoanDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const ExitLoanDialog: React.FC<ExitLoanDialogProps> = ({ open, onOpenChange }) => {
  const navigate = useNavigate();

  const handleExit = () => {
    onOpenChange(false);
    navigate('/');
  };

  const handleCancel = () => {
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[420px] p-0 bg-white rounded-2xl border-0" dir="rtl">
        <div className="p-6 flex flex-col gap-5">
          {/* Header */}
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-[#fef2f2] flex items-center justify-center shrink-0">
              <AlertTriangle size={24} className="text-[#e7000b]" />
            </div>
            <div className="flex-1">
              <DialogTitle className="text-[18px] font-bold text-[#1d1d1f] mb-1 text-right">
                לצאת מתהליך הבקשה?
              </DialogTitle>
              <DialogDescription className="text-[14px] text-[#86868b] leading-[21px] text-right">
                התהליך יישמר אוטומטית כטיוטה ותוכל לחזור להשלים אותו בכל עת מדף הבית.
              </DialogDescription>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={handleCancel}
              className="flex-1 h-[44px] bg-[#f5f5f7] hover:bg-[#e5e5ea] text-[#1d1d1f] rounded-[12px] font-semibold text-[14px] transition-all"
            >
              המשך בתהליך
            </button>
            <button
              onClick={handleExit}
              className="flex-1 h-[44px] bg-[#2457F5] hover:bg-[#0f44d9] text-white rounded-[12px] font-semibold text-[14px] transition-all shadow-lg"
            >
              שמור וצא
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
