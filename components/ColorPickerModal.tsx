'use client';

import { X, Check, RotateCcw, Clock } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { meetsWCAGAA } from '@/utils/colorUtils';

const COLOR_HISTORY_KEY = 'brandsprint-color-history';
const MAX_HISTORY_COLORS = 12;

function getColorHistory(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const history = localStorage.getItem(COLOR_HISTORY_KEY);
    return history ? JSON.parse(history) : [];
  } catch {
    return [];
  }
}

function addToColorHistory(color: string) {
  if (typeof window === 'undefined') return;
  try {
    const history = getColorHistory();
    // Remove duplicates and add to front
    const newHistory = [color, ...history.filter(c => c.toLowerCase() !== color.toLowerCase())].slice(0, MAX_HISTORY_COLORS);
    localStorage.setItem(COLOR_HISTORY_KEY, JSON.stringify(newHistory));
  } catch {
    // Ignore localStorage errors
  }
}

interface ColorPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  colorName: string;
  initialColor: string;
  onSave: (newColor: string) => void;
  contrastCheckColor?: string; // Optional color to check contrast against
}

export default function ColorPickerModal({
  isOpen,
  onClose,
  colorName,
  initialColor,
  onSave,
  contrastCheckColor,
}: ColorPickerModalProps) {
  const [selectedColor, setSelectedColor] = useState(initialColor);
  const [colorHistory, setColorHistory] = useState<string[]>([]);
  const modalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Load color history when modal opens
  useEffect(() => {
    if (isOpen) {
      setColorHistory(getColorHistory());
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedColor(initialColor);
  }, [initialColor, isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    addToColorHistory(selectedColor);
    onSave(selectedColor);
    onClose();
  };

  const handleReset = () => {
    setSelectedColor(initialColor);
  };

  const meetsAccessibility = contrastCheckColor
    ? meetsWCAGAA(selectedColor, contrastCheckColor)
    : true;

  const commonColors = [
    '#3B82F6', '#6366F1', '#8B5CF6', '#EC4899',
    '#F59E0B', '#10B981', '#EF4444', '#000000',
    '#1E40AF', '#0F172A', '#22C55E', '#F97316',
    '#06B6D4', '#8B5CF6', '#EC4899', '#F43F5E',
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in">
      <div
        ref={modalRef}
        className="bg-white rounded-xl shadow-2xl w-full max-w-md animate-slide-up"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Customize Color</h2>
            <p className="text-sm text-gray-500 mt-1">Choose a new color for {colorName}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Color Preview */}
          <div className="flex items-center gap-4">
            <div
              className="w-24 h-24 rounded-lg border-2 border-gray-200 shadow-sm"
              style={{ backgroundColor: selectedColor }}
            />
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Hex Color Code
              </label>
              <input
                ref={inputRef}
                type="text"
                value={selectedColor}
                onChange={(e) => setSelectedColor(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent font-mono text-sm"
                placeholder="#000000"
              />
            </div>
          </div>

          {/* Native Color Picker */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Color Picker
            </label>
            <input
              type="color"
              value={selectedColor}
              onChange={(e) => setSelectedColor(e.target.value)}
              className="w-full h-12 rounded-lg border border-gray-300 cursor-pointer"
            />
          </div>

          {/* Color History */}
          {colorHistory.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Clock className="w-4 h-4 text-gray-600" />
                <label className="block text-sm font-medium text-gray-700">
                  Recently Used
                </label>
              </div>
              <div className="grid grid-cols-8 gap-2">
                {colorHistory.map((color, index) => (
                  <button
                    key={`${color}-${index}`}
                    onClick={() => setSelectedColor(color)}
                    className={`w-10 h-10 rounded-lg border-2 transition-all hover:scale-110 ${
                      selectedColor.toLowerCase() === color.toLowerCase()
                        ? 'border-indigo-600 ring-2 ring-indigo-200'
                        : 'border-gray-200'
                    }`}
                    style={{ backgroundColor: color }}
                    aria-label={`Select ${color}`}
                    title={color}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Common Colors */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Quick Select
            </label>
            <div className="grid grid-cols-8 gap-2">
              {commonColors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`w-10 h-10 rounded-lg border-2 transition-all hover:scale-110 ${
                    selectedColor.toLowerCase() === color.toLowerCase()
                      ? 'border-indigo-600 ring-2 ring-indigo-200'
                      : 'border-gray-200'
                  }`}
                  style={{ backgroundColor: color }}
                  aria-label={`Select ${color}`}
                  title={color}
                />
              ))}
            </div>
          </div>

          {/* Accessibility Check */}
          {contrastCheckColor && (
            <div
              className={`p-3 rounded-lg border ${
                meetsAccessibility
                  ? 'bg-green-50 border-green-200'
                  : 'bg-yellow-50 border-yellow-200'
              }`}
            >
              <div className="flex items-center gap-2">
                {meetsAccessibility ? (
                  <Check className="w-4 h-4 text-green-600" />
                ) : (
                  <span className="text-yellow-600 font-bold">⚠</span>
                )}
                <p
                  className={`text-sm ${
                    meetsAccessibility ? 'text-green-800' : 'text-yellow-800'
                  }`}
                >
                  {meetsAccessibility
                    ? 'Meets WCAG AA accessibility standards'
                    : 'May not meet accessibility contrast requirements'}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={handleReset}
            className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-700 hover:bg-gray-200 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
