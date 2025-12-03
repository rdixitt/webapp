import { html } from 'hono/html'

interface LayoutProps {
  title: string
  children: any
}

export const Layout = ({ title, children }: LayoutProps) => html`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title} - PRLabs</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        primary: '#1e40af',
                        secondary: '#7c3aed',
                        accent: '#f59e0b'
                    }
                }
            }
        }
    </script>
    <style>
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        .animate-fade-in-up {
            animation: fadeInUp 0.8s ease-out forwards;
        }
        .animate-delay-1 { animation-delay: 0.1s; }
        .animate-delay-2 { animation-delay: 0.2s; }
        .animate-delay-3 { animation-delay: 0.3s; }
        .animate-delay-4 { animation-delay: 0.4s; }
        .animate-delay-5 { animation-delay: 0.5s; }
        .animate-delay-6 { animation-delay: 0.6s; }
        
        .gradient-text {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }
        
        .card-hover {
            transition: all 0.3s ease;
        }
        .card-hover:hover {
            transform: translateY(-10px);
            box-shadow: 0 20px 40px rgba(0,0,0,0.15);
        }
        
        .mobile-menu {
            max-height: 0;
            overflow: hidden;
            transition: max-height 0.3s ease-out;
        }
        .mobile-menu.active {
            max-height: 500px;
        }
    </style>
</head>
<body class="bg-gray-50">
    <!-- Header -->
    <header class="bg-white shadow-md fixed w-full top-0 z-50">
        <nav class="container mx-auto px-6 py-4">
            <div class="flex justify-between items-center">
                <!-- Logo -->
                <a href="/" class="text-3xl font-bold gradient-text">
                    PRLabs
                </a>
                
                <!-- Desktop Menu -->
                <div class="hidden md:flex space-x-8">
                    <a href="/" class="text-gray-700 hover:text-primary transition">Home</a>
                    <a href="/about" class="text-gray-700 hover:text-primary transition">About Us</a>
                    <div class="relative group">
                        <button class="text-gray-700 hover:text-primary transition flex items-center">
                            Services <i class="fas fa-chevron-down ml-1 text-xs"></i>
                        </button>
                        <div class="absolute left-0 mt-2 w-80 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                            <a href="/services/digital-marketing" class="block px-6 py-3 hover:bg-gray-50 transition">
                                <i class="fas fa-chart-line text-primary mr-2"></i>Digital Marketing & Growth
                            </a>
                            <a href="/services/web-development" class="block px-6 py-3 hover:bg-gray-50 transition">
                                <i class="fas fa-code text-primary mr-2"></i>Web Development & Tech Solutions
                            </a>
                            <a href="/services/data-ai-automation" class="block px-6 py-3 hover:bg-gray-50 transition">
                                <i class="fas fa-robot text-primary mr-2"></i>Data, AI & Automation Solutions
                            </a>
                            <a href="/services/pr-branding" class="block px-6 py-3 hover:bg-gray-50 transition">
                                <i class="fas fa-bullhorn text-primary mr-2"></i>PR, Branding & Communications
                            </a>
                            <a href="/services/event-management" class="block px-6 py-3 hover:bg-gray-50 transition">
                                <i class="fas fa-calendar-alt text-primary mr-2"></i>Event Management
                            </a>
                            <a href="/services/election-management" class="block px-6 py-3 hover:bg-gray-50 transition">
                                <i class="fas fa-vote-yea text-primary mr-2"></i>Election Management
                            </a>
                        </div>
                    </div>
                    <a href="/insights" class="text-gray-700 hover:text-primary transition">Insights</a>
                    <a href="/contact" class="text-gray-700 hover:text-primary transition">Contact</a>
                    <a href="/career" class="text-gray-700 hover:text-primary transition">Career</a>
                </div>
                
                <!-- Mobile Menu Button -->
                <button class="md:hidden text-gray-700" onclick="toggleMobileMenu()">
                    <i class="fas fa-bars text-2xl"></i>
                </button>
            </div>
            
            <!-- Mobile Menu -->
            <div id="mobile-menu" class="mobile-menu md:hidden">
                <div class="pt-4 pb-2">
                    <a href="/" class="block py-2 text-gray-700 hover:text-primary transition">Home</a>
                    <a href="/about" class="block py-2 text-gray-700 hover:text-primary transition">About Us</a>
                    <div class="py-2">
                        <p class="font-semibold text-gray-800 mb-2">Services</p>
                        <a href="/services/digital-marketing" class="block py-2 pl-4 text-gray-600 hover:text-primary transition">Digital Marketing & Growth</a>
                        <a href="/services/web-development" class="block py-2 pl-4 text-gray-600 hover:text-primary transition">Web Development & Tech</a>
                        <a href="/services/data-ai-automation" class="block py-2 pl-4 text-gray-600 hover:text-primary transition">Data, AI & Automation</a>
                        <a href="/services/pr-branding" class="block py-2 pl-4 text-gray-600 hover:text-primary transition">PR & Branding</a>
                        <a href="/services/event-management" class="block py-2 pl-4 text-gray-600 hover:text-primary transition">Event Management</a>
                        <a href="/services/election-management" class="block py-2 pl-4 text-gray-600 hover:text-primary transition">Election Management</a>
                    </div>
                    <a href="/insights" class="block py-2 text-gray-700 hover:text-primary transition">Insights</a>
                    <a href="/contact" class="block py-2 text-gray-700 hover:text-primary transition">Contact</a>
                    <a href="/career" class="block py-2 text-gray-700 hover:text-primary transition">Career</a>
                </div>
            </div>
        </nav>
    </header>
    
    <!-- Main Content -->
    <main class="pt-20">
        ${children}
    </main>
    
    <!-- Footer -->
    <footer class="bg-gray-900 text-white py-12 mt-20">
        <div class="container mx-auto px-6">
            <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <h3 class="text-2xl font-bold gradient-text mb-4">PRLabs</h3>
                    <p class="text-gray-400">Pioneering your digital transformation journey with innovative solutions.</p>
                </div>
                <div>
                    <h4 class="text-lg font-semibold mb-4">Quick Links</h4>
                    <ul class="space-y-2">
                        <li><a href="/about" class="text-gray-400 hover:text-white transition">About Us</a></li>
                        <li><a href="/insights" class="text-gray-400 hover:text-white transition">Insights</a></li>
                        <li><a href="/contact" class="text-gray-400 hover:text-white transition">Contact</a></li>
                        <li><a href="/career" class="text-gray-400 hover:text-white transition">Career</a></li>
                    </ul>
                </div>
                <div>
                    <h4 class="text-lg font-semibold mb-4">Services</h4>
                    <ul class="space-y-2">
                        <li><a href="/services/digital-marketing" class="text-gray-400 hover:text-white transition">Digital Marketing</a></li>
                        <li><a href="/services/web-development" class="text-gray-400 hover:text-white transition">Web Development</a></li>
                        <li><a href="/services/data-ai-automation" class="text-gray-400 hover:text-white transition">AI & Automation</a></li>
                        <li><a href="/services/pr-branding" class="text-gray-400 hover:text-white transition">PR & Branding</a></li>
                    </ul>
                </div>
                <div>
                    <h4 class="text-lg font-semibold mb-4">Connect With Us</h4>
                    <div class="flex space-x-4">
                        <a href="#" class="text-gray-400 hover:text-white transition text-xl"><i class="fab fa-linkedin"></i></a>
                        <a href="#" class="text-gray-400 hover:text-white transition text-xl"><i class="fab fa-twitter"></i></a>
                        <a href="#" class="text-gray-400 hover:text-white transition text-xl"><i class="fab fa-facebook"></i></a>
                        <a href="#" class="text-gray-400 hover:text-white transition text-xl"><i class="fab fa-instagram"></i></a>
                    </div>
                    <div class="mt-4 text-gray-400">
                        <p><i class="fas fa-envelope mr-2"></i>info@prlabs.in</p>
                        <p class="mt-2"><i class="fas fa-phone mr-2"></i>+91 123 456 7890</p>
                    </div>
                </div>
            </div>
            <div class="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
                <p>&copy; 2024 PRLabs. All rights reserved.</p>
            </div>
        </div>
    </footer>
    
    <script>
        function toggleMobileMenu() {
            const menu = document.getElementById('mobile-menu');
            menu.classList.toggle('active');
        }
    </script>
</body>
</html>
`
