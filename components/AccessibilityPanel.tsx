'use client';

import { Shield, Check, X, AlertTriangle, Info } from 'lucide-react';
import { getContrastRatio, getWCAGLevel } from '@/utils/colorUtils';
import type { DesignSystem } from '@/types/design-system';

interface AccessibilityPanelProps {
  designSystem: DesignSystem;
}

interface ColorPair {
  name: string;
  foreground: string;
  background: string;
  description: string;
}

export default function AccessibilityPanel({ designSystem }: AccessibilityPanelProps) {
  const { colorSystem } = designSystem;

  // Define important color pairs to check
  const colorPairs: ColorPair[] = [
    {
      name: 'Text on Background',
      foreground: colorSystem.light.text,
      background: colorSystem.light.background,
      description: 'Primary text readability',
    },
    {
      name: 'Primary on Background',
      foreground: colorSystem.light.primary,
      background: colorSystem.light.background,
      description: 'Interactive elements',
    },
    {
      name: 'White Text on Primary',
      foreground: '#FFFFFF',
      background: colorSystem.light.primary,
      description: 'Buttons and CTAs',
    },
    {
      name: 'Black Text on Primary',
      foreground: '#000000',
      background: colorSystem.light.primary,
      description: 'Alternative button style',
    },
    {
      name: 'Secondary on Background',
      foreground: colorSystem.light.secondary,
      background: colorSystem.light.background,
      description: 'Secondary elements',
    },
    {
      name: 'Error on Background',
      foreground: colorSystem.light.error,
      background: colorSystem.light.background,
      description: 'Error messages',
    },
    {
      name: 'Success on Background',
      foreground: colorSystem.light.success,
      background: colorSystem.light.background,
      description: 'Success messages',
    },
  ];

  // Calculate overall score
  const totalPairs = colorPairs.length;
  const passingPairs = colorPairs.filter(pair => {
    const level = getWCAGLevel(pair.foreground, pair.background);
    return level === 'AA' || level === 'AAA';
  }).length;
  const score = Math.round((passingPairs / totalPairs) * 100);

  // Determine score color and grade
  const getScoreGrade = () => {
    if (score >= 90) return { grade: 'A+', color: 'text-green-600', bgColor: 'bg-green-50', borderColor: 'border-green-200' };
    if (score >= 80) return { grade: 'A', color: 'text-green-600', bgColor: 'bg-green-50', borderColor: 'border-green-200' };
    if (score >= 70) return { grade: 'B', color: 'text-blue-600', bgColor: 'bg-blue-50', borderColor: 'border-blue-200' };
    if (score >= 60) return { grade: 'C', color: 'text-yellow-600', bgColor: 'bg-yellow-50', borderColor: 'border-yellow-200' };
    return { grade: 'D', color: 'text-red-600', bgColor: 'bg-red-50', borderColor: 'border-red-200' };
  };

  const scoreGrade = getScoreGrade();

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 border border-blue-100">
      {/* Header with Score */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-600 rounded-lg">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-900">Accessibility Score</h3>
            <p className="text-sm text-gray-600">WCAG 2.1 color contrast analysis</p>
          </div>
        </div>

        <div className={`${scoreGrade.bgColor} ${scoreGrade.borderColor} border-2 rounded-xl p-4 text-center min-w-[100px]`}>
          <div className={`text-3xl font-bold ${scoreGrade.color}`}>{score}%</div>
          <div className={`text-lg font-bold ${scoreGrade.color}`}>Grade {scoreGrade.grade}</div>
          <div className="text-xs text-gray-600 mt-1">{passingPairs}/{totalPairs} passing</div>
        </div>
      </div>

      {/* Info Banner */}
      <div className="mb-6 p-4 bg-blue-100 border border-blue-200 rounded-lg flex items-start gap-3">
        <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
        <div className="text-sm text-blue-900">
          <strong className="font-semibold">What is WCAG?</strong> Web Content Accessibility Guidelines ensure
          your design is readable for everyone, including people with visual impairments. AA is the standard for most websites.
        </div>
      </div>

      {/* Color Pairs Analysis */}
      <div className="space-y-3">
        <h4 className="font-bold text-gray-900 mb-3">Color Contrast Analysis</h4>
        {colorPairs.map((pair, index) => {
          const ratio = getContrastRatio(pair.foreground, pair.background);
          const level = getWCAGLevel(pair.foreground, pair.background);
          const levelLarge = getWCAGLevel(pair.foreground, pair.background, true);

          return (
            <ColorPairRow
              key={index}
              pair={pair}
              ratio={ratio}
              level={level}
              levelLarge={levelLarge}
            />
          );
        })}
      </div>

      {/* Summary */}
      <div className="mt-6 p-4 bg-white rounded-lg border border-gray-200">
        <h5 className="font-semibold text-gray-900 mb-2">Recommendation</h5>
        {score >= 80 ? (
          <p className="text-sm text-gray-700">
            ✅ Excellent! Your color system meets accessibility standards for most use cases.
            Users with visual impairments will be able to read your content easily.
          </p>
        ) : score >= 60 ? (
          <p className="text-sm text-gray-700">
            ⚠️ Good start, but some color pairs need improvement. Review the failing combinations
            and consider adjusting colors for better contrast.
          </p>
        ) : (
          <p className="text-sm text-gray-700">
            ❌ Several color combinations don't meet accessibility standards. Consider increasing
            contrast between text and backgrounds to ensure your design is accessible to all users.
          </p>
        )}
      </div>
    </div>
  );
}

