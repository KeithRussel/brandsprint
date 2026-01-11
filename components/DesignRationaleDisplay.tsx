'use client';

import { Lightbulb, Palette, Type, Users, Sparkles } from 'lucide-react';
import type { DesignRationale } from '@/types/design-system';

interface DesignRationaleDisplayProps {
  rationale: DesignRationale;
}

export default function DesignRationaleDisplay({ rationale }: DesignRationaleDisplayProps) {
  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-8 border border-indigo-100">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-indigo-600 rounded-lg">
          <Lightbulb className="w-6 h-6 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900">Design Rationale</h3>
      </div>

      <p className="text-gray-700 mb-8 leading-relaxed text-lg">
        {rationale.overview}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Color Strategy */}
        <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <Palette className="w-5 h-5 text-indigo-600" />
            <h4 className="font-bold text-gray-900">Color Psychology</h4>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            {rationale.colorStrategy}
          </p>
        </div>

        {/* Typography */}
        <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <Type className="w-5 h-5 text-indigo-600" />
            <h4 className="font-bold text-gray-900">Typography Choice</h4>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            {rationale.typographyReasoning}
          </p>
        </div>

        {/* Personality */}
        <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-5 h-5 text-indigo-600" />
            <h4 className="font-bold text-gray-900">Design Personality</h4>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            {rationale.personalityExplanation}
          </p>
        </div>

        {/* Target Audience */}
        <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <Users className="w-5 h-5 text-indigo-600" />
            <h4 className="font-bold text-gray-900">Target Audience</h4>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            {rationale.targetAudience}
          </p>
        </div>
      </div>

      {/* Key Principles */}
      <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm">
        <h4 className="font-bold text-gray-900 mb-4">Key Design Principles</h4>
        <ul className="space-y-3">
          {rationale.keyPrinciples.map((principle, index) => (
            <li key={index} className="flex items-start gap-3">
              <div className="mt-1 w-2 h-2 rounded-full bg-indigo-600 flex-shrink-0" />
              <p
                className="text-sm text-gray-700 leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: principle.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-gray-900">$1</strong>')
                }}
              />
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 p-4 bg-indigo-100 border border-indigo-200 rounded-lg">
        <p className="text-sm text-indigo-800 leading-relaxed">
          <strong className="font-semibold">💡 Pro Tip:</strong> This design system is carefully crafted to align with your brand goals and audience needs. Feel free to use this rationale when presenting to stakeholders or team members to explain design decisions.
        </p>
      </div>
    </div>
  );
}
