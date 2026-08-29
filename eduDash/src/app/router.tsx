import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { DashboardLayout } from '@/app/layouts/DashboardLayout';
import { RolesPage } from '@/features/roles/pages/RolesPage';
import { AddRolePage } from '@/features/roles/pages/AddRolePage';
import { NewAdmissionPage } from '@/features/admissions/pages/NewAdmissionPage';
import { DashboardView } from '@/features/dashboard/components/DashboardView';

export const router = createBrowserRouter([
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
