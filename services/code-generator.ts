import type { DesignSystem, ComponentRecommendation } from '@/types/design-system';

export type Framework = 'react' | 'vue' | 'html';

interface CodeTemplate {
  react: string;
  vue: string;
  html: string;
}

export interface GeneratedCode {
  framework: Framework;
  code: string;
  imports?: string;
  dependencies?: string[];
}

export function generateComponentCode(
  component: ComponentRecommendation,
  designSystem: DesignSystem,
  framework: Framework = 'react'
): GeneratedCode {
  const { colorSystem, fontPairing, designPersonality } = designSystem;
  const primaryColor = colorSystem.light.primary;
  const textColor = colorSystem.light.text;
  const borderRadius = designPersonality.borderRadius;
  const buttonStyle = designPersonality.buttonStyle;

  // Helper to get border radius class
  const getBorderRadiusClass = () => {
    if (buttonStyle === 'pill') return 'rounded-full';
    if (buttonStyle === 'sharp') return 'rounded-none';
    if (borderRadius === '0.25rem') return 'rounded';
    if (borderRadius === '0.375rem') return 'rounded-md';
    if (borderRadius === '0.5rem') return 'rounded-lg';
    if (borderRadius === '0.75rem') return 'rounded-xl';
    if (borderRadius === '1rem') return 'rounded-2xl';
    return 'rounded-lg';
  };

  const radiusClass = getBorderRadiusClass();

  // Generate code based on specific component name for unique components
  // This allows different data-display components to have different code
  const componentName = component.name.toLowerCase();

  // Check for specific component names first
  if (componentName.includes('testimonial')) {
    return generateTestimonialComponent(component, primaryColor, radiusClass, framework);
  }
  if (componentName.includes('service') && componentName.includes('card')) {
    return generateServiceCardComponent(component, primaryColor, radiusClass, framework);
  }
  if (componentName.includes('portfolio') && componentName.includes('grid')) {
    return generatePortfolioGridComponent(component, primaryColor, radiusClass, framework);
  }
  if (componentName.includes('project') && componentName.includes('showcase')) {
    return generatePortfolioGridComponent(component, primaryColor, radiusClass, framework);
  }
  if (componentName.includes('hero') && componentName.includes('section')) {
    return generateHeroSectionComponent(component, primaryColor, radiusClass, framework);
  }
  if (componentName.includes('contact') && componentName.includes('cta')) {
    return generateContactCTAComponent(component, primaryColor, radiusClass, framework);
  }

  // Otherwise generate based on component category
  switch (component.category) {
    case 'action':
      return generateActionComponent(component, primaryColor, radiusClass, framework);

    case 'data-display':
      return generateDataDisplayComponent(component, primaryColor, radiusClass, framework);

    case 'input':
      return generateInputComponent(component, primaryColor, radiusClass, framework);

    case 'feedback':
      return generateFeedbackComponent(component, primaryColor, radiusClass, framework);

    case 'navigation':
      return generateNavigationComponent(component, primaryColor, radiusClass, framework);

    case 'layout':
      return generateLayoutComponent(component, radiusClass, framework);

    default:
      return {
        framework,
        code: '// Component code not available',
      };
  }
}

function generateActionComponent(
  component: ComponentRecommendation,
  primaryColor: string,
  radiusClass: string,
  framework: Framework
): GeneratedCode {
  const htmlCode = `<!-- Primary Button -->
<button
  class="px-6 py-3 ${radiusClass} font-semibold text-white transition-all
         hover:opacity-90 active:scale-95"
  style="background-color: ${primaryColor};"
>
  Click me
</button>`;

  return {
    framework,
    code: htmlCode,
  };
}

function generateDataDisplayComponent(
  component: ComponentRecommendation,
  primaryColor: string,
  radiusClass: string,
  framework: Framework
): GeneratedCode {
  const htmlCode = `<!-- Data Display Card -->
<div class="bg-white ${radiusClass} shadow-md border border-gray-200 overflow-hidden">
  <div
    class="h-32 ${radiusClass}-t"
    style="background: linear-gradient(135deg, ${primaryColor} 0%, ${primaryColor}CC 100%);"
  ></div>
  <div class="p-6">
    <h3 class="text-xl font-bold text-gray-900 mb-2">Card Title</h3>
    <p class="text-gray-600 mb-4">Card description goes here</p>
    <!-- Card content -->
  </div>
</div>`;

  return {
    framework,
    code: htmlCode,
  };
}

