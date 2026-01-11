'use client';

import { useState } from 'react';
import { Wand2, RefreshCw, Sparkles, AlertCircle, Check, Lightbulb } from 'lucide-react';
import type { DesignSystem, ColorPalette } from '@/types/design-system';

interface ColorRefinementPanelProps {
  designSystem: DesignSystem;
  onRefinementApply: (refinedColorSystem: { light: ColorPalette; dark: ColorPalette }) => void;
}

type RefinementSuggestion = {
  id: string;
  label: string;
  description: string;
  prompt: string;
};

const refinementSuggestions: RefinementSuggestion[] = [
  {
    id: 'vibrant',
    label: 'More Vibrant',
    description: 'Increase color saturation and energy',
    prompt: 'make the colors more vibrant and saturated'
  },
  {
    id: 'softer',
    label: 'Softer Tones',
    description: 'Reduce intensity for a calmer feel',
    prompt: 'make the colors softer and more muted'
  },
  {
    id: 'warmer',
    label: 'Warmer Palette',
    description: 'Shift towards warm colors',
    prompt: 'make the palette warmer with more reds and oranges'
  },
  {
    id: 'cooler',
    label: 'Cooler Palette',
    description: 'Shift towards cool colors',
    prompt: 'make the palette cooler with more blues and greens'
  },
  {
    id: 'contrast',
    label: 'Higher Contrast',
    description: 'Improve accessibility and readability',
    prompt: 'increase contrast for better accessibility'
  },
  {
    id: 'pastel',
    label: 'Pastel Colors',
    description: 'Lighter, softer color palette',
    prompt: 'convert to pastel colors'
  },
];

export default function ColorRefinementPanel({ designSystem, onRefinementApply }: ColorRefinementPanelProps) {
  const [customPrompt, setCustomPrompt] = useState('');
  const [isRefining, setIsRefining] = useState(false);
  const [lastRefinement, setLastRefinement] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleRefinement = async (prompt: string) => {
    setIsRefining(true);
    setError(null);
    setSuccess(false);

    try {
      // Simulate AI processing
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Apply color refinement based on prompt
      const refinedColors = refineColors(designSystem.colorSystem, prompt);

      onRefinementApply(refinedColors);
      setLastRefinement(prompt);
      setSuccess(true);
      setCustomPrompt('');

      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to refine colors');
      setTimeout(() => setError(null), 4000);
    } finally {
      setIsRefining(false);
    }
  };

  const handleSuggestionClick = (suggestion: RefinementSuggestion) => {
    handleRefinement(suggestion.prompt);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customPrompt.trim()) {
      handleRefinement(customPrompt);
    }
  };

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-100">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-purple-600 rounded-lg">
          <Wand2 className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-gray-900">AI Color Refinement</h3>
          <p className="text-sm text-gray-600">Adjust your colors with natural language</p>
        </div>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-800">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <p className="text-sm">{error}</p>
        </div>
      )}

      {success && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2 text-green-800">
          <Check className="w-4 h-4 flex-shrink-0" />
          <p className="text-sm">Colors refined successfully!</p>
        </div>
      )}

      {/* Quick Suggestions */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-4 h-4 text-purple-600" />
          <h4 className="font-semibold text-gray-900">Quick Refinements</h4>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {refinementSuggestions.map((suggestion) => (
            <button
              key={suggestion.id}
              onClick={() => handleSuggestionClick(suggestion)}
              disabled={isRefining}
              className="p-3 bg-white rounded-lg border border-purple-200 hover:border-purple-400 hover:shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed text-left group"
              title={suggestion.description}
            >
              <div className="font-semibold text-sm text-gray-900 mb-1 group-hover:text-purple-600">
                {suggestion.label}
              </div>
              <div className="text-xs text-gray-500">
                {suggestion.description}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Custom Prompt */}
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-3">
          <Lightbulb className="w-4 h-4 text-purple-600" />
          <h4 className="font-semibold text-gray-900">Custom Refinement</h4>
        </div>
        <form onSubmit={handleCustomSubmit} className="space-y-3">
          <div className="relative">
            <input
              type="text"
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              placeholder='Try "make it more professional" or "add more energy"...'
              disabled={isRefining}
              className="w-full px-4 py-3 pr-24 rounded-lg border border-purple-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-200 outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            />
            <button
              type="submit"
              disabled={isRefining || !customPrompt.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-1.5 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isRefining ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Refining...</span>
                </>
              ) : (
                <>
                  <Wand2 className="w-4 h-4" />
                  <span>Refine</span>
                </>
              )}
            </button>
          </div>
          <p className="text-xs text-gray-500">
            Describe how you want to adjust the colors using natural language
          </p>
        </form>
      </div>

      {lastRefinement && (
        <div className="mt-4 p-3 bg-purple-100 border border-purple-200 rounded-lg">
          <p className="text-xs text-purple-800">
            <span className="font-semibold">Last refinement:</span> {lastRefinement}
          </p>
        </div>
      )}
    </div>
  );
}

