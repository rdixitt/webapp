import { Layout } from '../components/layout'

export const HomePage = () => Layout({
  title: 'Home',
  children: `
    <!-- Hero Section -->
    <section class="bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 text-white py-32">
        <div class="container mx-auto px-6">
            <div class="max-w-4xl mx-auto text-center opacity-0 animate-fade-in-up">
                <h1 class="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                    Pioneering Your Digital Transformation Journey
                </h1>
                <p class="text-xl md:text-2xl mb-8 text-gray-200 opacity-0 animate-fade-in-up animate-delay-1">
                    Comprehensive solutions for seamless development and growth of your digital presence
                </p>
                <div class="flex flex-wrap justify-center gap-4 opacity-0 animate-fade-in-up animate-delay-2">
                    <a href="/contact" class="bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition shadow-lg">
                        Get Started
                    </a>
                    <a href="/about" class="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary transition">
                        Learn More
                    </a>
                </div>
            </div>
        </div>
    </section>

    <!-- Services Overview -->
    <section class="py-20">
        <div class="container mx-auto px-6">
            <div class="text-center mb-16">
                <h2 class="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                    We Provide an Extensive Range of Services
                </h2>
                <p class="text-xl text-gray-600 max-w-3xl mx-auto">
                    Experience our services and foresee the future of digital innovation
                </p>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <!-- Digital Marketing -->
                <div class="bg-white p-8 rounded-xl shadow-lg card-hover opacity-0 animate-fade-in-up animate-delay-1">
                    <div class="text-5xl text-primary mb-4">
                        <i class="fas fa-chart-line"></i>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900 mb-4">Digital Marketing & Growth</h3>
                    <p class="text-gray-600 mb-6">
                        Transform your brand with data-driven digital marketing strategies that deliver measurable results and sustainable growth.
                    </p>
                    <a href="/services/digital-marketing" class="text-primary font-semibold hover:underline">
                        Learn More <i class="fas fa-arrow-right ml-2"></i>
                    </a>
                </div>
                
                <!-- Web Development -->
                <div class="bg-white p-8 rounded-xl shadow-lg card-hover opacity-0 animate-fade-in-up animate-delay-2">
                    <div class="text-5xl text-secondary mb-4">
                        <i class="fas fa-code"></i>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900 mb-4">Web Development & Tech Solutions</h3>
                    <p class="text-gray-600 mb-6">
                        Build powerful, scalable web applications with cutting-edge technologies and modern frameworks tailored to your needs.
                    </p>
                    <a href="/services/web-development" class="text-primary font-semibold hover:underline">
                        Learn More <i class="fas fa-arrow-right ml-2"></i>
                    </a>
                </div>
                
                <!-- AI & Automation -->
                <div class="bg-white p-8 rounded-xl shadow-lg card-hover opacity-0 animate-fade-in-up animate-delay-3">
                    <div class="text-5xl text-accent mb-4">
                        <i class="fas fa-robot"></i>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900 mb-4">Data, AI & Automation Solutions</h3>
                    <p class="text-gray-600 mb-6">
                        Leverage the power of AI and automation to transform your business operations and unlock insights from your data.
                    </p>
                    <a href="/services/data-ai-automation" class="text-primary font-semibold hover:underline">
                        Learn More <i class="fas fa-arrow-right ml-2"></i>
                    </a>
                </div>
                
                <!-- PR & Branding -->
                <div class="bg-white p-8 rounded-xl shadow-lg card-hover opacity-0 animate-fade-in-up animate-delay-4">
                    <div class="text-5xl text-primary mb-4">
                        <i class="fas fa-bullhorn"></i>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900 mb-4">PR, Branding & Communications</h3>
                    <p class="text-gray-600 mb-6">
                        Build a powerful brand identity and maintain strong public relations with strategic communications.
                    </p>
                    <a href="/services/pr-branding" class="text-primary font-semibold hover:underline">
                        Learn More <i class="fas fa-arrow-right ml-2"></i>
                    </a>
                </div>
                
                <!-- Event Management -->
                <div class="bg-white p-8 rounded-xl shadow-lg card-hover opacity-0 animate-fade-in-up animate-delay-5">
                    <div class="text-5xl text-secondary mb-4">
                        <i class="fas fa-calendar-alt"></i>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900 mb-4">Event Management</h3>
                    <p class="text-gray-600 mb-6">
                        Create memorable experiences with professionally managed events that engage your audience and amplify your brand.
                    </p>
                    <a href="/services/event-management" class="text-primary font-semibold hover:underline">
                        Learn More <i class="fas fa-arrow-right ml-2"></i>
                    </a>
                </div>
                
                <!-- Election Management -->
                <div class="bg-white p-8 rounded-xl shadow-lg card-hover opacity-0 animate-fade-in-up animate-delay-6">
                    <div class="text-5xl text-accent mb-4">
                        <i class="fas fa-vote-yea"></i>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900 mb-4">Election Management & Constituency Profiling</h3>
                    <p class="text-gray-600 mb-6">
                        Comprehensive election campaign management with data-driven constituency profiling and strategic planning.
                    </p>
                    <a href="/services/election-management" class="text-primary font-semibold hover:underline">
                        Learn More <i class="fas fa-arrow-right ml-2"></i>
                    </a>
                </div>
            </div>
        </div>
    </section>

    <!-- Why Choose Us -->
    <section class="bg-gray-100 py-20">
        <div class="container mx-auto px-6">
            <div class="text-center mb-16">
                <h2 class="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                    Why Choose PRLabs?
                </h2>
                <p class="text-xl text-gray-600 max-w-3xl mx-auto">
                    Creating pathways for seamless collaboration among businesses
                </p>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div class="text-center">
                    <div class="text-5xl text-primary mb-4">
                        <i class="fas fa-lightbulb"></i>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900 mb-4">Innovation</h3>
                    <p class="text-gray-600">
                        Cutting-edge solutions that keep you ahead of the competition
                    </p>
                </div>
                
                <div class="text-center">
                    <div class="text-5xl text-secondary mb-4">
                        <i class="fas fa-users"></i>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900 mb-4">Expertise</h3>
                    <p class="text-gray-600">
                        Team of experienced professionals dedicated to your success
                    </p>
                </div>
                
                <div class="text-center">
                    <div class="text-5xl text-accent mb-4">
                        <i class="fas fa-chart-line"></i>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900 mb-4">Results</h3>
                    <p class="text-gray-600">
                        Proven track record of delivering measurable business outcomes
                    </p>
                </div>
            </div>
        </div>
    </section>

    <!-- CTA Section -->
    <section class="bg-gradient-to-br from-primary to-secondary text-white py-20">
        <div class="container mx-auto px-6 text-center">
            <h2 class="text-4xl md:text-5xl font-bold mb-6">
                Ready to Transform Your Business?
            </h2>
            <p class="text-xl mb-8 max-w-2xl mx-auto">
                Let's discuss how we can help you achieve your digital transformation goals
            </p>
            <a href="/contact" class="bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition shadow-lg inline-block">
                Begin Your Journey
            </a>
        </div>
    </section>
  `
})
