import type {
  AppType,
  DesignTone,
  ComponentIntelligence,
  ComponentRecommendation,
  LayoutRecommendation,
  ImplementationRoadmap,
  ButtonStyle,
} from '@/types/design-system';

interface ComponentRule {
  components: Omit<ComponentRecommendation, 'id'>[];
  layout: LayoutRecommendation;
  quickWins: string[];
}

const APP_TYPE_COMPONENTS: Record<AppType, ComponentRule> = {
  'SaaS': {
    components: [
      {
        name: 'Primary CTA Button',
        category: 'action',
        priority: 'critical',
        reasoning: 'SaaS products need clear conversion points for trial signups and upgrades',
        estimatedTime: '15 min',
        useCases: ['Sign up button', 'Start trial CTA', 'Upgrade to pro'],
      },
      {
        name: 'Feature Card',
        category: 'data-display',
        priority: 'critical',
        reasoning: 'Display product features and pricing tiers clearly for comparison',
        estimatedTime: '30 min',
        useCases: ['Pricing plans', 'Feature showcase', 'Product benefits'],
      },
      {
        name: 'Dashboard Card',
        category: 'layout',
        priority: 'high',
        reasoning: 'SaaS dashboards use cards to organize metrics and quick actions',
        estimatedTime: '25 min',
        useCases: ['Analytics widgets', 'Quick stats', 'Action panels'],
      },
      {
        name: 'Data Table',
        category: 'data-display',
        priority: 'high',
        reasoning: 'Essential for displaying user data, reports, and lists',
        estimatedTime: '45 min',
        useCases: ['User lists', 'Transaction history', 'Reports'],
      },
      {
        name: 'Toast Notification',
        category: 'feedback',
        priority: 'medium',
        reasoning: 'Provide non-intrusive feedback for user actions',
        estimatedTime: '20 min',
        useCases: ['Success messages', 'Error alerts', 'Info updates'],
      },
    ],
    layout: {
      structure: 'App shell with sidebar navigation',
      containerWidth: 'max-w-7xl (1280px)',
      gridSystem: '12-column responsive grid',
      reasoning: 'SaaS apps benefit from persistent navigation and organized content areas',
      responsive: {
        mobile: 'Single column, hamburger menu',
        tablet: 'Collapsible sidebar, 2-column grid',
        desktop: 'Fixed sidebar, 3-4 column grid',
      },
    },
    quickWins: [
      'Add hover states to all interactive elements',
      'Implement loading skeletons for async data',
      'Use consistent spacing (8px base unit)',
      'Add keyboard shortcuts for power users',
    ],
  },
  'E-commerce': {
    components: [
      {
        name: 'Product Card',
        category: 'data-display',
        priority: 'critical',
        reasoning: 'Core component for displaying products in grids and lists',
        estimatedTime: '30 min',
        useCases: ['Product listings', 'Related items', 'Search results'],
      },
      {
        name: 'Add to Cart Button',
        category: 'action',
        priority: 'critical',
        reasoning: 'The most important conversion action in e-commerce',
        estimatedTime: '20 min',
        useCases: ['Product pages', 'Quick add from listings', 'Bundles'],
      },
      {
        name: 'Shopping Cart Drawer',
        category: 'navigation',
        priority: 'critical',
        reasoning: 'Quick access to cart without leaving current page increases conversions',
        estimatedTime: '45 min',
        useCases: ['Cart preview', 'Quick checkout', 'Item management'],
      },
      {
        name: 'Product Image Gallery',
        category: 'data-display',
        priority: 'high',
        reasoning: 'Visual presentation is crucial for product evaluation and sales',
        estimatedTime: '40 min',
        useCases: ['Product details', 'Zoom view', 'Multiple angles'],
      },
      {
        name: 'Review Star Rating',
        category: 'data-display',
        priority: 'high',
        reasoning: 'Social proof drives purchasing decisions',
        estimatedTime: '15 min',
        useCases: ['Product ratings', 'Review display', 'Filter by rating'],
      },
    ],
    layout: {
      structure: 'Grid-based product layout with sticky header',
      containerWidth: 'max-w-screen-2xl (1536px)',
      gridSystem: 'Responsive product grid (2-3-4-6 columns)',
      reasoning: 'E-commerce prioritizes visual browsing with maximum product visibility',
      responsive: {
        mobile: '2-column product grid, bottom nav',
        tablet: '3-column grid, top navigation',
        desktop: '4-6 column grid with filters sidebar',
      },
    },
    quickWins: [
      'Add product image lazy loading',
      'Show cart item count badge',
      'Implement wishlist heart icon toggle',
      'Add quick view modal for products',
    ],
  },
  'Blog': {
    components: [
      {
        name: 'Article Card',
        category: 'data-display',
        priority: 'critical',
        reasoning: 'Display blog posts with images, titles, and excerpts for browsing',
        estimatedTime: '25 min',
        useCases: ['Blog listings', 'Related posts', 'Category archives'],
      },
      {
        name: 'Reading Progress Bar',
        category: 'feedback',
        priority: 'high',
        reasoning: 'Improves reading experience and engagement tracking',
        estimatedTime: '15 min',
        useCases: ['Long-form articles', 'Progress indicator', 'Scroll tracking'],
      },
      {
        name: 'Newsletter Signup',
        category: 'input',
        priority: 'high',
        reasoning: 'Critical for building audience and recurring traffic',
        estimatedTime: '20 min',
        useCases: ['Email subscription', 'Inline CTAs', 'Exit intent popup'],
      },
      {
        name: 'Social Share Buttons',
        category: 'action',
        priority: 'medium',
        reasoning: 'Enable readers to amplify content reach',
        estimatedTime: '15 min',
        useCases: ['Article sharing', 'Social promotion', 'Viral growth'],
      },
      {
        name: 'Tag Pill',
        category: 'navigation',
        priority: 'medium',
        reasoning: 'Help readers discover related content and browse by topic',
        estimatedTime: '10 min',
        useCases: ['Content tags', 'Category labels', 'Topic filtering'],
      },
    ],
    layout: {
      structure: 'Content-focused with centered column',
      containerWidth: 'max-w-3xl (768px) for readability',
      gridSystem: 'Single column article, multi-column archives',
      reasoning: 'Blogs prioritize comfortable reading with minimal distractions',
      responsive: {
        mobile: 'Full-width with padding, stacked layout',
        tablet: 'Centered column, sidebar optional',
        desktop: 'Centered content, optional sidebars for ads/widgets',
      },
    },
    quickWins: [
      'Increase line-height to 1.7 for readability',
      'Add estimated reading time to articles',
      'Use drop caps for article intros',
      'Implement dark mode for night reading',
    ],
  },
  'Portfolio': {
    components: [
      {
        name: 'Project Showcase Card',
        category: 'data-display',
        priority: 'critical',
        reasoning: 'Highlight work with impactful visuals and descriptions',
        estimatedTime: '35 min',
        useCases: ['Project gallery', 'Case studies', 'Work samples'],
      },
      {
        name: 'Hero Section',
        category: 'layout',
        priority: 'critical',
        reasoning: 'Make strong first impression with name, role, and value proposition',
        estimatedTime: '30 min',
        useCases: ['Homepage intro', 'Personal branding', 'Contact CTA'],
      },
      {
        name: 'Image Lightbox',
        category: 'data-display',
        priority: 'high',
        reasoning: 'Allow visitors to view work in detail without leaving the page',
        estimatedTime: '40 min',
        useCases: ['Portfolio images', 'Project galleries', 'Photo zoom'],
      },
      {
        name: 'Contact Form',
        category: 'input',
        priority: 'high',
        reasoning: 'Essential for converting visitors into clients or opportunities',
        estimatedTime: '30 min',
        useCases: ['Inquiry form', 'Project requests', 'Collaboration'],
      },
      {
        name: 'Skill Badge',
        category: 'data-display',
        priority: 'medium',
        reasoning: 'Quickly communicate expertise and technical skills',
        estimatedTime: '10 min',
        useCases: ['Skills section', 'Technology tags', 'Competencies'],
      },
    ],
    layout: {
      structure: 'Full-bleed sections with scroll-triggered animations',
      containerWidth: 'Full-width with content max-w-6xl',
      gridSystem: 'Asymmetric grid for visual interest',
      reasoning: 'Portfolios need bold layouts that showcase creativity and attention to detail',
      responsive: {
        mobile: 'Stacked sections, single column',
        tablet: '2-column project grid',
        desktop: '3-column masonry or bento grid',
      },
    },
    quickWins: [
      'Add smooth scroll animations',
      'Use large, high-quality images',
      'Implement cursor follow effects',
      'Add case study detail pages',
    ],
  },
  'Fintech': {
    components: [
      {
        name: 'Security Badge',
        category: 'data-display',
        priority: 'critical',
        reasoning: 'Build trust with visible security certifications and compliance',
        estimatedTime: '15 min',
        useCases: ['Trust indicators', 'Certifications', 'Compliance logos'],
      },
      {
        name: 'Transaction Card',
        category: 'data-display',
        priority: 'critical',
        reasoning: 'Display financial transactions with clear details and status',
        estimatedTime: '30 min',
        useCases: ['Transaction history', 'Payment records', 'Account activity'],
      },
      {
        name: 'Balance Display',
        category: 'data-display',
        priority: 'critical',
        reasoning: 'Prominent display of account balances and portfolio values',
        estimatedTime: '20 min',
        useCases: ['Account overview', 'Wallet balance', 'Investment totals'],
      },
      {
        name: 'Authentication Input',
        category: 'input',
        priority: 'high',
        reasoning: 'Secure login and 2FA for account protection',
        estimatedTime: '35 min',
        useCases: ['Login forms', '2FA verification', 'PIN entry'],
      },
      {
        name: 'Chart/Graph Component',
        category: 'data-display',
        priority: 'high',
        reasoning: 'Visualize financial data, trends, and analytics',
        estimatedTime: '50 min',
        useCases: ['Portfolio performance', 'Market trends', 'Spending charts'],
      },
    ],
    layout: {
      structure: 'Dashboard layout with data hierarchy',
      containerWidth: 'max-w-7xl with dense information',
      gridSystem: 'Card-based grid for financial widgets',
      reasoning: 'Fintech requires organized, scannable layouts that convey trustworthiness',
      responsive: {
        mobile: 'Stacked cards, swipeable tabs',
        tablet: '2-column dashboard',
        desktop: '3-4 column grid with detailed tables',
      },
    },
    quickWins: [
      'Add loading states for all data fetches',
      'Use monospace font for numbers',
      'Implement session timeout warnings',
      'Add biometric authentication option',
    ],
  },
  'AI Tool': {
    components: [
      {
        name: 'Prompt Input Area',
        category: 'input',
        priority: 'critical',
        reasoning: 'Primary interaction point for AI tools - needs to be prominent and intuitive',
        estimatedTime: '25 min',
        useCases: ['Chat interface', 'Command input', 'Query submission'],
      },
      {
        name: 'Result Display Card',
        category: 'data-display',
        priority: 'critical',
        reasoning: 'Present AI-generated results with proper formatting and actions',
        estimatedTime: '30 min',
        useCases: ['AI responses', 'Generated content', 'Output display'],
      },
      {
        name: 'Loading Animation',
        category: 'feedback',
        priority: 'critical',
        reasoning: 'AI processing takes time - engaging loaders reduce perceived wait',
        estimatedTime: '20 min',
        useCases: ['Generation progress', 'Processing indicator', 'Thinking state'],
      },
      {
        name: 'Feature Toggle Card',
        category: 'input',
        priority: 'high',
        reasoning: 'Allow users to configure AI parameters and settings',
        estimatedTime: '25 min',
        useCases: ['Model selection', 'Parameter controls', 'Feature flags'],
      },
      {
        name: 'Usage Meter',
        category: 'data-display',
        priority: 'high',
        reasoning: 'Show remaining credits/quota to manage expectations and drive upgrades',
        estimatedTime: '20 min',
        useCases: ['API quota display', 'Credits remaining', 'Usage tracking'],
      },
    ],
    layout: {
      structure: 'Chat-style interface or canvas workspace',
      containerWidth: 'max-w-4xl for chat, full-width for canvas',
      gridSystem: 'Flexible layout based on interaction mode',
      reasoning: 'AI tools need adaptable interfaces that focus on input/output workflow',
      responsive: {
        mobile: 'Full-screen chat, bottom input',
        tablet: 'Split view with history sidebar',
        desktop: 'Three-panel: history, main, settings',
      },
    },
    quickWins: [
      'Add keyboard shortcuts (Cmd+Enter to submit)',
      'Implement streaming responses',
      'Add copy-to-clipboard for outputs',
      'Show example prompts for new users',
    ],
  },
  'Dev Tool': {
    components: [
      {
        name: 'Code Block',
        category: 'data-display',
        priority: 'critical',
        reasoning: 'Developers need syntax-highlighted code with copy functionality',
        estimatedTime: '30 min',
        useCases: ['Code examples', 'Command snippets', 'API responses'],
      },
      {
        name: 'Terminal Output',
        category: 'data-display',
        priority: 'critical',
        reasoning: 'Display CLI output and logs in familiar terminal style',
        estimatedTime: '25 min',
        useCases: ['Build logs', 'Command output', 'Error traces'],
      },
      {
        name: 'API Endpoint Card',
        category: 'data-display',
        priority: 'high',
        reasoning: 'Document API endpoints with parameters and examples',
        estimatedTime: '35 min',
        useCases: ['API docs', 'Endpoint reference', 'Request examples'],
      },
      {
        name: 'Status Indicator',
        category: 'feedback',
        priority: 'high',
        reasoning: 'Show system health, deployment status, and service availability',
        estimatedTime: '15 min',
        useCases: ['Service status', 'Build state', 'Health checks'],
      },
      {
        name: 'Configuration Panel',
        category: 'input',
        priority: 'medium',
        reasoning: 'Allow developers to configure tool settings and preferences',
        estimatedTime: '40 min',
        useCases: ['Settings', 'Environment config', 'Preferences'],
      },
    ],
    layout: {
      structure: 'Code-focused with dark theme default',
      containerWidth: 'max-w-6xl with monospace content',
      gridSystem: 'Sidebar navigation with content panels',
      reasoning: 'Dev tools need efficient, distraction-free interfaces optimized for code',
      responsive: {
        mobile: 'Simplified single panel view',
        tablet: 'Collapsible sidebar, main content',
        desktop: 'Multi-panel IDE-style layout',
      },
    },
    quickWins: [
      'Default to dark mode',
      'Add syntax highlighting with Prism/Shiki',
      'Implement one-click copy for code',
      'Use monospace for all technical content',
    ],
  },
  'LMS': {
    components: [
      {
        name: 'Course Card',
        category: 'data-display',
        priority: 'critical',
        reasoning: 'Display courses with progress, instructor, and enrollment info',
        estimatedTime: '30 min',
        useCases: ['Course catalog', 'Enrolled courses', 'Recommendations'],
      },
      {
        name: 'Progress Tracker',
        category: 'feedback',
        priority: 'critical',
        reasoning: 'Motivate learners by visualizing course completion and achievements',
        estimatedTime: '25 min',
        useCases: ['Course progress', 'Module completion', 'Learning paths'],
      },
      {
        name: 'Quiz Component',
        category: 'input',
        priority: 'high',
        reasoning: 'Essential for assessments and interactive learning',
        estimatedTime: '45 min',
        useCases: ['Quizzes', 'Assessments', 'Practice exercises'],
      },
      {
        name: 'Video Player',
        category: 'data-display',
        priority: 'high',
        reasoning: 'Core component for video-based courses with playback controls',
        estimatedTime: '50 min',
        useCases: ['Lecture videos', 'Tutorials', 'Demonstrations'],
      },
      {
        name: 'Discussion Thread',
        category: 'data-display',
        priority: 'medium',
        reasoning: 'Foster learning community through Q&A and discussions',
        estimatedTime: '40 min',
        useCases: ['Course forums', 'Q&A', 'Peer discussion'],
      },
    ],
    layout: {
      structure: 'Course player with sidebar navigation',
      containerWidth: 'max-w-7xl with video focus',
      gridSystem: 'Asymmetric: 70% content, 30% sidebar',
      reasoning: 'LMS needs structured navigation with focus on learning content',
      responsive: {
        mobile: 'Full-screen video, stacked content',
        tablet: 'Tabbed interface with content/resources',
        desktop: 'Sidebar modules, main content area',
      },
    },
    quickWins: [
      'Add bookmark/note-taking feature',
      'Implement course completion certificates',
      'Show estimated time to complete',
      'Add keyboard shortcuts for video (space, arrows)',
    ],
  },
  'Health & Wellness': {
    components: [
      {
        name: 'Activity Card',
        category: 'data-display',
        priority: 'critical',
        reasoning: 'Display workouts, meditations, or health activities with calming visuals',
        estimatedTime: '30 min',
        useCases: ['Workout plans', 'Meditation sessions', 'Activity log'],
      },
      {
        name: 'Progress Ring',
        category: 'feedback',
        priority: 'critical',
        reasoning: 'Visualize health goals and daily targets in an encouraging way',
        estimatedTime: '25 min',
        useCases: ['Daily goals', 'Steps tracker', 'Calorie counter'],
      },
      {
        name: 'Calm CTA Button',
        category: 'action',
        priority: 'high',
        reasoning: 'Action buttons should feel gentle and encouraging, not aggressive',
        estimatedTime: '15 min',
        useCases: ['Start session', 'Begin workout', 'Log activity'],
      },
      {
        name: 'Mood Tracker',
        category: 'input',
        priority: 'high',
        reasoning: 'Allow users to log emotional state and track mental wellness',
        estimatedTime: '30 min',
        useCases: ['Mood logging', 'Wellness check-in', 'Mental health tracking'],
      },
      {
        name: 'Tip/Advice Card',
        category: 'data-display',
        priority: 'medium',
        reasoning: 'Share wellness tips and educational content supportively',
        estimatedTime: '20 min',
        useCases: ['Daily tips', 'Health advice', 'Motivational content'],
      },
    ],
    layout: {
      structure: 'Spacious, calming layout with generous whitespace',
      containerWidth: 'max-w-5xl with breathing room',
      gridSystem: '2-3 column grid with rounded cards',
      reasoning: 'Health apps need calming, uncluttered designs that reduce stress',
      responsive: {
        mobile: 'Single column, large touch targets',
        tablet: '2-column grid, spacious padding',
        desktop: '3-column with sidebar widgets',
      },
    },
    quickWins: [
      'Use soft, rounded corners throughout',
      'Add gentle animations (no jarring movements)',
      'Implement haptic feedback for milestones',
      'Use calming gradient backgrounds',
    ],
  },
  'Social Media': {
    components: [
      {
        name: 'Post Card',
        category: 'data-display',
        priority: 'critical',
        reasoning: 'Core component for displaying user posts with interactions',
        estimatedTime: '40 min',
        useCases: ['Feed posts', 'User content', 'Shared media'],
      },
      {
        name: 'Story Circle',
        category: 'navigation',
        priority: 'critical',
        reasoning: 'Engaging ephemeral content format that drives daily usage',
        estimatedTime: '35 min',
        useCases: ['User stories', 'Live updates', 'Temporary content'],
      },
      {
        name: 'Reaction Buttons',
        category: 'action',
        priority: 'critical',
        reasoning: 'Enable quick engagement with likes, comments, and shares',
        estimatedTime: '20 min',
        useCases: ['Like button', 'Share action', 'Comment toggle'],
      },
      {
        name: 'Profile Card',
        category: 'data-display',
        priority: 'high',
        reasoning: 'Display user identity, follower count, and bio information',
        estimatedTime: '30 min',
        useCases: ['User profiles', 'Hover cards', 'Friend suggestions'],
      },
      {
        name: 'Notification Badge',
        category: 'feedback',
        priority: 'high',
        reasoning: 'Draw attention to new activity and keep users engaged',
        estimatedTime: '15 min',
        useCases: ['Unread count', 'New messages', 'Activity alerts'],
      },
    ],
    layout: {
      structure: 'Infinite scroll feed with sticky navigation',
      containerWidth: 'max-w-2xl centered feed',
      gridSystem: 'Single column feed, multi-column explore',
      reasoning: 'Social media prioritizes endless content discovery and quick interactions',
      responsive: {
        mobile: 'Full-width feed, bottom nav bar',
        tablet: 'Centered feed with suggested sidebar',
        desktop: 'Three-column: nav, feed, trending',
      },
    },
    quickWins: [
      'Add optimistic UI for instant feedback',
      'Implement infinite scroll pagination',
      'Use skeleton loaders for posts',
      'Add double-tap to like gesture',
    ],
  },
  'Creative Agency': {
    components: [
      {
        name: 'Portfolio Grid Item',
        category: 'data-display',
        priority: 'critical',
        reasoning: 'Showcase creative work with bold visuals and minimal text',
        estimatedTime: '35 min',
        useCases: ['Work gallery', 'Case studies', 'Project showcase'],
      },
      {
        name: 'Hero Section',
        category: 'layout',
        priority: 'critical',
        reasoning: 'Make powerful first impression with creative typography and media',
        estimatedTime: '40 min',
        useCases: ['Homepage intro', 'Service pages', 'Campaign landing'],
      },
      {
        name: 'Testimonial Card',
        category: 'data-display',
        priority: 'high',
        reasoning: 'Build credibility with client success stories and reviews',
        estimatedTime: '25 min',
        useCases: ['Client quotes', 'Case study results', 'Social proof'],
      },
      {
        name: 'Service Card',
        category: 'data-display',
        priority: 'high',
        reasoning: 'Clearly present creative services with visual hierarchy',
        estimatedTime: '30 min',
        useCases: ['Service offerings', 'Capabilities', 'Process steps'],
      },
      {
        name: 'Contact CTA Section',
        category: 'layout',
        priority: 'high',
        reasoning: 'Convert visitors into leads with compelling contact sections',
        estimatedTime: '30 min',
        useCases: ['Project inquiry', 'Consultation booking', 'Quote request'],
      },
    ],
    layout: {
      structure: 'Bold, asymmetric layouts with full-bleed sections',
      containerWidth: 'Flexible, often full-width',
      gridSystem: 'Custom grid, often broken for effect',
      reasoning: 'Agency sites need to demonstrate creativity through innovative layouts',
      responsive: {
        mobile: 'Simplified grid, stacked sections',
        tablet: 'Experimental 2-column layouts',
        desktop: 'Bold asymmetric grids, parallax effects',
      },
    },
    quickWins: [
      'Add scroll-triggered animations',
      'Use large, impactful typography',
      'Implement custom cursor',
      'Add video backgrounds to hero sections',
    ],
  },
  'Other': {
    components: [
      {
        name: 'Primary Button',
        category: 'action',
        priority: 'critical',
        reasoning: 'Essential interactive element for any application',
        estimatedTime: '15 min',
        useCases: ['Form submission', 'CTAs', 'Navigation'],
      },
      {
        name: 'Card Component',
        category: 'layout',
        priority: 'critical',
        reasoning: 'Versatile container for organizing content',
        estimatedTime: '20 min',
        useCases: ['Content grouping', 'Lists', 'Grid items'],
      },
      {
        name: 'Form Input',
        category: 'input',
        priority: 'high',
        reasoning: 'Collect user information and enable interaction',
        estimatedTime: '25 min',
        useCases: ['Text input', 'Search', 'Data entry'],
      },
      {
        name: 'Navigation Bar',
        category: 'navigation',
        priority: 'high',
        reasoning: 'Help users navigate through your application',
        estimatedTime: '30 min',
        useCases: ['Site navigation', 'Menu', 'Page links'],
      },
      {
        name: 'Modal Dialog',
        category: 'feedback',
        priority: 'medium',
        reasoning: 'Display important information and confirmations',
        estimatedTime: '30 min',
        useCases: ['Confirmations', 'Forms', 'Alerts'],
      },
    ],
    layout: {
      structure: 'Standard header, content, footer',
      containerWidth: 'max-w-6xl (1152px)',
      gridSystem: '12-column responsive grid',
      reasoning: 'General-purpose layouts work for most content-driven sites',
      responsive: {
        mobile: 'Stacked single column',
        tablet: '2-column grid',
        desktop: '3-4 column grid',
      },
    },
    quickWins: [
      'Add consistent spacing scale',
      'Implement focus states for accessibility',
      'Use loading states for async actions',
      'Add hover effects to interactive elements',
    ],
  },
};

