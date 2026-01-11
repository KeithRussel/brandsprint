# BrandSprint AI - Quick Start

## Server is Running!

**Local URL**: http://localhost:3000
**Network URL**: http://192.168.100.14:3000

## Quick Commands

### Development
```bash
npm run dev        # Start dev server (currently running)
npm run build      # Build for production
npm start          # Start production server
```

### Troubleshooting
```bash
# If port 3000 is busy or you get permission errors:
taskkill /F /IM node.exe           # Kill all Node processes
rm -rf .next                        # Clean build directory
npm run dev                         # Restart server
```

## Try These Examples

### Example 1: SaaS Application
- Project Title: **CloudMetrics**
- Tagline: Real-time analytics for modern teams
- App Type: SaaS
- Expected: Blue/purple professional palette, clean fonts

### Example 2: Creative Portfolio
- Project Title: **PixelCraft Studio**
- Tagline: Where creativity meets code
- App Type: Portfolio
- Expected: Bold colors, striking fonts, sharp edges

### Example 3: AI Tool
- Project Title: **NeuralFlow**
- Tagline: AI-powered workflow automation
- App Type: AI Tool
- Expected: Purple/violet futuristic palette, modern fonts

## Features at a Glance

1. **Input Form**: Enter project name, tagline, app type
2. **Color Palette**: 7+ colors with light/dark modes - click to copy
3. **Font Pairing**: Google Fonts with live preview
4. **Design Personality**: Component examples with your system
5. **Export Options**: JSON, CSS Variables, Tailwind Config

## File Structure

```
Key Files:
├── app/page.tsx                    # Main application page
├── services/design-generator.ts    # Core generation logic
├── components/
│   ├── ProjectForm.tsx            # Input form
│   ├── ColorPalette.tsx           # Color display
│   ├── FontPairingDisplay.tsx     # Font preview
│   └── ExportPanel.tsx            # Export functionality
└── types/design-system.ts         # TypeScript types
```

## What Gets Generated

Every design system includes:

### Colors (Light & Dark)
- Primary (brand color)
- Secondary (supporting color)
- Accent (CTAs, highlights)
- Background
- Text
- Success, Error, Warning, Info

### Typography
- Heading font (for titles)
- Body font (for content)
- Mono font (for code)
- Font pairing reasoning

### Design Tokens
- Border radius (0 to 1rem)
- Spacing scale (4px to 128px)
- Shadow style (minimal to bold)
- Button style (pill, square, soft, sharp)
- Design tone (8 options)

## App Type Presets

Each type has optimized defaults:

- **SaaS/Fintech**: Professional blues, trust-focused
- **Portfolio/Creative**: Bold contrasts, unique fonts
- **Health/Wellness**: Calming greens, soft edges
- **AI/Dev Tools**: Dark-first, technical aesthetic
- **E-commerce**: Warm, inviting colors
- **Blog/LMS**: Readable, content-focused
- **Social Media**: Vibrant, playful

## Export & Use

### 1. Download JSON
```javascript
import designSystem from './design-system.json';
const primary = designSystem.colorSystem.light.primary;
```

### 2. Download CSS Variables
```css
@import 'design-system.css';

.button {
  background: var(--color-primary);
  font-family: var(--font-heading);
}
```

### 3. Download Tailwind Config
```javascript
// Replace tailwind.config.js
module.exports = require('./tailwind.config.js');
```

## Tips for Best Results

✅ Use descriptive project names
✅ Match the correct app type
✅ Try the "Regenerate" button for variations
✅ Export multiple versions to compare
✅ Copy individual colors by clicking swatches

## Next Steps

1. Generate your first design system
2. Export in your preferred format
3. Integrate into your project
4. Customize as needed
5. Share with your team

## Need Help?

- Full docs: [README.md](README.md)
- Integration examples: [EXAMPLES.md](EXAMPLES.md)
- Detailed usage: [USAGE.md](USAGE.md)

---

**Now go to http://localhost:3000 and create something beautiful!** ✨
