import { useTranslation } from 'react-i18next';
import { useAuth } from '../../components/auth/AuthProvider';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../components/base/Card';
import { Button } from '../../components/base/Button';

export function ProfilePage() {
  const { t, i18n } = useTranslation();
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/auth/login');
  };

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'ar' : 'en';
    i18n.changeLanguage(newLang);
  };

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 pb-24">
        <h2 className="text-2xl font-bold mb-4">{t('profile.title')}</h2>
        <p className="text-gray-600 mb-6">Please sign in to view your profile</p>
        <Button onClick={() => navigate('/auth/login')}>
          {t('auth.signIn')}
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-24 bg-gray-50">
      <div className="bg-gradient-to-r from-primary to-primary-light text-white p-8 pt-12">
        <h1 className="text-3xl font-bold mb-2">{t('profile.title')}</h1>
        <p className="text-white/90">{user.email}</p>
      </div>

      <div className="p-4 space-y-4">
        <Card>
          <h3 className="font-semibold text-lg mb-3">{t('profile.account')}</h3>
          <div className="space-y-2">
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-600">{t('auth.email')}</span>
              <span className="font-medium">{user.email}</span>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="font-semibold text-lg mb-3">{t('profile.settings')}</h3>
          <div className="space-y-3">
            <div
              onClick={toggleLanguage}
              className="flex justify-between items-center py-2 cursor-pointer hover:bg-gray-50 -mx-4 px-4 rounded"
            >
              <span className="text-gray-600">{t('profile.language')}</span>
              <span className="font-medium">
                {i18n.language === 'en' ? 'English 🇺🇸' : 'العربية 🇸🇦'}
              </span>
            </div>
          </div>
        </Card>

        <Button onClick={handleSignOut} variant="outline" className="w-full">
          {t('auth.signOut')}
        </Button>
      </div>
    </div>
  );
}
