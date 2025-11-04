import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../components/auth/AuthProvider';
import { supabase } from '../../lib/supabase';
import type { ScannedItem } from '../../types';
import { Card } from '../../components/base/Card';
import { Button } from '../../components/base/Button';
import { LoadingSpinner } from '../../components/base/LoadingSpinner';

export function HomePage() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [recentScans, setRecentScans] = useState<ScannedItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadRecentScans();
    } else {
      setLoading(false);
    }
  }, [user]);

  const loadRecentScans = async () => {
    try {
      const { data, error } = await supabase
        .from('scanned_items')
        .select('*')
        .eq('user_id', user?.id)
        .order('created_at', { ascending: false })
        .limit(5);

      if (error) throw error;
      setRecentScans(data || []);
    } catch (error) {
      console.error('Error loading recent scans:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-24 bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary to-primary-light text-white p-8 pt-12">
        <h1 className="text-3xl font-bold mb-2">{t('home.title')}</h1>
        <p className="text-white/90">{t('home.subtitle')}</p>
      </div>

      {/* Quick Scan Button */}
      <div className="px-4 -mt-6">
        <Link to="/scan">
          <Button className="w-full shadow-xl">
            <span className="text-xl mr-2">📷</span>
            {t('home.scanNow')}
          </Button>
        </Link>
      </div>

      {/* Recent Scans */}
      <div className="p-4 mt-6">
        <h2 className="text-xl font-bold mb-4">{t('home.recentScans')}</h2>

        {recentScans.length === 0 ? (
          <Card>
            <div className="text-center py-8">
              <p className="text-gray-500 mb-4">{t('home.noScans')}</p>
              <Link to="/scan">
                <Button size="sm">{t('home.scanNow')}</Button>
              </Link>
            </div>
          </Card>
        ) : (
          <div className="space-y-3">
            {recentScans.map((scan) => (
              <Link key={scan.id} to={`/wardrobe/${scan.id}`}>
                <Card className="hover:shadow-lg transition-shadow">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center text-2xl">
                      👕
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{scan.fabric_type}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-sm text-gray-500">
                          {t('analysis.qualityScore')}: {scan.quality_score}/10
                        </span>
                        {scan.brand && (
                          <>
                            <span className="text-gray-300">•</span>
                            <span className="text-sm text-gray-500">{scan.brand}</span>
                          </>
                        )}
                      </div>
                    </div>
                    <div className="text-gray-400">›</div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Features Grid */}
      <div className="p-4 mt-6">
        <div className="grid grid-cols-2 gap-4">
          <Link to="/wardrobe">
            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-2">👔</div>
              <p className="font-semibold">{t('nav.wardrobe')}</p>
            </Card>
          </Link>
          <Link to="/history">
            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-2">📋</div>
              <p className="font-semibold">{t('nav.history')}</p>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
}
