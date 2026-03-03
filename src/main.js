import Router from './router.js';
import HomePage from './pages/home.js';
import AboutPage from './pages/about.js';
import DoctorPage from './pages/doctor.js';
import ServicesPage from './pages/services.js';
import AchievementsPage from './pages/achievements.js';
import GalleryPage from './pages/gallery.js';
import TestimonialsPage from './pages/testimonials.js';
import ContactPage from './pages/contact.js';
import { createIcons, icons } from 'lucide';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Initialize Lucide
window.lucide = { createIcons, icons };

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
    // 1. Kill all existing ScrollTriggers to prevent memory leaks and duplication
    ScrollTrigger.getAll().forEach(t => t.kill());

    // 2. Clear GSAP-set properties on previously animated elements
    const animTargets = '.service-card-home, .testimonial-card-page, .achievement-card, .presentation-card, .page-header';
    gsap.set(animTargets, { clearProps: "all" });

    // Header fade-in (One-time on page load/navigation)
    gsap.from('.page-header', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power3.out'
    });

    // Individual card animations as they enter viewport
    document.querySelectorAll('.service-card-home, .testimonial-card-page, .achievement-card, .presentation-card').forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 88%', // Trigger when card hits 88% from top of viewport
                toggleActions: 'play none none none' // Only play once
            },
            opacity: 0,
            y: 40,
            duration: 0.6,
            delay: (index % 3) * 0.1, // Small stagger effect if multiple cards in a row
            ease: 'power2.out'
        });
    });

    // Force ScrollTrigger to recalculate positions
    ScrollTrigger.refresh();
};

