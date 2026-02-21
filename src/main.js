import Router from './router.js';
import HomePage from './pages/home.js';
import AboutPage from './pages/about.js';
import DoctorPage from './pages/doctor.js';
import ServicesPage from './pages/services.js';
import AchievementsPage from './pages/achievements.js';
import GalleryPage from './pages/gallery.js';
import TestimonialsPage from './pages/testimonials.js';
import ContactPage from './pages/contact.js';
import * as lucide from 'lucide';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Initialize Lucide
window.lucide = lucide;

// Initialize Router
const router = new Router();

// Register routes
router.register('/', HomePage);
router.register('/about', AboutPage);
router.register('/doctor', DoctorPage);
router.register('/services', ServicesPage);
router.register('/achievements', AchievementsPage);
router.register('/gallery', GalleryPage);
router.register('/testimonials', TestimonialsPage);
router.register('/contact', ContactPage);
router.register('/404', () => '<div class="container"><h1>404 - Page Not Found</h1></div>');

// Initialize animations
window.initPageAnimations = function () {
    // Fade in animations
    gsap.from('.page-header', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power3.out'
    });

    // Stagger animations for cards
    gsap.from('.service-card-home, .testimonial-card-page, .achievement-card, .presentation-card', {
        scrollTrigger: {
            trigger: '.service-card-home, .testimonial-card-page, .achievement-card, .presentation-card',
            start: 'top 85%'
        },
        opacity: 0,
        y: 40,
        stagger: 0.1,
        duration: 0.6,
        ease: 'power2.out'
    });
};

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', () => {
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');

    mobileToggle?.addEventListener('click', () => {
        navMenu?.classList.toggle('active');
        mobileToggle?.classList.toggle('active');
    });

    // Close mobile menu on link click
    document.addEventListener('click', (e) => {
        if (e.target.matches('[data-link]')) {
            navMenu?.classList.remove('active');
            mobileToggle?.classList.remove('active');
        }
    });

    // Active nav link
    document.addEventListener('click', (e) => {
        if (e.target.matches('[data-link]')) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
            });
            e.target.classList.add('active');
        }
    });

    // Form submission
    document.addEventListener('submit', (e) => {
        if (e.target.id === 'appointment-form') {
            e.preventDefault();
            alert('Thank you for your appointment request! We will contact you shortly to confirm your appointment.');
            e.target.reset();
        }
    });

    // Initialize router
    router.init();

    // Initialize icons
    lucide.createIcons();
});
