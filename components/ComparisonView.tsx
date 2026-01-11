'use client';

import { X, ArrowLeftRight } from 'lucide-react';
import type { SavedDesign } from '@/hooks/useDesignHistory';
import ColorPalette from './ColorPalette';
import FontPairingDisplay from './FontPairingDisplay';

interface ComparisonViewProps {
  design1: SavedDesign;
  design2: SavedDesign;
  onClose: () => void;
  onSwap?: () => void;
}

export default function ComparisonView({ design1, design2, onClose, onSwap }: ComparisonViewProps) {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 overflow-y-auto">
      <div className="min-h-screen py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="bg-white rounded-t-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Design Comparison</h2>
                <p className="text-sm text-gray-600 mt-1">Compare two design systems side-by-side</p>
              </div>
              <div className="flex gap-2">
                {onSwap && (
                  <button
                    onClick={onSwap}
                    className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                    aria-label="Swap designs"
                  >
                    <ArrowLeftRight className="w-4 h-4" />
                    Swap
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium text-gray-700 transition-colors"
                  aria-label="Close comparison view"
                >
                  <X className="w-4 h-4" />
                  Close
                </button>
              </div>
            </div>
          </div>

          {/* Comparison Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 bg-gray-50 p-6 rounded-b-2xl shadow-lg border-x border-b border-gray-100">
            {/* Design 1 */}
            <DesignComparisonCard design={design1} label="Design A" />

            {/* Design 2 */}
            <DesignComparisonCard design={design2} label="Design B" />
          </div>
        </div>
      </div>
    </div>
  );
}

interface DesignComparisonCardProps {
  design: SavedDesign;
  label: string;
}

function DesignComparisonCard({ design, label }: DesignComparisonCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-500 px-6 py-4">
        <div className="flex items-center justify-between">
          <span className="text-white font-bold text-lg">{label}</span>
          <span className="text-white/80 text-xs">{formatDate(design.savedAt)}</span>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Project Info */}
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-1">{design.savedName}</h3>
          <p className="text-sm text-gray-600 mb-2">{design.projectTitle}</p>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
              {design.appType}
            </span>
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              {design.designPersonality.tone}
            </span>
          </div>
        </div>

        {/* Color System */}
        <div>
          <h4 className="text-sm font-bold text-gray-900 mb-3 uppercase tracking-wide">Colors</h4>
          <div className="space-y-4">
            {/* Light Mode */}
            <div>
              <p className="text-xs text-gray-500 mb-2 font-medium">Light Mode</p>
              <div className="grid grid-cols-2 gap-2">
                <ColorSwatch color={design.colorSystem.light.primary} label="Primary" />
                <ColorSwatch color={design.colorSystem.light.secondary} label="Secondary" />
                <ColorSwatch color={design.colorSystem.light.accent} label="Accent" />
                <ColorSwatch color={design.colorSystem.light.background} label="Background" />
              </div>
            </div>

            {/* Dark Mode */}
            <div>
              <p className="text-xs text-gray-500 mb-2 font-medium">Dark Mode</p>
              <div className="grid grid-cols-2 gap-2">
                <ColorSwatch color={design.colorSystem.dark.primary} label="Primary" />
                <ColorSwatch color={design.colorSystem.dark.secondary} label="Secondary" />
                <ColorSwatch color={design.colorSystem.dark.accent} label="Accent" />
                <ColorSwatch color={design.colorSystem.dark.background} label="Background" />
              </div>
            </div>
          </div>
        </div>

        {/* Typography */}
        <div>
          <h4 className="text-sm font-bold text-gray-900 mb-3 uppercase tracking-wide">Typography</h4>
          <div className="space-y-3">
            <div>
              <p className="text-xs text-gray-500 mb-1">Heading Font</p>
              <p className="font-bold text-lg" style={{ fontFamily: design.fontPairing.heading }}>
                {design.fontPairing.heading}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Body Font</p>
              <p className="text-base" style={{ fontFamily: design.fontPairing.body }}>
                {design.fontPairing.body}
              </p>
            </div>
          </div>
        </div>

        {/* Design Personality */}
        <div>
          <h4 className="text-sm font-bold text-gray-900 mb-3 uppercase tracking-wide">Personality</h4>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-600">Tone</span>
              <span className="text-xs font-medium text-gray-900">{design.designPersonality.tone}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-600">Border Radius</span>
              <span className="text-xs font-medium text-gray-900">{design.designPersonality.borderRadius}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-600">Button Style</span>
              <span className="text-xs font-medium text-gray-900 capitalize">{design.designPersonality.buttonStyle}</span>
            </div>
          </div>
        </div>

        {/* Rationale Preview */}
        {design.rationale && (
          <div>
            <h4 className="text-sm font-bold text-gray-900 mb-2 uppercase tracking-wide">Key Insight</h4>
            <p className="text-xs text-gray-700 italic line-clamp-3">
              {design.rationale.overview}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

interface ColorSwatchProps {
  color: string;
  label: string;
}

function ColorSwatch({ color, label }: ColorSwatchProps) {
  return (
    <div className="flex items-center gap-2">
      <div
        className="w-10 h-10 rounded border border-gray-200 flex-shrink-0"
        style={{ backgroundColor: color }}
        title={color}
      />
      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium text-gray-700 truncate">{label}</p>
        <p className="text-xs text-gray-500 font-mono truncate">{color}</p>
      </div>
    </div>
  );
}
