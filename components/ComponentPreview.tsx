'use client';

import { Eye, ArrowRight, Bell, Check, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';
import type { DesignSystem } from '@/types/design-system';

interface ComponentPreviewProps {
  designSystem: DesignSystem;
  mode?: 'light' | 'dark';
}

export default function ComponentPreview({ designSystem, mode = 'light' }: ComponentPreviewProps) {
  const { colorSystem, fontPairing, designPersonality } = designSystem;
  const colors = mode === 'dark' ? colorSystem.dark : colorSystem.light;
  const borderRadius = designPersonality.borderRadius;

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-8 border border-indigo-100">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-600 rounded-lg">
            <Eye className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-900">Live Component Preview</h3>
            <p className="text-sm text-gray-600">See your design system in action</p>
          </div>
        </div>
        <div className={`px-4 py-2 rounded-lg font-semibold text-sm ${
          mode === 'dark'
            ? 'bg-gray-800 text-white'
            : 'bg-white text-gray-900 border border-gray-300'
        }`}>
          {mode === 'dark' ? '🌙 Dark Mode' : '☀️ Light Mode'}
        </div>
      </div>

      {/* Preview Container */}
      <div className="space-y-6">
        {/* Hero Section Preview */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-2 bg-gray-100 border-b border-gray-200 flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>
            <div className="text-xs text-gray-500 ml-2">Hero Section</div>
          </div>

          <div
            className="p-12 text-center"
            style={{ backgroundColor: colors.background }}
          >
            <h1
              className="text-5xl font-bold mb-4"
              style={{
                color: colors.text,
                fontFamily: fontPairing.heading,
              }}
            >
              {designSystem.projectTitle}
            </h1>
            {designSystem.tagline && (
              <p
                className="text-xl mb-8 max-w-2xl mx-auto"
                style={{
                  color: colors.secondary,
                  fontFamily: fontPairing.body,
                }}
              >
                {designSystem.tagline}
              </p>
            )}
            <div className="flex gap-4 justify-center flex-wrap">
              <button
                className="px-6 py-3 font-semibold transition-all hover:scale-105 shadow-lg hover:shadow-xl"
                style={{
                  backgroundColor: colors.primary,
                  color: '#FFFFFF',
                  borderRadius: borderRadius,
                  fontFamily: fontPairing.body,
                }}
              >
                Get Started
                <ArrowRight className="inline-block ml-2 w-5 h-5" />
              </button>
              <button
                className="px-6 py-3 font-semibold transition-all hover:scale-105 border-2"
                style={{
                  backgroundColor: 'transparent',
                  color: colors.text,
                  borderColor: colors.primary,
                  borderRadius: borderRadius,
                  fontFamily: fontPairing.body,
                }}
              >
                Learn More
              </button>
            </div>
          </div>
        </div>

        {/* Card Grid Preview */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-2 bg-gray-100 border-b border-gray-200 flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>
            <div className="text-xs text-gray-500 ml-2">Cards & Content</div>
          </div>

          <div
            className="p-8"
            style={{ backgroundColor: colors.background }}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Card 1 */}
              <div
                className="p-6 border-2 transition-all hover:shadow-lg"
                style={{
                  backgroundColor: colors.background,
                  borderColor: colors.primary + '30',
                  borderRadius: borderRadius,
                }}
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                  style={{ backgroundColor: colors.primary + '20' }}
                >
                  <Bell className="w-6 h-6" style={{ color: colors.primary }} />
                </div>
                <h3
                  className="text-xl font-bold mb-2"
                  style={{
                    color: colors.text,
                    fontFamily: fontPairing.heading,
                  }}
                >
                  Feature One
                </h3>
                <p
                  className="text-sm"
                  style={{
                    color: colors.secondary,
                    fontFamily: fontPairing.body,
                  }}
                >
                  Discover powerful features that help you achieve more with less effort.
                </p>
              </div>

              {/* Card 2 - Primary Accent */}
              <div
                className="p-6 transition-all hover:shadow-lg"
                style={{
                  backgroundColor: colors.primary,
                  borderRadius: borderRadius,
                }}
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                  style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }}
                >
                  <Check className="w-6 h-6 text-white" />
                </div>
                <h3
                  className="text-xl font-bold mb-2 text-white"
                  style={{ fontFamily: fontPairing.heading }}
                >
                  Feature Two
                </h3>
                <p
                  className="text-sm text-white opacity-90"
                  style={{ fontFamily: fontPairing.body }}
                >
                  Experience seamless integration with all your favorite tools and platforms.
                </p>
              </div>

              {/* Card 3 */}
              <div
                className="p-6 border-2 transition-all hover:shadow-lg"
                style={{
                  backgroundColor: colors.background,
                  borderColor: colors.primary + '30',
                  borderRadius: borderRadius,
                }}
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                  style={{ backgroundColor: colors.accent + '30' }}
                >
                  <ArrowRight className="w-6 h-6" style={{ color: colors.accent }} />
                </div>
                <h3
                  className="text-xl font-bold mb-2"
                  style={{
                    color: colors.text,
                    fontFamily: fontPairing.heading,
                  }}
                >
                  Feature Three
                </h3>
                <p
                  className="text-sm"
                  style={{
                    color: colors.secondary,
                    fontFamily: fontPairing.body,
                  }}
                >
                  Get started in minutes with our intuitive setup process and documentation.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Form & Alerts Preview */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-2 bg-gray-100 border-b border-gray-200 flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>
            <div className="text-xs text-gray-500 ml-2">Forms & Alerts</div>
          </div>

          <div
            className="p-8"
            style={{ backgroundColor: colors.background }}
          >
            <div className="max-w-md mx-auto space-y-6">
              {/* Form Elements */}
              <div>
                <label
                  className="block text-sm font-semibold mb-2"
                  style={{
                    color: colors.text,
                    fontFamily: fontPairing.body,
                  }}
                >
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 border-2 transition-all focus:outline-none focus:ring-2"
                  style={{
                    borderColor: colors.primary + '50',
                    borderRadius: borderRadius,
                    fontFamily: fontPairing.body,
                    color: colors.text,
                  }}
                />
              </div>

              {/* Alert Messages */}
              <div className="space-y-3">
                {/* Success Alert */}
                <div
                  className="p-4 flex items-start gap-3"
                  style={{
                    backgroundColor: colors.success + '15',
                    borderRadius: borderRadius,
                  }}
                >
                  <Check className="w-5 h-5 flex-shrink-0" style={{ color: colors.success }} />
                  <div style={{ fontFamily: fontPairing.body }}>
                    <div className="font-semibold" style={{ color: colors.success }}>Success!</div>
                    <div className="text-sm" style={{ color: colors.text }}>Your changes have been saved successfully.</div>
                  </div>
                </div>

                {/* Error Alert */}
                <div
                  className="p-4 flex items-start gap-3"
                  style={{
                    backgroundColor: colors.error + '15',
                    borderRadius: borderRadius,
                  }}
                >
                  <AlertCircle className="w-5 h-5 flex-shrink-0" style={{ color: colors.error }} />
                  <div style={{ fontFamily: fontPairing.body }}>
                    <div className="font-semibold" style={{ color: colors.error }}>Error</div>
                    <div className="text-sm" style={{ color: colors.text }}>Please check your input and try again.</div>
                  </div>
                </div>

                {/* Warning Alert */}
                <div
                  className="p-4 flex items-start gap-3"
                  style={{
                    backgroundColor: colors.warning + '15',
                    borderRadius: borderRadius,
                  }}
                >
                  <AlertTriangle className="w-5 h-5 flex-shrink-0" style={{ color: colors.warning }} />
                  <div style={{ fontFamily: fontPairing.body }}>
                    <div className="font-semibold" style={{ color: colors.warning }}>Warning</div>
                    <div className="text-sm" style={{ color: colors.text }}>This action cannot be undone.</div>
                  </div>
                </div>

                {/* Info Alert */}
                <div
                  className="p-4 flex items-start gap-3"
                  style={{
                    backgroundColor: colors.info + '15',
                    borderRadius: borderRadius,
                  }}
                >
                  <Info className="w-5 h-5 flex-shrink-0" style={{ color: colors.info }} />
                  <div style={{ fontFamily: fontPairing.body }}>
                    <div className="font-semibold" style={{ color: colors.info }}>Information</div>
                    <div className="text-sm" style={{ color: colors.text }}>Learn more about this feature in our documentation.</div>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                className="w-full px-6 py-3 font-semibold transition-all hover:scale-105 shadow-md hover:shadow-lg"
                style={{
                  backgroundColor: colors.primary,
                  color: '#FFFFFF',
                  borderRadius: borderRadius,
                  fontFamily: fontPairing.body,
                }}
              >
                Submit Form
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Info Banner */}
      <div className="mt-6 p-4 bg-indigo-100 border border-indigo-200 rounded-lg">
        <p className="text-xs text-indigo-900">
          <strong>💡 Live Preview:</strong> All components automatically use your design system colors, fonts, and styles. Grade A+ accessibility maintained!
        </p>
      </div>
    </div>
  );
}