// Color refinement logic
function refineColors(
  currentColors: { light: ColorPalette; dark: ColorPalette },
  prompt: string
): { light: ColorPalette; dark: ColorPalette } {
  const lowerPrompt = prompt.toLowerCase();

  // Parse the prompt to determine refinement type
  let refinementType: string = 'neutral';

  if (lowerPrompt.includes('vibrant') || lowerPrompt.includes('saturated') || lowerPrompt.includes('energy')) {
    refinementType = 'vibrant';
  } else if (lowerPrompt.includes('soft') || lowerPrompt.includes('muted') || lowerPrompt.includes('calm')) {
    refinementType = 'softer';
  } else if (lowerPrompt.includes('warm') || lowerPrompt.includes('red') || lowerPrompt.includes('orange')) {
    refinementType = 'warmer';
  } else if (lowerPrompt.includes('cool') || lowerPrompt.includes('blue') || lowerPrompt.includes('green')) {
    refinementType = 'cooler';
  } else if (lowerPrompt.includes('contrast') || lowerPrompt.includes('accessibility') || lowerPrompt.includes('readable')) {
    refinementType = 'contrast';
  } else if (lowerPrompt.includes('pastel') || lowerPrompt.includes('light')) {
    refinementType = 'pastel';
  }

  return {
    light: applyRefinement(currentColors.light, refinementType, 'light'),
    dark: applyRefinement(currentColors.dark, refinementType, 'dark'),
  };
}

function applyRefinement(palette: ColorPalette, type: string, mode: 'light' | 'dark'): ColorPalette {
  const refined: ColorPalette = { ...palette };

  switch (type) {
    case 'vibrant':
      refined.primary = adjustSaturation(palette.primary, 20);
      refined.accent = adjustSaturation(palette.accent, 25);
      refined.secondary = adjustSaturation(palette.secondary, 15);
      break;

    case 'softer':
      refined.primary = adjustSaturation(palette.primary, -20);
      refined.accent = adjustSaturation(palette.accent, -25);
      refined.secondary = adjustSaturation(palette.secondary, -15);
      break;

    case 'warmer':
      refined.primary = shiftHue(palette.primary, -15); // Shift towards red/orange
      refined.accent = shiftHue(palette.accent, -15);
      break;

    case 'cooler':
      refined.primary = shiftHue(palette.primary, 15); // Shift towards blue/green
      refined.accent = shiftHue(palette.accent, 15);
      break;

    case 'contrast':
      if (mode === 'light') {
        refined.background = '#FFFFFF';
        refined.text = '#000000';
        refined.primary = adjustLightness(palette.primary, -10);
      } else {
        refined.background = '#000000';
        refined.text = '#FFFFFF';
        refined.primary = adjustLightness(palette.primary, 10);
      }
      break;

    case 'pastel':
      refined.primary = makePastel(palette.primary);
      refined.secondary = makePastel(palette.secondary);
      refined.accent = makePastel(palette.accent);
      break;
  }

  return refined;
}

// Color manipulation utilities
function hexToHsl(hex: string): { h: number; s: number; l: number } {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return { h: 0, s: 0, l: 0 };

  let r = parseInt(result[1], 16) / 255;
  let g = parseInt(result[2], 16) / 255;
  let b = parseInt(result[3], 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }

  return { h: h * 360, s: s * 100, l: l * 100 };
}

function hslToHex(h: number, s: number, l: number): string {
  h = h / 360;
  s = s / 100;
  l = l / 100;

  let r, g, b;

  if (s === 0) {
    r = g = b = l;
  } else {
    const hue2rgb = (p: number, q: number, t: number) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };

    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;

    r = hue2rgb(p, q, h + 1/3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1/3);
  }

  const toHex = (x: number) => {
    const hex = Math.round(x * 255).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function adjustSaturation(hex: string, amount: number): string {
  const hsl = hexToHsl(hex);
  hsl.s = Math.max(0, Math.min(100, hsl.s + amount));
  return hslToHex(hsl.h, hsl.s, hsl.l);
}

function adjustLightness(hex: string, amount: number): string {
  const hsl = hexToHsl(hex);
  hsl.l = Math.max(0, Math.min(100, hsl.l + amount));
  return hslToHex(hsl.h, hsl.s, hsl.l);
}

function shiftHue(hex: string, amount: number): string {
  const hsl = hexToHsl(hex);
  hsl.h = (hsl.h + amount + 360) % 360;
  return hslToHex(hsl.h, hsl.s, hsl.l);
}

function makePastel(hex: string): string {
  const hsl = hexToHsl(hex);
  hsl.s = Math.min(hsl.s, 50); // Reduce saturation
  hsl.l = Math.max(hsl.l, 70); // Increase lightness
  return hslToHex(hsl.h, hsl.s, hsl.l);
}
