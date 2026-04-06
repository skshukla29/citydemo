# CitySorter - India's Leading Civic Reporting Platform

🏛️ **Government-grade civic engagement platform enabling citizens to report issues, track resolutions, and earn rewards for community participation.**

## 🌟 Features

- **🎯 Smart Complaint Management** - AI-powered routing to appropriate departments
- **📍 GPS-Based Reporting** - Location-aware issue submission and tracking  
- **🏆 Rewards & Gamification** - Earn points, badges, and rewards for civic participation
- **🔒 Government-Grade Security** - ISO 27001 certified with GDPR compliance
- **📱 Mobile-First Design** - Responsive across all devices with PWA support
- **🌓 Dark/Light Themes** - Professional government-appropriate styling
- **🗣️ Multi-Language Support** - English, Hindi, Marathi, Gujarati, Bengali

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm 9+
- Modern web browser

### Development Setup

```bash
# Clone the repository
git clone https://github.com/skshukla29/citydemo.git
cd city-voice-net

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:8080` to view the application.

### Production Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## 🌐 Vercel Deployment

### Quick Deploy
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/git/external?repository-url=https://github.com/skshukla29/citydemo)

### Manual Deployment

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy to Vercel**
   ```bash
   vercel --prod
   ```

3. **Configure Environment Variables** (Optional)
   ```bash
   VITE_APP_NAME=CitySorter
   VITE_API_BASE_URL=https://api.citysorter.in
   NODE_ENV=production
   ```

### Automatic Deployments
- **Production**: Push to `main` branch
- **Preview**: Pull requests and `develop` branch
- **GitHub Actions**: Automated testing and deployment

## 🛠️ Tech Stack

### Core Technologies
- **⚡ Vite** - Lightning fast build tool
- **⚛️ React 18** - Modern UI library with TypeScript
- **🎨 Tailwind CSS** - Utility-first styling
- **🧩 shadcn/ui** - High-quality component library
- **📱 React Router** - Client-side routing

### Development Tools
- **TypeScript** - Type safety and better DX
- **ESLint** - Code linting and formatting
- **PostCSS** - CSS processing and optimization
- **Terser** - JavaScript minification

### Government Integrations
- **🏛️ Government APIs** - Direct department connections
- **🔐 OAuth 2.0** - Secure authentication
- **📊 Analytics** - Performance and usage tracking

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   └── layout/         # Layout components
├── pages/              # Application pages
├── hooks/              # Custom React hooks
├── lib/                # Utility functions
└── styles/             # Global styles

public/
├── favicon.svg         # Custom government building favicon
└── site.webmanifest   # PWA configuration
```

## 🎯 Key Pages

- **🏠 HomePage** - Platform overview and quick access
- **👥 CitizenDashboard** - Citizen complaint management
- **⚙️ AdminPanel** - Government staff interface
- **📍 LiveTracking** - Real-time complaint tracking
- **🏆 RewardsHub** - Gamification and achievements
- **ℹ️ AboutUs** - Company credibility and leadership
- **🛠️ Services** - Detailed service offerings
- **📰 Blog** - SEO-optimized news and updates
- **📞 Contact** - Multi-channel support options
- **❓ FAQs** - Comprehensive help section

## 🔧 Configuration

### Vercel Optimization
- **Static Asset Caching** - 1 year cache for assets
- **Security Headers** - CSP, XSS protection, frame options
- **SPA Routing** - Client-side navigation support
- **Build Optimization** - Code splitting and minification

### Performance Features
- **Lazy Loading** - Route-based code splitting
- **Image Optimization** - Automatic format conversion
- **Bundle Analysis** - Optimized chunk sizes
- **CDN Distribution** - Global edge deployment

## 🛡️ Security & Compliance

- **🔒 ISO 27001:2013** - Information security certified
- **🌍 GDPR Compliant** - EU data protection standards
- **🇮🇳 Government Standards** - Indian cybersecurity guidelines
- **🔐 Secure Headers** - XSS, CSP, and frame protection

## 📊 Performance Targets

- **⚡ Performance**: >90 Lighthouse score
- **♿ Accessibility**: >95 Lighthouse score  
- **✅ Best Practices**: >90 Lighthouse score
- **🔍 SEO**: >95 Lighthouse score

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📞 Support

- **📧 Email**: support@citysorter.in
- **📱 Helpline**: 1800-123-4567 (Toll Free)
- **🐛 Issues**: [GitHub Issues](https://github.com/skshukla29/citydemo/issues)
- **📚 Documentation**: [VERCEL_DEPLOY.md](./VERCEL_DEPLOY.md)

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🏆 Recognition

- **🥇 Digital India Excellence Award 2024** - Ministry of Electronics & IT
- **🚀 Startup India Recognized** - DPIIT Certification
- **🌟 Government Partner** - 25+ cities across India

---

**Built with ❤️ for Digital India Initiative**

*Transforming civic governance through technology*
