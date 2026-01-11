export type AppType =
  | 'SaaS'
  | 'Blog'
  | 'LMS'
  | 'Fintech'
  | 'E-commerce'
  | 'Portfolio'
  | 'Health & Wellness'
  | 'AI Tool'
  | 'Dev Tool'
  | 'Social Media'
  | 'Creative Agency'
  | 'Other';

export type DesignTone =
  | 'Minimal'
  | 'Playful'
  | 'Corporate'
  | 'Futuristic'
  | 'Elegant'
  | 'Bold'
  | 'Warm'
  | 'Technical';

export type ButtonStyle = 'pill' | 'square' | 'soft' | 'sharp';

export interface ColorPalette {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
  success: string;
  error: string;
  warning?: string;
  info?: string;
}

export interface ColorSystem {
  light: ColorPalette;
  dark: ColorPalette;
}

export interface TypographyScale {
  fontSize: string;
  lineHeight: string;
  letterSpacing?: string;
  fontWeight: string;
}

export interface FontPairing {
  heading: string;
  body: string;
  mono?: string;
  reason?: string;
  headingUsage?: string;
  bodyUsage?: string;
  scale?: {
    h1: TypographyScale;
    h2: TypographyScale;
    h3: TypographyScale;
    h4: TypographyScale;
    h5: TypographyScale;
    h6: TypographyScale;
    subtitle: TypographyScale;
    body: TypographyScale;
    bodySmall: TypographyScale;
    caption: TypographyScale;
    overline: TypographyScale;
  };
}

export interface DesignPersonality {
  tone: DesignTone;
  borderRadius: string;
  shadowStyle: string;
  spacingScale: number[];
  buttonStyle: ButtonStyle;
}

export interface DesignRationale {
  overview: string;
  colorStrategy: string;
  typographyReasoning: string;
  personalityExplanation: string;
  targetAudience: string;
  keyPrinciples: string[];
}

export type ComponentPriority = 'critical' | 'high' | 'medium' | 'low';

export interface ComponentRecommendation {
  id: string;
  name: string;
  category: 'action' | 'layout' | 'navigation' | 'data-display' | 'input' | 'feedback';
  priority: ComponentPriority;
  reasoning: string;
  estimatedTime: string;
  useCases: string[];
  codeSnippet?: {
    tailwind: string;
    css: string;
  };
}

export interface LayoutRecommendation {
  structure: string;
  containerWidth: string;
  gridSystem: string;
  reasoning: string;
  responsive: {
    mobile: string;
    tablet: string;
    desktop: string;
  };
}

export interface ImplementationRoadmap {
  phase: number;
  title: string;
  components: string[];
  estimatedTime: string;
  description: string;
}

export interface ComponentIntelligence {
  recommendations: ComponentRecommendation[];
  layout: LayoutRecommendation;
  roadmap: ImplementationRoadmap[];
  quickWins: string[];
}

export interface DesignSystem {
  id?: string;
  projectTitle: string;
  appType: AppType;
  tagline?: string;
  colorSystem: ColorSystem;
  fontPairing: FontPairing;
  designPersonality: DesignPersonality;
  rationale?: DesignRationale;
  componentIntelligence?: ComponentIntelligence;
  generatedAt?: string;
  savedName?: string;
}

export interface GenerateDesignSystemInput {
  projectTitle: string;
  tagline?: string;
  appType?: AppType;
}
