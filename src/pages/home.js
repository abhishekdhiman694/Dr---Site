export default function HomePage() {
    return `
        <!-- Hero Section with Text & Building -->
        <section class="hero-split">
            <div class="hero-bg-accent"></div>
            
            <div class="hero-dots"></div>

            <div class="hero-left">
                <div class="hero-visual-wrapper">
                    <div class="building-image-frame-full">
                        <img src="/assets/BUILDING.png" alt="Bhagat Orthopaedic Hospital">
                    </div>
                </div>
            </div>

            <div class="hero-right">
                <div class="hero-text">
                    <span class="hero-badge-vibrant">
                         <i data-lucide="sparkles"></i>
                         Excellence in Orthopaedic Care
                    </span>
                    <div class="hero-title-img-wrap">
                        <img src="/assets/home2.png" alt="Bhagat Orthopaedic Hospital" class="hero-title-img">
                    </div>
                    <p class="hero-subtitle">Leading Orthopaedic Care in Ambala under the expert guidance of <strong><span style="white-space:nowrap">Dr. Mukesh Kumar</span></strong> - Gold Medalist &amp; Joint Replacement Specialist</p>
                    
                    <div class="hero-stats-premium">
                        <div class="hero-stat-box">
                            <div class="hero-stat-icon gold">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/><path d="M9.5 14.5A5.05 5.05 0 0 1 7 10.743"/><path d="M14.5 14.5A5.05 5.05 0 0 0 17 10.743"/></svg>
                            </div>
                            <div class="hero-stat-info">
                                <strong>Gold Medalist</strong>
                                <span>KOACON 2014</span>
                            </div>
                        </div>
                        <div class="hero-stat-box">
                            <div class="hero-stat-icon blue">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                            </div>
                            <div class="hero-stat-info">
                                <strong>10+ Years</strong>
                                <span>Experience</span>
                            </div>
                        </div>
                        <div class="hero-stat-box">
                            <div class="hero-stat-icon green">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
                            </div>
                            <div class="hero-stat-info">
                                <strong>1000+</strong>
                                <span>Surgeries</span>
                            </div>
                        </div>
                    </div>

                    <div class="hero-actions">
                        <a href="/contact" data-link class="cta-btn-primary">
                            <i data-lucide="calendar"></i> Book Appointment
                        </a>
                        <a href="/doctor" data-link class="btn-secondary btn-large">
                            <i data-lucide="user"></i> Meet Dr. Kumar
                        </a>
                    </div>
                </div>
            </div>
        </section>

        <!-- Quick Services -->
        <section class="services-preview section">
            <div class="container">
                <div class="section-header text-center">
                    <span class="section-badge">Our Expertise</span>
                    <h2>Comprehensive Orthopaedic Services</h2>
                    <p>Advanced treatments with state-of-the-art technology</p>
                </div>
                <div class="services-grid-home">
                    <div class="service-card-home">
                        <div class="service-icon-large">
                            <!-- Knee/Joint icon -->
                            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                                <circle cx="12" cy="12" r="4"/>
                                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
                            </svg>
                        </div>
                        <h3>Joint Replacement</h3>
                        <p>Expert knee and hip replacement surgeries with advanced techniques and minimal recovery time.</p>
                        <a href="/services" data-link class="link-arrow">Learn More <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
                    </div>
                    <div class="service-card-home">
                        <div class="service-icon-large">
                            <!-- Spine icon -->
                            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M12 2v20M8 5h8M8 9h8M8 13h8M8 17h8M6 5c0 1.1.9 2 2 2M16 5c0 1.1-.9 2-2 2M6 9c0 1.1.9 2 2 2M16 9c0 1.1-.9 2-2 2M6 13c0 1.1.9 2 2 2M16 13c0 1.1-.9 2-2 2"/>
                            </svg>
                        </div>
                        <h3>Spine Surgery</h3>
                        <p>Specialized treatment for spinal disorders, disc problems, and complex back injuries.</p>
                        <a href="/services" data-link class="link-arrow">Learn More <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
                    </div>
                    <div class="service-card-home">
                        <div class="service-icon-large">
                            <!-- Ambulance/Emergency icon -->
                            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M10 10H6a2 2 0 0 0-2 2v7h16v-7a2 2 0 0 0-2-2h-4"/>
                                <path d="M14 10V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v4"/>
                                <circle cx="7" cy="19" r="2"/><circle cx="17" cy="19" r="2"/>
                                <path d="M10 7h4M12 5v4"/>
                            </svg>
                        </div>
                        <h3>Trauma Care</h3>
                        <p>24/7 emergency orthopaedic care for fractures, dislocations, and sports injuries.</p>
                        <a href="/services" data-link class="link-arrow">Learn More <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
                    </div>
                    <div class="service-card-home">
                        <div class="service-icon-large">
                            <!-- Child/Pediatric icon -->
                            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                                <circle cx="12" cy="5" r="2"/>
                                <path d="M12 7v7M9 10l3 2 3-2M9 21v-5a3 3 0 0 1 6 0v5"/>
                            </svg>
                        </div>
                        <h3>Pediatric Orthopaedics</h3>
                        <p>Specialized care for children's bone and joint conditions with gentle, effective treatments.</p>
                        <a href="/services" data-link class="link-arrow">Learn More <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
                    </div>
                </div>
            </div>
        </section>

        <!-- Why Choose Us -->
        <section class="why-choose section">
            <div class="container">
                <div class="why-grid-premium">

                    <!-- LEFT: Doctor Photo -->
                    <div class="why-photo-col">
                        <div class="why-photo-wrap">
                            <div class="why-photo-ring"></div>
                            <div class="why-photo-frame">
                                <img src="/assets/doctor2.jpg" alt="Dr. Mukesh Kumar">
                            </div>
                            <!-- Floating gold medal badge -->
                            <div class="why-float-badge why-float-badge--gold">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></polyline></svg>
                                Gold Medalist · KOACON 2014
                            </div>
                            <!-- Floating stat pill -->
                            <div class="why-float-badge why-float-badge--stat">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                                1000+ Surgeries
                            </div>
                        </div>
                    </div>

                    <!-- RIGHT: Content -->
                    <div class="why-content-col">
                        <span class="section-badge">Why Choose Us</span>
                        <h2>Award-Winning<br>Orthopaedic Excellence</h2>
                        <p class="why-intro">Dr. Mukesh Kumar brings fellowship-trained expertise, cutting-edge techniques, and compassionate care to every patient.</p>

                        <div class="why-cards">
                            <div class="why-card why-card--gold">
                                <div class="why-card-icon">
                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></polyline></svg>
                                </div>
                                <div>
                                    <strong>Gold Medalist Surgeon</strong>
                                    <p>Awarded Gold Medal at KOACON 2014 for outstanding research</p>
                                </div>
                            </div>
                            <div class="why-card why-card--blue">
                                <div class="why-card-icon">
                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                                </div>
                                <div>
                                    <strong>Advanced Fellowships</strong>
                                    <p>Spine Surgery &amp; Joint Replacement from premier institutes</p>
                                </div>
                            </div>
                            <div class="why-card why-card--green">
                                <div class="why-card-icon">
                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>
                                </div>
                                <div>
                                    <strong>State-of-the-Art Facility</strong>
                                    <p>Modern OT with the latest orthopaedic equipment</p>
                                </div>
                            </div>
                            <div class="why-card why-card--purple">
                                <div class="why-card-icon">
                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                                </div>
                                <div>
                                    <strong>Comprehensive Care</strong>
                                    <p>Diagnosis to rehabilitation — complete care under one roof</p>
                                </div>
                            </div>
                        </div>

                        <a href="/achievements" data-link class="btn-primary" style="display:inline-flex;align-items:center;gap:8px;margin-top:8px;">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></polyline></svg>
                            View All Achievements
                        </a>
                    </div>

                </div>
            </div>
        </section>

        <!-- Patient Outreach & Special Schemes -->
        <section class="outreach-section section">
            <div class="container">
                <div class="section-header text-center">
                    <span class="section-badge section-badge--gold">Institutional Schemes</span>
                    <h2>Patient Outreach & <br><span class="text-accent">Special Schemes</span></h2>
                    <p>Committed to making quality orthopaedic care accessible through government collaborations and community awareness.</p>
                </div>

                <div class="outreach-marquee-wrap">
                    <div class="outreach-track" id="outreach-track">
                        <!-- Ayushman Bharat Highlight -->
                        <div class="outreach-item outreach-item--highlight">
                            <div class="xray-img-wrap">
                                <img src="/assets/fwdadvertismentposters/AYUSHMAN.png" alt="Ayushman Bharat - Free Treatment Under PM-JAY">
                                <div class="outreach-overlay">
                                    <div class="outreach-badge">Govt. Scheme</div>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Other Posters -->
                        <div class="outreach-item">
                            <div class="xray-img-wrap">
                                <img src="/assets/fwdadvertismentposters/WhatsApp Image 2024-01-04 at 20.03.06.jpeg" alt="Knee Replacement Information">
                            </div>
                        </div>
                        <div class="outreach-item">
                            <div class="xray-img-wrap">
                                <img src="/assets/fwdadvertismentposters/WhatsApp Image 2024-01-04 at 20.03.06 (1).jpeg" alt="Orthopaedic Consultation">
                            </div>
                        </div>
                        <div class="outreach-item">
                            <div class="xray-img-wrap">
                                <img src="/assets/fwdadvertismentposters/WhatsApp Image 2024-01-04 at 20.03.06 (2).jpeg" alt="Joint Care Flyer">
                            </div>
                        </div>
                        <div class="outreach-item">
                            <div class="xray-img-wrap">
                                <img src="/assets/fwdadvertismentposters/WhatsApp Image 2024-01-04 at 20.07.05.jpeg" alt="Advanced Spine Care">
                            </div>
                        </div>
                        <div class="outreach-item">
                            <div class="xray-img-wrap">
                                <img src="/assets/fwdadvertismentposters/WhatsApp Image 2024-01-04 at 20.07.05 (1).jpeg" alt="Surgical Excellence">
                            </div>
                        </div>
                        <div class="outreach-item">
                            <div class="xray-img-wrap">
                                <img src="/assets/fwdadvertismentposters/WhatsApp Image 2024-01-04 at 20.07.05 (2).jpeg" alt="Patient Care Poster">
                            </div>
                        </div>
                         <div class="outreach-item">
                            <div class="xray-img-wrap">
                                <img src="/assets/fwdadvertismentposters/WhatsApp Image 2024-01-04 at 20.07.05 (3).jpeg" alt="Modern Medical Facility">
                            </div>
                        </div>
                        <div class="outreach-item">
                            <div class="xray-img-wrap">
                                <img src="/assets/fwdadvertismentposters/WhatsApp Image 2024-01-04 at 20.07.06 (1).jpeg" alt="Orthopaedic Awareness">
                            </div>
                        </div>
                        <div class="outreach-item">
                            <div class="xray-img-wrap">
                                <img src="/assets/fwdadvertismentposters/WhatsApp Image 2024-01-04 at 20.07.06 (2).jpeg" alt="Hospital Services">
                            </div>
                        </div>
                        <div class="outreach-item">
                            <div class="xray-img-wrap">
                                <img src="/assets/fwdadvertismentposters/WhatsApp Image 2024-01-04 at 20.07.06 (6).jpeg" alt="Medical Expertise Flyer">
                            </div>
                        </div>
                        <div class="outreach-item">
                            <div class="xray-img-wrap">
                                <img src="/assets/fwdadvertismentposters/WhatsApp Image 2024-01-04 at 20.07.07 (4).jpeg" alt="Patient Health Poster">
                            </div>
                        </div>
                        <div class="outreach-item">
                            <div class="xray-img-wrap">
                                <img src="/assets/fwdadvertismentposters/WhatsApp Image 2024-01-04 at 20.07.07 (7).jpeg" alt="Treatment Awareness">
                            </div>
                        </div>
                        <div class="outreach-item">
                            <div class="xray-img-wrap">
                                <img src="/assets/fwdadvertismentposters/WhatsApp Image 2024-01-04 at 20.07.07 (8).jpeg" alt="Dr. Mukesh Kumar Clinic flyer">
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- CTA Section -->
        <section class="cta-section">
            <div class="cta-orb cta-orb-1"></div>
            <div class="cta-orb cta-orb-2"></div>
            <div class="cta-orb cta-orb-3"></div>
            <div class="container">
                <div class="cta-content">
                    <div class="cta-badge">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                        Trusted by 1000+ Patients
                    </div>
                    <h2>Ready to Get Started?</h2>
                    <p>Book your appointment today and experience world-class orthopaedic care under the guidance of a Gold Medalist specialist</p>
                    <div class="cta-stats">
                        <div class="cta-stat">
                            <strong>10+</strong>
                            <span>Years Experience</span>
                        </div>
                        <div class="cta-stat-divider"></div>
                        <div class="cta-stat">
                            <strong>1000+</strong>
                            <span>Surgeries Done</span>
                        </div>
                        <div class="cta-stat-divider"></div>
                        <div class="cta-stat">
                            <strong>24/7</strong>
                            <span>Emergency Care</span>
                        </div>
                    </div>
                    <div class="cta-actions">
                        <a href="/contact" data-link class="cta-btn-primary">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                            Book Appointment
                        </a>
                        <div class="emergency-contact-cta">
                            <div class="emergency-icon-wrap">
                                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 6.29 6.29l1.64-1.64a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                            </div>
                            <div class="emergency-text">
                                <span>Emergency Contact</span>
                                <strong>7494914293, 0171-2987297</strong>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `;
}
