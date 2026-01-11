# BrandSprint AI

**Instant AI-powered design system generator** - Create complete design systems with fonts, colors, typography scales, and interactive components in seconds.

[![Built with Next.js](https://img.shields.io/badge/Next.js-15.5.9-black)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue)](https://typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

## ✨ Features

### 🎨 **Complete Design Systems**
- **Color Palettes** - Primary, secondary, accent with light & dark mode
- **Typography Scale** - 11-level type system with intelligent sizing
- **Font Pairing** - Curated Google Fonts combinations with usage guidance
- **Design Personality** - Tone, border radius, shadows, spacing, and button styles
- **Component Library** - Pre-built UI components with your design system

### 🎮 **Interactive Tools**
- **Component Playground** - Live interactive component customization
- **Undo/Redo System** - Full design iteration history (Ctrl+Z/Ctrl+Y)
- **Color Refinement** - AI-powered color system optimization
- **Real-time Preview** - Instant visual feedback on all changes

### 📦 **Export Options**
- **PDF Documentation** - Complete design system guide
- **CSS Variables** - Ready-to-use custom properties
- **Tailwind Config** - Drop-in Tailwind configuration
- **Component Code** - React, HTML, and CSS snippets
- **JSON Export** - Complete design system data

### 🚀 **Developer Experience**
- **No dependencies required** - Pure client-side generation
- **Keyboard shortcuts** - Power user workflow
- **Local storage** - Auto-save your designs
- **Comparison mode** - Compare multiple design systems
- **Share & collaborate** - Export and share with your team

---

## 📚 Documentation

Comprehensive documentation is available in the [`docs/`](docs/) directory:

### Quick Links
- 📖 [Documentation Index](docs/README.md) - Start here
- 🚀 [Deployment Guide](docs/guides/DEPLOYMENT.md) - Complete deployment instructions
- ⚡ [Quick Start](docs/guides/QUICKSTART.md) - Get up and running fast
- 📘 [Usage Guide](docs/guides/USAGE.md) - Detailed feature walkthrough
- 🔧 [Troubleshooting](docs/guides/TROUBLESHOOTING.md) - Common issues and solutions
- 🏗️ [Design Intelligence](docs/architecture/DESIGN_INTELLIGENCE.md) - How the AI works
- 📋 [Examples](docs/examples/EXAMPLES.md) - Real-world examples
- 🔄 [Improvements](docs/reference/IMPROVEMENTS.md) - Feature roadmap

---

## ⚡ Quick Start

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/brandsprint-ai.git
cd brandsprint-ai

# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

### Production Build

```bash
# Build for production
npm run build

# Start production server
npm start
```

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

See the [Deployment Guide](docs/guides/DEPLOYMENT.md) for detailed instructions.

---

## 🛠️ Tech Stack

- **Framework** - Next.js 15.5.9 (App Router)
- **Language** - TypeScript 5.7
- **Styling** - Tailwind CSS 3.4
- **Icons** - Lucide React
- **PDF Export** - jsPDF
- **State** - React Hooks + localStorage

---

## How It Works

1. **Input**: Enter your project title, optional tagline, and app type
2. **Generate**: AI analyzes your inputs and generates a complete design system
3. **Preview**: View colors, fonts, design personality, and component examples
4. **Export**: Download as JSON, CSS variables, or Tailwind config

## Supported App Types

- SaaS
- Blog
- LMS (Learning Management System)
- Fintech
- E-commerce
- Portfolio
- Health & Wellness
- AI Tool
- Dev Tool
- Social Media
- Creative Agency
- Other

## Design System Components

### Color System
Each app type has optimized color palettes:
- **Fintech/SaaS**: Blue, slate, trust-based palettes
- **Creative/Portfolio**: High contrast, bold accents
- **Health/Wellness**: Soft greens, neutrals
- **AI/Dev Tools**: Dark mode first, neon accents

### Font Pairings
Curated combinations from Google Fonts including:
- Inter, Plus Jakarta Sans, Manrope, Space Grotesk
- DM Sans, Poppins, Sora, Urbanist, Outfit
- Mono fonts: JetBrains Mono, Fira Code, IBM Plex Mono

### Design Tones
- Minimal
- Playful
- Corporate
- Futuristic
- Elegant
- Bold
- Warm
- Technical

## Project Structure

```
brandsprint/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx             # Main page with form & preview
│   └── globals.css          # Global styles & animations
├── components/
│   ├── ProjectForm.tsx              # Input form
│   ├── DesignSystemPreview.tsx      # Main preview container
│   ├── ColorPalette.tsx             # Color display with copy
│   ├── FontPairingDisplay.tsx       # Font preview
│   ├── DesignPersonalityDisplay.tsx # Personality showcase
│   └── ExportPanel.tsx              # Export functionality
├── services/
│   └── design-generator.ts  # Core generation logic
├── types/
│   └── design-system.ts     # TypeScript types
└── ui-drafts/
    └── brandSprint-v2-design-kit.json  # Example output
```

## License

MIT