'use client';

import { useState } from 'react';
import { Info, CheckCircle, AlertTriangle, XCircle, X } from 'lucide-react';
import type { AlertProps } from '@/types/component-playground';
import type { DesignSystem } from '@/types/design-system';

interface InteractiveAlertProps {
  config: AlertProps;
  designSystem: DesignSystem;
  themeMode: 'light' | 'dark';
}

export default function InteractiveAlert({
  config,
  designSystem,
  themeMode,
}: InteractiveAlertProps) {
  const [isDismissed, setIsDismissed] = useState(false);

  if (isDismissed) {
    return (
      <button
        onClick={() => setIsDismissed(false)}
        className="text-sm text-gray-500 hover:text-gray-700 underline"
      >
        Show alert again
      </button>
    );
  }

  const colors = designSystem.colorSystem[themeMode];

  const getVariantConfig = () => {
    switch (config.variant) {
      case 'success':
        return {
          icon: CheckCircle,
          bg: '#ECFDF5',
          border: '#10B981',
          iconColor: '#10B981',
          textColor: '#065F46',
        };
      case 'warning':
        return {
          icon: AlertTriangle,
          bg: '#FFFBEB',
          border: '#F59E0B',
          iconColor: '#F59E0B',
          textColor: '#92400E',
        };
      case 'error':
        return {
          icon: XCircle,
          bg: '#FEF2F2',
          border: '#EF4444',
          iconColor: '#EF4444',
          textColor: '#991B1B',
        };
      default: // info
        return {
          icon: Info,
          bg: '#EFF6FF',
          border: '#3B82F6',
          iconColor: '#3B82F6',
          textColor: '#1E40AF',
        };
    }
  };

  const variantConfig = getVariantConfig();
  const Icon = variantConfig.icon;

  return (
    <div
      className="rounded-lg p-4 border-l-4 relative"
      style={{
        backgroundColor: variantConfig.bg,
        borderLeftColor: variantConfig.border,
      }}
    >
      <div className="flex gap-3">
        <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: variantConfig.iconColor }} />
        <div className="flex-1">
          <h4 className="font-semibold mb-1" style={{ color: variantConfig.textColor }}>
            {config.title}
          </h4>
          <p className="text-sm" style={{ color: variantConfig.textColor, opacity: 0.9 }}>
            {config.message}
          </p>
        </div>
        {config.dismissible && (
          <button
            onClick={() => setIsDismissed(true)}
            className="flex-shrink-0 p-1 rounded hover:bg-black hover:bg-opacity-10 transition-colors"
            style={{ color: variantConfig.textColor }}
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
