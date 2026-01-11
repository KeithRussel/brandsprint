'use client';

import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import type { AppType, GenerateDesignSystemInput } from '@/types/design-system';

interface ProjectFormProps {
  onGenerate: (input: GenerateDesignSystemInput) => void;
  isGenerating?: boolean;
}

const APP_TYPES: AppType[] = [
  'SaaS',
  'Blog',
  'LMS',
  'Fintech',
  'E-commerce',
  'Portfolio',
  'Health & Wellness',
  'AI Tool',
  'Dev Tool',
  'Social Media',
  'Creative Agency',
  'Other',
];

export default function ProjectForm({ onGenerate, isGenerating = false }: ProjectFormProps) {
  const [projectTitle, setProjectTitle] = useState('');
  const [tagline, setTagline] = useState('');
  const [appType, setAppType] = useState<AppType>('SaaS');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (projectTitle.trim()) {
      onGenerate({
        projectTitle: projectTitle.trim(),
        tagline: tagline.trim() || undefined,
        appType,
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto space-y-6 bg-white rounded-2xl shadow-lg p-8 border border-gray-100" aria-label="Design system generation form">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl mb-4" aria-hidden="true">
          <Sparkles className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Generate Your Design System</h2>
        <p className="text-gray-600">Enter your project details and let AI create the perfect design system</p>
      </div>

      <div className="space-y-4">
        <div>
          <label htmlFor="projectTitle" className="block text-sm font-semibold text-gray-700 mb-2">
            Project Title <span className="text-red-500" aria-label="required">*</span>
          </label>
          <input
            type="text"
            id="projectTitle"
            value={projectTitle}
            onChange={(e) => setProjectTitle(e.target.value)}
            placeholder="e.g., Breeze Analytics, NexusHub, PixelCraft"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
            required
            disabled={isGenerating}
            aria-required="true"
            aria-describedby="project-title-description"
          />
          <p id="project-title-description" className="sr-only">Enter a name for your project or application</p>
        </div>

        <div>
          <label htmlFor="tagline" className="block text-sm font-semibold text-gray-700 mb-2">
            Tagline <span className="text-gray-400 font-normal">(optional)</span>
          </label>
          <input
            type="text"
            id="tagline"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            placeholder="e.g., Your all-in-one analytics platform"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
            disabled={isGenerating}
            aria-describedby="tagline-description"
          />
          <p id="tagline-description" className="sr-only">Optional tagline or slogan for your project</p>
        </div>

        <div>
          <label htmlFor="appType" className="block text-sm font-semibold text-gray-700 mb-2">
            App Type
          </label>
          <select
            id="appType"
            value={appType}
            onChange={(e) => setAppType(e.target.value as AppType)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all bg-white"
            disabled={isGenerating}
            aria-describedby="app-type-description"
          >
            {APP_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          <p id="app-type-description" className="sr-only">Select the type of application or website you're building</p>
        </div>
      </div>

      <button
        type="submit"
        disabled={!projectTitle.trim() || isGenerating}
        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold py-4 px-6 rounded-lg hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
        aria-label={isGenerating ? "Generating design system" : "Generate design system"}
      >
        {isGenerating ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Generating...
          </span>
        ) : (
          <span className="flex items-center justify-center gap-2">
            <Sparkles className="w-5 h-5" />
            Generate Design System
          </span>
        )}
      </button>
    </form>
  );
}
