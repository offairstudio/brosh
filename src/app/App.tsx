import React from 'react';
import { RouterProvider } from 'react-router';
import { LoanProvider } from '@/app/context/LoanContext';
import { AuthProvider } from '@/app/context/AuthContext';
import { AgentPreferencesProvider } from '@/app/context/AgentPreferencesContext';
import { DraftsProvider } from '@/app/context/DraftsContext';
import { Toaster } from 'sonner';
import { router } from './routes';

export default function App() {
  return (
    <AuthProvider>
      <AgentPreferencesProvider>
        <LoanProvider>
          <DraftsProvider>
            <Toaster position="bottom-center" richColors />
            <RouterProvider router={router} />
          </DraftsProvider>
        </LoanProvider>
      </AgentPreferencesProvider>
    </AuthProvider>
  );
}