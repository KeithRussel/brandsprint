'use client';

import type { ComponentType, ButtonProps, InputProps, AlertProps } from '@/types/component-playground';

interface PropertyControlsProps {
  componentType: ComponentType;
  props: Record<string, any>;
  onPropsChange: (props: Partial<Record<string, any>>) => void;
}

export default function PropertyControls({
  componentType,
  props,
  onPropsChange,
}: PropertyControlsProps) {
  if (componentType === 'button') {
    const buttonProps = props as ButtonProps;
    return (
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Button Text
          </label>
          <input
            type="text"
            value={buttonProps.text}
            onChange={(e) => onPropsChange({ text: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Variant
          </label>
          <div className="grid grid-cols-2 gap-2">
            {(['primary', 'secondary', 'tertiary', 'ghost'] as const).map((variant) => (
              <button
                key={variant}
                onClick={() => onPropsChange({ variant })}
                className={`px-3 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
                  buttonProps.variant === variant
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {variant}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Size
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(['sm', 'md', 'lg'] as const).map((size) => (
              <button
                key={size}
                onClick={() => onPropsChange({ size })}
                className={`px-3 py-2 rounded-lg text-sm font-medium uppercase transition-colors ${
                  buttonProps.size === size
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={buttonProps.disabled}
              onChange={(e) => onPropsChange({ disabled: e.target.checked })}
              className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
            />
            <span className="text-sm font-medium text-gray-700">Disabled</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={buttonProps.loading}
              onChange={(e) => onPropsChange({ loading: e.target.checked })}
              className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
            />
            <span className="text-sm font-medium text-gray-700">Loading</span>
          </label>
        </div>

        <div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={buttonProps.fullWidth}
              onChange={(e) => onPropsChange({ fullWidth: e.target.checked })}
              className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
            />
            <span className="text-sm font-medium text-gray-700">Full Width</span>
          </label>
        </div>
      </div>
    );
  }

  if (componentType === 'input') {
    const inputProps = props as InputProps;
    return (
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Label
          </label>
          <input
            type="text"
            value={inputProps.label}
            onChange={(e) => onPropsChange({ label: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Placeholder
          </label>
          <input
            type="text"
            value={inputProps.placeholder}
            onChange={(e) => onPropsChange({ placeholder: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Input Type
          </label>
          <select
            value={inputProps.type}
            onChange={(e) => onPropsChange({ type: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="text">Text</option>
            <option value="email">Email</option>
            <option value="password">Password</option>
            <option value="number">Number</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            State
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(['default', 'error', 'success'] as const).map((variant) => (
              <button
                key={variant}
                onClick={() => onPropsChange({ variant })}
                className={`px-3 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
                  inputProps.variant === variant
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {variant}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Helper Text
          </label>
          <input
            type="text"
            value={inputProps.helperText || ''}
            onChange={(e) => onPropsChange({ helperText: e.target.value })}
            placeholder="Optional helper text"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={inputProps.disabled}
              onChange={(e) => onPropsChange({ disabled: e.target.checked })}
              className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
            />
            <span className="text-sm font-medium text-gray-700">Disabled</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={inputProps.required}
              onChange={(e) => onPropsChange({ required: e.target.checked })}
              className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
            />
            <span className="text-sm font-medium text-gray-700">Required</span>
          </label>
        </div>
      </div>
    );
  }

  if (componentType === 'alert') {
    const alertProps = props as AlertProps;
    return (
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Variant
          </label>
          <div className="grid grid-cols-2 gap-2">
            {(['info', 'success', 'warning', 'error'] as const).map((variant) => (
              <button
                key={variant}
                onClick={() => onPropsChange({ variant })}
                className={`px-3 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
                  alertProps.variant === variant
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {variant}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Title
          </label>
          <input
            type="text"
            value={alertProps.title}
            onChange={(e) => onPropsChange({ title: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Message
          </label>
          <textarea
            value={alertProps.message}
            onChange={(e) => onPropsChange({ message: e.target.value })}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={alertProps.dismissible}
              onChange={(e) => onPropsChange({ dismissible: e.target.checked })}
              className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
            />
            <span className="text-sm font-medium text-gray-700">Dismissible</span>
          </label>
        </div>
      </div>
    );
  }

  return (
    <div className="text-center py-8 text-gray-500">
      <p>Property controls for {componentType} coming soon...</p>
    </div>
  );
}
