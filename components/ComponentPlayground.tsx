'use client';

import { useState } from 'react';
import { Copy, Code2, Sun, Moon, Play } from 'lucide-react';
import { useComponentPlayground } from '@/hooks/useComponentPlayground';
import { generateComponentCode } from '@/utils/codeGenerator';
import PropertyControls from './playground/PropertyControls';
import InteractiveButton from './playground/InteractiveButton';
import InteractiveInput from './playground/InteractiveInput';
import InteractiveAlert from './playground/InteractiveAlert';
import type { ComponentType } from '@/types/component-playground';
import type { DesignSystem } from '@/types/design-system';

interface ComponentPlaygroundProps {
  designSystem: DesignSystem;
}

const componentCategories = [
  {
    name: 'Buttons & Actions',
    components: [
      { type: 'button' as ComponentType, label: 'Button', icon: '🔘' },
    ],
  },
  {
    name: 'Forms',
    components: [
      { type: 'input' as ComponentType, label: 'Text Input', icon: '📝' },
      { type: 'textarea' as ComponentType, label: 'Textarea', icon: '📄' },
      { type: 'select' as ComponentType, label: 'Select', icon: '▼' },
      { type: 'checkbox' as ComponentType, label: 'Checkbox', icon: '☑️' },
      { type: 'toggle' as ComponentType, label: 'Toggle', icon: '🔄' },
    ],
  },
  {
    name: 'Feedback',
    components: [
      { type: 'alert' as ComponentType, label: 'Alert', icon: '⚠️' },
    ],
  },
  {
    name: 'Data Display',
    components: [
      { type: 'card' as ComponentType, label: 'Card', icon: '🃏' },
      { type: 'badge' as ComponentType, label: 'Badge', icon: '🏷️' },
    ],
  },
];

export default function ComponentPlayground({ designSystem }: ComponentPlaygroundProps) {
  const {
    selectedComponent,
    componentConfig,
    showCode,
    codeFormat,
    themeMode,
    selectComponent,
    updateComponentProps,
    toggleCodeView,
    setCodeFormat,
    toggleTheme,
  } = useComponentPlayground();

  const [copiedCode, setCopiedCode] = useState(false);

  const codeSnippet = generateComponentCode(
    selectedComponent,
    componentConfig.props,
    designSystem,
    themeMode
  );

  const handleCopyCode = () => {
    const code = codeSnippet[codeFormat];
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const renderPreview = () => {
    switch (selectedComponent) {
      case 'button':
        return (
          <InteractiveButton
            config={componentConfig.props as any}
            designSystem={designSystem}
            themeMode={themeMode}
          />
        );
      case 'input':
        return (
          <InteractiveInput
            config={componentConfig.props as any}
            designSystem={designSystem}
            themeMode={themeMode}
          />
        );
      case 'alert':
        return (
          <InteractiveAlert
            config={componentConfig.props as any}
            designSystem={designSystem}
            themeMode={themeMode}
          />
        );
      default:
        return (
          <div className="text-center py-12 text-gray-500">
            <p>Preview for {selectedComponent} coming soon...</p>
          </div>
        );
    }
  };

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-100">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-indigo-600">
            <Play className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-900">Component Playground</h3>
            <p className="text-sm text-gray-600">Build and customize components interactively</p>
          </div>
        </div>

        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg bg-white border border-gray-200 hover:bg-gray-50 transition-colors"
          title={`Switch to ${themeMode === 'light' ? 'dark' : 'light'} mode`}
        >
          {themeMode === 'light' ? (
            <Moon className="w-5 h-5 text-gray-700" />
          ) : (
            <Sun className="w-5 h-5 text-gray-700" />
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Component Library Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">
            Components
          </h4>
          {componentCategories.map((category) => (
            <div key={category.name}>
              <h5 className="text-xs font-medium text-gray-600 mb-2">{category.name}</h5>
              <div className="space-y-1">
                {category.components.map((component) => (
                  <button
                    key={component.type}
                    onClick={() => selectComponent(component.type)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                      selectedComponent === component.type
                        ? 'bg-indigo-600 text-white font-medium'
                        : 'bg-white text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <span className="mr-2">{component.icon}</span>
                    {component.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Main Preview Area */}
        <div className="lg:col-span-2 space-y-4">
          <div
            className="rounded-xl p-8 min-h-[400px] flex items-center justify-center transition-colors"
            style={{
              backgroundColor: themeMode === 'light'
                ? designSystem.colorSystem.light.background
                : designSystem.colorSystem.dark.background,
            }}
          >
            {renderPreview()}
          </div>

          {/* Code View */}
          {showCode && (
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="flex items-center justify-between p-3 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  {(['react', 'html', 'tailwind'] as const).map((format) => (
                    <button
                      key={format}
                      onClick={() => setCodeFormat(format)}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium capitalize transition-colors ${
                        codeFormat === format
                          ? 'bg-indigo-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {format}
                    </button>
                  ))}
                </div>
                <button
                  onClick={handleCopyCode}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
                >
                  <Copy className="w-4 h-4" />
                  {copiedCode ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <pre className="p-4 overflow-x-auto text-sm bg-gray-900 text-gray-100">
                <code>{codeSnippet[codeFormat]}</code>
              </pre>
            </div>
          )}

          <div className="flex gap-2">
            <button
              onClick={toggleCodeView}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-white border border-gray-200 hover:bg-gray-50 font-medium text-gray-700 transition-colors"
            >
              <Code2 className="w-4 h-4" />
              {showCode ? 'Hide Code' : 'Show Code'}
            </button>
          </div>
        </div>

        {/* Property Controls Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl p-4 border border-gray-200">
            <h4 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">
              Properties
            </h4>
            <PropertyControls
              componentType={selectedComponent}
              props={componentConfig.props}
              onPropsChange={updateComponentProps}
            />
          </div>
        </div>
      </div>

      {/* Tip */}
      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm text-blue-900">
          <strong>💡 Tip:</strong> Interact with components in the preview area! Hover over buttons, type in inputs, and click to see real-time state changes.
        </p>
      </div>
    </div>
  );
}
