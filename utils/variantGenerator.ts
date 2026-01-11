import { adjustColorLightness, makeAccessiblePalette, hexToRgb, rgbToHex } from './colorUtils';
import type { DesignSystem } from '@/types/design-system';

export type VariantTheme = 'original' | 'warm' | 'cool' | 'vibrant' | 'muted' | 'monochrome';

export interface VariantInfo {
  id: VariantTheme;
  name: string;
  description: string;
  icon: string;
}

export const AVAILABLE_VARIANTS: VariantInfo[] = [
  {
    id: 'original',
    name: 'Original',
    description: 'Your generated design system',
    icon: '✨',
  },
  {
    id: 'warm',
    name: 'Warm Sunset',
    description: 'Warmer tones with orange and red undertones',
    icon: '🌅',
  },
  {
    id: 'cool',
    name: 'Cool Ocean',
    description: 'Cooler tones with blue and cyan undertones',
    icon: '🌊',
  },
  {
    id: 'vibrant',
    name: 'Vibrant Energy',
    description: 'Increased saturation and brightness',
    icon: '⚡',
  },
  {
    id: 'muted',
    name: 'Muted Elegance',
    description: 'Softer, desaturated professional tones',
    icon: '🎨',
  },
  {
    id: 'monochrome',
    name: 'Monochrome',
    description: 'Grayscale variation for minimal aesthetic',
    icon: '⚫',
  },
];

/**
 * Shifts a color's hue while maintaining brightness and saturation
 * @param hex - Color to shift
 * @param hueShift - Degrees to shift hue (-180 to 180)
 * @returns Shifted color
 */
function shiftHue(hex: string, hueShift: number): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return hex;

  // Convert RGB to HSL
  const r = rgb.r / 255;
  const g = rgb.g / 255;
  const b = rgb.b / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / d + 2) / 6;
        break;
      case b:
        h = ((r - g) / d + 4) / 6;
        break;
    }
  }

  // Shift hue
  h = (h * 360 + hueShift) % 360;
  if (h < 0) h += 360;
  h = h / 360;

  // Convert back to RGB
  const hue2rgb = (p: number, q: number, t: number) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };

  let newR, newG, newB;

  if (s === 0) {
    newR = newG = newB = l;
  } else {
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    newR = hue2rgb(p, q, h + 1 / 3);
    newG = hue2rgb(p, q, h);
    newB = hue2rgb(p, q, h - 1 / 3);
  }

  return rgbToHex(Math.round(newR * 255), Math.round(newG * 255), Math.round(newB * 255));
}

/**
 * Adjusts color saturation
 * @param hex - Color to adjust
 * @param saturationMultiplier - Multiplier for saturation (0.5 = half, 2 = double)
 * @returns Adjusted color
 */
function adjustSaturation(hex: string, saturationMultiplier: number): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return hex;

  const r = rgb.r / 255;
  const g = rgb.g / 255;
  const b = rgb.b / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / d + 2) / 6;
        break;
      case b:
        h = ((r - g) / d + 4) / 6;
        break;
    }
  }

  // Adjust saturation
  s = Math.max(0, Math.min(1, s * saturationMultiplier));

  // Convert back to RGB
  const hue2rgb = (p: number, q: number, t: number) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };

  let newR, newG, newB;

  if (s === 0) {
    newR = newG = newB = l;
  } else {
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    newR = hue2rgb(p, q, h + 1 / 3);
    newG = hue2rgb(p, q, h);
    newB = hue2rgb(p, q, h - 1 / 3);
  }

  return rgbToHex(Math.round(newR * 255), Math.round(newG * 255), Math.round(newB * 255));
}

/**
 * Converts a color to grayscale while maintaining luminance
 * @param hex - Color to convert
 * @returns Grayscale color
 */
function toGrayscale(hex: string): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return hex;

  // Use luminance formula for perceptually accurate grayscale
  const gray = Math.round(0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b);
  return rgbToHex(gray, gray, gray);
}

/**
 * Generates a variant of the design system based on the theme
 * @param designSystem - Original design system
 * @param theme - Variant theme to generate
 * @returns Modified design system with variant applied
 */
