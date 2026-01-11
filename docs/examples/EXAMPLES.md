# BrandSprint AI - Integration Examples

## Example 1: Using CSS Variables

After exporting your design system as CSS Variables:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <link rel="stylesheet" href="design-system.css">
  <style>
    body {
      font-family: var(--font-body);
      background: var(--color-background);
      color: var(--color-text);
    }

    h1 {
      font-family: var(--font-heading);
      color: var(--color-primary);
    }

    .button-primary {
      background: var(--color-primary);
      color: white;
      padding: var(--spacing-md) var(--spacing-xl);
      border-radius: var(--border-radius);
      border: none;
      font-weight: 600;
      cursor: pointer;
    }

    .card {
      background: var(--color-background);
      border: 1px solid var(--color-secondary);
      border-radius: var(--border-radius);
      padding: var(--spacing-xl);
      margin: var(--spacing-lg) 0;
    }
  </style>
</head>
<body>
  <h1>Welcome to My App</h1>
  <div class="card">
    <h2>Feature Card</h2>
    <p>This card uses our design system variables</p>
    <button class="button-primary">Get Started</button>
  </div>
</body>
</html>
```

## Example 2: React + Tailwind

Using the exported Tailwind config:

```tsx
// app/page.tsx
export default function Home() {
  return (
    <div className="min-h-screen bg-background p-8">
      <header className="mb-12">
        <h1 className="font-heading text-5xl font-bold text-primary mb-4">
          Welcome to MyApp
        </h1>
        <p className="font-body text-xl text-secondary">
          Built with BrandSprint AI design system
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card
          title="Feature One"
          description="Lightning fast performance"
          icon="⚡"
        />
        <Card
          title="Feature Two"
          description="Beautiful by default"
          icon="✨"
        />
        <Card
          title="Feature Three"
          description="Easy to customize"
          icon="🎨"
        />
      </div>

      <div className="mt-12 flex gap-4">
        <button className="bg-primary text-white px-6 py-3 rounded-[var(--border-radius)] font-semibold hover:opacity-90 transition">
          Get Started
        </button>
        <button className="border-2 border-primary text-primary px-6 py-3 rounded-[var(--border-radius)] font-semibold hover:bg-primary/10 transition">
          Learn More
        </button>
      </div>
    </div>
  );
}

