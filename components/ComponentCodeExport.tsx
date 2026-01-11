'use client';

import { useState } from 'react';
import { Code, Copy, Check, ChevronDown, ChevronRight } from 'lucide-react';
import { useClipboard } from '@/hooks/useClipboard';
import type { DesignSystem } from '@/types/design-system';

interface ComponentCodeExportProps {
  designSystem: DesignSystem;
}

type ComponentType = 'button' | 'card' | 'input' | 'badge' | 'alert' | 'navbar';

interface CodeSnippet {
  name: string;
  description: string;
  code: string;
}

function generateButtonComponent(designSystem: DesignSystem): CodeSnippet {
  const { colorSystem, designPersonality } = designSystem;
  const borderRadius = designPersonality.borderRadius;

  return {
    name: 'Button Component',
    description: 'Primary button component with variants',
    code: `import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';

  const variants = {
    primary: 'bg-[${colorSystem.light.primary}] text-white hover:opacity-90 focus:ring-[${colorSystem.light.primary}]',
    secondary: 'bg-[${colorSystem.light.secondary}] text-white hover:opacity-90 focus:ring-[${colorSystem.light.secondary}]',
    outline: 'border-2 border-[${colorSystem.light.primary}] text-[${colorSystem.light.primary}] hover:bg-[${colorSystem.light.primary}] hover:text-white focus:ring-[${colorSystem.light.primary}]',
    ghost: 'text-[${colorSystem.light.primary}] hover:bg-[${colorSystem.light.primary}]/10 focus:ring-[${colorSystem.light.primary}]',
  };

  const sizes = {
    sm: 'text-sm px-3 py-1.5 ${borderRadius}',
    md: 'text-base px-4 py-2 ${borderRadius}',
    lg: 'text-lg px-6 py-3 ${borderRadius}',
  };

  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}`
  };
}

function generateCardComponent(designSystem: DesignSystem): CodeSnippet {
  const { colorSystem, designPersonality } = designSystem;
  const borderRadius = designPersonality.borderRadius;

  return {
    name: 'Card Component',
    description: 'Flexible card component for content display',
    code: `import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  title?: string;
  description?: string;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
  variant?: 'default' | 'bordered' | 'elevated';
}

export function Card({
  title,
  description,
  children,
  footer,
  className,
  variant = 'default',
}: CardProps) {
  const variants = {
    default: 'bg-[${colorSystem.light.background}] border border-gray-200',
    bordered: 'bg-[${colorSystem.light.background}] border-2 border-[${colorSystem.light.primary}]',
    elevated: 'bg-[${colorSystem.light.background}] shadow-lg',
  };

  return (
    <div className={cn('${borderRadius} overflow-hidden', variants[variant], className)}>
      {(title || description) && (
        <div className="p-6 border-b border-gray-200">
          {title && (
            <h3 className="text-xl font-bold text-[${colorSystem.light.text}] mb-2">
              {title}
            </h3>
          )}
          {description && (
            <p className="text-sm text-[${colorSystem.light.secondary}]">
              {description}
            </p>
          )}
        </div>
      )}

      {children && (
        <div className="p-6">
          {children}
        </div>
      )}

      {footer && (
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
          {footer}
        </div>
      )}
    </div>
  );
}`
  };
}

function generateInputComponent(designSystem: DesignSystem): CodeSnippet {
  const { colorSystem, designPersonality } = designSystem;
  const borderRadius = designPersonality.borderRadius;

  return {
    name: 'Input Component',
    description: 'Text input with label and error states',
    code: `import React from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, className, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-[${colorSystem.light.text}] mb-2">
            {label}
          </label>
        )}

        <input
          ref={ref}
          className={cn(
            'w-full px-4 py-2 ${borderRadius} border transition-colors',
            'bg-[${colorSystem.light.background}] text-[${colorSystem.light.text}]',
            'placeholder:text-gray-400',
            'focus:outline-none focus:ring-2 focus:ring-offset-2',
            error
              ? 'border-[${colorSystem.light.error}] focus:ring-[${colorSystem.light.error}]'
              : 'border-gray-300 focus:ring-[${colorSystem.light.primary}] focus:border-[${colorSystem.light.primary}]',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            className
          )}
          {...props}
        />

        {(error || helperText) && (
          <p className={cn(
            'mt-2 text-sm',
            error ? 'text-[${colorSystem.light.error}]' : 'text-gray-500'
          )}>
            {error || helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';`
  };
}

