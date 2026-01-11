'use client';

import { Lightbulb, RefreshCw, Palette, Save, Check, Sun, Moon, FileText, Sparkles, Layout, Wrench, Share2 } from 'lucide-react';
import { useState } from 'react';
import type { DesignSystem } from '@/types/design-system';
import ColorPalette from './ColorPalette';
import FontPairingDisplay from './FontPairingDisplay';
import DesignPersonalityDisplay from './DesignPersonalityDisplay';
import DesignRationaleDisplay from './DesignRationaleDisplay';
import ComponentIntelligencePanel from './ComponentIntelligencePanel';
import AccessibilityPanel from './AccessibilityPanel';
import ComponentPreview from './ComponentPreview';
import ExportPanel from './ExportPanel';
import ColorRefinementPanel from './ColorRefinementPanel';
import SharePanel from './SharePanel';
import ComponentCodeExport from './ComponentCodeExport';
import TypographyScaleDisplay from './TypographyScaleDisplay';
import ComponentPlayground from './ComponentPlayground';
import type { ColorPalette as ColorPaletteType } from '@/types/design-system';

interface DesignSystemPreviewProps {
  designSystem: DesignSystem;
  onRegenerate: () => void;
  onColorChange?: (mode: 'light' | 'dark', colorKey: string, newColor: string) => void;
  onColorSystemChange?: (refinedColorSystem: { light: ColorPaletteType; dark: ColorPaletteType }) => void;
  onSave?: () => void;
  isSaved?: boolean;
}

type TabType = 'overview' | 'design-system' | 'components' | 'tools' | 'export';

