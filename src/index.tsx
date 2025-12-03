import { Hono } from 'hono'
import { serveStatic } from 'hono/cloudflare-workers'
import { HomePage } from './pages/home'
import { AboutPage } from './pages/about'
import { ServicePage } from './pages/service'
import { InsightsPage } from './pages/insights'
import { ContactPage } from './pages/contact'
import { CareerPage } from './pages/career'

const app = new Hono()

// Serve static files
app.use('/static/*', serveStatic({ root: './' }))

// Routes
app.get('/', (c) => c.html(HomePage()))
app.get('/about', (c) => c.html(AboutPage()))
app.get('/insights', (c) => c.html(InsightsPage()))
app.get('/contact', (c) => c.html(ContactPage()))
app.get('/career', (c) => c.html(CareerPage()))

// Service routes
app.get('/services/digital-marketing', (c) => c.html(ServicePage({
  title: 'Digital Marketing & Growth',
  description: 'Transform your brand with data-driven digital marketing strategies that deliver measurable results.',
  icon: 'fas fa-chart-line',
  features: [
    'SEO & Content Marketing',
    'Social Media Management',
    'PPC & Paid Advertising',
    'Email Marketing Campaigns',
    'Analytics & Reporting',
    'Conversion Optimization'
  ],
  benefits: [
    'Increased brand visibility and online presence',
    'Higher ROI on marketing investments',
    'Targeted audience engagement',
    'Data-driven decision making',
    'Sustainable long-term growth'
  ]
})))

app.get('/services/web-development', (c) => c.html(ServicePage({
  title: 'Web Development & Tech Solutions',
  description: 'Build powerful, scalable web applications with cutting-edge technologies and modern frameworks.',
  icon: 'fas fa-code',
  features: [
    'Custom Web Application Development',
    'E-commerce Solutions',
    'Progressive Web Apps (PWA)',
    'API Development & Integration',
    'Cloud Deployment & DevOps',
    'Maintenance & Support'
  ],
  benefits: [
    'Fast, responsive, and user-friendly interfaces',
    'Scalable architecture for business growth',
    'Secure and reliable solutions',
    'Cross-platform compatibility',
    'Ongoing technical support'
  ]
})))

app.get('/services/data-ai-automation', (c) => c.html(ServicePage({
  title: 'Data, AI & Automation Solutions',
  description: 'Leverage the power of AI and automation to transform your business operations and unlock insights from your data.',
  icon: 'fas fa-robot',
  features: [
    'Machine Learning Models',
    'Predictive Analytics',
    'Process Automation',
    'Data Engineering & Warehousing',
    'Natural Language Processing',
    'Computer Vision Solutions'
  ],
  benefits: [
    'Reduced operational costs',
    'Improved decision-making accuracy',
    'Enhanced productivity through automation',
    'Competitive advantage with AI insights',
    'Streamlined business processes'
  ]
})))

app.get('/services/pr-branding', (c) => c.html(ServicePage({
  title: 'PR, Branding & Communications',
  description: 'Build a powerful brand identity and maintain strong public relations with strategic communications.',
  icon: 'fas fa-bullhorn',
  features: [
    'Brand Strategy & Positioning',
    'Media Relations & PR',
    'Content Creation & Storytelling',
    'Crisis Management',
    'Reputation Management',
    'Influencer Partnerships'
  ],
  benefits: [
    'Strong brand recognition and recall',
    'Positive public perception',
    'Enhanced media coverage',
    'Trust and credibility building',
    'Effective crisis handling'
  ]
})))

app.get('/services/event-management', (c) => c.html(ServicePage({
  title: 'Event Management',
  description: 'Create memorable experiences with professionally managed events that engage your audience and amplify your brand.',
  icon: 'fas fa-calendar-alt',
  features: [
    'Corporate Events & Conferences',
    'Product Launches',
    'Virtual & Hybrid Events',
    'Trade Shows & Exhibitions',
    'Team Building Activities',
    'Event Marketing & Promotion'
  ],
  benefits: [
    'Seamless event execution',
    'Increased brand visibility',
    'Strong audience engagement',
    'Professional event production',
    'Memorable brand experiences'
  ]
})))

app.get('/services/election-management', (c) => c.html(ServicePage({
  title: 'Election Management & Constituency Profiling',
  description: 'Comprehensive election campaign management with data-driven constituency profiling and strategic planning.',
  icon: 'fas fa-vote-yea',
  features: [
    'Constituency Analysis & Profiling',
    'Campaign Strategy Development',
    'Voter Data Management',
    'Ground Campaign Coordination',
    'Digital Campaign Management',
    'Public Opinion Polling'
  ],
  benefits: [
    'Data-driven campaign strategies',
    'Better understanding of voter demographics',
    'Effective resource allocation',
    'Coordinated campaign execution',
    'Real-time campaign monitoring'
  ]
})))

export default app