// Announcement Banner Initialization
window.initAnnouncementBanner = function () {
    const slides = document.querySelectorAll('.announcement-slide');
    const dots = document.querySelectorAll('.announcement-dot');
    const closeBtn = document.getElementById('announcement-close');
    const banner = document.getElementById('announcement-banner');

    if (!slides.length) return;

    let current = 0;
    let transitioning = false;
    let timer = null;

    function showSlide(index) {
        slides.forEach((slide) => slide.classList.remove('active', 'exit'));
        dots.forEach((dot) => dot.classList.remove('active'));
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        current = index;
    }

    function goToSlide(index) {
        if (transitioning || index === current) return;
        transitioning = true;

        const prev = current;
        slides[prev].classList.remove('active');
        slides[prev].classList.add('exit');
        dots[prev].classList.remove('active');

        setTimeout(() => {
            slides[prev].classList.remove('exit');
            current = index;
            slides[current].classList.add('active');
            dots[current].classList.add('active');
            transitioning = false;
        }, 600);
    }

    function next() {
        const nextIndex = (current + 1) % slides.length;
        goToSlide(nextIndex);
    }

    function startAutoplay() {
        stopAutoplay();
        timer = setInterval(next, 4500);
    }

    function stopAutoplay() {
        if (timer) {
            clearInterval(timer);
            timer = null;
        }
    }

    // Init state
    showSlide(0);
    startAutoplay();

    // Dot navigation
    dots.forEach((dot, i) => {
        dot.onclick = () => {
            stopAutoplay();
            if (i !== current) goToSlide(i);
            startAutoplay();
        };
    });

    // Close functionality
    if (closeBtn && banner) {
        closeBtn.onclick = () => {
            stopAutoplay();
            banner.style.maxHeight = banner.offsetHeight + 'px';
            banner.style.transition = 'max-height 0.4s ease, opacity 0.4s ease, padding 0.4s ease';
            requestAnimationFrame(() => {
                banner.style.maxHeight = '0';
                banner.style.opacity = '0';
                banner.style.padding = '0';
                banner.style.borderBottom = 'none';
            });
            setTimeout(() => banner.classList.add('hidden'), 400);
        };
    }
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

    // Active nav link handling
    document.addEventListener('click', (e) => {
        if (e.target.matches('[data-link]')) {
            document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
            e.target.classList.add('active');
        }
    });

    // Form submission (Appointment)
    document.addEventListener('submit', async (e) => {
        if (e.target.id === 'appointment-form') {
            e.preventDefault();
            const form = e.target;
            const submitBtn = form.querySelector('.form-submit-btn');
            const successState = document.getElementById('form-success-state');

            submitBtn.classList.add('is-loading');

            const formData = new FormData(form);
            const object = Object.fromEntries(formData);
            const json = JSON.stringify(object);

            try {
                const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                    body: json
                });

                if (response.status === 200) {
                    gsap.to(form, {
                        opacity: 0,
                        y: -20,
                        duration: 0.5,
                        onComplete: () => {
                            form.style.display = 'none';
                            successState.style.display = 'flex';
                            const tl = gsap.timeline();
                            tl.to('.success-circle', { scale: 1, duration: 0.5, ease: "back.out(1.7)" })
                                .to('.success-checkmark', { opacity: 1, scale: 1, duration: 0.3 }, "-=0.2")
                                .to('#form-success-state h2', { opacity: 1, y: 0, duration: 0.4 }, "-=0.1")
                                .to('#form-success-state p', { opacity: 1, y: 0, duration: 0.4 }, "-=0.2")
                                .to('#form-success-state .btn-secondary', { opacity: 1, y: 0, duration: 0.4 }, "-=0.2");
                        }
                    });
                } else {
                    alert("Something went wrong. Please try again later.");
                    submitBtn.classList.remove('is-loading');
                }
            } catch (error) {
                alert("Submission failed. Check your connection.");
                submitBtn.classList.remove('is-loading');
            }
        }
    });

    // Initialize router and systems
    router.init();
    createIcons({ icons });
    window.initAnnouncementBanner();

    // Inject Lightbox Modal HTML if it doesn't exist
    if (!document.getElementById('lightbox-modal')) {
        const lightboxHtml = `
            <div id="lightbox-modal" class="lightbox-modal">
                <button class="lightbox-close">&times;</button>
                <button class="lightbox-btn lightbox-prev">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"/></svg>
                </button>
                <div class="lightbox-content">
                    <div class="lightbox-img-container">
                        <img src="" alt="" class="lightbox-main-img">
                    </div>
                    <div class="lightbox-caption">
                        <h4 id="lightbox-title"></h4>
                        <p id="lightbox-desc"></p>
                    </div>
                </div>
                <button class="lightbox-btn lightbox-next">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
                </button>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', lightboxHtml);
        initLightboxEvents();
    }
});

function initLightboxEvents() {
    const modal = document.getElementById('lightbox-modal');
    const mainImg = modal.querySelector('.lightbox-main-img');
    const closeBtn = modal.querySelector('.lightbox-close');
    const prevBtn = modal.querySelector('.lightbox-prev');
    const nextBtn = modal.querySelector('.lightbox-next');
    const titleEl = document.getElementById('lightbox-title');
    const descEl = document.getElementById('lightbox-desc');

    let currentSet = [];
    let currentIndex = 0;

    window.openLightbox = function (index, set) {
        currentSet = set;
        currentIndex = index;
        updateLightbox();
        modal.classList.add('active');
        document.body.classList.add('lightbox-open');
    };

    function updateLightbox() {
        const item = currentSet[currentIndex];
        // Fade out image briefly for transition
        gsap.to(mainImg, {
            opacity: 0, scale: 0.95, duration: 0.2, onComplete: () => {
                mainImg.src = item.img;
                titleEl.textContent = item.title || '';
                descEl.textContent = item.desc || '';
                gsap.to(mainImg, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.2)" });
            }
        });

        // Hide arrows if only one image
        prevBtn.style.display = currentSet.length > 1 ? 'flex' : 'none';
        nextBtn.style.display = currentSet.length > 1 ? 'flex' : 'none';
    }

    function close() {
        modal.classList.remove('active');
        document.body.classList.remove('lightbox-open');
    }

    function next() {
        currentIndex = (currentIndex + 1) % currentSet.length;
        updateLightbox();
    }

    function prev() {
        currentIndex = (currentIndex - 1 + currentSet.length) % currentSet.length;
        updateLightbox();
    }

    closeBtn.onclick = close;
    nextBtn.onclick = (e) => { e.stopPropagation(); next(); };
    prevBtn.onclick = (e) => { e.stopPropagation(); prev(); };
    modal.onclick = (e) => { if (e.target === modal) close(); };

    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('active')) return;
        if (e.key === 'Escape') close();
        if (e.key === 'ArrowRight') next();
        if (e.key === 'ArrowLeft') prev();
    });
}

window.initLightbox = function () {
    // 1. Handle Gallery/Achievements Grid
    const xrayWraps = document.querySelectorAll('.xray-img-wrap, .ach-gallery-item, .ot-img-wrap, .ach-medal-frame, .promo-card-gallery');

    // Group images by their closest section to create sets
    const sections = new Map();

    xrayWraps.forEach(wrap => {
        const section = wrap.closest('section') || document.body;
        if (!sections.has(section)) sections.set(section, []);

        const img = wrap.querySelector('img');
        if (!img) return;

        const set = sections.get(section);
        const item = {
            img: img.src,
            title: img.alt || wrap.parentElement.querySelector('h3, h4')?.textContent || '',
            desc: wrap.parentElement.querySelector('p')?.textContent || ''
        };

        const index = set.length;
        set.push(item);

        wrap.style.cursor = 'zoom-in';
        wrap.onclick = (e) => {
            e.preventDefault();
            window.openLightbox(index, set);
        };
    });

    // 2. Infinite Marquee for Home Posters
    initOutreachMarquee();
};

function initOutreachMarquee() {
    const track = document.getElementById('outreach-track');
    if (!track) return;

    // Duplicate content once for seamless loop
    const items = [...track.children];
    items.forEach(item => {
        const clone = item.cloneNode(true);
        // Important: Re-initialize lightbox for clones
        const cloneWrap = clone.querySelector('.xray-img-wrap');
        if (cloneWrap) {
            const img = cloneWrap.querySelector('img');
            cloneWrap.onclick = (e) => {
                // Clones should trigger lightbox based on original set
                // For simplicity, we just trigger the first one or find the original index
                // But better to just re-match all after duplication
            };
        }
        track.appendChild(clone);
    });

    const totalWidth = track.scrollWidth / 2;

    // Kill existing marquee timeline if any (on route change)
    if (window.marqueeTl) window.marqueeTl.kill();

    window.marqueeTl = gsap.to(track, {
        x: -totalWidth,
        duration: 50, // Slightly slower for better readability
        ease: 'none',
        repeat: -1
    });

    // Pause on hover
    track.onmouseenter = () => window.marqueeTl.pause();
    track.onmouseleave = () => window.marqueeTl.play();

    // Fade-in entry for gallery posters
    gsap.from('.promo-card-gallery', {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.promotions-grid-page',
            start: 'top 85%'
        }
    });
}

