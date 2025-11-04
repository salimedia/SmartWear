import { useTranslation } from 'react-i18next';
import type { FabricAnalysis } from '../../types';
import { Card } from '../base/Card';
import { Button } from '../base/Button';

interface FabricAnalysisResultProps {
  analysis: FabricAnalysis;
  imageUrl: string;
  onSave?: () => void;
  onBack?: () => void;
}

export function FabricAnalysisResult({
  analysis,
  imageUrl,
  onSave,
  onBack,
}: FabricAnalysisResultProps) {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen pb-24 bg-gray-50">
      <div className="relative h-64 bg-gray-200">
        <img
          src={imageUrl}
          alt="Analyzed fabric"
          className="w-full h-full object-cover"
        />
        {onBack && (
          <button
            onClick={onBack}
            className="absolute top-4 left-4 bg-white rounded-full p-2 shadow-lg"
          >
            ← {t('common.back')}
          </button>
        )}
      </div>

      <div className="p-4 space-y-4">
        <Card>
          <div className="flex justify-between items-start mb-3">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {analysis.fabricType}
              </h2>
              {analysis.brand && (
                <p className="text-gray-600">{analysis.brand}</p>
              )}
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-primary">
                {analysis.qualityScore}/10
              </div>
              <p className="text-sm text-gray-500">{t('analysis.qualityScore')}</p>
            </div>
          </div>
          {analysis.price && (
            <div className="mt-3 pt-3 border-t border-gray-200">
              <p className="text-gray-600">{t('analysis.price')}</p>
              <p className="text-lg font-semibold">{analysis.price}</p>
            </div>
          )}
        </Card>

        <Card>
          <h3 className="text-lg font-semibold mb-3">{t('analysis.careInstructions')}</h3>
          <ul className="space-y-2">
            {analysis.careInstructions.map((instruction, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span className="flex-1">{instruction}</span>
              </li>
            ))}
          </ul>
        </Card>

        <div className="grid grid-cols-2 gap-4">
          <Card>
            <p className="text-gray-600 text-sm mb-1">{t('analysis.durability')}</p>
            <p className="font-semibold">{analysis.durability}</p>
          </Card>
          <Card>
            <p className="text-gray-600 text-sm mb-1">{t('analysis.comfort')}</p>
            <p className="font-semibold">{analysis.comfort}</p>
          </Card>
        </div>

        {analysis.chemicalTreatments && analysis.chemicalTreatments.length > 0 && (
          <Card>
            <h3 className="text-lg font-semibold mb-3">{t('analysis.chemicalTreatments')}</h3>
            <div className="flex flex-wrap gap-2">
              {analysis.chemicalTreatments.map((treatment, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-gray-100 rounded-full text-sm"
                >
                  {treatment}
                </span>
              ))}
            </div>
          </Card>
        )}

        {analysis.recommendations && analysis.recommendations.length > 0 && (
          <Card>
            <h3 className="text-lg font-semibold mb-3">{t('analysis.recommendations')}</h3>
            <ul className="space-y-2">
              {analysis.recommendations.map((recommendation, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-secondary mt-1">💡</span>
                  <span className="flex-1">{recommendation}</span>
                </li>
              ))}
            </ul>
          </Card>
        )}

        {onSave && (
          <Button onClick={onSave} className="w-full">
            {t('analysis.saveToWardrobe')}
          </Button>
        )}
      </div>
    </div>
  );
}
