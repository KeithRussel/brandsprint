import { useState, useCallback } from 'react';
import type {
  ComponentType,
  ComponentState,
  ComponentConfig,
  ButtonProps,
  InputProps,
  AlertProps,
  PlaygroundState,
} from '@/types/component-playground';

const defaultButtonProps: ButtonProps = {
  text: 'Click me',
  variant: 'primary',
  size: 'md',
  icon: undefined,
  disabled: false,
  loading: false,
  fullWidth: false,
};

const defaultInputProps: InputProps = {
  label: 'Email address',
  placeholder: 'Enter your email',
  value: '',
  type: 'email',
  variant: 'default',
  helperText: '',
  disabled: false,
  required: false,
};

const defaultAlertProps: AlertProps = {
  variant: 'info',
  title: 'Heads up!',
  message: 'This is an informational alert message.',
  dismissible: true,
};

function getDefaultProps(type: ComponentType): Record<string, any> {
  switch (type) {
    case 'button':
      return defaultButtonProps;
    case 'input':
      return defaultInputProps;
    case 'alert':
      return defaultAlertProps;
    case 'textarea':
      return {
        label: 'Description',
        placeholder: 'Enter description',
        value: '',
        rows: 4,
        disabled: false,
        required: false,
      };
    case 'select':
      return {
        label: 'Country',
        placeholder: 'Select country',
        value: '',
        options: ['United States', 'Canada', 'United Kingdom', 'Australia'],
        disabled: false,
        required: false,
      };
    case 'checkbox':
      return {
        label: 'Accept terms and conditions',
        checked: false,
        disabled: false,
        indeterminate: false,
      };
    case 'toggle':
      return {
        label: 'Enable notifications',
        checked: false,
        disabled: false,
        size: 'md',
      };
    case 'card':
      return {
        title: 'Card Title',
        description: 'This is a card component with description text.',
        showFooter: true,
        hoverable: true,
      };
    case 'badge':
      return {
        text: 'New',
        variant: 'primary',
        size: 'md',
      };
    case 'modal':
      return {
        title: 'Modal Title',
        content: 'This is the modal content.',
        showFooter: true,
        size: 'md',
      };
    default:
      return {};
  }
}

export function useComponentPlayground() {
  const [state, setState] = useState<PlaygroundState>({
    selectedComponent: 'button',
    componentConfig: {
      type: 'button',
      state: 'default',
      props: defaultButtonProps,
    },
    showCode: false,
    codeFormat: 'react',
    themeMode: 'light',
  });

  const selectComponent = useCallback((type: ComponentType) => {
    setState((prev) => ({
      ...prev,
      selectedComponent: type,
      componentConfig: {
        type,
        state: 'default',
        props: getDefaultProps(type),
      },
    }));
  }, []);

  const updateComponentState = useCallback((newState: ComponentState) => {
    setState((prev) => ({
      ...prev,
      componentConfig: {
        ...prev.componentConfig,
        state: newState,
      },
    }));
  }, []);

  const updateComponentProps = useCallback((props: Partial<Record<string, any>>) => {
    setState((prev) => ({
      ...prev,
      componentConfig: {
        ...prev.componentConfig,
        props: {
          ...prev.componentConfig.props,
          ...props,
        },
      },
    }));
  }, []);

  const toggleCodeView = useCallback(() => {
    setState((prev) => ({
      ...prev,
      showCode: !prev.showCode,
    }));
  }, []);

  const setCodeFormat = useCallback((format: 'react' | 'html' | 'tailwind') => {
    setState((prev) => ({
      ...prev,
      codeFormat: format,
    }));
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({
      ...prev,
      themeMode: prev.themeMode === 'light' ? 'dark' : 'light',
    }));
  }, []);

  return {
    ...state,
    selectComponent,
    updateComponentState,
    updateComponentProps,
    toggleCodeView,
    setCodeFormat,
    toggleTheme,
  };
}
