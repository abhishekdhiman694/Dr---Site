export default function ServicesPage() {
    return `
        <div class="services-page">

            <!-- Hero Header -->
            <section class="services-hero">
                <div class="services-hero-bg"></div>
                
                <!-- Decorative Elements -->
                <div class="services-hero-dots"></div>
                <div class="services-hero-ring services-hero-ring--1"></div>
                <div class="services-hero-ring services-hero-ring--2"></div>
                
                <div class="services-float-icons">
                    <div class="services-float-icon services-float-icon--1"><i data-lucide="bone"></i></div>
                    <div class="services-float-icon services-float-icon--2"><i data-lucide="stethoscope"></i></div>
                    <div class="services-float-icon services-float-icon--3"><i data-lucide="activity"></i></div>
                </div>

                <div class="container" style="position:relative;z-index:2;">
                    <div class="services-hero-flex">
                        <div class="services-hero-content">
                            <span class="section-badge" style="background:rgba(245,158,11,0.15);color:#F59E0B;border:1px solid rgba(245,158,11,0.3);">Expert Orthopaedic Care</span>
                            <h1>Our <span style="color:#F59E0B;">Services</span></h1>
                            <p>Comprehensive orthopaedic treatment with advanced surgical techniques, delivered with precision and compassion by Dr. Mukesh Kumar.</p>
                        </div>
                        
                        <div class="services-hero-visual">
                            <div class="hero-visual-badge hero-visual-badge--services">
                                <div class="badge-icon badge-icon--green">
                                    <i data-lucide="award"></i>
                                </div>
                                <div class="badge-text">
                                    <strong>Specialized Care</strong>
                                    <span>Advanced Orthopaedics</span>
                                </div>
                            </div>
                            <div class="hero-decorative-cross hero-decorative-cross--services">
                                <svg width="220" height="220" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="0.4" style="opacity:0.08;color:#2563EB;">
                                    <path d="M12 2v20M2 12h20"/>
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Services Grid -->
            <section class="section">
                <div class="container">
                    <div class="section-header text-center">
                        <span class="section-badge">What We Treat</span>
                        <h2>Specialised Treatment Areas</h2>
                        <p>From complex joint replacements to pediatric care — all under one roof</p>
                    </div>
                    <div class="svc-grid">

                        <!-- Joint Replacement -->
                        <div class="svc-card">
                            <div class="svc-card-top">
                                <div class="svc-icon-wrap svc-icon--blue">
                                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M18.5 2.5a2.5 2.5 0 0 1 0 3.5L5 19.5a2.5 2.5 0 0 1-3.5-3.5L15 2.5a2.5 2.5 0 0 1 3.5 0z"/>
                                        <path d="M21.5 21.5a2.5 2.5 0 0 1-3.5 0L2.5 6a2.5 2.5 0 0 1 3.5-3.5L21.5 18a2.5 2.5 0 0 1 0 3.5z"/>
                                    </svg>
                                </div>
                                <span class="svc-tag">Fellowship Trained</span>
                            </div>
                            <h3>Joint Replacement Surgery</h3>
                            <p>Expert knee and hip replacement surgeries using the latest technologies and minimally invasive techniques. Fellowship trained from SSMM, Kochi.</p>
                            <ul class="svc-features">
                                <li><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Primary Total Knee Replacement (TKR)</li>
                                <li><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Primary Total Hip Replacement (THR)</li>
                                <li><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Revision Joint Replacement</li>
                                <li><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Computer-Assisted Navigation Surgery</li>
                                <li><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Minimally Invasive Techniques</li>
                            </ul>
                            <div style="display:flex; flex-direction:column; gap:10px;">
                                <a href="/contact" data-link class="svc-cta">Book Consultation <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg></a>
                                <a href="#revision-arthroplasty" class="svc-cta" style="color: #2563EB; font-weight: 500;">Learn About Revisions <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg></a>
                            </div>
                        </div>

                        <!-- Spine Surgery -->
                        <div class="svc-card">
                            <div class="svc-card-top">
                                <div class="svc-icon-wrap svc-icon--gold">
                                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                                        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                                    </svg>
                                </div>
                                <span class="svc-tag">Fellowship Trained</span>
                            </div>
                            <h3>Spine Surgery</h3>
                            <p>Specialized treatment for spinal disorders with fellowship training from Amrita Institute of Medical Sciences. Advanced techniques for complex spine conditions.</p>
                            <ul class="svc-features">
                                <li><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Spinal Deformity Correction</li>
                                <li><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Disc Prolapse Treatment</li>
                                <li><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Minimally Invasive Spine Surgery</li>
                                <li><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Percutaneous Pedicle Screw Insertion</li>
                                <li><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Spinal Tumor Surgery</li>
                                <li><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Osteoporotic Spine Fracture Management</li>
                            </ul>
                            <a href="/contact" data-link class="svc-cta">Book Consultation <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg></a>
                        </div>

                        <!-- Trauma Care -->
                        <div class="svc-card svc-card--emergency">
                            <div class="svc-card-top">
                                <div class="svc-icon-wrap svc-icon--red">
                                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.18 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                                    </svg>
                                </div>
                                <span class="svc-tag svc-tag--emergency">24/7 Emergency</span>
                            </div>
                            <h3>Trauma & Emergency Care</h3>
                            <p>24/7 emergency orthopaedic care with ATLS and ITLS certification. Comprehensive trauma management for all types of fractures and injuries.</p>
                            <ul class="svc-features">
                                <li><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Fracture Fixation (All Types)</li>
                                <li><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Pertrochanteric Fracture Treatment</li>
                                <li><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Multiple Ligament Injuries</li>
                                <li><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Sports Injury Management</li>
                                <li><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Emergency Trauma Surgery</li>
                            </ul>
                            <a href="/contact" data-link class="svc-cta">Book Consultation <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg></a>
                        </div>

                        <!-- Pediatric -->
                        <div class="svc-card">
                            <div class="svc-card-top">
                                <div class="svc-icon-wrap svc-icon--green">
                                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                                    </svg>
                                </div>
                                <span class="svc-tag">Gentle Care</span>
                            </div>
                            <h3>Pediatric Orthopaedics</h3>
                            <p>Specialized care for children's bone and joint conditions with gentle, effective treatments tailored for young patients.</p>
                            <ul class="svc-features">
                                <li><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Congenital Deformity Correction</li>
                                <li><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Clubfoot Treatment (Ponseti Method)</li>
                                <li><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Pediatric Fracture Management</li>
                                <li><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Growth Plate Injuries</li>
                                <li><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Developmental Hip Dysplasia</li>
                            </ul>
                            <a href="#growth-modulation" class="svc-cta">Learn About Growth Modulation <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg></a>
                        </div>

                        <!-- Sports Medicine -->
                        <div class="svc-card">
                            <div class="svc-card-top">
                                <div class="svc-icon-wrap svc-icon--blue">
                                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                                        <circle cx="12" cy="12" r="10"/>
                                        <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"/>
                                    </svg>
                                </div>
                                <span class="svc-tag">Arthroscopic</span>
                            </div>
                            <h3>Sports Medicine</h3>
                            <p>Treatment of sports-related injuries with advanced arthroscopic techniques for faster recovery and return to activity.</p>
                            <ul class="svc-features">
                                <li><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Knee Arthroscopy</li>
                                <li><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Shoulder Arthroscopy</li>
                                <li><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> ACL Reconstruction</li>
                                <li><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Meniscus Repair</li>
                                <li><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Ligament Reconstruction</li>
                            </ul>
                            <a href="/contact" data-link class="svc-cta">Book Consultation <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg></a>
                        </div>

                        <!-- Deformity Correction -->
                        <div class="svc-card">
                            <div class="svc-card-top">
                                <div class="svc-icon-wrap svc-icon--gold">
                                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                                        <circle cx="12" cy="12" r="3"/>
                                        <path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14"/>
                                        <path d="M15.54 8.46a5 5 0 0 1 0 7.07M8.46 8.46a5 5 0 0 0 0 7.07"/>
                                    </svg>
                                </div>
                                <span class="svc-tag">Ilizarov Technique</span>
                            </div>
                            <h3>Deformity Correction</h3>
                            <p>Advanced techniques for bone and joint deformity correction using Ilizarov and other specialized methods for lasting results.</p>
                            <ul class="svc-features">
                                <li><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Ilizarov Technique</li>
                                <li><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Limb Lengthening</li>
                                <li><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Angular Deformity Correction</li>
                                <li><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Non-Union Treatment</li>
                            </ul>
                            <a href="/contact" data-link class="svc-cta">Book Consultation <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg></a>
                        </div>

                    </div>
                </div>
            </section>

            <!-- Why Choose Us Strip -->
            <section class="svc-why-strip">
                <div class="container">
                    <div class="svc-why-grid">
                        <div class="svc-why-item">
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>
                            <div>
                                <strong>Gold Medalist Surgeon</strong>
                                <span>KOACON 2014 Award Winner</span>
                            </div>
                        </div>
                        <div class="svc-why-item">
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.18 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                            <div>
                                <strong>24/7 Emergency</strong>
                                <span>Always available for urgent care</span>
                            </div>
                        </div>
                        <div class="svc-why-item">
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>
                            <div>
                                <strong>1000+ Surgeries</strong>
                                <span>Proven track record of success</span>
                            </div>
                        </div>
                        <div class="svc-why-item">
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>
                            <div>
                                <strong>Modern Facilities</strong>
                                <span>State-of-the-art operation theatres</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Patient Education Hub -->
            <section class="section knowledge-hub">
                <div class="knowledge-hub-bg"></div>
                <div class="container">
                    <div class="section-header text-center">
                        <span class="section-badge">Patient Education Hub</span>
                        <h2>Insights & Medical Excellence</h2>
                        <p>In-depth knowledge about advanced orthopaedic procedures and what to expect during your recovery</p>
                    </div>

                    <div class="knowledge-grid">
                        
                        <!-- Knee Replacement -->
                        <div class="knowledge-item">
                            <div class="knowledge-visual">
                                <div class="knowledge-type-badge">Advanced Arthroplasty</div>
                                <div class="knowledge-icon-large">
                                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
                                    </svg>
                                </div>
                                <h3>Total Knee Replacement</h3>
                            </div>
                            <div class="knowledge-info">
                                <div class="knowledge-summary">
                                    Think of knee replacement surgery as a high-tech "resurfacing" project for a worn-out joint. It replaces the damaged surfaces that cause pain with durable artificial components.
                                </div>
                                <div class="knowledge-details-grid">
                                    <div class="details-group">
                                        <h4><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg> How It Works</h4>
                                        <ul class="details-list">
                                            <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <span><strong>Preparation:</strong> Removal of damaged cartilage and a small amount of underlying bone.</span></li>
                                            <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <span><strong>Metal Implants:</strong> Replaced with components that recreate the surface of the joint.</span></li>
                                            <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <span><strong>The Spacer:</strong> Plastic insert acts as new cartilage for smooth gliding.</span></li>
                                        </ul>
                                    </div>
                                    <div class="details-group">
                                        <h4><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg> Common Reasons</h4>
                                        <ul class="details-list">
                                            <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <span><strong>Osteoarthritis:</strong> Age-related wear and tear.</span></li>
                                            <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <span><strong>Rheumatoid Arthritis:</strong> Chronic autoimmune inflammation.</span></li>
                                            <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <span><strong>Post-traumatic:</strong> Resulting from severe injury or fracture.</span></li>
                                        </ul>
                                    </div>
                                </div>
                                <div class="knowledge-footer">
                                    <span class="knowledge-note"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg> One of the most successful procedures in modern medicine.</span>
                                </div>
                            </div>
                        </div>

                        <!-- Hip Replacement -->
                        <div class="knowledge-item">
                            <div class="knowledge-visual">
                                <div class="knowledge-type-badge">Total Arthroplasty</div>
                                <div class="knowledge-icon-large">
                                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                                    </svg>
                                </div>
                                <h3>Total Hip Replacement</h3>
                            </div>
                            <div class="knowledge-info">
                                <div class="knowledge-summary">
                                    A high-tech "refurbishment" where a surgeon removes damaged bone and cartilage of your hip joint and replaces them with durable, man-made parts.
                                </div>
                                <div class="knowledge-details-grid">
                                    <div class="details-group">
                                        <h4><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 2v6h-6"></path><path d="M3 12a9 9 0 0 1 15-6.7L21 8"></path><path d="M3 22v-6h6"></path><path d="M21 12a9 9 0 0 1-15 6.7L3 16"></path></svg> The Swap</h4>
                                        <ul class="details-list">
                                            <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <span><strong>The Socket:</strong> Lined with a metal shell and ceramic liner for smooth movement.</span></li>
                                            <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <span><strong>The Ball:</strong> Top of thigh bone replaced with a metal/ceramic ball on a stem.</span></li>
                                            <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <span><strong>Materials:</strong> Titanium, Cobalt-chromium, and high-performance plastics.</span></li>
                                        </ul>
                                    </div>
                                    <div class="details-group">
                                        <h4><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg> Recovery</h4>
                                        <ul class="details-list">
                                            <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <span><strong>Same Day:</strong> Many patients take their first steps the same day.</span></li>
                                            <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <span><strong>Physical Therapy:</strong> Crucial for strengthening surrounding muscles.</span></li>
                                            <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <span><strong>New Normal:</strong> Return to walking, swimming, and hiking within weeks.</span></li>
                                        </ul>
                                    </div>
                                </div>
                                <div class="knowledge-footer">
                                    <span class="knowledge-note"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg> Modern implants are built to last often 20+ years.</span>
                                </div>
                            </div>
                        </div>

                        <!-- Ligament Balancing -->
                        <div class="knowledge-item">
                            <div class="knowledge-visual">
                                <div class="knowledge-type-badge">Surgical Precision</div>
                                <div class="knowledge-icon-large">
                                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle>
                                    </svg>
                                </div>
                                <h3>Ligament Balancing</h3>
                            </div>
                            <div class="knowledge-info">
                                <div class="knowledge-summary">
                                    Ligament balancing is the "fine-tuning" phase of a total knee replacement. It ensures the soft tissues hold the joint together with perfect tension.
                                </div>
                                <div class="knowledge-details-grid">
                                    <div class="details-group">
                                        <h4><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg> Why It Matters</h4>
                                        <ul class="details-list">
                                            <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <span><strong>Stability:</strong> Prevents the knee from "giving out" or feeling wobbly.</span></li>
                                            <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <span><strong>Longevity:</strong> Evenly distributes weight across the implant.</span></li>
                                            <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <span><strong>Range of Motion:</strong> Ensures you can fully straighten and bend.</span></li>
                                        </ul>
                                    </div>
                                    <div class="details-group">
                                        <h4><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg> Balancing Gaps</h4>
                                        <ul class="details-list">
                                            <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <span><strong>Extension Gap:</strong> Balanced while the leg is straight.</span></li>
                                            <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <span><strong>Flexion Gap:</strong> Balanced while the knee is bent at 90°.</span></li>
                                            <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <span><strong>Robotic Assistance:</strong> Measuring tension within a millimeter.</span></li>
                                        </ul>
                                    </div>
                                </div>
                                <div class="knowledge-footer">
                                    <span class="knowledge-note"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg> Balancing corrects lifelong "bow-leg" or "knock-knee" patterns.</span>
                                </div>
                            </div>
                        </div>

                        <!-- Growth Modulation -->
                        <div id="growth-modulation" class="knowledge-item">
                            <div class="knowledge-visual">
                                <div class="knowledge-type-badge">Pediatric Innovation</div>
                                <div class="knowledge-icon-large">
                                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline>
                                    </svg>
                                </div>
                                <h3>Growth Modulation in Deformity Correction</h3>
                            </div>
                            <div class="knowledge-info">
                                <div class="knowledge-summary">
                                    In pediatric orthopedics, growth modulation is a clever, "work smarter, not harder" approach to correcting limb deformities by taking advantage of the child's natural growth.
                                </div>
                                
                                <div class="knowledge-medical-text">
                                    <h4>How It Works: The "Hinged" Principle</h4>
                                    <p>Most long bones (like the femur or tibia) grow from specialized areas near the ends called <strong>epiphyseal plates (growth plates)</strong>. By temporarily slowing down growth on one side of a bone, we allow the other side to "catch up," naturally straightening the limb over time.</p>
                                    <p><strong>Tension Band Plating:</strong> This is the most common method. A small "eight-plate" acts like a hinge. The side with the plate stops lengthening, while the unimpeded side continues to grow, much like steering a car by braking one set of wheels.</p>
                                </div>

                                <div class="comparison-table-wrapper">
                                    <table class="medical-comparison-table">
                                        <thead>
                                            <tr>
                                                <th>Feature</th>
                                                <th>Growth Modulation</th>
                                                <th>Traditional Osteotomy</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td><strong>Invasiveness</strong></td>
                                                <td>Minimally invasive (tiny incisions)</td>
                                                <td>Major surgery (cutting the bone)</td>
                                            </tr>
                                            <tr>
                                                <td><strong>Recovery</strong></td>
                                                <td>Rapid; usually walking same day</td>
                                                <td>Weeks/months; often requires casts</td>
                                            </tr>
                                            <tr>
                                                <td><strong>Hardware</strong></td>
                                                <td>Small plates/screws</td>
                                                <td>Large plates, rods, or frames</td>
                                            </tr>
                                            <tr>
                                                <td><strong>Timing</strong></td>
                                                <td>Must be done before plates close</td>
                                                <td>Can be done at any age</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>

                                <div class="knowledge-details-grid">
                                    <div class="details-group">
                                        <h4><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg> When is it used?</h4>
                                        <ul class="details-list">
                                            <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <span><strong>Angular Deformities:</strong> "Knock-knees", "bow-legs", or ankle tilts.</span></li>
                                            <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <span><strong>Length Discrepancy:</strong> Tethering the longer leg to let the shorter catch up.</span></li>
                                        </ul>
                                    </div>
                                    <div class="details-group">
                                        <h4><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> The "Goldilocks" Timing</h4>
                                        <p class="text-sm">Timing is everything. Regular X-rays help us monitor progress and pull the "brakes" at exactly the right moment to avoid under or over-correction.</p>
                                    </div>
                                </div>

                                <div class="knowledge-footer">
                                    <span class="knowledge-note"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg> This technique is dependent on the growth plates being open (before skeletal maturity).</span>
                                </div>
                            </div>
                        </div>

                        <!-- Revision Arthroplasty -->
                        <div id="revision-arthroplasty" class="knowledge-item">
                            <div class="knowledge-visual">
                                <div class="knowledge-type-badge">Complex Redo Surgery</div>
                                <div class="knowledge-icon-large">
                                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M21 2v6h-6"></path><path d="M3 12a9 9 0 0 1 15-6.7L21 8"></path><path d="M3 22v-6h6"></path><path d="M21 12a9 9 0 0 1-15 6.7L3 16"></path>
                                    </svg>
                                </div>
                                <h3>Revision Arthroplasty</h3>
                            </div>
                            <div class="knowledge-info">
                                <div class="knowledge-summary">
                                    Revision arthroplasty is essentially a "redo" of a previous joint replacement. It is a surgery where a surgeon removes a failing artificial joint (prosthesis) and replaces it with a new one.
                                </div>
                                
                                <div class="knowledge-medical-text">
                                    <h4>Why is it needed?</h4>
                                    <p>While primary joint replacements are highly successful, they can eventually wear out, loosen, or become infected. A revision is usually triggered by a specific failure of the previous implant:</p>
                                </div>

                                <div class="knowledge-details-grid" style="margin-bottom: 30px;">
                                    <div class="details-group">
                                        <h4><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg> Failure Triggers</h4>
                                        <ul class="details-list">
                                            <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <span><strong>Aseptic Loosening:</strong> Most common reason; weakening bond between implant and bone.</span></li>
                                            <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <span><strong>Infection:</strong> Bacteria settling on metal/plastic surfaces requiring removal rituals.</span></li>
                                            <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <span><strong>Instability:</strong> Weakened ligaments or misalignment causing dislocations.</span></li>
                                            <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <span><strong>Periprosthetic Fracture:</strong> Bone break around the existing implant, often from falls.</span></li>
                                        </ul>
                                    </div>
                                    <div class="details-group">
                                        <h4><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg> The Procedure</h4>
                                        <p class="text-sm">Surgeons use <strong>Specialized Implants</strong> with longer stems for better stability in thinner or damaged bone. They may also use <strong>Bone Grafts</strong> or <strong>Augments</strong> (metal wedges) to fill gaps where bone loss has occurred.</p>
                                    </div>
                                </div>

                                <div class="knowledge-medical-text">
                                    <h4>How it differs from Primary Surgery</h4>
                                </div>

                                <div class="comparison-table-wrapper">
                                    <table class="medical-comparison-table">
                                        <thead>
                                            <tr>
                                                <th>Feature</th>
                                                <th>Primary Arthroplasty</th>
                                                <th>Revision Arthroplasty</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td><strong>Surgical Goal</strong></td>
                                                <td>Replace worn-out cartilage.</td>
                                                <td>Remove old metal, fix bone loss, and install new parts.</td>
                                            </tr>
                                            <tr>
                                                <td><strong>Bone Quality</strong></td>
                                                <td>Generally strong and intact.</td>
                                                <td>Often weakened, scarred, or missing (requires grafts).</td>
                                            </tr>
                                            <tr>
                                                <td><strong>Hardware</strong></td>
                                                <td>Standard, "off-the-shelf" parts.</td>
                                                <td>Specialized, longer stems or custom 3D-printed parts.</td>
                                            </tr>
                                            <tr>
                                                <td><strong>Complexity</strong></td>
                                                <td>1–2 hours; predictable.</td>
                                                <td>3–5+ hours; technically demanding.</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>

                                <div class="knowledge-details-grid">
                                    <div class="details-group">
                                        <h4><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg> Recovery: "A Marathon"</h4>
                                        <ul class="details-list">
                                            <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <span><strong>Initial Phase:</strong> More weight-bearing restrictions while grafts heal.</span></li>
                                            <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <span><strong>Long-term:</strong> 12–24 months to reach maximum improvement in strength.</span></li>
                                        </ul>
                                    </div>
                                    <div class="details-group">
                                        <h4><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg> Reality Check</h4>
                                        <p class="text-sm">While excellent for restoring mobility, a "new" revision joint rarely feels exactly as "perfect" as a successful primary joint did in its prime.</p>
                                    </div>
                                </div>

                                <div class="knowledge-footer">
                                    <span class="knowledge-note"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg> Specialized implants and techniques are required for these complex redo procedures.</span>
                                </div>
                            </div>
                        </div>

                        <!-- Advanced Pain Management -->
                        <div id="advanced-pain-management" class="knowledge-item">
                            <div class="knowledge-visual">
                                <div class="knowledge-type-badge">Interventional Care</div>
                                <div class="knowledge-icon-large">
                                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
                                    </svg>
                                </div>
                                <h3>Advanced Pain Management</h3>
                            </div>
                            <div class="knowledge-info">
                                <div class="knowledge-summary">
                                    Advanced Pain Management (Interventional Pain Management) is a specialized branch of medicine that moves beyond simple "pills and rest." It focuses on identifying the exact biological source of pain and using minimally invasive procedures to "shut it off" at the source.
                                </div>
                                
                                <div class="knowledge-medical-text">
                                    <h4>The Core Philosophy: "Targeting the Generator"</h4>
                                    <p>We don't just treat the feeling; we look for the <strong>pain generator</strong>—the specific nerve, joint, or disc causing the trouble.</p>
                                    <ul class="details-list" style="margin-top: 15px;">
                                        <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <span><strong>Precision:</strong> Real-time imaging (X-ray/Ultrasound) to guide interventions.</span></li>
                                        <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <span><strong>Non-Opioid Focused:</strong> Reducing or eliminating the need for addictive painkillers.</span></li>
                                    </ul>
                                </div>

                                <div class="knowledge-details-grid" style="margin-top: 30px;">
                                    <div class="details-group">
                                        <h4><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg> High-Tech Interventions</h4>
                                        <ul class="details-list">
                                            <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <span><strong>Neuromodulation:</strong> Spinal Cord Stimulation (SCS) — a "pacemaker" for pain.</span></li>
                                            <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <span><strong>Radiofrequency Ablation:</strong> Using heat to disable pain-signaling nerves.</span></li>
                                            <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <span><strong>Regenerative Medicine:</strong> PRP and Stem Cell therapy to trigger natural healing.</span></li>
                                            <li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <span><strong>Targeted Injections:</strong> Guided Epidurals and Facet Joint injections.</span></li>
                                        </ul>
                                    </div>
                                    <div class="details-group">
                                        <h4><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg> Who is it for?</h4>
                                        <p class="text-sm">Ideal for patients with chronic back/neck pain (especially post-surgery), neuropathy, CRPS, or severe arthritis where standard treatments have failed.</p>
                                    </div>
                                </div>

                                <div class="knowledge-footer">
                                    <span class="knowledge-note"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg> Advanced pain management is multimodal, combining procedures with specialized rehab.</span>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            <!-- Knee Replacement FAQ -->
            <section class="section faq-section">
                <div class="container">
                    <div class="section-header text-center">
                        <span class="section-badge">Patient Resources</span>
                        <h2>Knee Replacement FAQ</h2>
                        <p>Common questions and expert answers about your surgical journey</p>
                    </div>

                    <div class="faq-container">
                        <div class="faq-accordion">
                            
                            <!-- Q1 -->
                            <details class="faq-item">
                                <summary>When to go for Knee Replacement Surgery?</summary>
                                <div class="faq-content">
                                    <p>The most important symptoms are when you have pain in your knee due to cartilage damage which is not relieving with other modes of treatment and you have to take pain killers every day. This is the right time to think for surgery rather than continuing with pain killers for a longer duration.</p>
                                </div>
                            </details>

                            <!-- Q2 -->
                            <details class="faq-item">
                                <summary>Can I delay the surgery?</summary>
                                <div class="faq-content">
                                    <p>Yes, you can try Non-Operative Treatment to postpone the surgery such as:</p>
                                    <ul>
                                        <li>Analgesics (SOS) and Anti-Inflammatory medications.</li>
                                        <li>Weight loss to reduce the load on the knee.</li>
                                        <li>Aggressive quadriceps strengthening exercises.</li>
                                        <li>Steroid or Hyaluronic Acid injections.</li>
                                    </ul>
                                </div>
                            </details>

                            <!-- Q3 -->
                            <details class="faq-item">
                                <summary>Is there any problem if I wait too long for the Knee Replacement?</summary>
                                <div class="faq-content">
                                    <p>Postponing for a long duration may affect your Gait (Walking Pattern), Spine, and overall quality of life. Unnecessary delay may lead to a more complex surgery with sometimes costlier and less favorable outcomes.</p>
                                </div>
                            </details>

                            <!-- Q4 -->
                            <details class="faq-item">
                                <summary>What to do if you plan for surgery?</summary>
                                <div class="faq-content">
                                    <p>First, consult with your Orthopaedic Surgeon for a thorough investigation. Once decided, start quadriceps strengthening exercises and aim for weight reduction before the procedure.</p>
                                </div>
                            </details>

                            <!-- Q5 -->
                            <details class="faq-item">
                                <summary>What do you mean by knee replacement and how much time does it take?</summary>
                                <div class="faq-content">
                                    <p>It involves balancing knee ligaments and correcting alignment by removing damaged cartilage/osteophytes and replacing them with new metal and plastic components. The procedure for one knee typically takes approx. 1 hour.</p>
                                </div>
                            </details>

                            <!-- Q6 -->
                            <details class="faq-item">
                                <summary>What material is used in the artificial knee joint?</summary>
                                <div class="faq-content">
                                    <p>High-grade materials are used for durability:</p>
                                    <ul>
                                        <li><strong>Metals:</strong> Cobalt-chrome, Oxynium, Titanium, or Gold-plated alloys.</li>
                                        <li><strong>Plastic:</strong> Highly cross-linked polymer for smooth movement.</li>
                                    </ul>
                                </div>
                            </details>

                            <!-- Q7 -->
                            <details class="faq-item">
                                <summary>How long is the hospital stay?</summary>
                                <div class="faq-content">
                                    <p>Average hospital stay is 3-4 days for one knee. You'll typically be admitted either a day prior or on the day of surgery, and stay for at least 2 days post-op.</p>
                                </div>
                            </details>

                            <!-- Q8 -->
                            <details class="faq-item">
                                <summary>What type of Anesthesia is used?</summary>
                                <div class="faq-content">
                                    <p>Most commonly, spinal anesthesia and epidural analgesia are used, which numbs the body below the abdomen while keeping the patient awake.</p>
                                </div>
                            </details>

                            <!-- Q9 -->
                            <details class="faq-item">
                                <summary>When will I walk after surgery? How long is full recovery?</summary>
                                <div class="faq-content">
                                    <p>Patients can typically walk full weight-bearing on the day of surgery itself. Full recovery depends on exercise consistency, usually taking 3-4 weeks.</p>
                                </div>
                            </details>

                            <!-- Q10 -->
                            <details class="faq-item">
                                <summary>What daily routines should I avoid after surgery?</summary>
                                <div class="faq-content">
                                    <p>With modern techniques, you can do almost everything you did before, but it is generally advised to avoid sitting cross-legged or squatting for longevity of the implant.</p>
                                </div>
                            </details>

                            <!-- Q11 -->
                            <details class="faq-item">
                                <summary>Is there any need for physiotherapy?</summary>
                                <div class="faq-content">
                                    <p>Yes, physiotherapy is integral. It can be done with a professional at home or by yourself if you are highly motivated and follow your surgeon's guidance.</p>
                                </div>
                            </details>

                            <!-- Q12 -->
                            <details class="faq-item">
                                <summary>How long do artificial knees last?</summary>
                                <div class="faq-content">
                                    <p>The average is 15-20 years, but it depends heavily on how well you care for your knees. As we say: "You take care of your knees; your knees will take care of you."</p>
                                </div>
                            </details>

                            <!-- Q13 -->
                            <details class="faq-item">
                                <summary>Am I too old to undergo Knee Replacement?</summary>
                                <div class="faq-content">
                                    <p>There is no strict upper age limit. Surgery can be performed safely on medically fit patients even at the age of 75-80 years.</p>
                                </div>
                            </details>

                            <!-- Q14 -->
                            <details class="faq-item">
                                <summary>What is Partial Knee Replacement?</summary>
                                <div class="faq-content">
                                    <p>It involves replacing only the damaged medial compartment (inner side) of the knee. It requires high precision and is ideal when only one part of the knee is affected.</p>
                                </div>
                            </details>

                        </div>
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
                        <h2>Need a Consultation?</h2>
                        <p>Book your appointment with Dr. Mukesh Kumar today</p>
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
