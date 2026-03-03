// // Simple client-side router
// class Router {
//     constructor() {
//         this.routes = {};
//         this.currentPage = null;

//         window.addEventListener('popstate', () => {
//             this.loadRoute(window.location.pathname);
//         });

//         document.addEventListener('click', (e) => {
//             if (e.target.matches('[data-link]')) {
//                 e.preventDefault();
//                 this.navigateTo(e.target.getAttribute('href'));
//             }
//         });
//     }

//     register(path, handler) {
//         this.routes[path] = handler;
//     }

//     navigateTo(path) {
//         history.pushState(null, null, path);
//         this.loadRoute(path);
//     }

// Simple client-side router
class Router {
    constructor() {
        this.routes = {};
        this.currentPage = null;

        window.addEventListener('popstate', () => {
            this.loadRoute(window.location.pathname);
        });

        document.addEventListener('click', (e) => {
            const link = e.target.closest('[data-link]');
            if (link) {
                e.preventDefault();
                this.navigateTo(link.getAttribute('href'));
            }
        });
    }

    register(path, handler) {
        this.routes[path] = handler;
    }

    navigateTo(path) {
        history.pushState(null, null, path);
        this.loadRoute(path);
    }

    async loadRoute(path) {
        // Scroll to top immediately before loading content
        window.scrollTo(0, 0);

        const handler = this.routes[path] || this.routes['/404'];
        if (handler) {
            const content = await handler();
            document.getElementById('page-content').innerHTML = content;
            this.currentPage = path;

            // Scroll again after content is injected to ensure it sticks
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

            // Show announcement banner only on home page
            const banner = document.getElementById('announcement-banner');
            if (banner) {
                if (path === '/' || path === '') {
                    banner.classList.remove('hidden');
                    banner.style.display = '';
                } else {
                    banner.style.display = 'none';
                }
            }

            // Reinitialize icons after page load
            if (window.lucide) {
                window.lucide.createIcons({ icons: window.lucide.icons });
            }

            // Trigger animations
            if (window.initPageAnimations) {
                window.initPageAnimations();
            }

            // ✅ Re-initialize announcement banner on every home page load
            if (path === '/' || path === '') {
                if (window.initAnnouncementBanner) {
                    window.initAnnouncementBanner();
                }
            }

            // ✅ Re-initialize lightbox on every page load
            if (window.initLightbox) {
                window.initLightbox();
            }
        }
    }

    init() {
        this.loadRoute(window.location.pathname || '/');
    }
}

export default Router;