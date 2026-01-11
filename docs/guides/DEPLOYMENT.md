# 🚀 BrandSprint AI - Deployment Guide

## Quick Start

```bash
# Install dependencies
npm install

# Build for production
npm run build

# Test locally
npm start
```

---

## Table of Contents
1. [Pre-Deployment Checklist](#pre-deployment-checklist)
2. [Environment Setup](#environment-setup)
3. [Vercel Deployment (Recommended)](#vercel-deployment-recommended)
4. [Netlify Deployment](#netlify-deployment)
5. [Self-Hosted Deployment](#self-hosted-deployment)
6. [Post-Deployment Testing](#post-deployment-testing)
7. [Monitoring & Analytics](#monitoring--analytics)
8. [Troubleshooting](#troubleshooting)

---

## Pre-Deployment Checklist

Before deploying, ensure:

```bash
# 1. All dependencies are installed
npm install

# 2. Build succeeds locally
npm run build

# 3. Check package.json scripts
cat package.json | grep -A 5 "scripts"
```

**Expected Output:**
```json
"scripts": {
  "dev": "next dev --turbo",
  "build": "next build",
  "start": "next start",
  "lint": "next lint"
}
```

---

## Environment Setup

### Create Environment Variables

Brand Sprint doesn't require API keys, but you may want to add analytics:

Create `.env.local` (optional):
```env
# Optional: Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_POSTHOG_KEY=phc_xxxxxxxxxxxxx

# Optional: Sentry error tracking
NEXT_PUBLIC_SENTRY_DSN=https://xxxxx@sentry.io/xxxxx

# Production URL (for Open Graph metadata)
NEXT_PUBLIC_SITE_URL=https://brandsprint.ai
```

---

## Vercel Deployment (Recommended)

### Option A: Deploy via Vercel Dashboard

1. **Push to GitHub:**
```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

2. **Connect to Vercel:**
   - Go to https://vercel.com
   - Click "Import Project"
   - Select your GitHub repository
   - Click "Import"

3. **Configure Build Settings:**
   - **Framework Preset:** Next.js
   - **Build Command:** `npm run build`
   - **Output Directory:** `.next`
   - **Install Command:** `npm install`
   - **Node Version:** 18.x or higher

4. **Deploy:**
   - Click "Deploy"
   - Wait 2-3 minutes
   - Done! 🎉

### Option B: Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy to preview
vercel

# Deploy to production
vercel --prod
```

### Custom Domain Setup (Vercel)

1. Go to Project Settings → Domains
2. Add your domain: `brandsprint.ai`
3. Add DNS records (provided by Vercel):
   ```
   Type: A     Name: @      Value: 76.76.21.21
   Type: CNAME Name: www    Value: cname.vercel-dns.com
   ```
4. Wait for DNS propagation (5-30 minutes)

---

## Netlify Deployment

### Deploy via Netlify Dashboard

1. **Create `netlify.toml` in project root:**
```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"

[build.environment]
  NODE_VERSION = "18"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

2. **Install Next.js Plugin:**
```bash
npm install -D @netlify/plugin-nextjs
```

3. **Push and Deploy:**
   - Push changes to GitHub
   - Connect repository in Netlify dashboard
   - Netlify auto-deploys

---

## Self-Hosted Deployment (VPS/Docker)

### Option A: PM2 Process Manager

1. **Create `ecosystem.config.js`:**
```javascript
module.exports = {
  apps: [{
    name: 'brandsprint-ai',
    script: 'npm',
    args: 'start',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    instances: 'max',
    exec_mode: 'cluster',
    autorestart: true,
    watch: false,
    max_memory_restart: '1G'
  }]
}
```

2. **Start with PM2:**
```bash
npm run build
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

3. **Setup Nginx:**
```nginx
server {
    listen 80;
    server_name brandsprint.ai www.brandsprint.ai;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

4. **SSL with Let's Encrypt:**
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d brandsprint.ai -d www.brandsprint.ai
```

### Option B: Docker Deployment

1. **Update `next.config.js`:**
```javascript
const nextConfig = {
  reactStrictMode: true,
  serverExternalPackages: [],
  output: 'standalone', // Add this for Docker
  webpack: (config, { isServer }) => {
    if (isServer) {
      config.plugins = config.plugins || [];
    }
    return config;
  },
}
```

2. **Create `Dockerfile`:**
```dockerfile
FROM node:18-alpine AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:18-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV production
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
ENV PORT 3000
CMD ["node", "server.js"]
```

3. **Build and run:**
```bash
docker build -t brandsprint-ai .
docker run -p 3000:3000 brandsprint-ai
```

---

## Post-Deployment Testing

### Functional Tests

✅ **Design Generation:**
- Visit your deployed URL
- Enter project name and generate design
- Verify design appears

✅ **Interactive Features:**
- Test color picker
- Test undo/redo (Ctrl+Z, Ctrl+Y)
- Test component playground
- Switch light/dark mode

✅ **Export Functions:**
- Test PDF export
- Test CSS Variables download
- Test code generation

### Performance Tests

```bash
# Test with Lighthouse
npx lighthouse https://yourdomain.com --view

# Target scores:
# Performance: 90+
# Accessibility: 95+
# Best Practices: 95+
# SEO: 90+
```

---

## Monitoring & Analytics

### Google Analytics (Optional)

```tsx
// Add to app/layout.tsx
import Script from 'next/script'

<Script
  src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
  strategy="afterInteractive"
/>
```

### Uptime Monitoring

Recommended services:
- **UptimeRobot** (free) - https://uptimerobot.com
- **Pingdom** (paid) - https://pingdom.com

---

## Troubleshooting

### Build Fails with Memory Error

```bash
NODE_OPTIONS="--max-old-space-size=4096" npm run build
```

### Fonts Not Loading

- Ensure fonts are in `/public` directory
- Check browser console for CORS errors

### LocalStorage Not Working

- Check server-side rendering handling
- Verify `useEffect` and `mounted` state

---

## Quick Deployment Commands

### Vercel:
```bash
vercel --prod
```

### Netlify:
```bash
netlify deploy --prod
```

### PM2:
```bash
pm2 restart brandsprint-ai
```

### Docker:
```bash
docker-compose up -d --build
```

---

## SSL Certificate

- **Vercel/Netlify:** SSL is automatic ✅
- **Self-Hosted:** Use Let's Encrypt (free)

```bash
sudo certbot --nginx -d yourdomain.com
```

---

## Support

For issues or questions:
- GitHub Issues: https://github.com/yourusername/brandsprint-ai/issues
- Documentation: https://brandsprint.ai/docs

---

**🎉 You're ready to deploy!**