function generateBadgeComponent(designSystem: DesignSystem): CodeSnippet {
  const { colorSystem } = designSystem;

  return {
    name: 'Badge Component',
    description: 'Small status or label badge',
    code: `import React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function Badge({
  children,
  variant = 'primary',
  size = 'md',
  className,
}: BadgeProps) {
  const variants = {
    primary: 'bg-[${colorSystem.light.primary}] text-white',
    secondary: 'bg-[${colorSystem.light.secondary}] text-white',
    success: 'bg-[${colorSystem.light.success}] text-white',
    error: 'bg-[${colorSystem.light.error}] text-white',
    warning: 'bg-[${colorSystem.light.warning || '#F59E0B'}] text-white',
    info: 'bg-[${colorSystem.light.info || '#3B82F6'}] text-white',
  };

  const sizes = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-1',
    lg: 'text-base px-3 py-1.5',
  };

  return (
    <span className={cn(
      'inline-flex items-center font-medium rounded-full',
      variants[variant],
      sizes[size],
      className
    )}>
      {children}
    </span>
  );
}`
  };
}

function generateAlertComponent(designSystem: DesignSystem): CodeSnippet {
  const { colorSystem, designPersonality } = designSystem;
  const borderRadius = designPersonality.borderRadius;

  return {
    name: 'Alert Component',
    description: 'Alert messages with different variants',
    code: `import React from 'react';
import { cn } from '@/lib/utils';
import { AlertCircle, CheckCircle, Info, AlertTriangle, X } from 'lucide-react';

interface AlertProps {
  variant?: 'success' | 'error' | 'warning' | 'info';
  title?: string;
  children: React.ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
}

export function Alert({
  variant = 'info',
  title,
  children,
  dismissible = false,
  onDismiss,
}: AlertProps) {
  const variants = {
    success: {
      container: 'bg-[${colorSystem.light.success}]/10 border-[${colorSystem.light.success}] text-[${colorSystem.light.success}]',
      icon: CheckCircle,
    },
    error: {
      container: 'bg-[${colorSystem.light.error}]/10 border-[${colorSystem.light.error}] text-[${colorSystem.light.error}]',
      icon: AlertCircle,
    },
    warning: {
      container: 'bg-[${colorSystem.light.warning || '#F59E0B'}]/10 border-[${colorSystem.light.warning || '#F59E0B'}] text-[${colorSystem.light.warning || '#F59E0B'}]',
      icon: AlertTriangle,
    },
    info: {
      container: 'bg-[${colorSystem.light.info || '#3B82F6'}]/10 border-[${colorSystem.light.info || '#3B82F6'}] text-[${colorSystem.light.info || '#3B82F6'}]',
      icon: Info,
    },
  };

  const Icon = variants[variant].icon;

  return (
    <div className={cn(
      'flex gap-3 p-4 ${borderRadius} border',
      variants[variant].container
    )}>
      <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" />

      <div className="flex-1">
        {title && (
          <h4 className="font-semibold mb-1">{title}</h4>
        )}
        <div className="text-sm">{children}</div>
      </div>

      {dismissible && (
        <button
          onClick={onDismiss}
          className="flex-shrink-0 hover:opacity-70 transition-opacity"
          aria-label="Dismiss alert"
        >
          <X className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}`
  };
}

function generateNavbarComponent(designSystem: DesignSystem): CodeSnippet {
  const { colorSystem, designPersonality } = designSystem;

  return {
    name: 'Navbar Component',
    description: 'Responsive navigation bar',
    code: `'use client';

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavItem {
  label: string;
  href: string;
}

interface NavbarProps {
  brand: string;
  items: NavItem[];
}

export function Navbar({ brand, items }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[${colorSystem.light.background}] border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Brand */}
          <div className="flex-shrink-0">
            <a href="/" className="text-xl font-bold text-[${colorSystem.light.primary}]">
              {brand}
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[${colorSystem.light.text}] hover:text-[${colorSystem.light.primary}] transition-colors font-medium"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[${colorSystem.light.text}] hover:text-[${colorSystem.light.primary}] transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="block px-3 py-2 text-[${colorSystem.light.text}] hover:bg-gray-50 hover:text-[${colorSystem.light.primary}] ${designPersonality.borderRadius} transition-colors font-medium"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}`
  };
}

