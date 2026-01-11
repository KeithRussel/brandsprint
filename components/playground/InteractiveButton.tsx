'use client';

import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import type { ButtonProps } from '@/types/component-playground';
import type { DesignSystem } from '@/types/design-system';

interface InteractiveButtonProps {
  config: ButtonProps;
  designSystem: DesignSystem;
  themeMode: 'light' | 'dark';
}

export default function InteractiveButton({
  config,
  designSystem,
  themeMode,
}: InteractiveButtonProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isActive, setIsActive] = useState(false);

  const colors = designSystem.colorSystem[themeMode];

  const getVariantStyles = () => {
    const baseClasses = 'font-medium transition-all duration-200 inline-flex items-center justify-center gap-2';

    let sizeClasses = '';
    switch (config.size) {
      case 'sm':
        sizeClasses = 'px-3 py-1.5 text-sm rounded-md';
        break;
      case 'lg':
        sizeClasses = 'px-6 py-3 text-lg rounded-xl';
        break;
      default:
        sizeClasses = 'px-4 py-2 text-base rounded-lg';
    }

    let variantStyles: React.CSSProperties = {};

    if (config.disabled) {
      variantStyles = {
        backgroundColor: '#E5E7EB',
        color: '#9CA3AF',
        cursor: 'not-allowed',
        opacity: 0.6,
      };
    } else if (config.variant === 'primary') {
      variantStyles = {
        backgroundColor: colors.primary,
        color: '#FFFFFF',
        boxShadow: isHovered && !isActive ? '0 4px 12px rgba(0, 0, 0, 0.15)' : 'none',
        transform: isActive ? 'scale(0.98)' : 'scale(1)',
        filter: isHovered ? 'brightness(1.1)' : 'brightness(1)',
      };
    } else if (config.variant === 'secondary') {
      variantStyles = {
        backgroundColor: isHovered ? '#F3F4F6' : colors.background,
        color: colors.text,
        border: `2px solid ${colors.secondary}`,
        transform: isActive ? 'scale(0.98)' : 'scale(1)',
      };
    } else if (config.variant === 'tertiary') {
      variantStyles = {
        backgroundColor: isHovered ? colors.accent : 'transparent',
        color: colors.primary,
        border: `2px solid ${isHovered ? colors.primary : colors.secondary}`,
        transform: isActive ? 'scale(0.98)' : 'scale(1)',
      };
    } else if (config.variant === 'ghost') {
      variantStyles = {
        backgroundColor: isHovered ? colors.accent : 'transparent',
        color: colors.text,
        transform: isActive ? 'scale(0.98)' : 'scale(1)',
      };
    }

    return { baseClasses, sizeClasses, variantStyles };
  };

  const { baseClasses, sizeClasses, variantStyles } = getVariantStyles();

  return (
    <button
      className={`${baseClasses} ${sizeClasses} ${config.fullWidth ? 'w-full' : ''}`}
      style={variantStyles}
      disabled={config.disabled}
      onMouseEnter={() => !config.disabled && setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setIsActive(false);
      }}
      onMouseDown={() => !config.disabled && setIsActive(true)}
      onMouseUp={() => setIsActive(false)}
    >
      {config.loading && <Loader2 className="w-4 h-4 animate-spin" />}
      {config.text}
    </button>
  );
}
