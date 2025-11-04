import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../components/auth/AuthProvider';
import { supabase } from '../../lib/supabase';
import type { ScannedItem } from '../../types';
import { Card } from '../../components/base/Card';
import { LoadingSpinner } from '../../components/base/LoadingSpinner';

export function HistoryPage() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [items, setItems] = useState<ScannedItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadHistory();
    } else {
      setLoading(false);
    }
  }, [user]);

  const loadHistory = async () => {
    try {
      const { data, error } = await supabase
        .from('scanned_items')
        .select('*')
        .eq('user_id', user?.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setItems(data || []);
    } catch (error) {
      console.error('Error loading history:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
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
      <div className="bg-gradient-to-r from-primary to-primary-light text-white p-8 pt-12">
        <h1 className="text-3xl font-bold mb-2">{t('nav.history')}</h1>
        <p className="text-white/90">{items.length} scans</p>
      </div>

      <div className="p-4">
        {items.length === 0 ? (
          <Card>
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📋</div>
              <h3 className="text-xl font-semibold mb-2">No scan history</h3>
              <p className="text-gray-500">Your scan history will appear here</p>
            </div>
          </Card>
        ) : (
          <div className="space-y-3">
            {items.map((item) => (
              <Link key={item.id} to={`/wardrobe/${item.id}`}>
                <Card className="hover:shadow-lg transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary-light/20 rounded-lg flex items-center justify-center text-2xl">
                      📷
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold">{item.fabric_type}</h3>
                        <span className="text-xs text-gray-500">
                          {formatDate(item.created_at)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-primary font-semibold">
                          {item.quality_score}/10
                        </span>
                        <span className="text-gray-300">•</span>
                        <span className="text-gray-500">{item.scan_mode}</span>
                        {item.brand && (
                          <>
                            <span className="text-gray-300">•</span>
                            <span className="text-gray-500">{item.brand}</span>
                          </>
                        )}
                      </div>
                    </div>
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
