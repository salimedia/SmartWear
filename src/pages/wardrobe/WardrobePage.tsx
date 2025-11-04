import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../components/auth/AuthProvider';
import { supabase } from '../../lib/supabase';
import type { ScannedItem } from '../../types';
import { Card } from '../../components/base/Card';
import { Button } from '../../components/base/Button';
import { LoadingSpinner } from '../../components/base/LoadingSpinner';

export function WardrobePage() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [items, setItems] = useState<ScannedItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadItems();
    } else {
      setLoading(false);
    }
  }, [user]);

  const loadItems = async () => {
    try {
      const { data, error } = await supabase
        .from('scanned_items')
        .select('*')
        .eq('user_id', user?.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setItems(data || []);
    } catch (error) {
      console.error('Error loading wardrobe items:', error);
    } finally {
      setLoading(false);
    }
  };

  const getFabricEmoji = (fabricType: string) => {
    const type = fabricType.toLowerCase();
    if (type.includes('cotton')) return '🧵';
    if (type.includes('silk')) return '✨';
    if (type.includes('wool')) return '🐑';
    if (type.includes('leather')) return '🧥';
    if (type.includes('denim')) return '👖';
    return '👕';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-6">
        <h2 className="text-2xl font-bold mb-4">{t('wardrobe.title')}</h2>
        <p className="text-gray-600 mb-6 text-center">
          Please sign in to view your wardrobe
        </p>
        <Link to="/auth/login">
          <Button>{t('auth.signIn')}</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-24 bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-primary-light text-white p-8 pt-12">
        <h1 className="text-3xl font-bold mb-2">{t('wardrobe.title')}</h1>
        <p className="text-white/90">
          {items.length} {t('wardrobe.items')}
        </p>
      </div>

      {/* Content */}
      <div className="p-4">
        {items.length === 0 ? (
          <Card>
            <div className="text-center py-12">
              <div className="text-6xl mb-4">👔</div>
              <h3 className="text-xl font-semibold mb-2">{t('wardrobe.empty')}</h3>
              <p className="text-gray-500 mb-6">{t('wardrobe.addItems')}</p>
              <Link to="/scan">
                <Button>{t('home.scanNow')}</Button>
              </Link>
            </div>
          </Card>
        ) : (
          <div className="space-y-3">
            {items.map((item) => (
              <Link key={item.id} to={`/wardrobe/${item.id}`}>
                <Card className="hover:shadow-lg transition-shadow">
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center text-4xl">
                      {getFabricEmoji(item.fabric_type)}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{item.fabric_type}</h3>
                      {item.brand && (
                        <p className="text-sm text-gray-600 mb-1">{item.brand}</p>
                      )}
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          <span className="text-primary font-semibold">
                            {item.quality_score}
                          </span>
                          <span className="text-gray-400">/10</span>
                        </div>
                        {item.price && (
                          <>
                            <span className="text-gray-300">•</span>
                            <span className="text-sm text-gray-500">{item.price}</span>
                          </>
                        )}
                      </div>
                    </div>
                    <div className="text-gray-400 text-2xl">›</div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
