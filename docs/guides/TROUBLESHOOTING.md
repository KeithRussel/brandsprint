# BrandSprint AI - Troubleshooting Guide

## Server Running Successfully

✅ **Current Status**: Server is running on http://localhost:3000

## Common Issues & Solutions

### Issue 1: Port 3000 Already in Use

**Error Message:**
```
⚠ Port 3000 is in use by process XXXXX, using available port 3001 instead.
```

**Solution:**
```bash
# Option 1: Use the helper script (recommended)
start-dev.bat

# Option 2: Manual cleanup
taskkill /F /IM node.exe
rm -rf .next
npm run dev

# Option 3: Find and kill specific process
netstat -ano | findstr :3000
taskkill /F /PID <process_id>
```

### Issue 2: Permission Error on .next/trace

**Error Message:**
```
Error: EPERM: operation not permitted, open 'D:\Projects\brandsprint\.next\trace'
```

**Solution:**
```bash
# Kill all Node processes first
taskkill /F /IM node.exe

# Wait a few seconds
timeout /t 3

# Remove .next directory completely
rmdir /s /q .next

# Restart server
npm run dev
```

### Issue 3: Module Not Found Errors

**Error Message:**
```
Module not found: Can't resolve '@/...'
```

**Solution:**
```bash
# Reinstall dependencies
rm -rf node_modules
npm install

# Clear Next.js cache
rm -rf .next

# Restart server
npm run dev
```

### Issue 4: Tailwind Styles Not Loading

**Problem:** Colors or fonts not appearing correctly

**Solution:**
1. Check that `tailwind.config.js` includes all content paths
2. Ensure `globals.css` imports Tailwind directives
3. Clear browser cache (Ctrl+Shift+R)
4. Restart dev server

### Issue 5: TypeScript Errors

**Error Message:**
```
Type 'X' is not assignable to type 'Y'
```

**Solution:**
```bash
# Check TypeScript version
npx tsc --version

# Regenerate type definitions
rm -rf .next
npm run dev
```

## Quick Fixes

### Clean Restart (Most Common Fix)
```bash
# One-liner to clean everything and restart
taskkill /F /IM node.exe && rm -rf .next && npm run dev
```

### Complete Reset
```bash
# Nuclear option - resets everything
taskkill /F /IM node.exe
rm -rf node_modules
rm -rf .next
npm install
npm run dev
```

### Check Server Status
```bash
# See if server is running
netstat -ano | findstr :3000

# Check latest server logs
tail -20 C:\Users\keith\AppData\Local\Temp\claude\d--Projects-brandsprint\tasks\*.output
```

## Helper Scripts

### start-dev.bat
A Windows batch script that handles cleanup and startup automatically:

```batch
@echo off
taskkill /F /IM node.exe 2>nul
timeout /t 2 /nobreak >nul
if exist .next rmdir /s /q .next 2>nul
timeout /t 1 /nobreak >nul
npm run dev
```

**Usage:**
```bash
# Just double-click the file or run:
start-dev.bat
```

## Browser Issues

### Fonts Not Loading
- Check browser console for CORS errors
- Verify internet connection (fonts load from Google CDN)
- Try clearing browser cache

### Clipboard Copy Not Working
- Grant clipboard permissions when prompted
- Use HTTPS in production (required for clipboard API)
- Fallback: manually select and copy the text

### Layout Broken
- Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
- Clear browser cache
- Try a different browser

## Development Tips

### Hot Reload Not Working
```bash
# Restart the dev server
# Changes should appear automatically without manual refresh
```

### Build Errors
```bash
# Test production build
npm run build

# If build fails, check:
# 1. All imports are correct
# 2. No console.logs in production code (optional)
# 3. All dependencies are installed
```

### Performance Issues
```bash
# Clear build cache
rm -rf .next

# Disable source maps in development (add to next.config.js):
# productionBrowserSourceMaps: false
```

## Getting Help

### Check Logs
```bash
# View current server output
tail -50 <log-file-path>

# Check for errors
grep -i "error" <log-file-path>
```

### Verify Installation
```bash
# Check Node version (should be 18+)
node --version

# Check npm version
npm --version

# List installed packages
npm list --depth=0
```

### System Requirements
- Node.js 18.17 or later
- npm 9.6.7 or later
- Windows 10/11 or macOS 10.13+
- 2GB RAM minimum

## Prevention

### Best Practices
1. Always stop the server before closing terminal (Ctrl+C)
2. Don't run multiple dev servers simultaneously
3. Clear `.next` directory if experiencing weird errors
4. Keep dependencies up to date: `npm update`
5. Use the provided `start-dev.bat` script for reliable startups

### Regular Maintenance
```bash
# Weekly: Update dependencies
npm update

# Monthly: Clean install
rm -rf node_modules
rm package-lock.json
npm install

# As needed: Clear Next.js cache
rm -rf .next
```

## Still Having Issues?

If problems persist after trying these solutions:

1. Check [README.md](README.md) for setup instructions
2. Review [QUICKSTART.md](QUICKSTART.md) for usage tips
3. Verify all files are present (see Project Structure in README)
4. Try the "Complete Reset" solution above
5. Check Next.js documentation: https://nextjs.org/docs

## Success Checklist

✅ Port 3000 is free (or using alternate port)
✅ `.next` directory is clean
✅ No Node processes running before startup
✅ All dependencies installed (`node_modules` exists)
✅ Server shows "Ready in Xms" message
✅ Browser can access http://localhost:3000
✅ No errors in browser console

---

**Current Status**: ✅ Server running on http://localhost:3000
