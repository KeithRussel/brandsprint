'use client';

import { Sparkles } from 'lucide-react';
import { AVAILABLE_VARIANTS, type VariantTheme } from '@/utils/variantGenerator';

interface VariantSelectorProps {
  currentVariant: VariantTheme;
  onVariantChange: (variant: VariantTheme) => void;
}

export default function VariantSelector({ currentVariant, onVariantChange }: VariantSelectorProps) {
  return (
    <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6 border border-purple-100">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-purple-600 rounded-lg">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-900">Color Variants</h3>
          <p className="text-sm text-gray-600">Explore themed variations while maintaining accessibility</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {AVAILABLE_VARIANTS.map((variant) => (
          <button
            key={variant.id}
            onClick={() => onVariantChange(variant.id)}
            className={`
              group relative overflow-hidden rounded-lg p-4 text-left transition-all
              ${
                currentVariant === variant.id
                  ? 'bg-purple-600 text-white ring-2 ring-purple-600 ring-offset-2 shadow-lg scale-105'
                  : 'bg-white text-gray-900 hover:bg-purple-50 hover:shadow-md border border-gray-200'
              }
            `}
          >
            <div className="flex flex-col items-center gap-2">
              <span className="text-3xl">{variant.icon}</span>
              <div className="text-center">
                <div
                  className={`text-sm font-semibold ${
                    currentVariant === variant.id ? 'text-white' : 'text-gray-900'
                  }`}
                >
                  {variant.name}
                </div>
                <div
                  className={`text-xs mt-1 ${
                    currentVariant === variant.id ? 'text-purple-100' : 'text-gray-500'
                  }`}
                >
                  {variant.description}
                </div>
              </div>
            </div>

            {currentVariant === variant.id && (
              <div className="absolute top-2 right-2">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
              </div>
            )}
          </button>
        ))}
      </div>

      <div className="mt-4 p-3 bg-purple-100 border border-purple-200 rounded-lg">
        <p className="text-xs text-purple-900">
          <strong>✨ Pro tip:</strong> All variants automatically maintain Grade A+ accessibility scores!
        </p>
      </div>
    </div>
  );
}
