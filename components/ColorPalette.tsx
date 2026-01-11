'use client';

import { memo, useState } from 'react';
import { Check, Copy, AlertCircle, Palette as PaletteIcon } from 'lucide-react';
import { useClipboard } from '@/hooks/useClipboard';
import type { ColorPalette } from '@/types/design-system';
import ColorPickerModal from './ColorPickerModal';

interface ColorPaletteProps {
  palette: ColorPalette;
  mode: 'light' | 'dark';
  onColorChange?: (colorKey: string, newColor: string) => void;
  editable?: boolean;
}

interface ColorCardProps {
  name: string;
  value: string;
  textColor?: string;
  onEdit?: () => void;
  editable?: boolean;
}

const ColorCard = memo(function ColorCard({ name, value, textColor = '#ffffff', onEdit, editable }: ColorCardProps) {
  const { copied, copy, error } = useClipboard();

  const handleCardClick = () => {
    // Quick click to copy
    if (!editable) {
      copy(value);
    }
  };

  const handleCopyClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    copy(value);
  };

  const handleEditClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onEdit) {
      onEdit();
    }
  };

  return (
    <div
      onClick={handleCardClick}
      className={`group relative overflow-hidden rounded-xl transition-all hover:scale-105 hover:shadow-xl ${!editable ? 'cursor-pointer' : ''}`}
      style={{ backgroundColor: value }}
    >
      <div className="aspect-square w-full" />

      {/* Copied Indicator - Shows without hover when copied */}
      {copied && !editable && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="flex flex-col items-center gap-2">
            <Check className="w-8 h-8 text-green-400" />
            <span className="text-white text-sm font-semibold">Copied!</span>
          </div>
        </div>
      )}

      {/* Hover Actions */}
      <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-sm">
        <div className="flex gap-2">
          {editable && (
            <button
              onClick={handleEditClick}
              className="p-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
              aria-label={`Edit ${name} color`}
              title="Customize color"
            >
              <PaletteIcon className="w-5 h-5 text-white" />
            </button>
          )}
          <button
            onClick={handleCopyClick}
            className="p-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
            aria-label={`Copy ${name} color ${value}`}
            title="Copy color"
          >
            {error ? (
              <AlertCircle className="w-5 h-5 text-red-400" />
            ) : copied ? (
              <Check className="w-5 h-5 text-green-400" />
            ) : (
              <Copy className="w-5 h-5 text-white" />
            )}
          </button>
        </div>
        <span className="text-white text-xs mt-2 font-medium">
          {error ? 'Failed' : copied ? 'Copied!' : editable ? 'Edit or Copy' : 'Click to copy'}
        </span>
      </div>

      {/* Color Info */}
      <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent pointer-events-none">
        <p className="text-white font-semibold text-sm capitalize">{name}</p>
        <p className="text-white/80 text-xs font-mono">{value}</p>
      </div>
    </div>
  );
});

export default function ColorPalette({ palette, mode, onColorChange, editable = false }: ColorPaletteProps) {
  const [editingColor, setEditingColor] = useState<{ name: string; value: string } | null>(null);

  const colors = Object.entries(palette).filter(([key]) => key !== 'warning' && key !== 'info');
  const utilityColors = Object.entries(palette).filter(([key]) => key === 'warning' || key === 'info');

  const handleOpenEdit = (name: string, value: string) => {
    setEditingColor({ name, value });
  };

  const handleCloseEdit = () => {
    setEditingColor(null);
  };

  const handleSaveColor = (newColor: string) => {
    if (editingColor && onColorChange) {
      onColorChange(editingColor.name, newColor);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-4">
          <div className={`w-3 h-3 rounded-full ${mode === 'light' ? 'bg-yellow-400' : 'bg-indigo-400'}`} />
          <h3 className="text-lg font-bold text-gray-900 capitalize">{mode} Mode</h3>
          {editable && (
            <span className="ml-auto text-xs text-gray-500 bg-indigo-50 px-2 py-1 rounded">
              Click colors to customize
            </span>
          )}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {colors.map(([name, value]) => (
            <ColorCard
              key={name}
              name={name}
              value={value}
              onEdit={() => handleOpenEdit(name, value)}
              editable={editable}
            />
          ))}
        </div>
      </div>

      {utilityColors.length > 0 && (
        <div>
          <h4 className="text-sm font-semibold text-gray-600 mb-3">Utility Colors</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {utilityColors.map(([name, value]) => (
              <ColorCard
                key={name}
                name={name}
                value={value}
                onEdit={() => handleOpenEdit(name, value)}
                editable={editable}
              />
            ))}
          </div>
        </div>
      )}

      {editingColor && (
        <ColorPickerModal
          isOpen={true}
          onClose={handleCloseEdit}
          colorName={editingColor.name}
          initialColor={editingColor.value}
          onSave={handleSaveColor}
          contrastCheckColor={
            editingColor.name === 'background' ? palette.text :
            editingColor.name === 'text' ? palette.background :
            undefined
          }
        />
      )}
    </div>
  );
}
