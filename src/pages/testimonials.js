export default function TestimonialsPage() {
    return `
        <div class="testimonials-page">

            <!-- Hero -->
            <section class="testi-hero">
                <div class="testi-hero-bg"></div>
                <div class="container" style="position:relative;z-index:2;">
                    <div class="testi-hero-content">
                        <span class="section-badge" style="background:rgba(245,158,11,0.15);color:#F59E0B;border:1px solid rgba(245,158,11,0.3);">Real Stories</span>
                        <h1>What Our <span style="color:#F59E0B;">Patients</span> Say</h1>
                        <p>Hundreds of patients have trusted Dr. Mukesh Kumar for their orthopaedic care. Here are some of their stories.</p>
                    </div>
                </div>
                <!-- Decorative quote marks -->
                <div class="testi-hero-deco">
                    <svg width="200" height="160" viewBox="0 0 24 24" fill="currentColor" style="color:rgba(255,255,255,0.04);">
                        <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/>
                        <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>
                    </svg>
                </div>
            </section>

            <!-- Rating Summary Bar -->
            <section class="testi-rating-bar">
                <div class="container">
                    <div class="testi-rating-grid">
                        <div class="testi-rating-main">
                            <strong>4.9</strong>
                            <div class="testi-stars">
                                ${[1, 2, 3, 4, 5].map(() => `<svg width="20" height="20" viewBox="0 0 24 24" fill="#F59E0B" stroke="#F59E0B" stroke-width="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`).join('')}
                            </div>
                            <span>Average Rating</span>
                        </div>
                        <div class="testi-rating-divider"></div>
                        <div class="testi-rating-stat">
                            <strong>500+</strong>
                            <span>Happy Patients</span>
                        </div>
                        <div class="testi-rating-divider"></div>
                        <div class="testi-rating-stat">
                            <strong>98%</strong>
                            <span>Satisfaction Rate</span>
                        </div>
                        <div class="testi-rating-divider"></div>
                        <div class="testi-rating-stat">
                            <strong>10+</strong>
                            <span>Years of Trust</span>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Testimonials Grid -->
            <section class="section" style="background:#f8faff;">
                <div class="container">
                    <div class="section-header text-center">
                        <span class="section-badge">Patient Stories</span>
                        <h2>Voices of Recovery</h2>
                        <p>Real experiences from real patients who found relief and healing</p>
                    </div>
                    <div class="testi-grid">
                        ${generateTestimonials()}
                    </div>
                </div>
            </section>

            <!-- CTA -->
            <section class="cta-section">
                <div class="cta-orb cta-orb-1"></div>
                <div class="cta-orb cta-orb-2"></div>
                <div class="cta-orb cta-orb-3"></div>
                <div class="container">
                    <div class="cta-content">
                        <h2>Ready to Begin Your Recovery?</h2>
                        <p>Join hundreds of patients who have trusted Dr. Mukesh Kumar for their orthopaedic care</p>
                        <div class="cta-actions">
                            <a href="/contact" data-link class="cta-btn-primary">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                                Book Appointment
                            </a>
                            <div class="emergency-contact-cta">
                                <div class="emergency-icon-wrap">
                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.18 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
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

        </div>
    `;
}

function generateTestimonials() {
    const testimonials = [
        {
            name: "Rajesh Sharma",
            treatment: "Knee Replacement",
            location: "Ambala",
            text: "Dr. Mukesh Kumar is a godsend. My knee replacement surgery was successful, and I'm back on my feet in weeks! The care and attention I received was exceptional.",
            initials: "RS",
            color: "#1E3A8A",
            featured: true
        },
        {
            name: "Priya Verma",
            treatment: "Spine Surgery",
            location: "Kurukshetra",
            text: "After years of back pain, Dr. Kumar's expert spine surgery gave me my life back. His expertise and caring approach made all the difference.",
            initials: "PV",
            color: "#059669"
        },
        {
            name: "Amit Singh",
            treatment: "Trauma Care",
            location: "Panchkula",
            text: "I had a severe fracture from an accident. Dr. Kumar's quick response and skilled treatment ensured perfect healing. Highly recommended!",
            initials: "AS",
            color: "#dc2626"
        },
        {
            name: "Sunita Devi",
            treatment: "Hip Replacement",
            location: "Ambala City",
            text: "The hip replacement surgery was smooth and recovery was faster than expected. Dr. Kumar explained everything clearly and was very supportive throughout.",
            initials: "SD",
            color: "#7c3aed",
            featured: true
        },
        {
            name: "Vikram Patel",
            treatment: "Sports Injury / ACL",
            location: "Chandigarh",
            text: "As an athlete, I needed the best care for my ACL injury. Dr. Kumar's expertise got me back to sports in record time. Excellent surgeon!",
            initials: "VP",
            color: "#D97706"
        },
        {
            name: "Meena Gupta",
            treatment: "Pediatric Care",
            location: "Yamunanagar",
            text: "My son's clubfoot was treated with such care and expertise. Dr. Kumar's gentle approach with children is remarkable. We are forever grateful!",
            initials: "MG",
            color: "#0891b2"
        }
    ];

    return testimonials.map(t => `
        <div class="testi-card ${t.featured ? 'testi-card--featured' : ''}">
            <!-- Quote icon -->
            <div class="testi-quote-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/>
                    <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>
                </svg>
            </div>

            <!-- Stars -->
            <div class="testi-stars-row">
                ${[1, 2, 3, 4, 5].map(() => `<svg width="15" height="15" viewBox="0 0 24 24" fill="#F59E0B" stroke="#F59E0B" stroke-width="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`).join('')}
            </div>

            <!-- Text -->
            <p class="testi-text">"${t.text}"</p>

            <!-- Author -->
            <div class="testi-author">
                <div class="testi-avatar" style="background:${t.color};">
                    ${t.initials}
                </div>
                <div class="testi-author-info">
                    <strong>${t.name}</strong>
                    <span>${t.treatment}</span>
                    <div class="testi-location">
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                        ${t.location}
                    </div>
                </div>
                <div class="testi-verified">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                    Verified
                </div>
            </div>
        </div>
    `).join('');
}
