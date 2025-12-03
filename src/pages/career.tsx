import { Layout } from '../components/layout'

export const CareerPage = () => Layout({
  title: 'Career',
  children: `
    <!-- Hero Section -->
    <section class="bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 text-white py-24">
        <div class="container mx-auto px-6">
            <div class="max-w-4xl mx-auto text-center">
                <h1 class="text-4xl md:text-5xl font-bold mb-6">
                    Join Our Team
                </h1>
                <p class="text-xl text-gray-200">
                    Build your career with a team that's shaping the future of digital transformation
                </p>
            </div>
        </div>
    </section>

    <!-- Why Join Us -->
    <section class="py-20">
        <div class="container mx-auto px-6">
            <div class="max-w-6xl mx-auto">
                <div class="text-center mb-16">
                    <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Why Work at PRLabs?
                    </h2>
                    <p class="text-lg text-gray-600 max-w-3xl mx-auto">
                        We offer a dynamic work environment where innovation meets opportunity
                    </p>
                </div>
                
                <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div class="text-center">
                        <div class="w-20 h-20 bg-primary text-white rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
                            <i class="fas fa-rocket"></i>
                        </div>
                        <h3 class="text-xl font-bold text-gray-900 mb-3">Growth Opportunities</h3>
                        <p class="text-gray-600">
                            Continuous learning and career advancement in a fast-growing company
                        </p>
                    </div>
                    
                    <div class="text-center">
                        <div class="w-20 h-20 bg-secondary text-white rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
                            <i class="fas fa-users"></i>
                        </div>
                        <h3 class="text-xl font-bold text-gray-900 mb-3">Collaborative Culture</h3>
                        <p class="text-gray-600">
                            Work with talented professionals in a supportive team environment
                        </p>
                    </div>
                    
                    <div class="text-center">
                        <div class="w-20 h-20 bg-accent text-white rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
                            <i class="fas fa-award"></i>
                        </div>
                        <h3 class="text-xl font-bold text-gray-900 mb-3">Competitive Benefits</h3>
                        <p class="text-gray-600">
                            Attractive compensation packages and comprehensive benefits
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Open Positions -->
    <section class="bg-gray-100 py-20">
        <div class="container mx-auto px-6">
            <div class="max-w-6xl mx-auto">
                <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
                    Open Positions
                </h2>
                
                <div class="space-y-6">
                    <!-- Job 1 -->
                    <div class="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition">
                        <div class="flex flex-col md:flex-row md:items-center md:justify-between">
                            <div class="flex-1 mb-4 md:mb-0">
                                <h3 class="text-2xl font-bold text-gray-900 mb-2">
                                    Digital Marketing Manager
                                </h3>
                                <div class="flex flex-wrap gap-4 text-gray-600">
                                    <span><i class="fas fa-map-marker-alt mr-2"></i>Remote / Hybrid</span>
                                    <span><i class="fas fa-briefcase mr-2"></i>Full-time</span>
                                    <span><i class="fas fa-clock mr-2"></i>3-5 years</span>
                                </div>
                            </div>
                            <a href="#" class="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition">
                                Apply Now
                            </a>
                        </div>
                    </div>

                    <!-- Job 2 -->
                    <div class="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition">
                        <div class="flex flex-col md:flex-row md:items-center md:justify-between">
                            <div class="flex-1 mb-4 md:mb-0">
                                <h3 class="text-2xl font-bold text-gray-900 mb-2">
                                    Full Stack Developer
                                </h3>
                                <div class="flex flex-wrap gap-4 text-gray-600">
                                    <span><i class="fas fa-map-marker-alt mr-2"></i>Remote / Hybrid</span>
                                    <span><i class="fas fa-briefcase mr-2"></i>Full-time</span>
                                    <span><i class="fas fa-clock mr-2"></i>2-4 years</span>
                                </div>
                            </div>
                            <a href="#" class="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition">
                                Apply Now
                            </a>
                        </div>
                    </div>

                    <!-- Job 3 -->
                    <div class="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition">
                        <div class="flex flex-col md:flex-row md:items-center md:justify-between">
                            <div class="flex-1 mb-4 md:mb-0">
                                <h3 class="text-2xl font-bold text-gray-900 mb-2">
                                    AI/ML Engineer
                                </h3>
                                <div class="flex flex-wrap gap-4 text-gray-600">
                                    <span><i class="fas fa-map-marker-alt mr-2"></i>Remote / Hybrid</span>
                                    <span><i class="fas fa-briefcase mr-2"></i>Full-time</span>
                                    <span><i class="fas fa-clock mr-2"></i>3-6 years</span>
                                </div>
                            </div>
                            <a href="#" class="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition">
                                Apply Now
                            </a>
                        </div>
                    </div>

                    <!-- Job 4 -->
                    <div class="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition">
                        <div class="flex flex-col md:flex-row md:items-center md:justify-between">
                            <div class="flex-1 mb-4 md:mb-0">
                                <h3 class="text-2xl font-bold text-gray-900 mb-2">
                                    Content Strategist
                                </h3>
                                <div class="flex flex-wrap gap-4 text-gray-600">
                                    <span><i class="fas fa-map-marker-alt mr-2"></i>Remote / Hybrid</span>
                                    <span><i class="fas fa-briefcase mr-2"></i>Full-time</span>
                                    <span><i class="fas fa-clock mr-2"></i>2-4 years</span>
                                </div>
                            </div>
                            <a href="#" class="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition">
                                Apply Now
                            </a>
                        </div>
                    </div>

                    <!-- Job 5 -->
                    <div class="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition">
                        <div class="flex flex-col md:flex-row md:items-center md:justify-between">
                            <div class="flex-1 mb-4 md:mb-0">
                                <h3 class="text-2xl font-bold text-gray-900 mb-2">
                                    Event Manager
                                </h3>
                                <div class="flex flex-wrap gap-4 text-gray-600">
                                    <span><i class="fas fa-map-marker-alt mr-2"></i>On-site</span>
                                    <span><i class="fas fa-briefcase mr-2"></i>Full-time</span>
                                    <span><i class="fas fa-clock mr-2"></i>3-5 years</span>
                                </div>
                            </div>
                            <a href="#" class="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition">
                                Apply Now
                            </a>
                        </div>
                    </div>

                    <!-- Job 6 -->
                    <div class="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition">
                        <div class="flex flex-col md:flex-row md:items-center md:justify-between">
                            <div class="flex-1 mb-4 md:mb-0">
                                <h3 class="text-2xl font-bold text-gray-900 mb-2">
                                    PR & Communications Specialist
                                </h3>
                                <div class="flex flex-wrap gap-4 text-gray-600">
                                    <span><i class="fas fa-map-marker-alt mr-2"></i>Remote / Hybrid</span>
                                    <span><i class="fas fa-briefcase mr-2"></i>Full-time</span>
                                    <span><i class="fas fa-clock mr-2"></i>2-4 years</span>
                                </div>
                            </div>
                            <a href="#" class="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition">
                                Apply Now
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Application CTA -->
    <section class="py-20">
        <div class="container mx-auto px-6">
            <div class="max-w-4xl mx-auto bg-gradient-to-br from-primary to-secondary text-white p-12 rounded-2xl text-center">
                <h2 class="text-3xl md:text-4xl font-bold mb-4">
                    Don't See the Right Position?
                </h2>
                <p class="text-xl mb-8">
                    We're always looking for talented individuals. Send us your resume and we'll keep you in mind for future opportunities.
                </p>
                <a href="/contact" class="bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition shadow-lg inline-block">
                    Submit Your Resume
                </a>
            </div>
        </div>
    </section>
  `
})