export default function DesignSystemPreview({ designSystem, onRegenerate, onColorChange, onColorSystemChange, onSave, isSaved = false }: DesignSystemPreviewProps) {
  const [editMode, setEditMode] = useState(false);
  const [previewMode, setPreviewMode] = useState<'light' | 'dark'>('light');
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  const handleRefinementApply = (refinedColorSystem: { light: ColorPaletteType; dark: ColorPaletteType }) => {
    if (onColorSystemChange) {
      onColorSystemChange(refinedColorSystem);
    }
  };

  const tabs = [
    { id: 'overview' as TabType, label: 'Overview', icon: FileText },
    { id: 'design-system' as TabType, label: 'Design System', icon: Sparkles },
    { id: 'components' as TabType, label: 'Components', icon: Layout },
    { id: 'tools' as TabType, label: 'Tools', icon: Wrench },
    { id: 'export' as TabType, label: 'Export & Share', icon: Share2 },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto animate-fade-in">
      {/* Header Section - Always Visible */}
      <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 border border-gray-100 mb-6">
        <div className="flex flex-col gap-4">
          {/* Title and Info */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Lightbulb className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-500 flex-shrink-0" />
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 break-words">{designSystem.projectTitle}</h2>
            </div>
            {designSystem.tagline && (
              <p className="text-gray-600 text-sm sm:text-base md:text-lg">{designSystem.tagline}</p>
            )}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-3">
              <span className="inline-flex items-center px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium bg-purple-100 text-purple-800">
                {designSystem.appType}
              </span>
              <span className="inline-flex items-center px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium bg-blue-100 text-blue-800">
                {designSystem.designPersonality.tone}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-2">
            {onSave && (
              <button
                onClick={onSave}
                className={`flex items-center gap-2 px-3 sm:px-4 py-2 border rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                  isSaved
                    ? 'border-green-600 bg-green-50 text-green-700 cursor-default'
                    : 'border-indigo-600 bg-indigo-600 text-white hover:bg-indigo-700'
                }`}
                aria-label={isSaved ? 'Design saved to history' : 'Save design to history'}
                disabled={isSaved}
              >
                {isSaved ? (
                  <>
                    <Check className="w-3 h-3 sm:w-4 sm:h-4" aria-hidden="true" />
                    <span className="hidden xs:inline">Saved</span>
                  </>
                ) : (
                  <>
                    <Save className="w-3 h-3 sm:w-4 sm:h-4" aria-hidden="true" />
                    <span className="hidden xs:inline">Save</span>
                  </>
                )}
              </button>
            )}
            <button
              onClick={() => setEditMode(!editMode)}
              className={`flex items-center gap-2 px-3 sm:px-4 py-2 border rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                editMode
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                  : 'border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
              aria-label="Toggle color customization mode"
            >
              <Palette className="w-3 h-3 sm:w-4 sm:h-4" aria-hidden="true" />
              <span className="hidden xs:inline">{editMode ? 'Editing' : 'Customize'}</span>
            </button>
            <button
              onClick={onRegenerate}
              className="flex items-center gap-2 px-3 sm:px-4 py-2 border border-gray-300 rounded-lg text-xs sm:text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              aria-label="Regenerate design system with same parameters"
            >
              <RefreshCw className="w-3 h-3 sm:w-4 sm:h-4" aria-hidden="true" />
              <span className="hidden xs:inline">Regenerate</span>
            </button>
          </div>

          {designSystem.generatedAt && (
            <p className="text-xs text-gray-400">
              Generated on {new Date(designSystem.generatedAt).toLocaleString()}
            </p>
          )}
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-t-2xl shadow-lg border border-gray-100 border-b-0">
        <div className="flex overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 font-medium text-sm border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-indigo-600 text-indigo-600 bg-indigo-50'
                    : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-b-2xl shadow-lg p-8 border border-gray-100 border-t-0">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {designSystem.rationale && (
              <DesignRationaleDisplay rationale={designSystem.rationale} />
            )}

            {/* Quick Color Preview */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Color Palette Preview</h3>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
                {Object.entries(designSystem.colorSystem.light).slice(0, 6).map(([key, color]) => (
                  <div key={key} className="text-center">
                    <div
                      className="w-full h-20 rounded-lg shadow-md mb-2"
                      style={{ backgroundColor: color }}
                    />
                    <p className="text-xs font-medium text-gray-700 capitalize">{key}</p>
                    <p className="text-xs text-gray-500">{color}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Font Preview */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Typography Preview</h3>
              <div className="space-y-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-2">Heading Font</p>
                  <p className="text-2xl font-bold" style={{ fontFamily: designSystem.fontPairing.heading }}>
                    {designSystem.fontPairing.heading}
                  </p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-2">Body Font</p>
                  <p className="text-lg" style={{ fontFamily: designSystem.fontPairing.body }}>
                    {designSystem.fontPairing.body}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Design System Tab */}
        {activeTab === 'design-system' && (
          <div className="space-y-8">
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Color System</h3>
                <button
                  onClick={() => setPreviewMode(previewMode === 'light' ? 'dark' : 'light')}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-all hover:scale-105"
                  style={{
                    backgroundColor: previewMode === 'dark' ? '#1F2937' : '#FFFFFF',
                    borderColor: previewMode === 'dark' ? '#374151' : '#E5E7EB',
                    color: previewMode === 'dark' ? '#FFFFFF' : '#111827',
                  }}
                >
                  {previewMode === 'light' ? (
                    <>
                      <Sun className="w-5 h-5" />
                      <span className="font-semibold">Light Mode</span>
                    </>
                  ) : (
                    <>
                      <Moon className="w-5 h-5" />
                      <span className="font-semibold">Dark Mode</span>
                    </>
                  )}
                </button>
              </div>

              {editMode && onColorChange && (
                <div className="mb-4 p-3 bg-indigo-50 border border-indigo-200 rounded-lg">
                  <p className="text-sm text-indigo-800">
                    <strong>🎨 Customization Mode:</strong> Click on any color card to customize it with the color picker.
                  </p>
                </div>
              )}

              <div className="space-y-8">
                <ColorPalette
                  palette={designSystem.colorSystem.light}
                  mode="light"
                  editable={editMode}
                  onColorChange={(colorKey, newColor) => onColorChange?.('light', colorKey, newColor)}
                />
                <ColorPalette
                  palette={designSystem.colorSystem.dark}
                  mode="dark"
                  editable={editMode}
                  onColorChange={(colorKey, newColor) => onColorChange?.('dark', colorKey, newColor)}
                />
              </div>
            </div>

            <FontPairingDisplay
              fontPairing={designSystem.fontPairing}
              projectTitle={designSystem.projectTitle}
            />

            <TypographyScaleDisplay
              fontPairing={designSystem.fontPairing}
              primaryColor={designSystem.colorSystem.light.primary}
            />

            <DesignPersonalityDisplay
              personality={designSystem.designPersonality}
              primaryColor={designSystem.colorSystem.light.primary}
            />
          </div>
        )}

        {/* Components Tab */}
        {activeTab === 'components' && (
          <div className="space-y-8">
            <ComponentPlayground designSystem={designSystem} />

            <ComponentPreview designSystem={designSystem} mode={previewMode} />

            {designSystem.componentIntelligence && (
              <ComponentIntelligencePanel
                intelligence={designSystem.componentIntelligence}
                designSystem={designSystem}
              />
            )}
          </div>
        )}

        {/* Tools Tab */}
        {activeTab === 'tools' && (
          <div className="space-y-8">
            <ColorRefinementPanel
              designSystem={designSystem}
              onRefinementApply={handleRefinementApply}
            />

            <AccessibilityPanel designSystem={designSystem} />
          </div>
        )}

        {/* Export & Share Tab */}
        {activeTab === 'export' && (
          <div className="space-y-8">
            <ComponentCodeExport designSystem={designSystem} />
            <ExportPanel designSystem={designSystem} />
            <SharePanel designSystem={designSystem} />
          </div>
        )}
      </div>
    </div>
  );
}
