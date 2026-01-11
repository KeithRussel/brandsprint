'use client';

import { Palette, Square, Circle, Zap, type LucideIcon } from 'lucide-react';
import type { DesignPersonality } from '@/types/design-system';

interface DesignPersonalityDisplayProps {
  personality: DesignPersonality;
  primaryColor: string;
}

function PersonalityBadge({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <div className="bg-white rounded-xl p-4 border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-center gap-2 mb-2">
        <Icon className="w-4 h-4 text-purple-600" />
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{label}</span>
      </div>
      <p className="text-lg font-bold text-gray-900">{value}</p>
    </div>
  );
}

export default function DesignPersonalityDisplay({ personality, primaryColor }: DesignPersonalityDisplayProps) {
  const buttonStyleMap = {
    pill: 'rounded-full',
    square: 'rounded-none',
    soft: 'rounded-lg',
    sharp: 'rounded-sm',
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
        <div className="flex items-center gap-2 mb-6">
          <Palette className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg font-bold text-gray-900">Design Personality</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <PersonalityBadge icon={Zap} label="Tone" value={personality.tone} />
          <PersonalityBadge icon={Circle} label="Border Radius" value={personality.borderRadius} />
          <PersonalityBadge icon={Square} label="Shadow Style" value={personality.shadowStyle} />
          <PersonalityBadge icon={Square} label="Button Style" value={personality.buttonStyle} />
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100">
          <h4 className="text-sm font-semibold text-gray-700 mb-4">Component Previews</h4>

          <div className="space-y-6">
            <div>
              <p className="text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wide">Buttons</p>
              <div className="flex flex-wrap gap-3">
                <button
                  className={`px-6 py-3 text-white font-semibold transition-all hover:opacity-90 ${buttonStyleMap[personality.buttonStyle]}`}
                  style={{ backgroundColor: primaryColor }}
                >
                  Primary Button
                </button>
                <button
                  className={`px-6 py-3 border-2 font-semibold transition-all hover:bg-gray-50 ${buttonStyleMap[personality.buttonStyle]}`}
                  style={{ borderColor: primaryColor, color: primaryColor }}
                >
                  Secondary Button
                </button>
                <button
                  className={`px-6 py-3 bg-gray-100 text-gray-700 font-semibold transition-all hover:bg-gray-200 ${buttonStyleMap[personality.buttonStyle]}`}
                >
                  Ghost Button
                </button>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wide">Cards</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div
                  className="bg-white border border-gray-200 p-4 transition-all hover:shadow-lg"
                  style={{ borderRadius: personality.borderRadius }}
                >
                  <h5 className="font-bold text-gray-900 mb-2">Card Title</h5>
                  <p className="text-sm text-gray-600">This is a sample card using your design system's border radius.</p>
                </div>
                <div
                  className="p-4 text-white transition-all hover:shadow-lg"
                  style={{
                    backgroundColor: primaryColor,
                    borderRadius: personality.borderRadius
                  }}
                >
                  <h5 className="font-bold mb-2">Accent Card</h5>
                  <p className="text-sm opacity-90">This card uses your primary color as background.</p>
                </div>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wide">Spacing Scale</p>
              <div className="space-y-2">
                {personality.spacingScale.slice(0, 6).map((space, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <span className="text-xs font-mono text-gray-500 w-12">{space}px</span>
                    <div
                      className="h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded"
                      style={{ width: `${space * 2}px` }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
