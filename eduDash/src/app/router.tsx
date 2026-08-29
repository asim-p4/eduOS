import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { DashboardLayout } from '@/app/layouts/DashboardLayout';
import { RolesPage } from '@/features/roles/pages/RolesPage';
import { AddRolePage } from '@/features/roles/pages/AddRolePage';
import { NewAdmissionPage } from '@/features/admissions/pages/NewAdmissionPage';
import { LoginPage } from '@/features/auth/pages/LoginPage';
import { VerifyOtpPage } from '@/features/auth/pages/VerifyOtpPage';
import { SetPasswordPage } from '@/features/auth/pages/SetPasswordPage';

export const router = createBrowserRouter([
  // Public Auth Routes
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/verify-otp',
    element: <VerifyOtpPage />,
  },
  {
    path: '/set-password',
    element: <SetPasswordPage />,
  },

  // Main Dashboard App Routes
  {
    path: '/',
    element: <DashboardLayout />,
    children: [
      {
        path: 'roles',
        element: <RolesPage />,
      },
      {
        path: 'roles/create',
        element: <AddRolePage />,
      },
      {
        path: 'admissions',
        element: <NewAdmissionPage />,
      },
    ],
  },
]);

export const AppRouter = () => {
  return <RouterProvider router={router} />;
};
