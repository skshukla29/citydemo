# CitySorter - Vercel Deployment Guide

## 📋 Pre-deployment Checklist

### 1. **Repository Setup**
- ✅ Push all changes to your GitHub repository
- ✅ Ensure `main` branch is up to date
- ✅ Verify `vercel.json` configuration exists

### 2. **Build Configuration**
- ✅ `vite.config.ts` optimized for production
- ✅ `package.json` build scripts configured
- ✅ `.vercelignore` file created

### 3. **Environment Variables**
Copy these to Vercel Dashboard → Project Settings → Environment Variables:

```bash
# Required for production
NODE_ENV=production
VITE_APP_NAME=CitySorter
VITE_APP_VERSION=1.0.0

# Optional (configure as needed)
VITE_API_BASE_URL=https://api.citysorter.in
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_PWA=true
```

## 🚀 Deployment Steps

### Method 1: Vercel CLI (Recommended)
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

### Method 2: GitHub Integration
1. Visit [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import from GitHub: `skshukla29/citydemo`
4. Configure:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

## ⚙️ Vercel Configuration Features

### 1. **Performance Optimizations**
- Static asset caching (1 year)
- Automatic code splitting
- Minification and compression
- CDN distribution

### 2. **Security Headers**
- Content Security Policy
- XSS Protection
- Frame Options
- Content Type Options

### 3. **SPA Routing**
- All routes redirect to `index.html`
- React Router handles client-side navigation
- 404 pages handled properly

### 4. **Asset Optimization**
- Favicon caching and optimization
- Static assets served from CDN
- Gzip/Brotli compression

## 🔧 Post-Deployment Configuration

### 1. **Custom Domain** (Optional)
```bash
# Add custom domain
vercel domains add citysorter.in
vercel domains add www.citysorter.in
```

### 2. **Environment Variables**
Add in Vercel Dashboard:
- Production: All environment variables
- Preview: Same as production
- Development: Local development variables

### 3. **Analytics & Monitoring**
- Enable Vercel Analytics
- Configure Web Vitals monitoring
- Set up error tracking

## 🛠️ Troubleshooting

### Common Issues:

**Build Fails:**
```bash
# Check build locally
npm run build
npm run preview
```

**Routing Issues:**
- Verify `vercel.json` SPA fallback configuration
- Check React Router setup

**Favicon Not Loading:**
- Clear browser cache
- Check `/favicon.svg` accessibility
- Verify Vercel static file serving

**Environment Variables:**
- Prefix with `VITE_` for client-side access
- Restart deployment after variable changes

## 📊 Performance Monitoring

### Vercel Analytics
- Core Web Vitals
- Page load metrics  
- User experience scores

### Lighthouse Scores Target
- Performance: >90
- Accessibility: >95
- Best Practices: >90
- SEO: >95

## 🔄 Continuous Deployment

### Auto-Deploy Setup:
1. Push to `main` branch → Production deployment
2. Push to `develop` branch → Preview deployment  
3. Pull requests → Preview deployment

### Deployment Commands:
```bash
# Production deployment
git push origin main

# Preview deployment  
git push origin develop

# Manual deployment
vercel --prod
```

## 📞 Support

For deployment issues:
- Check Vercel documentation
- Contact support@citysorter.in
- GitHub Issues: https://github.com/skshukla29/citydemo/issues

---

**🎉 Your CitySorter platform is now ready for Vercel deployment!**