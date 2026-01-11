'use client';

import { memo, useState } from 'react';
import { Clock, Trash2, Copy, Palette, GitCompare, X, Check, Lightbulb, Zap, Save } from 'lucide-react';
import type { SavedDesign } from '@/hooks/useDesignHistory';

interface SavedDesignsGridProps {
  designs: SavedDesign[];
  onLoad: (id: string) => void;
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
  onCompare?: (design1Id: string, design2Id: string) => void;
  maxDesigns: number;
}

interface DesignCardProps {
  design: SavedDesign;
  onLoad: () => void;
  onDelete: () => void;
  onDuplicate: () => void;
  compareMode?: boolean;
  isSelected?: boolean;
  onSelect?: () => void;
}

const DesignCard = memo(function DesignCard({ design, onLoad, onDelete, onDuplicate, compareMode, isSelected, onSelect }: DesignCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const primaryColor = design.colorSystem.light.primary;
  const secondaryColor = design.colorSystem.light.secondary;
  const headingFont = design.fontPairing.heading;
  const bodyFont = design.fontPairing.body;

  return (
    <div
      className={`group bg-white rounded-xl border-2 transition-all hover:shadow-lg overflow-hidden cursor-pointer ${
        isSelected ? 'border-indigo-600 ring-2 ring-indigo-300' : 'border-gray-200 hover:border-indigo-400'
      }`}
      onClick={compareMode ? onSelect : undefined}
    >
      {/* Color Preview Header */}
      <div className="h-24 relative" style={{ background: `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)` }}>
        <div className="absolute inset-0 bg-black/20" />
        {compareMode && (
          <div className="absolute top-3 left-3">
            <div className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-colors ${
              isSelected ? 'bg-indigo-600 border-indigo-600' : 'bg-white/90 border-white'
            }`}>
              {isSelected && <Check className="w-4 h-4 text-white" />}
            </div>
          </div>
        )}
        <div className="absolute top-3 right-3 flex gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDuplicate();
            }}
            className="p-2 bg-white/90 hover:bg-white rounded-lg transition-all opacity-0 group-hover:opacity-100"
            aria-label="Duplicate design"
            title="Duplicate"
          >
            <Copy className="w-4 h-4 text-gray-700" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="p-2 bg-white/90 hover:bg-white rounded-lg transition-all opacity-0 group-hover:opacity-100"
            aria-label="Delete design"
            title="Delete"
          >
            <Trash2 className="w-4 h-4 text-red-600" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-900 mb-1 truncate">{design.savedName}</h3>
        <p className="text-sm text-gray-500 mb-3 truncate">{design.projectTitle}</p>

        {/* Font Preview */}
        <div className="mb-4 space-y-1">
          <div className="flex items-center gap-2 text-xs text-gray-600">
            <Palette className="w-3 h-3" />
            <span className="font-medium">{headingFont}</span>
            <span className="text-gray-400">/</span>
            <span>{bodyFont}</span>
          </div>
        </div>

        {/* Color Swatches */}
        <div className="flex gap-1.5 mb-4">
          <div
            className="flex-1 h-8 rounded border border-gray-200"
            style={{ backgroundColor: primaryColor }}
            title={`Primary: ${primaryColor}`}
          />
          <div
            className="flex-1 h-8 rounded border border-gray-200"
            style={{ backgroundColor: secondaryColor }}
            title={`Secondary: ${secondaryColor}`}
          />
          <div
            className="flex-1 h-8 rounded border border-gray-200"
            style={{ backgroundColor: design.colorSystem.light.accent }}
            title={`Accent: ${design.colorSystem.light.accent}`}
          />
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <Clock className="w-3 h-3" />
            <span>{formatDate(design.savedAt)}</span>
          </div>
          {!compareMode && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onLoad();
              }}
              className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors"
            >
              Load
            </button>
          )}
          {compareMode && isSelected && (
            <span className="text-xs font-medium text-indigo-600">Selected</span>
          )}
        </div>
      </div>
    </div>
  );
});

export default function SavedDesignsGrid({ designs, onLoad, onDelete, onDuplicate, onCompare, maxDesigns }: SavedDesignsGridProps) {
  const designsCount = designs.length;
  const remainingSlots = Math.max(0, maxDesigns - designsCount);
  const [compareMode, setCompareMode] = useState(false);
  const [selectedDesigns, setSelectedDesigns] = useState<string[]>([]);

  const handleToggleCompareMode = () => {
    setCompareMode(!compareMode);
    setSelectedDesigns([]);
  };

  const handleSelectDesign = (id: string) => {
    if (selectedDesigns.includes(id)) {
      setSelectedDesigns(selectedDesigns.filter(designId => designId !== id));
    } else {
      if (selectedDesigns.length < 2) {
        setSelectedDesigns([...selectedDesigns, id]);
      }
    }
  };

  const handleCompareClick = () => {
    if (selectedDesigns.length === 2 && onCompare) {
      onCompare(selectedDesigns[0], selectedDesigns[1]);
      setCompareMode(false);
      setSelectedDesigns([]);
    }
  };

  if (designsCount === 0) {
    return (
      <div className="text-center py-16 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Empty State Icon */}
          <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-purple-100 to-indigo-100 rounded-full flex items-center justify-center">
            <Palette className="w-12 h-12 text-indigo-600" />
          </div>

          {/* Title & Description */}
          <h3 className="text-2xl font-bold text-gray-900 mb-3">No Saved Designs Yet</h3>
          <p className="text-gray-600 mb-8 max-w-lg mx-auto">
            Start creating your design systems and save them here for easy access. You can save up to <span className="font-semibold text-indigo-600">{maxDesigns} designs</span>.
          </p>

          {/* Quick Tips */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="w-10 h-10 mx-auto mb-3 bg-purple-100 rounded-full flex items-center justify-center">
                <Lightbulb className="w-5 h-5 text-purple-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-1 text-sm">Create a Design</h4>
              <p className="text-xs text-gray-600">Enter your project title and generate a complete design system</p>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="w-10 h-10 mx-auto mb-3 bg-indigo-100 rounded-full flex items-center justify-center">
                <Save className="w-5 h-5 text-indigo-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-1 text-sm">Save It</h4>
              <p className="text-xs text-gray-600">Click the Save button to add your design to history</p>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="w-10 h-10 mx-auto mb-3 bg-emerald-100 rounded-full flex items-center justify-center">
                <Zap className="w-5 h-5 text-emerald-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-1 text-sm">Reuse & Compare</h4>
              <p className="text-xs text-gray-600">Load saved designs or compare them side-by-side</p>
            </div>
          </div>

          {/* Helpful Note */}
          <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4 max-w-lg mx-auto">
            <p className="text-sm text-indigo-800">
              <strong className="font-semibold">💡 Pro tip:</strong> Save different variations of your design to compare colors, fonts, and styles before making a final decision.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header with counter */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Saved Designs</h2>
          <p className="text-sm text-gray-600 mt-1">
            {designsCount} of {maxDesigns} designs saved
            {remainingSlots > 0 && (
              <span className="text-indigo-600 font-medium ml-1">
                ({remainingSlots} slot{remainingSlots !== 1 ? 's' : ''} remaining)
              </span>
            )}
            {remainingSlots === 0 && (
              <span className="text-amber-600 font-medium ml-1">
                (Limit reached)
              </span>
            )}
          </p>
        </div>

        {/* Compare Controls */}
        {onCompare && designsCount >= 2 && (
          <div className="flex gap-2">
            {compareMode ? (
              <>
                <button
                  onClick={handleCompareClick}
                  disabled={selectedDesigns.length !== 2}
                  className={`flex items-center gap-2 px-4 py-2 border rounded-lg text-sm font-medium transition-colors ${
                    selectedDesigns.length === 2
                      ? 'border-indigo-600 bg-indigo-600 text-white hover:bg-indigo-700'
                      : 'border-gray-300 bg-gray-100 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <GitCompare className="w-4 h-4" />
                  Compare ({selectedDesigns.length}/2)
                </button>
                <button
                  onClick={handleToggleCompareMode}
                  className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <X className="w-4 h-4" />
                  Cancel
                </button>
              </>
            ) : (
              <button
                onClick={handleToggleCompareMode}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <GitCompare className="w-4 h-4" />
                Compare Designs
              </button>
            )}
          </div>
        )}
      </div>

      {/* Compare Mode Banner */}
      {compareMode && (
        <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
          <p className="text-sm text-indigo-800">
            <strong>Compare Mode:</strong> Select 2 designs to compare side-by-side. Click on any design card to select it.
          </p>
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {designs.map((design) => (
          <DesignCard
            key={design.id}
            design={design}
            onLoad={() => onLoad(design.id)}
            onDelete={() => onDelete(design.id)}
            onDuplicate={() => onDuplicate(design.id)}
            compareMode={compareMode}
            isSelected={selectedDesigns.includes(design.id)}
            onSelect={() => handleSelectDesign(design.id)}
          />
        ))}
      </div>
    </div>
  );
}
