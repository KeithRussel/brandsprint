# BrandSprint AI - Quick Start Guide

## Getting Started

The development server is now running at:
- **Local**: http://localhost:3000
- **Network**: http://192.168.100.14:3000

## How to Use

### Step 1: Enter Project Details
1. Open your browser to http://localhost:3000
2. Enter your project title (required)
3. Optionally add a tagline
4. Select your app type from the dropdown

### Step 2: Generate Design System
Click the "Generate Design System" button and watch as BrandSprint AI creates:
- Complete color palette (light & dark mode)
- Professional font pairings
- Design personality traits
- Component previews

### Step 3: Preview & Customize
Review your generated design system:
- **Colors**: Click any color swatch to copy the hex value
- **Fonts**: View live previews with Google Fonts
- **Components**: See buttons, cards, and spacing in action
- **Regenerate**: Click "Regenerate" to get a new variation

### Step 4: Export
Download your design system in three formats:
1. **JSON** - Complete design data for your app
2. **CSS Variables** - Ready-to-use custom properties
3. **Tailwind Config** - Drop-in Tailwind configuration

## Example Projects to Try

### SaaS Application
- Title: "CloudMetrics"
- Tagline: "Real-time analytics for modern teams"
- Type: SaaS

### Creative Portfolio
- Title: "PixelCraft Studio"
- Tagline: "Where creativity meets code"
- Type: Portfolio

### Fintech App
- Title: "SecureVault"
- Tagline: "Banking simplified"
- Type: Fintech

### AI Tool
- Title: "NeuralFlow"
- Tagline: "AI-powered workflow automation"
- Type: AI Tool

## Features Explained

### Color System
Each design includes 7+ colors optimized for your app type:
- Primary (brand color)
- Secondary (text/ui elements)
- Accent (calls-to-action)
- Background
- Text
- Success, Error, Warning, Info (status colors)

### Font Pairing
Curated combinations from Google Fonts:
- Heading font (titles, headers)
- Body font (paragraphs, content)
- Mono font (code, technical content)
- Reasoning for why the fonts fit your project

### Design Personality
Your design system includes:
- **Tone**: Minimal, Playful, Corporate, etc.
- **Border Radius**: From sharp (0) to pill-shaped
- **Shadow Style**: How depth is expressed
- **Spacing Scale**: Consistent spacing values
- **Button Style**: Visual treatment of buttons

## Tips for Best Results

1. **Be Descriptive**: Use meaningful project names like "TechFlow" instead of "Project1"
2. **Match App Type**: Choose the category that best fits your project
3. **Add Context**: Taglines help refine the design direction
4. **Try Variations**: Click "Regenerate" to explore different options
5. **Mix & Match**: Export multiple variations and combine your favorite elements

## Integrating Your Design System

### Using CSS Variables
```css
/* Copy the exported CSS variables to your styles.css */
:root {
  --color-primary: #7F56D9;
  --font-heading: 'Inter', sans-serif;
  /* ... */
}

/* Use in your styles */
.button {
  background: var(--color-primary);
  font-family: var(--font-heading);
}
```

### Using Tailwind Config
```javascript
// Replace your tailwind.config.js with the exported config
// Then use the custom values:
<button className="bg-primary text-white font-heading">
  Click me
</button>
```

### Using JSON
```javascript
// Import and use programmatically
import designSystem from './design-system.json';

const primaryColor = designSystem.colorSystem.light.primary;
const headingFont = designSystem.fontPairing.heading;
```

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## Troubleshooting

### Server won't start
```bash
# Kill existing Node processes
taskkill /F /IM node.exe

# Clean build directory
rm -rf .next

# Reinstall dependencies
npm install

# Restart server
npm run dev
```

### Fonts not loading
- Check your internet connection (fonts load from Google Fonts CDN)
- View the console for any CORS errors

### Export not working
- Ensure you've generated a design system first
- Check browser console for JavaScript errors
- Try downloading instead of copying if clipboard access is denied

## Next Steps

After generating your design system:
1. Export in your preferred format
2. Integrate into your project
3. Customize as needed
4. Share with your team
5. Generate variations for A/B testing

## Support

For issues or feature requests, check the [README.md](README.md) file.

Happy designing!
