# Deployment Guide

## Quick Deploy Options

### 1. Vercel (Recommended - Easiest)

Vercel is created by the Next.js team and offers the best Next.js hosting experience.

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or use the Vercel dashboard:
1. Go to https://vercel.com
2. Import your Git repository
3. Click "Deploy"

**Features:**
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Instant deployments
- ✅ Preview deployments for PRs
- ✅ Free tier available

### 2. Netlify

```bash
# Install Netlify CLI
npm install netlify-cli -g

# Build the app
npm run build

# Deploy
netlify deploy --prod
```

Or use Netlify dashboard:
1. Go to https://netlify.com
2. Drag and drop the `.next` folder
3. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`

### 3. GitHub Pages (Static Export)

Add to `next.config.js`:
```javascript
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
}
```

Then:
```bash
npm run build
# The 'out' directory contains static files
# Deploy to GitHub Pages or any static host
```

### 4. Docker

Create `Dockerfile`:
```dockerfile
FROM node:18-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM node:18-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV production

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 3000
ENV PORT 3000

CMD ["node", "server.js"]
```

Build and run:
```bash
docker build -t progressive-overload-app .
docker run -p 3000:3000 progressive-overload-app
```

### 5. Self-Hosted (Node.js Server)

On your server:
```bash
# Clone repository
git clone <your-repo>
cd progressive-overload-app

# Install dependencies
npm install

# Build
npm run build

# Start with PM2 (recommended)
npm install -g pm2
pm2 start npm --name "overload-app" -- start

# Or use systemd service
# Create /etc/systemd/system/overload-app.service
```

## Environment Variables

Create `.env.local` file if needed:
```bash
# Example - add your custom variables
NEXT_PUBLIC_APP_NAME="Progressive Overload Tracker"
```

## PWA Considerations

### Service Worker Updates

When deploying updates:
1. Service worker will auto-update on next visit
2. Users may need to close all tabs and reopen
3. Consider adding update notification UI

### Cache Busting

Next.js automatically handles cache busting for:
- JavaScript bundles
- CSS files
- Static assets

For service worker cache:
- Update `CACHE_NAME` in `public/sw.js` for each deployment
- Example: `'progressive-overload-v2'`, `'progressive-overload-v3'`, etc.

## Performance Optimization

Before deploying:

1. **Optimize images** (if you add custom images):
   ```bash
   npm install sharp
   # Next.js will auto-optimize images
   ```

2. **Analyze bundle size**:
   ```bash
   npm run build
   # Check .next/analyze/ for bundle report
   ```

3. **Check Lighthouse scores**:
   - Open DevTools → Lighthouse
   - Run audit
   - Aim for 90+ scores

## SSL/HTTPS

**Required for PWA features!**

- Vercel/Netlify: Automatic HTTPS ✅
- Self-hosted: Use Let's Encrypt + Nginx/Apache
- CloudFlare: Free SSL proxy

## Post-Deployment Checklist

- [ ] Test PWA installation on mobile
- [ ] Verify offline functionality
- [ ] Test on different browsers (Chrome, Safari, Firefox)
- [ ] Check mobile responsiveness
- [ ] Run Lighthouse audit
- [ ] Test all features (logging, history, progress, exercises)
- [ ] Verify analytics (if added)
- [ ] Check console for errors

## Monitoring

Consider adding:

1. **Error tracking**: Sentry
   ```bash
   npm install @sentry/nextjs
   ```

2. **Analytics**: Google Analytics, Plausible, or Umami
   ```bash
   npm install @next/third-parties
   ```

3. **Performance monitoring**: Vercel Analytics (free on Vercel)

## Scaling Considerations

Current setup uses localStorage (client-side only). For scaling:

### Option 1: Add Backend (for sync across devices)
- Use Supabase (easiest)
- Or build custom API with Prisma + PostgreSQL

### Option 2: Keep Local-First + Optional Sync
- Use IndexedDB for better storage
- Add optional cloud backup
- Implement sync with CRDTs

## Troubleshooting

### PWA not installing
- Ensure HTTPS is enabled
- Check manifest.json is accessible
- Verify service worker is registered
- Check browser console for errors

### Build fails
```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### Service worker not updating
```bash
# Update cache version in public/sw.js
# Force reload: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
```

## Rollback Strategy

If deployment has issues:

1. **Vercel**: Use dashboard to rollback to previous deployment
2. **Git-based**: Revert commit and redeploy
3. **Docker**: Keep previous image tags

## Update Strategy

For updates:
1. Test locally
2. Deploy to preview/staging (Vercel gives free preview URLs)
3. Test preview deployment
4. Promote to production
5. Monitor for errors

## Cost Estimates

**Free tier hosting:**
- Vercel: Up to 100GB bandwidth/month
- Netlify: Up to 100GB bandwidth/month
- GitHub Pages: Unlimited for public repos

**Note**: Current app is client-side only (no server costs beyond hosting static files)

## Security

- No sensitive data stored (all client-side)
- No API keys needed
- No authentication required
- Consider adding Content Security Policy headers

## Backup

Since data is in localStorage:
- Add export/import functionality (future feature)
- Users should manually backup by exporting data
- No server-side backups needed currently

---

**Need help?** Check:
- Next.js deployment docs: https://nextjs.org/docs/deployment
- Vercel docs: https://vercel.com/docs
- Netlify docs: https://docs.netlify.com