function getComponentSnippet(type: ComponentType, designSystem: DesignSystem): CodeSnippet {
  switch (type) {
    case 'button':
      return generateButtonComponent(designSystem);
    case 'card':
      return generateCardComponent(designSystem);
    case 'input':
      return generateInputComponent(designSystem);
    case 'badge':
      return generateBadgeComponent(designSystem);
    case 'alert':
      return generateAlertComponent(designSystem);
    case 'navbar':
      return generateNavbarComponent(designSystem);
  }
}

interface ComponentItemProps {
  type: ComponentType;
  designSystem: DesignSystem;
}

function ComponentItem({ type, designSystem }: ComponentItemProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const { copied, copy } = useClipboard({ timeout: 2000 });
  const snippet = getComponentSnippet(type, designSystem);

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 transition-colors"
      >
        <div className="flex items-center gap-3">
          <Code className="w-5 h-5 text-indigo-600" />
          <div className="text-left">
            <h4 className="font-semibold text-gray-900">{snippet.name}</h4>
            <p className="text-sm text-gray-600">{snippet.description}</p>
          </div>
        </div>
        {isExpanded ? (
          <ChevronDown className="w-5 h-5 text-gray-400" />
        ) : (
          <ChevronRight className="w-5 h-5 text-gray-400" />
        )}
      </button>

      {isExpanded && (
        <div className="border-t border-gray-200">
          <div className="flex items-center justify-between px-4 py-2 bg-gray-900 border-b border-gray-700">
            <span className="text-sm font-mono text-gray-300">TypeScript / React</span>
            <button
              onClick={() => copy(snippet.code)}
              className="flex items-center gap-2 px-3 py-1 rounded text-sm text-white hover:bg-gray-800 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy
                </>
              )}
            </button>
          </div>
          <pre className="p-4 bg-gray-900 overflow-x-auto max-h-96">
            <code className="text-sm text-gray-100 font-mono whitespace-pre">{snippet.code}</code>
          </pre>
        </div>
      )}
    </div>
  );
}

export default function ComponentCodeExport({ designSystem }: ComponentCodeExportProps) {
  const components: ComponentType[] = ['button', 'card', 'input', 'badge', 'alert', 'navbar'];

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-100">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-purple-600 rounded-lg">
          <Code className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-gray-900">Component Code Export</h3>
          <p className="text-sm text-gray-600">Copy ready-to-use React components styled with your design system</p>
        </div>
      </div>

      <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm text-blue-900">
          <strong>📋 Ready to Copy:</strong> These components use Tailwind CSS with your exact design system colors.
          All color values are already embedded in the code using Tailwind's arbitrary value syntax.
        </p>
      </div>

      <div className="space-y-3">
        {components.map((component) => (
          <ComponentItem
            key={component}
            type={component}
            designSystem={designSystem}
          />
        ))}
      </div>

      <div className="mt-6 p-4 bg-purple-100 border border-purple-200 rounded-lg">
        <h4 className="font-semibold text-purple-900 mb-2">📦 Setup Required</h4>
        <p className="text-sm text-purple-800 mb-3">
          Add this utility function to <code className="px-1 py-0.5 bg-purple-200 rounded font-mono text-xs">lib/utils.ts</code>:
        </p>
        <pre className="p-3 bg-purple-900 text-purple-100 rounded text-sm font-mono overflow-x-auto">
{`import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}`}
        </pre>
        <p className="text-xs text-purple-700 mt-2">
          Install dependencies: <code className="px-1 py-0.5 bg-purple-200 rounded font-mono">npm install clsx tailwind-merge</code>
        </p>
      </div>
    </div>
  );
}
