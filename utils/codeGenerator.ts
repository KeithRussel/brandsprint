import type {
  ComponentType,
  ButtonProps,
  InputProps,
  AlertProps,
  CodeSnippet,
} from '@/types/component-playground';
import type { DesignSystem } from '@/types/design-system';

export function generateComponentCode(
  componentType: ComponentType,
  props: Record<string, any>,
  designSystem: DesignSystem,
  themeMode: 'light' | 'dark'
): CodeSnippet {
  const colors = designSystem.colorSystem[themeMode];

  if (componentType === 'button') {
    return generateButtonCode(props as ButtonProps, colors);
  }

  if (componentType === 'input') {
    return generateInputCode(props as InputProps, colors);
  }

  if (componentType === 'alert') {
    return generateAlertCode(props as AlertProps);
  }

  return {
    react: '// Code generation coming soon...',
    html: '<!-- Code generation coming soon... -->',
    tailwind: '/* Code generation coming soon... */',
  };
}

function generateButtonCode(props: ButtonProps, colors: any): CodeSnippet {
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  const roundedClasses = {
    sm: 'rounded-md',
    md: 'rounded-lg',
    lg: 'rounded-xl',
  };

  let variantClasses = '';
  let variantStyles = '';

  if (props.variant === 'primary') {
    variantClasses = 'bg-primary hover:bg-primary-dark text-white';
    variantStyles = `background-color: ${colors.primary};\n  color: #FFFFFF;`;
  } else if (props.variant === 'secondary') {
    variantClasses = 'bg-white border-2 border-gray-300 hover:bg-gray-50 text-gray-900';
    variantStyles = `background-color: ${colors.background};\n  border: 2px solid ${colors.border};\n  color: ${colors.text};`;
  } else if (props.variant === 'tertiary') {
    variantClasses = 'bg-transparent border-2 border-gray-300 hover:border-primary text-primary';
    variantStyles = `background-color: transparent;\n  border: 2px solid ${colors.border};\n  color: ${colors.primary};`;
  } else {
    variantClasses = 'bg-transparent hover:bg-gray-100 text-gray-900';
    variantStyles = `background-color: transparent;\n  color: ${colors.text};`;
  }

  const baseClasses = `${variantClasses} ${sizeClasses[props.size]} ${roundedClasses[props.size]} font-medium transition-all duration-200 inline-flex items-center justify-center gap-2`;
  const fullWidthClass = props.fullWidth ? ' w-full' : '';
  const disabledAttr = props.disabled ? ' disabled' : '';
  const disabledClass = props.disabled ? ' opacity-60 cursor-not-allowed' : '';

  const react = `<button
  className="${baseClasses}${fullWidthClass}${disabledClass}"
  ${props.disabled ? 'disabled' : ''}
  onClick={handleClick}
>
  ${props.loading ? '{loading && <Loader2 className="w-4 h-4 animate-spin" />}' : ''}
  ${props.text}
</button>`;

  const html = `<button
  class="${baseClasses.replace('bg-primary', `bg-[${colors.primary}]`)}${fullWidthClass}${disabledClass}"
  ${props.disabled ? 'disabled' : ''}
>
  ${props.text}
</button>`;

  const tailwind = `.btn {
  ${variantStyles}
  padding: ${props.size === 'sm' ? '0.375rem 0.75rem' : props.size === 'lg' ? '0.75rem 1.5rem' : '0.5rem 1rem'};
  font-weight: 500;
  transition: all 0.2s;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  border-radius: ${props.size === 'sm' ? '0.375rem' : props.size === 'lg' ? '0.75rem' : '0.5rem'};
}

.btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}`;

  return { react, html, tailwind };
}

function generateInputCode(props: InputProps, colors: any): CodeSnippet {
  const borderColor = props.variant === 'error' ? '#EF4444' : props.variant === 'success' ? '#10B981' : colors.border;
  const helperColor = props.variant === 'error' ? '#EF4444' : props.variant === 'success' ? '#10B981' : colors.muted;

  const react = `<div className="w-full max-w-md">
  <label className="block text-sm font-medium mb-2">
    ${props.label}${props.required ? '<span className="text-red-500 ml-1">*</span>' : ''}
  </label>
  <input
    type="${props.type}"
    placeholder="${props.placeholder}"
    ${props.disabled ? 'disabled' : ''}
    className="w-full px-4 py-2 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-primary"
  />
  ${props.helperText ? `<p className="mt-2 text-sm text-gray-600">${props.helperText}</p>` : ''}
</div>`;

  const html = `<div class="w-full max-w-md">
  <label class="block text-sm font-medium mb-2">
    ${props.label}${props.required ? '<span class="text-red-500 ml-1">*</span>' : ''}
  </label>
  <input
    type="${props.type}"
    placeholder="${props.placeholder}"
    ${props.disabled ? 'disabled' : ''}
    class="w-full px-4 py-2 rounded-lg border-2 focus:outline-none focus:ring-2"
    style="border-color: ${borderColor}"
  />
  ${props.helperText ? `<p class="mt-2 text-sm" style="color: ${helperColor}">${props.helperText}</p>` : ''}
</div>`;

  const tailwind = `.input {
  width: 100%;
  padding: 0.5rem 1rem;
  border: 2px solid ${borderColor};
  border-radius: 0.5rem;
  background-color: ${colors.background};
  color: ${colors.text};
  transition: all 0.2s;
}

.input:focus {
  outline: none;
  border-color: ${colors.primary};
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
}`;

  return { react, html, tailwind };
}

function generateAlertCode(props: AlertProps): CodeSnippet {
  const variantConfig = {
    info: { bg: '#EFF6FF', border: '#3B82F6', color: '#1E40AF' },
    success: { bg: '#ECFDF5', border: '#10B981', color: '#065F46' },
    warning: { bg: '#FFFBEB', border: '#F59E0B', color: '#92400E' },
    error: { bg: '#FEF2F2', border: '#EF4444', color: '#991B1B' },
  }[props.variant];

  const react = `<div className="rounded-lg p-4 border-l-4" style={{
  backgroundColor: '${variantConfig.bg}',
  borderLeftColor: '${variantConfig.border}'
}}>
  <div className="flex gap-3">
    <Icon className="w-5 h-5" style={{ color: '${variantConfig.border}' }} />
    <div className="flex-1">
      <h4 className="font-semibold mb-1">${props.title}</h4>
      <p className="text-sm">${props.message}</p>
    </div>
    ${props.dismissible ? '<button onClick={handleDismiss}><X className="w-4 h-4" /></button>' : ''}
  </div>
</div>`;

  const html = `<div class="rounded-lg p-4 border-l-4" style="background-color: ${variantConfig.bg}; border-left-color: ${variantConfig.border}">
  <div class="flex gap-3">
    <svg class="w-5 h-5" style="color: ${variantConfig.border}"><!-- Icon --></svg>
    <div class="flex-1">
      <h4 class="font-semibold mb-1" style="color: ${variantConfig.color}">${props.title}</h4>
      <p class="text-sm" style="color: ${variantConfig.color}">${props.message}</p>
    </div>
  </div>
</div>`;

  const tailwind = `.alert {
  border-radius: 0.5rem;
  padding: 1rem;
  border-left: 4px solid ${variantConfig.border};
  background-color: ${variantConfig.bg};
}

.alert-title {
  font-weight: 600;
  margin-bottom: 0.25rem;
  color: ${variantConfig.color};
}

.alert-message {
  font-size: 0.875rem;
  color: ${variantConfig.color};
  opacity: 0.9;
}`;

  return { react, html, tailwind };
}
