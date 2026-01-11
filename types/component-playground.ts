import type { DesignSystem } from './design-system';

export type ComponentType =
  | 'button'
  | 'input'
  | 'textarea'
  | 'select'
  | 'checkbox'
  | 'toggle'
  | 'alert'
  | 'card'
  | 'badge'
  | 'modal';

export type ComponentState =
  | 'default'
  | 'hover'
  | 'active'
  | 'disabled'
  | 'loading'
  | 'error'
  | 'success';

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type InputVariant = 'default' | 'error' | 'success';
export type AlertVariant = 'info' | 'success' | 'warning' | 'error';

export interface ComponentConfig {
  type: ComponentType;
  state: ComponentState;
  props: Record<string, any>;
}

export interface ButtonProps {
  text: string;
  variant: ButtonVariant;
  size: ButtonSize;
  icon?: string;
  disabled: boolean;
  loading: boolean;
  fullWidth: boolean;
}

export interface InputProps {
  label: string;
  placeholder: string;
  value: string;
  type: 'text' | 'email' | 'password' | 'number';
  variant: InputVariant;
  helperText?: string;
  disabled: boolean;
  required: boolean;
}

export interface TextareaProps {
  label: string;
  placeholder: string;
  value: string;
  rows: number;
  disabled: boolean;
  required: boolean;
}

export interface SelectProps {
  label: string;
  placeholder: string;
  value: string;
  options: string[];
  disabled: boolean;
  required: boolean;
}

export interface CheckboxProps {
  label: string;
  checked: boolean;
  disabled: boolean;
  indeterminate: boolean;
}

export interface ToggleProps {
  label: string;
  checked: boolean;
  disabled: boolean;
  size: 'sm' | 'md';
}

export interface AlertProps {
  variant: AlertVariant;
  title: string;
  message: string;
  dismissible: boolean;
}

export interface CardProps {
  title: string;
  description: string;
  showFooter: boolean;
  hoverable: boolean;
}

export interface BadgeProps {
  text: string;
  variant: 'default' | 'primary' | 'success' | 'warning' | 'error';
  size: 'sm' | 'md' | 'lg';
}

export interface ModalProps {
  title: string;
  content: string;
  showFooter: boolean;
  size: 'sm' | 'md' | 'lg';
}

export interface PlaygroundState {
  selectedComponent: ComponentType;
  componentConfig: ComponentConfig;
  showCode: boolean;
  codeFormat: 'react' | 'html' | 'tailwind';
  themeMode: 'light' | 'dark';
}

export interface CodeSnippet {
  react: string;
  html: string;
  tailwind: string;
}
