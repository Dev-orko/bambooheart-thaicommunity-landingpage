# 🚀 Deployment Guide

## Deploying to Vercel (Recommended)

Vercel is the easiest way to deploy Next.js applications.

### Steps:

1. **Push to GitHub**
   ```powershell
   git init
   git add .
   git commit -m "Initial commit: Thailand Community Platform"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js
   - Click "Deploy"

3. **Configure Environment Variables** (if needed)
   - Add any API keys or secrets in Vercel dashboard
   - Go to Settings > Environment Variables

4. **Custom Domain** (optional)
   - Go to Settings > Domains
   - Add your custom domain
   - Follow DNS configuration instructions

### Automatic Deployments
Every push to `main` will automatically deploy to production!

---

## Deploying to Netlify

### Steps:

1. **Build Configuration**
   Create `netlify.toml` in project root:
   ```toml
   [build]
     command = "npm run build"
     publish = ".next"

   [[plugins]]
     package = "@netlify/plugin-nextjs"
   ```

2. **Deploy**
   - Go to [netlify.com](https://netlify.com)
   - Connect your GitHub repository
   - Set build command: `npm run build`
   - Set publish directory: `.next`
   - Click "Deploy site"

---

## Deploying to AWS Amplify

### Steps:

1. **Install Amplify CLI**
   ```powershell
   npm install -g @aws-amplify/cli
   ```

2. **Initialize Amplify**
   ```powershell
   amplify init
   ```

3. **Add Hosting**
   ```powershell
   amplify add hosting
   ```

4. **Deploy**
   ```powershell
   amplify publish
   ```

---

## Self-Hosting (Traditional Server)

### Using PM2 on Ubuntu/Linux Server

1. **Build the Application**
   ```bash
   npm run build
   ```

2. **Install PM2**
   ```bash
   npm install -g pm2
   ```

3. **Start the Application**
   ```bash
   pm2 start npm --name "thai-circle" -- start
   ```

4. **Configure Nginx** (as reverse proxy)
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;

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

5. **Setup SSL with Let's Encrypt**
   ```bash
   sudo certbot --nginx -d yourdomain.com
   ```

---

## Docker Deployment

### Dockerfile

Create `Dockerfile` in project root:

```dockerfile
FROM node:18-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app

ENV NODE_ENV production

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 3000

CMD ["node", "server.js"]
```

### Build and Run

```powershell
# Build image
docker build -t thailand-community .

# Run container
docker run -p 3000:3000 thailand-community
```

### Docker Compose

Create `docker-compose.yml`:

```yaml
version: '3.8'

services:
  web:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    restart: unless-stopped
```

Run with:
```powershell
docker-compose up -d
```

---

## Performance Optimization Before Deploy

### 1. Image Optimization
- Use Next.js Image component (already implemented)
- Upload images to CDN (Cloudinary, Imgix)
- Use WebP format where possible

### 2. Code Splitting
Next.js automatically code-splits. Further optimize:
```typescript
// Dynamic imports for heavy components
const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <p>Loading...</p>,
})
```

### 3. Caching Strategy
Add cache headers in `next.config.js`:
```javascript
async headers() {
  return [
    {
      source: '/static/:path*',
      headers: [
        {
          key: 'Cache-Control',
          value: 'public, max-age=31536000, immutable',
        },
      ],
    },
  ]
}
```

### 4. Analytics
Add analytics before deploying:

**Google Analytics (GA4)**
```typescript
// Add to layout.tsx
<Script
  src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
  strategy="afterInteractive"
/>
```

**Vercel Analytics**
```powershell
npm install @vercel/analytics
```

---

## Environment Variables

Create `.env.local` for local development:

```env
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
STRIPE_PUBLIC_KEY=pk_test_xxxxx
```

Add these in your hosting platform's dashboard for production.

---

## Pre-Deployment Checklist

- [ ] Test build locally (`npm run build`)
- [ ] Check all images load correctly
- [ ] Test mobile responsiveness
- [ ] Verify all links work
- [ ] Run Lighthouse audit (aim for 90+ scores)
- [ ] Add proper meta tags and Open Graph images
- [ ] Setup error tracking (Sentry)
- [ ] Configure analytics
- [ ] Test forms (if any)
- [ ] Add sitemap.xml
- [ ] Add robots.txt
- [ ] Setup monitoring (Uptime Robot, etc.)

---

## Post-Deployment

### Monitor Performance
- Use Vercel Analytics or Google Analytics
- Monitor Core Web Vitals
- Track user behavior

### Continuous Improvement
- A/B test different CTAs
- Monitor conversion rates
- Gather user feedback
- Iterate on design

---

## Rollback Strategy

### Vercel
- Go to Deployments tab
- Click on previous successful deployment
- Click "Promote to Production"

### Git-based
```powershell
git revert HEAD
git push origin main
```

---

## Support & Maintenance

### Regular Updates
```powershell
# Update dependencies monthly
npm update

# Check for security vulnerabilities
npm audit
npm audit fix
```

### Backup Strategy
- Regular database backups (if applicable)
- Git repository backups
- Environment variable documentation

---

## 🎉 Ready to Deploy!

Choose your preferred deployment platform and follow the steps above. Vercel is recommended for the easiest Next.js deployment experience.

**Need help?** Check the [Next.js deployment documentation](https://nextjs.org/docs/deployment)
