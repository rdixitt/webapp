# PRLabs - Digital Transformation Solutions

## Project Overview
- **Name**: PRLabs
- **Domain**: prlabs.in
- **Goal**: Professional digital transformation services website showcasing comprehensive solutions for businesses
- **Tech Stack**: Hono Framework + TypeScript + TailwindCSS + Cloudflare Pages

## URLs
- **Development**: https://3000-igap5p1e1swjhx3rolt7o-c81df28e.sandbox.novita.ai
- **Production**: (To be deployed to Cloudflare Pages)

## Project Structure
```
webapp/
├── src/
│   ├── index.tsx              # Main Hono application with routes
│   ├── components/
│   │   └── layout.tsx         # Shared layout with header and footer
│   └── pages/
│       ├── home.tsx           # Homepage with services overview
│       ├── about.tsx          # About Us page
│       ├── service.tsx        # Dynamic service page template
│       ├── insights.tsx       # Insights & blog page
│       ├── contact.tsx        # Contact form page
│       └── career.tsx         # Career opportunities page
├── dist/                      # Build output (generated)
├── ecosystem.config.cjs       # PM2 configuration
├── wrangler.jsonc            # Cloudflare configuration
└── package.json              # Dependencies and scripts
```

## Features

### Main Navigation Menu
1. **Home** - Landing page with hero section and services overview
2. **About Us** - Company information, mission, vision, and values
3. **Services** (Dropdown menu):
   - Digital Marketing & Growth
   - Web Development & Tech Solutions
   - Data, AI & Automation Solutions
   - PR, Branding & Communications
   - Event Management
   - Election Management & Constituency Profiling
4. **Insights** - Blog and resources section
5. **Contact** - Contact form and information
6. **Career** - Job opportunities and application

### Service Pages
Each service has a dedicated page with:
- Hero section with service icon and description
- List of features and offerings
- Key benefits section
- Process workflow (4 steps: Discovery, Strategy, Execution, Optimize)
- Call-to-action for contacting

### Design Features
- **Responsive Design**: Mobile-friendly with hamburger menu
- **Gradient Colors**: Professional blue-purple gradient theme
- **Animations**: Fade-in-up animations for content sections
- **Card Hover Effects**: Interactive hover states for service cards
- **Modern Typography**: Clean, professional font hierarchy
- **Icon Integration**: Font Awesome icons throughout

## Data Architecture
- **Type**: Static site with client-side rendering
- **Storage**: No backend database (can be extended with Cloudflare D1 if needed)
- **Assets**: CDN-based libraries (TailwindCSS, Font Awesome)

## Local Development

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation & Setup
```bash
# Clone and navigate to project
cd /home/user/webapp

# Install dependencies (already done)
npm install

# Build the project
npm run build

# Start development server with PM2
pm2 start ecosystem.config.cjs

# Or use wrangler directly
npm run dev:sandbox
```

### Available Scripts
```bash
npm run dev            # Start Vite dev server
npm run dev:sandbox    # Start Wrangler dev server (0.0.0.0:3000)
npm run build          # Build for production
npm run preview        # Preview production build
npm run deploy         # Deploy to Cloudflare Pages
npm run deploy:prod    # Deploy with project name
npm run clean-port     # Kill process on port 3000
npm run test           # Test local server with curl
```

## Deployment to Cloudflare Pages

### Prerequisites
1. Cloudflare account with Pages enabled
2. Cloudflare API token configured

### Deployment Steps
```bash
# 1. Build the project
npm run build

# 2. Deploy to Cloudflare Pages
npm run deploy:prod

# Or manually with wrangler
npx wrangler pages deploy dist --project-name prlabs
```

### Setting Up Custom Domain
```bash
# Add custom domain (prlabs.in)
npx wrangler pages domain add prlabs.in --project-name prlabs
```

## Current Status
✅ **Completed Features:**
- Homepage with hero section and 6 service cards
- All 6 individual service pages with unique content
- About Us page with mission, vision, and values
- Insights page with article cards and newsletter
- Contact page with form and information
- Career page with job listings
- Responsive navigation with dropdown menu
- Mobile-friendly design with hamburger menu
- Footer with links and contact information
- Smooth animations and hover effects

## Features Not Yet Implemented
- Backend API for form submissions
- Database integration for dynamic content
- Blog CMS for insights section
- Admin panel for content management
- Job application system backend
- Email integration for contact forms
- Analytics tracking
- SEO optimization (meta tags, sitemap)
- Custom domain configuration

## Recommended Next Steps
1. **Deploy to Cloudflare Pages** with custom domain (prlabs.in)
2. **Add form backend** using Cloudflare Workers/D1 or third-party service
3. **Implement email notifications** for contact and career forms
4. **Add analytics** (Google Analytics or Cloudflare Analytics)
5. **Create actual blog content** for insights section
6. **Add real job postings** with detailed descriptions
7. **SEO optimization** - Add meta descriptions, Open Graph tags
8. **Performance optimization** - Image optimization, lazy loading
9. **Add testimonials section** on homepage
10. **Create case studies** for services

## User Guide

### For End Users:
1. **Browse Services**: Navigate through the dropdown menu to explore all 6 service offerings
2. **Learn About Company**: Visit the About Us page for company information
3. **Read Insights**: Check the Insights page for articles and resources
4. **Contact Us**: Use the contact form or find contact information
5. **Explore Careers**: View open positions on the Career page

### For Developers:
1. **Adding New Pages**: Create new TSX files in `src/pages/` and add routes in `src/index.tsx`
2. **Modifying Services**: Edit content in the service route handlers in `src/index.tsx`
3. **Styling Changes**: Update TailwindCSS classes or add custom CSS in `layout.tsx`
4. **Component Updates**: Modify the shared layout in `src/components/layout.tsx`

## Technology Details
- **Framework**: Hono v4.10+ (Lightweight web framework)
- **Runtime**: Cloudflare Workers (Edge deployment)
- **CSS**: TailwindCSS (CDN)
- **Icons**: Font Awesome 6.4.0 (CDN)
- **Build Tool**: Vite 6.3+
- **Deployment**: Wrangler 4.4+ (Cloudflare CLI)
- **Process Manager**: PM2 (Development)

## License
All rights reserved © 2024 PRLabs

## Contact
- **Email**: info@prlabs.in
- **Phone**: +91 123 456 7890
- **Website**: prlabs.in

---

**Last Updated**: December 2024
**Version**: 1.0.0
**Status**: ✅ Development Complete - Ready for Production Deployment
