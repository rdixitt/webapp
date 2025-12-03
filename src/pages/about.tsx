import { Layout } from '../components/layout'

export const AboutPage = () => Layout({
  title: 'About Us',
  children: `
    <!-- Hero Section -->
    <section class="bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 text-white py-24">
        <div class="container mx-auto px-6">
            <div class="max-w-4xl mx-auto text-center">
                <h1 class="text-4xl md:text-5xl font-bold mb-6">
                    About PRLabs
                </h1>
                <p class="text-xl text-gray-200">
                    Pioneering digital transformation with innovation and expertise
                </p>
            </div>
        </div>
    </section>

    <!-- About Content -->
    <section class="py-20">
        <div class="container mx-auto px-6">
            <div class="max-w-4xl mx-auto">
                <div class="mb-16">
                    <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Who We Are</h2>
                    <p class="text-lg text-gray-700 mb-4">
                        PRLabs is a leading digital transformation company that specializes in delivering comprehensive solutions 
                        for businesses looking to thrive in the digital age. With expertise spanning digital marketing, web development, 
                        AI solutions, branding, and event management, we are your one-stop partner for all digital needs.
                    </p>
                    <p class="text-lg text-gray-700">
                        Our team of experienced professionals is dedicated to helping businesses achieve their goals through 
                        innovative strategies, cutting-edge technology, and data-driven insights.
                    </p>
                </div>

                <div class="mb-16">
                    <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
                    <p class="text-lg text-gray-700">
                        To empower businesses with innovative digital solutions that drive growth, enhance brand presence, 
                        and deliver measurable results. We strive to be the trusted partner in our clients' digital transformation journey.
                    </p>
                </div>

                <div class="mb-16">
                    <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Vision</h2>
                    <p class="text-lg text-gray-700">
                        To be recognized as the leading provider of integrated digital solutions, known for our innovation, 
                        expertise, and commitment to client success across diverse industries.
                    </p>
                </div>
            </div>
        </div>
    </section>

    <!-- Values Section -->
    <section class="bg-gray-100 py-20">
        <div class="container mx-auto px-6">
            <div class="max-w-6xl mx-auto">
                <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">Our Core Values</h2>
                
                <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div class="bg-white p-8 rounded-xl shadow-lg">
                        <div class="text-4xl text-primary mb-4">
                            <i class="fas fa-lightbulb"></i>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-900 mb-4">Innovation</h3>
                        <p class="text-gray-600">
                            We continuously explore new technologies and methodologies to deliver cutting-edge solutions.
                        </p>
                    </div>
                    
                    <div class="bg-white p-8 rounded-xl shadow-lg">
                        <div class="text-4xl text-secondary mb-4">
                            <i class="fas fa-handshake"></i>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-900 mb-4">Integrity</h3>
                        <p class="text-gray-600">
                            We build trust through transparency, honesty, and ethical business practices.
                        </p>
                    </div>
                    
                    <div class="bg-white p-8 rounded-xl shadow-lg">
                        <div class="text-4xl text-accent mb-4">
                            <i class="fas fa-star"></i>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-900 mb-4">Excellence</h3>
                        <p class="text-gray-600">
                            We strive for excellence in everything we do, delivering quality results that exceed expectations.
                        </p>
                    </div>
                    
                    <div class="bg-white p-8 rounded-xl shadow-lg">
                        <div class="text-4xl text-primary mb-4">
                            <i class="fas fa-users"></i>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-900 mb-4">Collaboration</h3>
                        <p class="text-gray-600">
                            We believe in the power of teamwork and partnership to achieve exceptional results.
                        </p>
                    </div>
                    
                    <div class="bg-white p-8 rounded-xl shadow-lg">
                        <div class="text-4xl text-secondary mb-4">
                            <i class="fas fa-rocket"></i>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-900 mb-4">Agility</h3>
                        <p class="text-gray-600">
                            We adapt quickly to changing market dynamics and client needs with flexible solutions.
                        </p>
                    </div>
                    
                    <div class="bg-white p-8 rounded-xl shadow-lg">
                        <div class="text-4xl text-accent mb-4">
                            <i class="fas fa-heart"></i>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-900 mb-4">Customer Focus</h3>
                        <p class="text-gray-600">
                            Our clients' success is our success. We prioritize their needs in every decision we make.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- CTA Section -->
    <section class="bg-gradient-to-br from-primary to-secondary text-white py-20">
        <div class="container mx-auto px-6 text-center">
            <h2 class="text-3xl md:text-4xl font-bold mb-6">
                Let's Work Together
            </h2>
            <p class="text-xl mb-8 max-w-2xl mx-auto">
                Ready to start your digital transformation journey? Get in touch with us today.
            </p>
            <a href="/contact" class="bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition shadow-lg inline-block">
                Contact Us
            </a>
        </div>
    </section>
  `
})
