import { Layout } from '../components/layout'

export const InsightsPage = () => Layout({
  title: 'Insights',
  children: `
    <!-- Hero Section -->
    <section class="bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 text-white py-24">
        <div class="container mx-auto px-6">
            <div class="max-w-4xl mx-auto text-center">
                <h1 class="text-4xl md:text-5xl font-bold mb-6">
                    Insights & Resources
                </h1>
                <p class="text-xl text-gray-200">
                    Stay updated with the latest trends, insights, and best practices in digital transformation
                </p>
            </div>
        </div>
    </section>

    <!-- Insights Grid -->
    <section class="py-20">
        <div class="container mx-auto px-6">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <!-- Insight 1 -->
                <div class="bg-white rounded-xl shadow-lg overflow-hidden card-hover">
                    <div class="h-48 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                        <i class="fas fa-chart-line text-white text-6xl"></i>
                    </div>
                    <div class="p-6">
                        <div class="text-sm text-gray-500 mb-2">Digital Marketing</div>
                        <h3 class="text-xl font-bold text-gray-900 mb-3">
                            The Future of Digital Marketing in 2024
                        </h3>
                        <p class="text-gray-600 mb-4">
                            Explore emerging trends and strategies that will shape digital marketing in the coming year.
                        </p>
                        <a href="#" class="text-primary font-semibold hover:underline">
                            Read More <i class="fas fa-arrow-right ml-1"></i>
                        </a>
                    </div>
                </div>

                <!-- Insight 2 -->
                <div class="bg-white rounded-xl shadow-lg overflow-hidden card-hover">
                    <div class="h-48 bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
                        <i class="fas fa-robot text-white text-6xl"></i>
                    </div>
                    <div class="p-6">
                        <div class="text-sm text-gray-500 mb-2">AI & Automation</div>
                        <h3 class="text-xl font-bold text-gray-900 mb-3">
                            How AI is Transforming Business Operations
                        </h3>
                        <p class="text-gray-600 mb-4">
                            Discover how artificial intelligence is revolutionizing the way businesses operate and compete.
                        </p>
                        <a href="#" class="text-primary font-semibold hover:underline">
                            Read More <i class="fas fa-arrow-right ml-1"></i>
                        </a>
                    </div>
                </div>

                <!-- Insight 3 -->
                <div class="bg-white rounded-xl shadow-lg overflow-hidden card-hover">
                    <div class="h-48 bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center">
                        <i class="fas fa-code text-white text-6xl"></i>
                    </div>
                    <div class="p-6">
                        <div class="text-sm text-gray-500 mb-2">Web Development</div>
                        <h3 class="text-xl font-bold text-gray-900 mb-3">
                            Modern Web Development Best Practices
                        </h3>
                        <p class="text-gray-600 mb-4">
                            Learn the latest techniques and frameworks for building high-performance web applications.
                        </p>
                        <a href="#" class="text-primary font-semibold hover:underline">
                            Read More <i class="fas fa-arrow-right ml-1"></i>
                        </a>
                    </div>
                </div>

                <!-- Insight 4 -->
                <div class="bg-white rounded-xl shadow-lg overflow-hidden card-hover">
                    <div class="h-48 bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center">
                        <i class="fas fa-bullhorn text-white text-6xl"></i>
                    </div>
                    <div class="p-6">
                        <div class="text-sm text-gray-500 mb-2">PR & Branding</div>
                        <h3 class="text-xl font-bold text-gray-900 mb-3">
                            Building a Strong Brand Identity
                        </h3>
                        <p class="text-gray-600 mb-4">
                            Essential strategies for creating and maintaining a compelling brand presence in the market.
                        </p>
                        <a href="#" class="text-primary font-semibold hover:underline">
                            Read More <i class="fas fa-arrow-right ml-1"></i>
                        </a>
                    </div>
                </div>

                <!-- Insight 5 -->
                <div class="bg-white rounded-xl shadow-lg overflow-hidden card-hover">
                    <div class="h-48 bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center">
                        <i class="fas fa-calendar-alt text-white text-6xl"></i>
                    </div>
                    <div class="p-6">
                        <div class="text-sm text-gray-500 mb-2">Event Management</div>
                        <h3 class="text-xl font-bold text-gray-900 mb-3">
                            Creating Memorable Corporate Events
                        </h3>
                        <p class="text-gray-600 mb-4">
                            Tips and insights on planning and executing successful corporate events that leave lasting impressions.
                        </p>
                        <a href="#" class="text-primary font-semibold hover:underline">
                            Read More <i class="fas fa-arrow-right ml-1"></i>
                        </a>
                    </div>
                </div>

                <!-- Insight 6 -->
                <div class="bg-white rounded-xl shadow-lg overflow-hidden card-hover">
                    <div class="h-48 bg-gradient-to-br from-yellow-500 to-orange-600 flex items-center justify-center">
                        <i class="fas fa-vote-yea text-white text-6xl"></i>
                    </div>
                    <div class="p-6">
                        <div class="text-sm text-gray-500 mb-2">Election Management</div>
                        <h3 class="text-xl font-bold text-gray-900 mb-3">
                            Data-Driven Political Campaigning
                        </h3>
                        <p class="text-gray-600 mb-4">
                            How constituency profiling and data analytics are reshaping modern electoral campaigns.
                        </p>
                        <a href="#" class="text-primary font-semibold hover:underline">
                            Read More <i class="fas fa-arrow-right ml-1"></i>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Newsletter Section -->
    <section class="bg-gray-100 py-20">
        <div class="container mx-auto px-6">
            <div class="max-w-2xl mx-auto text-center">
                <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                    Stay Updated
                </h2>
                <p class="text-lg text-gray-600 mb-8">
                    Subscribe to our newsletter to receive the latest insights and updates directly in your inbox.
                </p>
                <form class="flex flex-col md:flex-row gap-4">
                    <input 
                        type="email" 
                        placeholder="Enter your email" 
                        class="flex-1 px-6 py-4 rounded-lg border border-gray-300 focus:outline-none focus:border-primary"
                    />
                    <button 
                        type="submit" 
                        class="bg-primary text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-800 transition"
                    >
                        Subscribe
                    </button>
                </form>
            </div>
        </div>
    </section>
  `
})
