import React from 'react';
import { useNavigate } from 'react-router';

export const PlaceholderPage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center h-full text-[#86868b]">
      <div className="text-center">
        <h2 className="text-[18px] font-semibold text-[#1d1d1f]">עמוד בבנייה</h2>
        <p className="text-[14px] mt-1">פרוטוטייפ זה מדגים את תהליך יצירת הבקשה בלבד.</p>
        <button
          onClick={() => navigate('/dashboard')}
          className="mt-4 text-[#2457F5] hover:underline text-[14px]"
        >
          חזור ללוח הבקרה
        </button>
      </div>
    </div>
  );
};