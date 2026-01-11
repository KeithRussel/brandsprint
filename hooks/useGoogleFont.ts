import { useEffect, useState } from 'react';

interface UseGoogleFontOptions {
  fonts: {
    family: string;
    weights?: number[];
  }[];
}

/**
 * Custom hook to dynamically load Google Fonts
 * @param options - Font configuration
 * @returns Loading state
 */
export function useGoogleFont({ fonts }: UseGoogleFontOptions) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || fonts.length === 0) {
      return;
    }

    // Check if fonts are already loaded
    const fontId = `google-fonts-${fonts.map(f => f.family.replace(/\s/g, '-')).join('-')}`;
    if (document.getElementById(fontId)) {
      setIsLoaded(true);
      return;
    }

    try {
      // Build Google Fonts URL
      const fontFamilies = fonts
        .map(({ family, weights = [400, 500, 600, 700] }) => {
          const familyName = family.replace(/\s/g, '+');
          const weightString = weights.join(';');
          return `family=${familyName}:wght@${weightString}`;
        })
        .join('&');

      const fontUrl = `https://fonts.googleapis.com/css2?${fontFamilies}&display=swap`;

      // Create and inject link element
      const link = document.createElement('link');
      link.id = fontId;
      link.rel = 'stylesheet';
      link.href = fontUrl;

      link.onload = () => {
        setIsLoaded(true);
      };

      link.onerror = () => {
        setError(new Error('Failed to load Google Fonts'));
      };

      document.head.appendChild(link);

      // Cleanup function
      return () => {
        const existingLink = document.getElementById(fontId);
        if (existingLink && existingLink.parentNode) {
          existingLink.parentNode.removeChild(existingLink);
        }
      };
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error loading fonts'));
    }
  }, [fonts]);

  return { isLoaded, error };
}
