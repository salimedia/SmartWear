import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../components/auth/AuthProvider';
import { FabricAnalyzer } from '../../components/fabric/FabricAnalyzer';
import { FabricAnalysisResult } from '../../components/fabric/FabricAnalysisResult';
import { supabase } from '../../lib/supabase';
import type { FabricAnalysis } from '../../types';

export function ScanPage() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [analysis, setAnalysis] = useState<FabricAnalysis | null>(null);
  const [imageData, setImageData] = useState<string | null>(null);

  const handleAnalysisComplete = (analysisData: FabricAnalysis, image: string) => {
    setAnalysis(analysisData);
    setImageData(image);
  };

  const handleSave = async () => {
    if (!analysis || !user) {
      alert(t('auth.signIn'));
      navigate('/auth/login');
      return;
    }

    try {
      const { error } = await supabase.from('scanned_items').insert({
        user_id: user.id,
        fabric_type: analysis.fabricType,
        quality_score: analysis.qualityScore,
        brand: analysis.brand || null,
        price: analysis.price || null,
        scan_mode: 'camera',
        analysis_data: analysis,
      });

      if (error) throw error;

      alert(t('common.save') + ' ' + t('common.success', 'Success!'));
      navigate('/wardrobe');
    } catch (error) {
      console.error('Error saving scan:', error);
      alert(t('common.error'));
    }
  };

  const handleBack = () => {
    setAnalysis(null);
    setImageData(null);
  };

  if (analysis && imageData) {
    return (
      <FabricAnalysisResult
        analysis={analysis}
        imageUrl={imageData}
        onSave={handleSave}
        onBack={handleBack}
      />
    );
  }

  return <FabricAnalyzer onAnalysisComplete={handleAnalysisComplete} />;
}