function generateInputComponent(
  component: ComponentRecommendation,
  primaryColor: string,
  radiusClass: string,
  framework: Framework
): GeneratedCode {
  const htmlCode = `<!-- Input Field -->
<div class="space-y-2">
  <label class="block text-sm font-medium text-gray-700">
    Input Label
  </label>
  <input
    type="text"
    placeholder="Enter text..."
    class="w-full px-4 py-2 ${radiusClass} border-2 border-gray-300 transition-colors focus:outline-none"
    style="border-color: ${primaryColor};"
  />
</div>`;

  return {
    framework,
    code: htmlCode,
  };
}

function generateFeedbackComponent(
  component: ComponentRecommendation,
  primaryColor: string,
  radiusClass: string,
  framework: Framework
): GeneratedCode {
  const htmlCode = `<!-- Toast Notification -->
<div class="${radiusClass} border-l-4 border-blue-500 bg-blue-50 p-4 flex items-center justify-between">
  <p class="font-medium text-blue-900">This is a notification message</p>
  <button class="ml-4 text-gray-500 hover:text-gray-700">
    ✕
  </button>
</div>`;

  return {
    framework,
    code: htmlCode,
  };
}

function generateNavigationComponent(
  component: ComponentRecommendation,
  primaryColor: string,
  radiusClass: string,
  framework: Framework
): GeneratedCode {
  const htmlCode = `<!-- Navigation Tabs -->
<nav class="flex gap-2">
  <button
    class="px-4 py-2 ${radiusClass} font-medium text-white shadow-md transition-all"
    style="background-color: ${primaryColor};"
  >
    Home
  </button>
  <button class="px-4 py-2 ${radiusClass} font-medium text-gray-600 hover:bg-gray-100 transition-all">
    About
  </button>
  <button class="px-4 py-2 ${radiusClass} font-medium text-gray-600 hover:bg-gray-100 transition-all">
    Contact
  </button>
</nav>`;

  return {
    framework,
    code: htmlCode,
  };
}

function generateLayoutComponent(
  component: ComponentRecommendation,
  radiusClass: string,
  framework: Framework
): GeneratedCode {
  const htmlCode = `<!-- Grid Layout -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <div class="bg-white ${radiusClass} p-6 border border-gray-200">
    Grid Item 1
  </div>
  <div class="bg-white ${radiusClass} p-6 border border-gray-200">
    Grid Item 2
  </div>
  <div class="bg-white ${radiusClass} p-6 border border-gray-200">
    Grid Item 3
  </div>
</div>`;

  return {
    framework,
    code: htmlCode,
  };
}

function generateTestimonialComponent(
  component: ComponentRecommendation,
  primaryColor: string,
  radiusClass: string,
  framework: Framework
): GeneratedCode {
  const htmlCode = `<!-- Testimonial Card -->
<div
  class="bg-purple-50 ${radiusClass} p-6 border-l-4 shadow-sm"
  style="border-color: ${primaryColor};"
>
  <p class="text-gray-700 italic mb-4">
    "Great experience working with this team!"
  </p>
  <div class="flex items-center gap-3">
    <img
      src="https://via.placeholder.com/48"
      alt="Client"
      class="w-12 h-12 rounded-full object-cover"
    />
    <div>
      <p class="font-bold text-gray-900">Jane Doe</p>
      <p class="text-sm text-gray-600">CEO, Company Inc.</p>
    </div>
  </div>
</div>`;

  return {
    framework,
    code: htmlCode,
  };
}

