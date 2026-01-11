/**
 * Font utility functions for Google Fonts integration
 */

/**
 * Generates a Google Fonts URL for the given font family and weights
 * @param fontFamily - Name of the Google Font
 * @param weights - Comma-separated weights (e.g., "400,500,600,700")
 * @returns Google Fonts URL
 */
export function getGoogleFontsUrl(fontFamily: string, weights: string = '400,500,600,700'): string {
  const encodedFamily = fontFamily.replace(/\s+/g, '+');
  return `https://fonts.googleapis.com/css2?family=${encodedFamily}:wght@${weights}&display=swap`;
}

/**
 * Generates multiple Google Fonts URLs for different font families
 * @param fonts - Array of font family names
 * @param weights - Comma-separated weights
 * @returns Array of Google Fonts URLs
 */
export function getMultipleFontsUrls(fonts: string[], weights: string = '400,500,600,700'): string[] {
  return fonts.map(font => getGoogleFontsUrl(font, weights));
}

/**
 * Creates a combined Google Fonts URL for multiple fonts
 * @param fonts - Array of font family names
 * @param weights - Comma-separated weights
 * @returns Single Google Fonts URL with multiple families
 */
export function getCombinedGoogleFontsUrl(fonts: string[], weights: string = '400,500,600,700'): string {
  const families = fonts.map(font => {
    const encodedFamily = font.replace(/\s+/g, '+');
    return `family=${encodedFamily}:wght@${weights}`;
  }).join('&');

  return `https://fonts.googleapis.com/css2?${families}&display=swap`;
}

/**
 * Generates the CSS font-family stack for a given font
 * @param fontFamily - Primary font family name
 * @param fallback - Fallback font stack (sans-serif, serif, monospace)
 * @returns CSS font-family string
 */
export function getFontFamilyStack(fontFamily: string, fallback: 'sans-serif' | 'serif' | 'monospace' = 'sans-serif'): string {
  return `'${fontFamily}', ${fallback}`;
}
