import { Layout } from '../components/layout'

interface ServicePageProps {
  title: string
  description: string
  icon: string
  features: string[]
  benefits: string[]
}

export const ServicePage = ({ title, description, icon, features, benefits }: ServicePageProps) => Layout({
  title,
  children: `
    <!-- Hero Section -->
    <section class="bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 text-white py-24">
        <div class="container mx-auto px-6">
            <div class="max-w-4xl mx-auto text-center">
                <div class="text-6xl mb-6">
                    <i class="${icon}"></i>
                </div>
                <h1 class="text-4xl md:text-5xl font-bold mb-6">
                    ${title}
                </h1>
                <p class="text-xl text-gray-200">
                    ${description}
                </p>
            </div>
        </div>
    </section>

    <!-- Features Section -->
    <section class="py-20">
        <div class="container mx-auto px-6">
            <div class="max-w-6xl mx-auto">
                <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
                    What We Offer
                </h2>
                
                <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                    ${features.map((feature, index) => `
                        <div class="flex items-start space-x-4 opacity-0 animate-fade-in-up animate-delay-${index + 1}">
                            <div class="flex-shrink-0">
                                <div class="w-12 h-12 bg-primary text-white rounded-lg flex items-center justify-center">
                                    <i class="fas fa-check"></i>
                                </div>
                            </div>
                            <div>
                                <h3 class="text-xl font-semibold text-gray-900 mb-2">${feature}</h3>
                                <p class="text-gray-600">Expert solutions tailored to your specific needs</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    </section>

    <!-- Benefits Section -->
    <section class="bg-gray-100 py-20">
        <div class="container mx-auto px-6">
            <div class="max-w-6xl mx-auto">
                <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
                    Key Benefits
                </h2>
                
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    ${benefits.map((benefit, index) => `
                        <div class="bg-white p-6 rounded-xl shadow-lg opacity-0 animate-fade-in-up animate-delay-${index + 1}">
                            <div class="text-3xl text-primary mb-4">
                                <i class="fas fa-star"></i>
                            </div>
                            <p class="text-gray-700 font-medium">${benefit}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    </section>

    <!-- Process Section -->
    <section class="py-20">
        <div class="container mx-auto px-6">
            <div class="max-w-6xl mx-auto">
                <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
                    Our Process
                </h2>
                
                <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div class="text-center">
                        <div class="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                            1
                        </div>
                        <h3 class="text-xl font-semibold text-gray-900 mb-2">Discovery</h3>
                        <p class="text-gray-600">We understand your goals and requirements</p>
                    </div>
                    
                    <div class="text-center">
                        <div class="w-16 h-16 bg-secondary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                            2
                        </div>
                        <h3 class="text-xl font-semibold text-gray-900 mb-2">Strategy</h3>
                        <p class="text-gray-600">We develop a customized action plan</p>
                    </div>
                    
                    <div class="text-center">
                        <div class="w-16 h-16 bg-accent text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                            3
                        </div>
                        <h3 class="text-xl font-semibold text-gray-900 mb-2">Execution</h3>
                        <p class="text-gray-600">We implement with precision and expertise</p>
                    </div>
                    
                    <div class="text-center">
                        <div class="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                            4
                        </div>
                        <h3 class="text-xl font-semibold text-gray-900 mb-2">Optimize</h3>
                        <p class="text-gray-600">We monitor and refine for best results</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- CTA Section -->
    <section class="bg-gradient-to-br from-primary to-secondary text-white py-20">
        <div class="container mx-auto px-6 text-center">
            <h2 class="text-3xl md:text-4xl font-bold mb-6">
                Ready to Get Started with ${title}?
            </h2>
            <p class="text-xl mb-8 max-w-2xl mx-auto">
                Contact us today to discuss how we can help transform your business
            </p>
            <a href="/contact" class="bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition shadow-lg inline-block">
                Contact Us Today
            </a>
        </div>
    </section>
  `
})
