'use client';

import { Type } from 'lucide-react';
import type { FontPairing } from '@/types/design-system';

interface TypographyScaleDisplayProps {
  fontPairing: FontPairing;
  primaryColor: string;
}

export default function TypographyScaleDisplay({ fontPairing, primaryColor }: TypographyScaleDisplayProps) {
  if (!fontPairing.scale) return null;

  const scaleItems = [
    { key: 'h1', label: 'Heading 1', sample: 'The quick brown fox' },
    { key: 'h2', label: 'Heading 2', sample: 'The quick brown fox jumps' },
    { key: 'h3', label: 'Heading 3', sample: 'The quick brown fox jumps over' },
    { key: 'h4', label: 'Heading 4', sample: 'The quick brown fox jumps over the lazy dog' },
    { key: 'h5', label: 'Heading 5', sample: 'The quick brown fox jumps over the lazy dog' },
    { key: 'h6', label: 'Heading 6', sample: 'The quick brown fox jumps over the lazy dog' },
    { key: 'subtitle', label: 'Subtitle', sample: 'Supporting text for headings and introductions' },
    { key: 'body', label: 'Body Text', sample: 'The standard text used throughout the application for paragraphs and readable content. This should be comfortable to read in longer passages.' },
    { key: 'bodySmall', label: 'Body Small', sample: 'Slightly smaller text for secondary content, captions under images, or metadata information.' },
    { key: 'caption', label: 'Caption', sample: 'Small text for image captions, footnotes, and tertiary information' },
    { key: 'overline', label: 'Overline', sample: 'SECTION LABELS AND CATEGORY TAGS' },
  ] as const;

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-100">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg" style={{ backgroundColor: primaryColor }}>
          <Type className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-gray-900">Typography Scale</h3>
          <p className="text-sm text-gray-600">Complete type system with optimized sizes, weights, and spacing</p>
        </div>
      </div>

      <div className="space-y-6">
        {scaleItems.map((item) => {
          const scale = fontPairing.scale![item.key];
          const isHeading = item.key.startsWith('h');
          const fontFamily = isHeading ? fontPairing.heading : fontPairing.body;

          return (
            <div key={item.key} className="bg-white rounded-lg p-6 border border-gray-200">
              {/* Label and Specs */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4 pb-4 border-b border-gray-200">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">{item.label}</h4>
                  <p className="text-xs text-gray-500 font-mono">{fontFamily}</p>
                </div>
                <div className="flex flex-wrap gap-3 text-xs">
                  <div className="px-2 py-1 bg-gray-100 rounded font-mono">
                    <span className="text-gray-600">Size:</span>{' '}
                    <span className="font-semibold text-gray-900">{scale.fontSize}</span>
                  </div>
                  <div className="px-2 py-1 bg-gray-100 rounded font-mono">
                    <span className="text-gray-600">Weight:</span>{' '}
                    <span className="font-semibold text-gray-900">{scale.fontWeight}</span>
                  </div>
                  <div className="px-2 py-1 bg-gray-100 rounded font-mono">
                    <span className="text-gray-600">Line:</span>{' '}
                    <span className="font-semibold text-gray-900">{scale.lineHeight}</span>
                  </div>
                  {scale.letterSpacing && scale.letterSpacing !== '0em' && (
                    <div className="px-2 py-1 bg-gray-100 rounded font-mono">
                      <span className="text-gray-600">Spacing:</span>{' '}
                      <span className="font-semibold text-gray-900">{scale.letterSpacing}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Sample Text */}
              <div
                className="text-gray-900"
                style={{
                  fontFamily: fontFamily,
                  fontSize: scale.fontSize,
                  lineHeight: scale.lineHeight,
                  letterSpacing: scale.letterSpacing || '0em',
                  fontWeight: scale.fontWeight,
                }}
              >
                {item.sample}
              </div>

              {/* CSS Code Snippet */}
              <details className="mt-4">
                <summary className="cursor-pointer text-sm text-indigo-600 hover:text-indigo-700 font-medium">
                  View CSS
                </summary>
                <pre className="mt-2 p-3 bg-gray-900 text-gray-100 rounded text-xs font-mono overflow-x-auto">
{`.${item.key} {
  font-family: '${fontFamily}', ${isHeading ? 'sans-serif' : 'sans-serif'};
  font-size: ${scale.fontSize};
  line-height: ${scale.lineHeight};
  font-weight: ${scale.fontWeight};${scale.letterSpacing && scale.letterSpacing !== '0em' ? `
  letter-spacing: ${scale.letterSpacing};` : ''}
}`}
                </pre>
              </details>
            </div>
          );
        })}
      </div>

      {/* Responsive Typography Note */}
      <div className="mt-6 p-4 bg-indigo-100 border border-indigo-200 rounded-lg">
        <p className="text-sm text-indigo-900">
          <strong>💡 Responsive Typography:</strong> These sizes are optimized for desktop.
          Consider scaling down by 10-20% on mobile devices for better readability on smaller screens.
        </p>
      </div>
    </div>
  );
}