export function generateVariant(designSystem: DesignSystem, theme: VariantTheme): DesignSystem {
  if (theme === 'original') {
    return designSystem;
  }

  const { light, dark } = designSystem.colorSystem;

  let lightVariant = { ...light };
  let darkVariant = { ...dark };

  switch (theme) {
    case 'warm':
      // Shift hue towards warm tones (orange/red)
      lightVariant = {
        ...lightVariant,
        primary: shiftHue(light.primary, 15),
        accent: shiftHue(light.accent, 15),
        success: shiftHue(light.success, 20),
        info: light.info ? shiftHue(light.info, 25) : undefined,
      };
      darkVariant = {
        ...darkVariant,
        primary: shiftHue(dark.primary, 15),
        accent: shiftHue(dark.accent, 15),
        success: shiftHue(dark.success, 20),
        info: dark.info ? shiftHue(dark.info, 25) : undefined,
      };
      break;

    case 'cool':
      // Shift hue towards cool tones (blue/cyan)
      lightVariant = {
        ...lightVariant,
        primary: shiftHue(light.primary, -15),
        accent: shiftHue(light.accent, -15),
        success: shiftHue(light.success, -20),
        warning: light.warning ? shiftHue(light.warning, -25) : undefined,
      };
      darkVariant = {
        ...darkVariant,
        primary: shiftHue(dark.primary, -15),
        accent: shiftHue(dark.accent, -15),
        success: shiftHue(dark.success, -20),
        warning: dark.warning ? shiftHue(dark.warning, -25) : undefined,
      };
      break;

    case 'vibrant':
      // Increase saturation and slightly brighten
      lightVariant = {
        ...lightVariant,
        primary: adjustSaturation(adjustColorLightness(light.primary, 5), 1.3),
        accent: adjustSaturation(adjustColorLightness(light.accent, 5), 1.3),
        success: adjustSaturation(light.success, 1.2),
        error: adjustSaturation(light.error, 1.2),
        warning: light.warning ? adjustSaturation(light.warning, 1.2) : undefined,
        info: light.info ? adjustSaturation(light.info, 1.2) : undefined,
      };
      darkVariant = {
        ...darkVariant,
        primary: adjustSaturation(adjustColorLightness(dark.primary, 5), 1.3),
        accent: adjustSaturation(adjustColorLightness(dark.accent, 5), 1.3),
        success: adjustSaturation(dark.success, 1.2),
        error: adjustSaturation(dark.error, 1.2),
        warning: dark.warning ? adjustSaturation(dark.warning, 1.2) : undefined,
        info: dark.info ? adjustSaturation(dark.info, 1.2) : undefined,
      };
      break;

    case 'muted':
      // Decrease saturation for elegant, professional look
      lightVariant = {
        ...lightVariant,
        primary: adjustSaturation(light.primary, 0.6),
        accent: adjustSaturation(light.accent, 0.6),
        success: adjustSaturation(light.success, 0.65),
        error: adjustSaturation(light.error, 0.65),
        warning: light.warning ? adjustSaturation(light.warning, 0.65) : undefined,
        info: light.info ? adjustSaturation(light.info, 0.65) : undefined,
      };
      darkVariant = {
        ...darkVariant,
        primary: adjustSaturation(dark.primary, 0.6),
        accent: adjustSaturation(dark.accent, 0.6),
        success: adjustSaturation(dark.success, 0.65),
        error: adjustSaturation(dark.error, 0.65),
        warning: dark.warning ? adjustSaturation(dark.warning, 0.65) : undefined,
        info: dark.info ? adjustSaturation(dark.info, 0.65) : undefined,
      };
      break;

    case 'monochrome':
      // Convert to grayscale
      lightVariant = {
        ...lightVariant,
        primary: toGrayscale(light.primary),
        accent: toGrayscale(light.accent),
        secondary: toGrayscale(light.secondary),
        success: toGrayscale(light.success),
        error: toGrayscale(light.error),
        warning: light.warning ? toGrayscale(light.warning) : undefined,
        info: light.info ? toGrayscale(light.info) : undefined,
      };
      darkVariant = {
        ...darkVariant,
        primary: toGrayscale(dark.primary),
        accent: toGrayscale(dark.accent),
        secondary: toGrayscale(dark.secondary),
        success: toGrayscale(dark.success),
        error: toGrayscale(dark.error),
        warning: dark.warning ? toGrayscale(dark.warning) : undefined,
        info: dark.info ? toGrayscale(dark.info) : undefined,
      };
      break;
  }

  // Apply accessibility adjustments to ensure Grade A+ compliance
  const accessibleLightVariant = makeAccessiblePalette({
    ...lightVariant,
    warning: lightVariant.warning || lightVariant.error,
    info: lightVariant.info || lightVariant.primary,
  });
  const accessibleDarkVariant = makeAccessiblePalette({
    ...darkVariant,
    warning: darkVariant.warning || darkVariant.error,
    info: darkVariant.info || darkVariant.primary,
  });

  return {
    ...designSystem,
    colorSystem: {
      light: accessibleLightVariant,
      dark: accessibleDarkVariant,
    },
    generatedAt: new Date().toISOString(),
  };
}
