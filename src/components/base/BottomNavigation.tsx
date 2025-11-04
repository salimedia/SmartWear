import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export function BottomNavigation() {
  const location = useLocation();
  const { t } = useTranslation();

  const navItems = [
    { path: '/', label: t('nav.home'), icon: '🏠' },
    { path: '/wardrobe', label: t('nav.wardrobe'), icon: '👔' },
    { path: '/scan', label: '', icon: '📷', isScanButton: true },
    { path: '/history', label: t('nav.history'), icon: '📋' },
    { path: '/profile', label: t('nav.profile'), icon: '👤' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
      <div className="flex items-center justify-around h-16 max-w-screen-sm mx-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;

          if (item.isScanButton) {
            return (
              <Link
                key={item.path}
                to={item.path}
                className="flex flex-col items-center justify-center -mt-8"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-primary-light shadow-lg flex items-center justify-center text-3xl hover:shadow-xl transition-all transform hover:scale-105">
                  {item.icon}
                </div>
              </Link>
            );
          }

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center justify-center flex-1 h-full transition-colors ${
                isActive
                  ? 'text-primary'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <span className="text-2xl mb-1">{item.icon}</span>
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