function generateImplementationRoadmap(
  components: ComponentRecommendation[],
  appType: AppType
): ImplementationRoadmap[] {
  const critical = components.filter(c => c.priority === 'critical');
  const high = components.filter(c => c.priority === 'high');
  const medium = components.filter(c => c.priority === 'medium');

  return [
    {
      phase: 1,
      title: 'Foundation - Core Components',
      components: critical.map(c => c.name),
      estimatedTime: critical.reduce((acc, c) => {
        const mins = parseInt(c.estimatedTime);
        return acc + mins;
      }, 0) + ' min',
      description: `Build the essential components that define your ${appType} experience. These are the building blocks users will interact with most.`,
    },
    {
      phase: 2,
      title: 'Enhancement - Key Features',
      components: high.map(c => c.name),
      estimatedTime: high.reduce((acc, c) => {
        const mins = parseInt(c.estimatedTime);
        return acc + mins;
      }, 0) + ' min',
      description: 'Add high-priority features that improve user experience and differentiate your product.',
    },
    {
      phase: 3,
      title: 'Polish - Supporting Elements',
      components: medium.map(c => c.name),
      estimatedTime: medium.reduce((acc, c) => {
        const mins = parseInt(c.estimatedTime);
        return acc + mins;
      }, 0) + ' min',
      description: 'Round out the experience with supporting components that add delight and completeness.',
    },
  ].filter(phase => phase.components.length > 0);
}

export function generateComponentIntelligence(
  appType: AppType,
  tone: DesignTone,
  buttonStyle: ButtonStyle
): ComponentIntelligence {
  const rules = APP_TYPE_COMPONENTS[appType];

  // Add unique IDs to components
  const recommendations: ComponentRecommendation[] = rules.components.map((comp, index) => ({
    ...comp,
    id: `${appType.toLowerCase().replace(/\s+/g, '-')}-${index}`,
  }));

  // Generate roadmap
  const roadmap = generateImplementationRoadmap(recommendations, appType);

  return {
    recommendations,
    layout: rules.layout,
    roadmap,
    quickWins: rules.quickWins,
  };
}
