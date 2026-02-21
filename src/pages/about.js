export default function AboutPage() {
    return `
        <div class="about-page">

            <!-- Hero Header -->
            <section class="about-hero">
                <div class="about-hero-bg"></div>
                
                <!-- Decorative Elements -->
                <div class="about-hero-dots"></div>
                <div class="about-hero-ring about-hero-ring--1"></div>
                <div class="about-hero-ring about-hero-ring--2"></div>
                
                <div class="about-float-icons">
                    <div class="about-float-icon about-float-icon--1"><i data-lucide="activity"></i></div>
                    <div class="about-float-icon about-float-icon--2"><i data-lucide="heart"></i></div>
                    <div class="about-float-icon about-float-icon--3"><i data-lucide="plus-square"></i></div>
                </div>

                <div class="container" style="position:relative;z-index:2;">
                    <div class="about-hero-flex">
                        <div class="about-hero-content">
                            <span class="section-badge" style="background:rgba(245,158,11,0.15);color:#F59E0B;border:1px solid rgba(245,158,11,0.3);">Est. 2016 · Ambala City</span>
                            <h1>About <span class="about-hero-highlight">Dr. Bhagat</span><br>Orthopaedic Hospital</h1>
                            <p>A centre of excellence in orthopaedic care, built on trust, precision, and compassion — serving the people of Ambala and beyond.</p>
                        </div>
                        
                        <div class="about-hero-visual">
                            <div class="hero-visual-badge">
                                <div class="badge-icon">
                                    <i data-lucide="shield-check"></i>
                                </div>
                                <div class="badge-text">
                                    <strong>Certified Excellence</strong>
                                    <span>Trust & Precision</span>
                                </div>
                            </div>
                            <div class="hero-decorative-cross">
                                <svg width="200" height="200" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="0.5" style="opacity:0.1;color:#F59E0B;">
                                    <path d="M12 2v20M2 12h20"/>
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            </section>




            <!-- Stats Bar -->
            <section class="about-stats-bar">
                <div class="container">
                    <div class="about-stats-grid">
                        <div class="about-stat-item">
                            <strong>1000+</strong>
                            <span>Successful Surgeries</span>
                        </div>
                        <div class="about-stat-divider"></div>
                        <div class="about-stat-item">
                            <strong>10+</strong>
                            <span>Years of Experience</span>
                        </div>
                        <div class="about-stat-divider"></div>
                        <div class="about-stat-item">
                            <strong>24/7</strong>
                            <span>Emergency Care</span>
                        </div>
                        <div class="about-stat-divider"></div>
                        <div class="about-stat-item">
                            <strong>Gold</strong>
                            <span>Medalist — KOACON 2014</span>
                        </div>
                    </div>
                </div>
            </section>

            <!-- About Content -->
            <section class="section">
                <div class="container">
                    <div class="about-main-grid">
                        <!-- Text Side -->
                        <div class="about-text-side">
                            <span class="section-badge">Who We Are</span>
                            <h2>Welcome to Bhagat Orthopaedic Hospital</h2>
                            <p class="about-lead">Bhagat Orthopaedic Hospital, located in the heart of Ambala City, is a premier orthopaedic care center dedicated to providing world-class treatment for all bone and joint conditions.</p>
                            <p>Under the expert leadership of <strong>Dr. Mukesh Kumar</strong>, a Gold Medalist and highly qualified orthopaedic surgeon, we offer comprehensive care ranging from joint replacements to complex spine surgeries.</p>
                            <p>Our hospital is equipped with state-of-the-art facilities and modern operation theatres, ensuring that our patients receive the best possible care using the latest medical technologies and techniques.</p>

                            <div class="about-highlights">
                                <div class="about-highlight-item">
                                    <div class="about-highlight-icon">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                                    </div>
                                    <span>State-of-the-art operation theatres</span>
                                </div>
                                <div class="about-highlight-item">
                                    <div class="about-highlight-icon">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                                    </div>
                                    <span>Advanced diagnostic imaging & labs</span>
                                </div>
                                <div class="about-highlight-item">
                                    <div class="about-highlight-icon">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                                    </div>
                                    <span>Dedicated physiotherapy & rehabilitation</span>
                                </div>
                                <div class="about-highlight-item">
                                    <div class="about-highlight-icon">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                                    </div>
                                    <span>24/7 emergency orthopaedic care</span>
                                </div>
                            </div>

                            <a href="/contact" data-link class="btn-primary" style="display:inline-flex;align-items:center;gap:8px;margin-top:10px;">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                                Book Appointment
                            </a>
                        </div>

                        <!-- Image Side -->
                        <div class="about-image-side">
                            <div class="about-img-wrapper">
                                <img src="/assets/HOSPITAL BUILDING.jpg" alt="Bhagat Orthopaedic Hospital Building">
                                <div class="about-img-badge">
                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>
                                    <div>
                                        <strong>Gold Medalist</strong>
                                        <span>KOACON 2014</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Mission & Vision -->
            <section class="section about-mv-section">
                <div class="container">
                    <div class="section-header text-center">
                        <span class="section-badge">Our Purpose</span>
                        <h2>Mission & Vision</h2>
                    </div>
                    <div class="about-mv-grid">
                        <div class="about-mv-card about-mv-card--mission">
                            <div class="about-mv-icon">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
                            </div>
                            <h3>Our Mission</h3>
                            <p>To provide exceptional orthopaedic care with compassion, utilizing advanced medical technology and evidence-based practices to improve the quality of life for our patients and their families.</p>
                            <div class="about-mv-accent"></div>
                        </div>
                        <div class="about-mv-card about-mv-card--vision">
                            <div class="about-mv-icon">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                            </div>
                            <h3>Our Vision</h3>
                            <p>To be the leading orthopaedic care center in North India, recognized for clinical excellence, patient-centered care, and innovative treatment approaches that set new standards in healthcare.</p>
                            <div class="about-mv-accent"></div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Core Values -->
            <section class="section" style="background: #f8faff;">
                <div class="container">
                    <div class="section-header text-center">
                        <span class="section-badge">What Drives Us</span>
                        <h2>Our Core Values</h2>
                        <p>The principles that guide every decision and interaction at our hospital</p>
                    </div>
                    <div class="values-grid">
                        <div class="value-card">
                            <div class="value-icon-wrap">
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                            </div>
                            <h3>Patient-Centered Care</h3>
                            <p>Every decision we make prioritizes patient wellbeing, comfort, and long-term health outcomes above all else.</p>
                        </div>
                        <div class="value-card">
                            <div class="value-icon-wrap">
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>
                            </div>
                            <h3>Excellence</h3>
                            <p>Committed to the highest standards of medical care, surgical precision, and consistently outstanding patient outcomes.</p>
                        </div>
                        <div class="value-card">
                            <div class="value-icon-wrap">
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>
                            </div>
                            <h3>Integrity</h3>
                            <p>Honest, transparent communication and ethical medical practices form the foundation of every patient relationship.</p>
                        </div>
                        <div class="value-card">
                            <div class="value-icon-wrap">
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                            </div>
                            <h3>Innovation</h3>
                            <p>Continuously adopting the latest surgical techniques and medical advancements to deliver cutting-edge care.</p>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    `;
}