function generateServiceCardComponent(
  component: ComponentRecommendation,
  primaryColor: string,
  radiusClass: string,
  framework: Framework
): GeneratedCode {
  const htmlCode = `<!-- Service Card -->
<div class="bg-white ${radiusClass} p-6 border-2 border-gray-200 hover:shadow-lg transition-shadow">
  <div
    class="w-12 h-12 ${radiusClass} mb-4 flex items-center justify-center"
    style="background-color: ${primaryColor}20;"
  >
    <span class="text-2xl" style="color: ${primaryColor};">🎨</span>
  </div>
  <h3 class="text-xl font-bold text-gray-900 mb-2">Branding & Identity</h3>
  <p class="text-gray-600 mb-4">Create memorable brands that stand out</p>
  <ul class="space-y-2">
    <li class="flex items-center gap-2 text-sm text-gray-700">
      <span style="color: ${primaryColor};">✓</span>
      Logo design
    </li>
    <li class="flex items-center gap-2 text-sm text-gray-700">
      <span style="color: ${primaryColor};">✓</span>
      Brand guidelines
    </li>
    <li class="flex items-center gap-2 text-sm text-gray-700">
      <span style="color: ${primaryColor};">✓</span>
      Visual identity
    </li>
  </ul>
</div>`;

  return {
    framework,
    code: htmlCode,
  };
}

function generatePortfolioGridComponent(
  component: ComponentRecommendation,
  primaryColor: string,
  radiusClass: string,
  framework: Framework
): GeneratedCode {
  const htmlCode = `<!-- Portfolio Grid Item -->
<div class="relative ${radiusClass} overflow-hidden shadow-lg bg-gray-200">
  <img
    src="https://via.placeholder.com/800x600"
    alt="Project"
    class="w-full aspect-[4/3] object-cover"
  />
  <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-6">
    <p class="text-sm font-medium mb-2" style="color: ${primaryColor};">
      Brand Design
    </p>
    <h3 class="text-2xl font-bold text-white mb-2">Creative Project</h3>
    <p class="text-sm text-gray-300">
      A stunning visual identity for a modern brand
    </p>
  </div>
</div>`;

  return {
    framework,
    code: htmlCode,
  };
}

function generateHeroSectionComponent(
  component: ComponentRecommendation,
  primaryColor: string,
  radiusClass: string,
  framework: Framework
): GeneratedCode {
  const htmlCode = `<!-- Hero Section -->
<section class="relative py-20 px-6 text-center">
  <div class="max-w-4xl mx-auto">
    <h1 class="text-6xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
      Build Something Amazing
    </h1>
    <p class="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto">
      We create digital experiences that inspire and deliver results
    </p>
    <button
      class="px-8 py-4 ${radiusClass} text-lg font-semibold text-white shadow-lg hover:shadow-xl transition-all hover:scale-105"
      style="background-color: ${primaryColor};"
    >
      Start Your Project
    </button>
  </div>
</section>`;

  return {
    framework,
    code: htmlCode,
  };
}

function generateContactCTAComponent(
  component: ComponentRecommendation,
  primaryColor: string,
  radiusClass: string,
  framework: Framework
): GeneratedCode {
  const htmlCode = `<!-- Contact CTA Section -->
<section
  class="${radiusClass} p-12 text-center"
  style="background-color: ${primaryColor};"
>
  <div class="max-w-3xl mx-auto">
    <h2 class="text-4xl font-bold text-white mb-4">
      Ready to Start Your Project?
    </h2>
    <p class="text-xl text-white/90 mb-8">
      Let's work together to create something extraordinary
    </p>
    <button
      class="px-8 py-4 ${radiusClass} text-lg font-semibold bg-white hover:bg-gray-100 transition-colors shadow-lg"
      style="color: ${primaryColor};"
    >
      Get In Touch
    </button>
  </div>
</section>`;

  return {
    framework,
    code: htmlCode,
  };
}

export function generateTailwindConfig(designSystem: DesignSystem): string {
  const { colorSystem, fontPairing, designPersonality } = designSystem;

  return `/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '${colorSystem.light.primary}',
        secondary: '${colorSystem.light.secondary}',
        accent: '${colorSystem.light.accent}',
        success: '${colorSystem.light.success}',
        error: '${colorSystem.light.error}',
        warning: '${colorSystem.light.warning}',
        info: '${colorSystem.light.info}',
      },
      fontFamily: {
        heading: ['${fontPairing.heading}', 'sans-serif'],
        body: ['${fontPairing.body}', 'sans-serif'],
        ${fontPairing.mono ? `mono: ['${fontPairing.mono}', 'monospace'],` : ''}
      },
      borderRadius: {
        'custom': '${designPersonality.borderRadius}',
      },
      spacing: {
        ${designPersonality.spacingScale.map((val, idx) => `'${idx}': '${val}px'`).join(',\n        ')}
      }
    },
  },
  plugins: [],
}`;
}
