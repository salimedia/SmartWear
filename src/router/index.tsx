import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import { BottomNavigation } from '../components/base/BottomNavigation';
import { HomePage } from '../pages/home/HomePage';
import { ScanPage } from '../pages/scan/ScanPage';
import { WardrobePage } from '../pages/wardrobe/WardrobePage';
import { HistoryPage } from '../pages/history/HistoryPage';
import { ProfilePage } from '../pages/profile/ProfilePage';
import { LoginPage } from '../pages/auth/LoginPage';
import { SignUpPage } from '../pages/auth/SignUpPage';

function Layout() {
  return (
    <div className="relative">
      <Outlet />
      <BottomNavigation />
    </div>
  );
}

function AuthLayout() {
  return (
    <div>
      <Outlet />
    </div>
  );
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'scan',
        element: <ScanPage />,
      },
      {
        path: 'wardrobe',
        element: <WardrobePage />,
      },
      {
        path: 'history',
        element: <HistoryPage />,
      },
      {
        path: 'profile',
        element: <ProfilePage />,
      },
    ],
  },
  {
    path: '/auth',
    element: <AuthLayout />,
    children: [
      {
        path: 'login',
        element: <LoginPage />,
      },
      {
        path: 'signup',
        element: <SignUpPage />,
      },
    ],
  },
]);

export function Router() {
  return <RouterProvider router={router} />;
}
