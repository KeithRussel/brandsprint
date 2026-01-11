'use client';

import { Type, Loader2 } from 'lucide-react';
import type { FontPairing } from '@/types/design-system';
import { useGoogleFont } from '@/hooks/useGoogleFont';
import { useMemo } from 'react';

interface FontPairingDisplayProps {
  fontPairing: FontPairing;
  projectTitle: string;
}

export default function FontPairingDisplay({ fontPairing, projectTitle }: FontPairingDisplayProps) {
  // Prepare fonts for loading
  const fonts = useMemo(() => {
    const fontsToLoad = [
      { family: fontPairing.heading, weights: [400, 600, 700] },
      { family: fontPairing.body, weights: [400, 500, 600] },
    ];

    if (fontPairing.mono) {
      fontsToLoad.push({ family: fontPairing.mono, weights: [400, 500] });
    }

    return fontsToLoad;
  }, [fontPairing.heading, fontPairing.body, fontPairing.mono]);

  const { isLoaded, error } = useGoogleFont({ fonts });

  const headingFontUrl = `https://fonts.googleapis.com/css2?family=${fontPairing.heading.replace(/ /g, '+')}:wght@400;600;700&display=swap`;
  const bodyFontUrl = `https://fonts.googleapis.com/css2?family=${fontPairing.body.replace(/ /g, '+')}:wght@400;500;600&display=swap`;
  const monoFontUrl = fontPairing.mono
    ? `https://fonts.googleapis.com/css2?family=${fontPairing.mono.replace(/ /g, '+')}:wght@400;500&display=swap`
    : '';

  return (
    <div className="space-y-6">

      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-100">
        <div className="flex items-center gap-2 mb-3">
          <Type className="w-5 h-5 text-purple-600" />
          <h3 className="text-lg font-bold text-gray-900">Font Pairing</h3>
          {!isLoaded && !error && (
            <Loader2 className="w-4 h-4 text-purple-400 animate-spin ml-auto" />
          )}
        </div>
        {fontPairing.reason && (
          <p className="text-sm text-gray-600 mb-6">{fontPairing.reason}</p>
        )}
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-700">Failed to load fonts. Displaying with fallback fonts.</p>
          </div>
        )}

        <div className="space-y-6">
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Heading</span>
              <span className="text-sm font-mono text-gray-600">{fontPairing.heading}</span>
            </div>
            <h2
              className="text-4xl font-bold text-gray-900"
              style={{ fontFamily: `'${fontPairing.heading}', sans-serif` }}
            >
              {projectTitle}
            </h2>
            <p
              className="text-xl font-semibold text-gray-700 mt-2"
              style={{ fontFamily: `'${fontPairing.heading}', sans-serif` }}
            >
              The quick brown fox jumps over the lazy dog
            </p>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Body</span>
              <span className="text-sm font-mono text-gray-600">{fontPairing.body}</span>
            </div>
            <p
              className="text-base text-gray-700 leading-relaxed"
              style={{ fontFamily: `'${fontPairing.body}', sans-serif` }}
            >
              This is how your body text will appear throughout your application. It's designed to be highly readable
              and comfortable for extended reading sessions. The quick brown fox jumps over the lazy dog.
            </p>
          </div>

          {fontPairing.mono && (
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Monospace</span>
                <span className="text-sm font-mono text-gray-600">{fontPairing.mono}</span>
              </div>
              <code
                className="block text-sm text-gray-800 bg-gray-50 p-4 rounded border border-gray-200"
                style={{ fontFamily: `'${fontPairing.mono}', monospace` }}
              >
                const greeting = "Hello, World!";{'\n'}
                console.log(greeting);
              </code>
            </div>
          )}
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3">
          <a
            href={headingFontUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-center px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            View {fontPairing.heading}
          </a>
          <a
            href={bodyFontUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-center px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            View {fontPairing.body}
          </a>
          {fontPairing.mono && (
            <a
              href={monoFontUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-center px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              View {fontPairing.mono}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
