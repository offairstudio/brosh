import { createBrowserRouter, Navigate } from 'react-router';
import { AppLayout } from './components/layout/AppLayout';
import { ProtectedRoute } from './components/layout/ProtectedRoute';
import { LoginPage } from './components/pages/LoginPage';
import { DashboardPage } from './components/pages/DashboardPage';
import { LoanCreationPage } from './components/pages/LoanCreationPage';
import { LoanDetailPage } from './components/pages/LoanDetailPage';
import { RequestsPage } from './components/pages/RequestsPage';
import { PlaceholderPage } from './components/pages/PlaceholderPage';
import { DocumentsPage } from './components/pages/DocumentsPage';
import { CustomersPage } from './components/pages/CustomersPage';

export const router = createBrowserRouter([
  {
    path: '/login',
    Component: LoginPage,
  },
  {
    path: '/',
    Component: ProtectedRoute,
    children: [
      {
        Component: AppLayout,
        children: [
          { index: true, element: <Navigate to="/dashboard" replace /> },
          { path: 'dashboard', Component: DashboardPage },
          { path: 'requests', Component: RequestsPage },
          { path: 'documents', Component: DocumentsPage },
          { path: 'customers', Component: CustomersPage },
        ],
      },
      // Loan process pages without main navigation
      { path: 'loans/new', Component: LoanCreationPage },
      { path: 'loans/:id', Component: LoanDetailPage },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/login" replace />,
  },
]);