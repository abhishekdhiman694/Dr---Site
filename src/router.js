// Simple client-side router
class Router {
    constructor() {
        this.routes = {};
        this.currentPage = null;

        window.addEventListener('popstate', () => {
            this.loadRoute(window.location.pathname);
        });

        document.addEventListener('click', (e) => {
            if (e.target.matches('[data-link]')) {
                e.preventDefault();
                this.navigateTo(e.target.getAttribute('href'));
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

            // Reinitialize icons after page load
            if (window.lucide) {
                window.lucide.createIcons();
            }

            // Trigger animations
            if (window.initPageAnimations) {
                window.initPageAnimations();
            }
        }
    }

    init() {
        this.loadRoute(window.location.pathname || '/');
    }
}

export default Router;
