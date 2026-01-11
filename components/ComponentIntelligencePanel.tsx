'use client';

import { useState } from 'react';
import { Sparkles, Layout, Zap, Code, ChevronRight, Clock, Target, Layers, MousePointerClick } from 'lucide-react';
import type { ComponentIntelligence, ComponentRecommendation, DesignSystem } from '@/types/design-system';

interface ComponentIntelligencePanelProps {
  intelligence: ComponentIntelligence;
  designSystem: DesignSystem;
}

export default function ComponentIntelligencePanel({ intelligence, designSystem }: ComponentIntelligencePanelProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Components', icon: Layers },
    { id: 'action', label: 'Actions', icon: Target },
    { id: 'layout', label: 'Layout', icon: Layout },
    { id: 'navigation', label: 'Navigation', icon: ChevronRight },
    { id: 'data-display', label: 'Data Display', icon: Code },
    { id: 'input', label: 'Inputs', icon: Zap },
    { id: 'feedback', label: 'Feedback', icon: Sparkles },
  ];

  const filteredComponents = selectedCategory === 'all'
    ? intelligence.recommendations
    : intelligence.recommendations.filter(c => c.category === selectedCategory);

  const priorityColors = {
    critical: 'bg-red-100 text-red-800 border-red-200',
    high: 'bg-orange-100 text-orange-800 border-orange-200',
    medium: 'bg-blue-100 text-blue-800 border-blue-200',
    low: 'bg-gray-100 text-gray-800 border-gray-200',
  };

  return (
    <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-8 border border-purple-100">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-purple-600 rounded-lg">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-gray-900">Component Intelligence</h3>
          <p className="text-sm text-gray-600">AI-powered recommendations for your {designSystem.appType}</p>
        </div>
      </div>

      {/* Quick Wins Section */}
      <div className="mb-8 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-6 border border-green-200">
        <div className="flex items-center gap-2 mb-4">
          <Zap className="w-5 h-5 text-green-600" />
          <h4 className="font-bold text-gray-900">Quick Wins</h4>
          <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">Start here!</span>
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {intelligence.quickWins.map((win, index) => (
            <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
              <span className="text-green-600 mt-0.5">✓</span>
              <span>{win}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Layout Recommendation */}
      <div className="mb-8 bg-white rounded-lg p-6 border border-gray-200 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Layout className="w-5 h-5 text-indigo-600" />
          <h4 className="font-bold text-gray-900">Recommended Layout Structure</h4>
        </div>
        <div className="space-y-4">
          <div>
            <p className="text-sm font-medium text-gray-700 mb-1">Structure</p>
            <p className="text-sm text-gray-600">{intelligence.layout.structure}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-xs font-medium text-gray-500 mb-1">Container Width</p>
              <code className="text-xs bg-gray-100 px-2 py-1 rounded">{intelligence.layout.containerWidth}</code>
            </div>
            <div>
              <p className="text-xs font-medium text-gray-500 mb-1">Grid System</p>
              <code className="text-xs bg-gray-100 px-2 py-1 rounded">{intelligence.layout.gridSystem}</code>
            </div>
            <div>
              <p className="text-xs font-medium text-gray-500 mb-1">Desktop Layout</p>
              <p className="text-xs text-gray-600">{intelligence.layout.responsive.desktop}</p>
            </div>
          </div>
          <div className="pt-3 border-t border-gray-100">
            <p className="text-xs text-gray-500 italic">{intelligence.layout.reasoning}</p>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="mb-6 flex flex-wrap gap-2">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isActive = selectedCategory === cat.id;
          const count = cat.id === 'all'
            ? intelligence.recommendations.length
            : intelligence.recommendations.filter(c => c.category === cat.id).length;

          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              {cat.label}
              <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                isActive ? 'bg-indigo-700' : 'bg-gray-100 text-gray-600'
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Component Recommendations */}
      <div className="space-y-4 mb-8">
        {filteredComponents.map((component) => (
          <ComponentCard
            key={component.id}
            component={component}
            designSystem={designSystem}
            priorityColors={priorityColors}
          />
        ))}
      </div>

      {/* Implementation Roadmap */}
      <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm">
        <div className="flex items-center gap-2 mb-6">
          <ChevronRight className="w-5 h-5 text-indigo-600" />
          <h4 className="font-bold text-gray-900">Implementation Roadmap</h4>
        </div>
        <div className="space-y-4">
          {intelligence.roadmap.map((phase, index) => (
            <div key={phase.phase} className="relative">
              {index < intelligence.roadmap.length - 1 && (
                <div className="absolute left-5 top-12 bottom-0 w-0.5 bg-gray-200" />
              )}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
                    {phase.phase}
                  </div>
                </div>
                <div className="flex-1 pb-6">
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="font-bold text-gray-900">{phase.title}</h5>
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <Clock className="w-3 h-3" />
                      {phase.estimatedTime}
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{phase.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {phase.components.map((comp, idx) => (
                      <span key={idx} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                        {comp}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="mt-6 p-4 bg-indigo-100 border border-indigo-200 rounded-lg">
        <p className="text-sm text-indigo-800 leading-relaxed">
          <strong className="font-semibold">🚀 Ready to build?</strong> Start with Phase 1 components to get your {designSystem.appType} up and running quickly. Each component is designed to work seamlessly with your color system and typography.
        </p>
      </div>
    </div>
  );
}

interface ComponentCardProps {
  component: ComponentRecommendation;
  designSystem: DesignSystem;
  priorityColors: Record<string, string>;
}

function ComponentCard({ component, designSystem, priorityColors }: ComponentCardProps) {
  // Category icon and color mapping
  const categoryConfig = {
    action: { icon: MousePointerClick, color: 'bg-purple-100 text-purple-600', bgColor: 'bg-purple-50', borderColor: 'border-purple-200' },
    layout: { icon: Layout, color: 'bg-indigo-100 text-indigo-600', bgColor: 'bg-indigo-50', borderColor: 'border-indigo-200' },
    navigation: { icon: ChevronRight, color: 'bg-blue-100 text-blue-600', bgColor: 'bg-blue-50', borderColor: 'border-blue-200' },
    'data-display': { icon: Code, color: 'bg-emerald-100 text-emerald-600', bgColor: 'bg-emerald-50', borderColor: 'border-emerald-200' },
    input: { icon: Zap, color: 'bg-amber-100 text-amber-600', bgColor: 'bg-amber-50', borderColor: 'border-amber-200' },
    feedback: { icon: Sparkles, color: 'bg-pink-100 text-pink-600', bgColor: 'bg-pink-50', borderColor: 'border-pink-200' },
  };

  const config = categoryConfig[component.category] || categoryConfig.action;
  const CategoryIcon = config.icon;

  return (
    <div className={`bg-white rounded-lg border-2 ${config.borderColor} hover:border-indigo-400 transition-all p-5`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <div className={`p-1.5 ${config.color} rounded-md`}>
              <CategoryIcon className="w-4 h-4" />
            </div>
            <h5 className="font-bold text-gray-900">{component.name}</h5>
            <span className={`text-xs px-2 py-1 rounded-full border font-medium ${priorityColors[component.priority]}`}>
              {component.priority}
            </span>
          </div>
          <p className="text-sm text-gray-600">{component.reasoning}</p>
        </div>
        <div className="flex items-center gap-1 text-xs text-gray-500 ml-4">
          <Clock className="w-3 h-3" />
          {component.estimatedTime}
        </div>
      </div>

      {/* Use Cases */}
      <div className="flex flex-wrap gap-2">
        {component.useCases.map((useCase, idx) => (
          <span key={idx} className={`text-xs ${config.bgColor} px-2 py-1 rounded ${config.borderColor} border`}
                style={{ color: config.color.split('text-')[1] }}>
            {useCase}
          </span>
        ))}
      </div>
    </div>
  );
}