interface ColorPairRowProps {
  pair: ColorPair;
  ratio: number;
  level: 'AAA' | 'AA' | 'Fail';
  levelLarge: 'AAA' | 'AA' | 'Fail';
}

function ColorPairRow({ pair, ratio, level, levelLarge }: ColorPairRowProps) {
  const getLevelIcon = (lvl: 'AAA' | 'AA' | 'Fail') => {
    if (lvl === 'AAA') return <Check className="w-4 h-4 text-green-600" />;
    if (lvl === 'AA') return <Check className="w-4 h-4 text-blue-600" />;
    return <X className="w-4 h-4 text-red-600" />;
  };

  const getLevelBadge = (lvl: 'AAA' | 'AA' | 'Fail', isLarge = false) => {
    const baseClasses = 'px-2 py-0.5 rounded text-xs font-semibold';
    if (lvl === 'AAA') return <span className={`${baseClasses} bg-green-100 text-green-700`}>AAA</span>;
    if (lvl === 'AA') return <span className={`${baseClasses} bg-blue-100 text-blue-700`}>AA</span>;
    return <span className={`${baseClasses} bg-red-100 text-red-700 flex items-center gap-1`}>
      <AlertTriangle className="w-3 h-3" />
      Fail
    </span>;
  };

  const overallPass = level === 'AA' || level === 'AAA';

  return (
    <div className={`bg-white rounded-lg p-4 border-2 transition-all ${
      overallPass ? 'border-gray-200' : 'border-red-200 bg-red-50/30'
    }`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            {getLevelIcon(level)}
            <div>
              <h6 className="font-semibold text-gray-900">{pair.name}</h6>
              <p className="text-xs text-gray-600">{pair.description}</p>
            </div>
          </div>

          {/* Color Preview */}
          <div className="flex items-center gap-3 mt-3">
            <div
              className="h-10 w-20 rounded border border-gray-300 flex items-center justify-center text-xs font-mono"
              style={{ backgroundColor: pair.background, color: pair.foreground }}
            >
              Aa
            </div>
            <div className="text-xs text-gray-600">
              <div className="font-mono">{pair.foreground}</div>
              <div className="font-mono">{pair.background}</div>
            </div>
          </div>
        </div>

        <div className="text-right">
          <div className="text-sm font-mono font-bold text-gray-900 mb-2">
            {ratio.toFixed(2)}:1
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-1 text-xs">
              <span className="text-gray-600">Normal:</span>
              {getLevelBadge(level)}
            </div>
            <div className="flex items-center gap-1 text-xs">
              <span className="text-gray-600">Large:</span>
              {getLevelBadge(levelLarge, true)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