function Card({ title, description, icon }: { title: string; description: string; icon: string }) {
  return (
    <div className="bg-white rounded-[var(--border-radius)] p-6 border border-gray-200 hover:shadow-lg transition">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="font-heading text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}
```

## Example 3: JavaScript Object

Using the JSON export programmatically:

```javascript
// design-system.js
import designSystem from './design-system.json';

class DesignSystemManager {
  constructor(system) {
    this.system = system;
    this.applyToDOM();
  }

  applyToDOM() {
    const root = document.documentElement;
    const colors = this.system.colorSystem.light;

    // Apply colors
    Object.entries(colors).forEach(([key, value]) => {
      root.style.setProperty(`--color-${key}`, value);
    });

    // Apply fonts
    root.style.setProperty('--font-heading', this.system.fontPairing.heading);
    root.style.setProperty('--font-body', this.system.fontPairing.body);

    // Apply spacing
    this.system.designPersonality.spacingScale.forEach((value, index) => {
      root.style.setProperty(`--spacing-${index + 1}`, `${value}px`);
    });

    // Apply border radius
    root.style.setProperty('--border-radius', this.system.designPersonality.borderRadius);
  }

  toggleDarkMode() {
    const root = document.documentElement;
    const colors = this.system.colorSystem.dark;

    Object.entries(colors).forEach(([key, value]) => {
      root.style.setProperty(`--color-${key}`, value);
    });
  }

  getColor(name, mode = 'light') {
    return this.system.colorSystem[mode][name];
  }

  getFont(type) {
    return this.system.fontPairing[type];
  }
}

// Usage
const dsManager = new DesignSystemManager(designSystem);

// Toggle dark mode on button click
document.getElementById('theme-toggle')?.addEventListener('click', () => {
  dsManager.toggleDarkMode();
});
```

## Example 4: Vue 3 + Composition API

```vue
<template>
  <div :class="['app', { dark: isDark }]">
    <header class="header">
      <h1 :style="headingStyle">{{ designSystem.projectTitle }}</h1>
      <p :style="bodyStyle">{{ designSystem.tagline }}</p>
      <button @click="toggleTheme" :style="buttonStyle">
        {{ isDark ? '☀️' : '🌙' }} Toggle Theme
      </button>
    </header>

    <main class="main">
      <div v-for="item in features" :key="item.id" :style="cardStyle">
        <h3 :style="headingStyle">{{ item.title }}</h3>
        <p :style="bodyStyle">{{ item.description }}</p>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import designSystem from './design-system.json';

const isDark = ref(false);

const colorScheme = computed(() =>
  isDark.value ? designSystem.colorSystem.dark : designSystem.colorSystem.light
);

const headingStyle = computed(() => ({
  fontFamily: designSystem.fontPairing.heading,
  color: colorScheme.value.primary,
}));

const bodyStyle = computed(() => ({
  fontFamily: designSystem.fontPairing.body,
  color: colorScheme.value.text,
}));

const buttonStyle = computed(() => ({
  background: colorScheme.value.primary,
  color: '#fff',
  padding: '12px 24px',
  borderRadius: designSystem.designPersonality.borderRadius,
  border: 'none',
  fontWeight: '600',
  cursor: 'pointer',
}));

const cardStyle = computed(() => ({
  background: colorScheme.value.background,
  border: `1px solid ${colorScheme.value.secondary}`,
  borderRadius: designSystem.designPersonality.borderRadius,
  padding: '24px',
}));

function toggleTheme() {
  isDark.value = !isDark.value;
}

const features = [
  { id: 1, title: 'Fast', description: 'Built for speed' },
  { id: 2, title: 'Beautiful', description: 'Designed with care' },
  { id: 3, title: 'Simple', description: 'Easy to use' },
];
</script>
```

## Example 5: Styled Components (React)

```tsx
// theme.ts
import designSystem from './design-system.json';

export const theme = {
  colors: {
    light: designSystem.colorSystem.light,
    dark: designSystem.colorSystem.dark,
  },
  fonts: {
    heading: designSystem.fontPairing.heading,
    body: designSystem.fontPairing.body,
    mono: designSystem.fontPairing.mono,
  },
  borderRadius: designSystem.designPersonality.borderRadius,
  spacing: designSystem.designPersonality.spacingScale,
};

// App.tsx
import styled, { ThemeProvider } from 'styled-components';
import { theme } from './theme';

const Container = styled.div`
  font-family: ${props => props.theme.fonts.body};
  background: ${props => props.theme.colors.light.background};
  color: ${props => props.theme.colors.light.text};
  min-height: 100vh;
  padding: 2rem;
`;

const Heading = styled.h1`
  font-family: ${props => props.theme.fonts.heading};
  color: ${props => props.theme.colors.light.primary};
  font-size: 3rem;
  margin-bottom: 1rem;
`;

const Button = styled.button`
  background: ${props => props.theme.colors.light.primary};
  color: white;
  border: none;
  border-radius: ${props => props.theme.borderRadius};
  padding: ${props => props.theme.spacing[2]}px ${props => props.theme.spacing[4]}px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.9;
  }
`;

const Card = styled.div`
  background: ${props => props.theme.colors.light.background};
  border: 1px solid ${props => props.theme.colors.light.secondary};
  border-radius: ${props => props.theme.borderRadius};
  padding: ${props => props.theme.spacing[5]}px;
  margin: ${props => props.theme.spacing[3]}px 0;
`;

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <Container>
        <Heading>Welcome to My App</Heading>
        <Card>
          <h3>Feature Card</h3>
          <p>Built with BrandSprint AI design system</p>
          <Button>Get Started</Button>
        </Card>
      </Container>
    </ThemeProvider>
  );
}
```

## Example 6: Figma Tokens (Manual)

Convert your design system to Figma tokens:

```json
{
  "colors": {
    "primary": {
      "value": "#7F56D9",
      "type": "color"
    },
    "secondary": {
      "value": "#101828",
      "type": "color"
    },
    "accent": {
      "value": "#F79009",
      "type": "color"
    }
  },
  "typography": {
    "heading": {
      "value": "Plus Jakarta Sans",
      "type": "fontFamily"
    },
    "body": {
      "value": "Plus Jakarta Sans",
      "type": "fontFamily"
    }
  },
  "spacing": {
    "xs": { "value": "4px", "type": "spacing" },
    "sm": { "value": "8px", "type": "spacing" },
    "md": { "value": "12px", "type": "spacing" },
    "lg": { "value": "16px", "type": "spacing" }
  },
  "borderRadius": {
    "default": {
      "value": "0.75rem",
      "type": "borderRadius"
    }
  }
}
```

## Tips for Integration

1. **Start Small**: Apply colors and fonts first, then add spacing and other tokens
2. **Use CSS Variables**: They work everywhere and are easy to update
3. **Type Safety**: Create TypeScript types from your JSON export
4. **Dark Mode**: Toggle between light and dark color schemes with JavaScript
5. **Component Library**: Build reusable components using your design tokens
6. **Documentation**: Keep a style guide showing all tokens and usage examples

## Advanced: Auto-sync with Google Fonts

```html
<head>
  <script>
    // Load fonts dynamically from design system
    const designSystem = fetch('/design-system.json')
      .then(res => res.json())
      .then(ds => {
        const heading = ds.fontPairing.heading.replace(/ /g, '+');
        const body = ds.fontPairing.body.replace(/ /g, '+');
        const mono = ds.fontPairing.mono?.replace(/ /g, '+');

        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = `https://fonts.googleapis.com/css2?family=${heading}:wght@700&family=${body}:wght@400;600${mono ? `&family=${mono}` : ''}&display=swap`;
        document.head.appendChild(link);
      });
  </script>
</head>
```
