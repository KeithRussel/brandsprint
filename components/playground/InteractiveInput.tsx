'use client';

import { useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import type { InputProps } from '@/types/component-playground';
import type { DesignSystem } from '@/types/design-system';

interface InteractiveInputProps {
  config: InputProps;
  designSystem: DesignSystem;
  themeMode: 'light' | 'dark';
}

export default function InteractiveInput({
  config,
  designSystem,
  themeMode,
}: InteractiveInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [value, setValue] = useState(config.value);

  const colors = designSystem.colorSystem[themeMode];

  const getBorderColor = () => {
    if (config.variant === 'error') return '#EF4444';
    if (config.variant === 'success') return '#10B981';
    if (isFocused) return colors.primary;
    return colors.secondary || '#E5E7EB';
  };

  const getHelperTextColor = () => {
    if (config.variant === 'error') return '#EF4444';
    if (config.variant === 'success') return '#10B981';
    return '#9CA3AF';
  };

  const inputStyles: React.CSSProperties = {
    backgroundColor: config.disabled ? '#F3F4F6' : colors.background,
    color: colors.text,
    borderColor: getBorderColor(),
    borderWidth: '2px',
    borderStyle: 'solid',
    outline: 'none',
    transition: 'all 0.2s',
  };

  return (
    <div className="w-full max-w-md">
      <label className="block text-sm font-medium mb-2" style={{ color: colors.text }}>
        {config.label}
        {config.required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <div className="relative">
        <input
          type={config.type}
          value={value}
          placeholder={config.placeholder}
          disabled={config.disabled}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="w-full px-4 py-2 rounded-lg"
          style={inputStyles}
        />
        {config.variant === 'error' && (
          <AlertCircle className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-red-500" />
        )}
        {config.variant === 'success' && (
          <CheckCircle2 className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-green-500" />
        )}
      </div>
      {config.helperText && (
        <p className="mt-2 text-sm" style={{ color: getHelperTextColor() }}>
          {config.helperText}
        </p>
      )}
    </div>
  );
}
