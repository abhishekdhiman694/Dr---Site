export default function GalleryPage() {
    // Operation Theatre Images (Latest)
    const otImages = [
        { id: 'ot1', title: 'Advanced Surgical Suite', desc: 'Modern orthopaedic OT with laminar airflow', img: '/assets/fwdoperationtheatre/image.png' },
        { id: 'ot2', title: 'Sterile Environment', desc: 'Strict infection control and shadowless lighting', img: '/assets/fwdoperationtheatre/WhatsApp Image 2026-02-24 at 1.57.02 PM.jpeg' },
        { id: 'ot3', title: 'OT Infrastructure', desc: 'State-of-the-art surgical facility setup', img: '/assets/fwdoperationtheatre/WhatsApp Image 2026-02-24 at 1.57.03 PM.jpeg' },
        { id: 'ot4', title: 'Surgical Monitoring', desc: 'Real-time patient vital tracking during procedures', img: '/assets/fwdoperationtheatre/WhatsApp Image 2026-02-24 at 1.57.04 PM.jpeg' },
        { id: 'ot5', title: 'Precision Equipment', desc: 'Precision-led orthopaedic tools and systems', img: '/assets/fwdoperationtheatre/WhatsApp Image 2026-02-24 at 1.57.05 PM.jpeg' },
        { id: 'ot6', title: 'Modern OT View', desc: 'Comprehensive view of our sterile surgical zone', img: '/assets/fwdoperationtheatre/image copy.png' },
    ];

    // X-Ray & Surgery Results
    const xrayItems = [
        { id: 'x1', title: 'Joint Replacement X-Ray', desc: 'Pre & post-operative imaging for knee replacement', img: '/assets/xray/IMG_20220622_220927.jpg' },
        { id: 'x2', title: 'Orthopaedic X-Ray Analysis', desc: 'Detailed bone structure evaluation', img: '/assets/xray/IMG_20220809_092404.jpg' },
        { id: 'x3', title: 'Surgical Outcome Imaging', desc: 'Post-surgery X-Ray assessment', img: '/assets/xray/IMG_20231221_141026.jpg' },
        { id: 'x4', title: 'Implant Placement Review', desc: 'Precision implant positioning verified via imaging', img: '/assets/xray/IMG_20231221_141137.jpg' },
        { id: 'x5', title: 'Hip Joint Evaluation', desc: 'Comprehensive joint mobility assessment', img: '/assets/xray/IMG_20231222_182748.jpg' },
        { id: 'x6', title: 'Spine Alignment Check', desc: 'Post-procedure spinal alignment confirmation', img: '/assets/xray/IMG_20231222_182844.jpg' },
        { id: 'x7', title: 'Bone Fracture Recovery', desc: 'Fracture healing progress X-Ray', img: '/assets/xray/IMG_20231222_182935.jpg' },
        { id: 'x8', title: 'Knee Replacement Result', desc: 'Successful total knee arthroplasty outcome', img: '/assets/xray/IMG_20231222_183413.jpg' },
    ];


    // Awards & Achievements
    const achievementImages = [
        { id: 'a1', title: 'KOACON 2023 Award', desc: 'National recognition at the Knee & Orthopaedic Annual Conference', img: '/assets/fwdachievements/IMG-20230927-WA0004.jpg' },
        { id: 'a2', title: 'Excellence Certificate', desc: 'Certificate of excellence in orthopaedic surgical outcomes', img: '/assets/fwdachievements/IMG-20231208-WA0016.jpg' },
        { id: 'a3', title: 'Medical Achievement', desc: 'Recognition for outstanding contribution to patient care', img: '/assets/fwdachievements/IMG-20231223-WA0080.jpg' },
        { id: 'a4', title: 'Conference Honour', desc: 'Felicitation at national orthopaedic conference 2023', img: '/assets/fwdachievements/IMG20230927134114.jpg' },
        { id: 'a5', title: 'Award Ceremony', desc: 'Dr. Mukesh Kumar receiving prestigious orthopaedic award', img: '/assets/fwdachievements/IMG_20230808_190043.jpg' },
        { id: 'a6', title: 'Gold Medal Achievement', desc: 'KOACON Gold Medal — pinnacle of orthopaedic recognition', img: '/assets/fwdachievements/_U3A3287.JPG' },
    ];

    // Clinical & Facility Reels (Videos)
    const galleryVideos = [
        { id: 'v1', title: 'Surgical Excellence', desc: 'A glimpse into our precision-led surgical procedures.', src: '/assets/videos/WhatsApp Video 2026-02-19 at 10.17.22 AM.mp4' },
        { id: 'v2', title: 'Hospital Walkthrough', desc: 'Tour of our modern orthopaedic facility in Ambala.', src: '/assets/videos/WhatsApp Video 2026-02-19 at 10.17.22 AM (1).mp4' },
        { id: 'v3', title: 'Patient Recovery', desc: 'Observing the journey of recovery and mobility.', src: '/assets/videos/WhatsApp Video 2026-02-19 at 10.17.22 AM (2).mp4' },
        { id: 'v4', title: 'Clinical Expertise', desc: 'Deep dive into orthopaedic clinical consultations.', src: '/assets/videos/WhatsApp Video 2026-02-19 at 10.17.22 AM (3).mp4' },
        { id: 'v5', title: 'Advanced Technology', desc: 'Utilizing state-of-the-art medical equipment.', src: '/assets/videos/WhatsApp Video 2026-02-19 at 10.18.20 AM.mp4' },
        { id: 'v6', title: 'Team in Action', desc: 'Our dedicated medical team performing critical care.', src: '/assets/videos/WhatsApp Video 2026-02-19 at 10.18.21 AM.mp4' },
        { id: 'v7', title: 'Sterilization Protocols', desc: 'Ensuring highest safety standards in our OT.', src: '/assets/videos/WhatsApp Video 2026-02-19 at 10.18.21 AM (1).mp4' },
        { id: 'v8', title: 'Joint Replacement Reel', desc: 'Specialized focus on joint replacement outcomes.', src: '/assets/videos/WhatsApp Video 2026-02-19 at 10.18.21 AM (2).mp4' },
        { id: 'v9', title: 'Clinical Precision', desc: 'Showcasing our advanced orthopaedic surgical techniques.', src: '/assets/videos/WhatsApp Video 2026-02-23 at 5.20.47 PM.mp4' },
        { id: 'v10', title: 'Facility Overview', desc: 'A detailed look at our modern medical infrastructure.', src: '/assets/videos/WhatsApp Video 2026-02-23 at 5.20.47 PM (1).mp4' },
        { id: 'v11', title: 'Recovery Journey', desc: 'Observing the progress and rehabilitation of our patients.', src: '/assets/videos/WhatsApp Video 2026-02-23 at 5.20.48 PM.mp4' },
        { id: 'v12', title: 'Surgical Excellence', desc: 'State-of-the-art operation theatre and clinical success.', src: '/assets/videos/WhatsApp Video 2026-02-23 at 5.20.48 PM (1).mp4' },
        { id: 'v13', title: 'Patient Care Spotlight', desc: 'Our team providing compassionate and expert orthopaedic care.', src: '/assets/videos/WhatsApp Video 2026-02-23 at 5.21.55 PM.mp4' },
    ];

    // Promotional Posters (Instructions & Schemes)
    const promotionalPosters = [
        { id: 'p1', title: 'Ayushman Bharat PM-JAY', desc: 'Free treatment under government healthcare scheme', img: '/assets/fwdadvertismentposters/AYUSHMAN.png' },
        { id: 'p2', title: 'Total Knee Replacement', desc: 'Regain mobility with advanced knee surgery', img: '/assets/fwdadvertismentposters/WhatsApp Image 2024-01-04 at 20.03.06.jpeg' },
        { id: 'p3', title: 'Specialized Consultations', desc: 'Expert orthopaedic advice and treatment', img: '/assets/fwdadvertismentposters/WhatsApp Image 2024-01-04 at 20.03.06 (1).jpeg' },
        { id: 'p4', title: 'Joint Replacement Care', desc: 'Comprehensive care for hip and knee joints', img: '/assets/fwdadvertismentposters/WhatsApp Image 2024-01-04 at 20.03.06 (2).jpeg' },
        { id: 'p5', title: 'Advanced Spine Surgery', desc: 'Minimally invasive spinal procedures', img: '/assets/fwdadvertismentposters/WhatsApp Image 2024-01-04 at 20.07.05.jpeg' },
        { id: 'p6', title: 'Safe Surgical Facility', desc: 'Highest safety standards in our modern OT', img: '/assets/fwdadvertismentposters/WhatsApp Image 2024-01-04 at 20.07.05 (1).jpeg' },
        { id: 'p7', title: 'Patient Safety Protocols', desc: 'Committed to infection-free orthopaedic care', img: '/assets/fwdadvertismentposters/WhatsApp Image 2024-01-04 at 20.07.05 (2).jpeg' },
        { id: 'p8', title: 'Modern Hospital Infrastructure', desc: 'State-of-the-art facility in Ambala', img: '/assets/fwdadvertismentposters/WhatsApp Image 2024-01-04 at 20.07.05 (3).jpeg' },
        { id: 'p9', title: 'Health Awareness', desc: 'Community outreach for orthopaedic health', img: '/assets/fwdadvertismentposters/WhatsApp Image 2024-01-04 at 20.07.06 (1).jpeg' },
        { id: 'p10', title: 'Emergency Care 24/7', desc: 'Round-the-clock orthopaedic trauma support', img: '/assets/fwdadvertismentposters/WhatsApp Image 2024-01-04 at 20.07.06 (2).jpeg' },
        { id: 'p11', title: 'Clinical Expertise', desc: 'Leadership in advanced orthopaedic solutions', img: '/assets/fwdadvertismentposters/WhatsApp Image 2024-01-04 at 20.07.06 (6).jpeg' },
        { id: 'p12', title: 'Joint Wellness Program', desc: 'Holistic approach to joint health and mobility', img: '/assets/fwdadvertismentposters/WhatsApp Image 2024-01-04 at 20.07.07 (4).jpeg' },
        { id: 'p13', title: 'Specialist Outreach', desc: 'Dr. Mukesh Kumar - Dedicated Orthopaedic Surgeon', img: '/assets/fwdadvertismentposters/WhatsApp Image 2024-01-04 at 20.07.07 (7).jpeg' },
        { id: 'p14', title: 'Contact Us', desc: 'Quality care just a phone call away', img: '/assets/fwdadvertismentposters/WhatsApp Image 2024-01-04 at 20.07.07 (8).jpeg' },
    ];

    // Main Template
    return `
        <div class="gallery-page">
            
            <!-- Premium Hero -->
            <section class="gallery-hero">
                <div class="gallery-hero-overlay"></div>
                
                <!-- Decorative Elements -->
                <div class="gallery-hero-dots"></div>
                <div class="gallery-hero-ring gallery-hero-ring--1"></div>
                <div class="gallery-hero-ring gallery-hero-ring--2"></div>
                
                <div class="gallery-float-icons">
                    <div class="gallery-float-icon gallery-float-icon--1"><i data-lucide="camera"></i></div>
                    <div class="gallery-float-icon gallery-float-icon--2"><i data-lucide="microscope"></i></div>
                    <div class="gallery-float-icon gallery-float-icon--3"><i data-lucide="monitor"></i></div>
                </div>

                <div class="container relative" style="z-index:2;">
                    <div class="gallery-hero-flex">
                        <div class="gallery-hero-text">
                            <span class="section-badge" style="background:rgba(245,158,11,0.15);color:#F59E0B;border:1px solid rgba(245,158,11,0.3);">Visual Excellence</span>
                            <h1>Our Infrastructure <br> & <span class="text-accent">Technology</span></h1>
                            <p>Explore our state-of-the-art medical facilities designed for world-class orthopaedic care and patient comfort.</p>
                        </div>

                        <div class="gallery-hero-visual">
                            <div class="hero-visual-badge hero-visual-badge--gallery">
                                <div class="badge-icon badge-icon--blue">
                                    <i data-lucide="shield-check"></i>
                                </div>
                                <div class="badge-text">
                                    <strong>State-of-the-Art</strong>
                                    <span>Certified Infrastructure</span>
                                </div>
                            </div>
                            <div class="hero-decorative-cross hero-decorative-cross--gallery">
                                <svg width="220" height="220" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="0.4" style="opacity:0.08;color:#2563EB;">
                                    <path d="M12 2v20M2 12h20"/>
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- ===== HOSPITAL RECEPTION HIGHLIGHT ===== -->
            <section class="section reception-feature-section">
                <div class="container">
                    <div class="section-header text-center" style="margin-bottom: 40px;">
                        <span class="reception-badge">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
                            Facility Highlight
                        </span>
                        <h2 style="color:#0D1B3E;">Our <span class="text-accent">Hospital Reception</span></h2>
                        <p style="color:#526484;max-width:580px;margin:16px auto 0;line-height:1.7;font-size:1.05rem;">
                            Step into a world of professional care. Our reception is designed to ensure a smooth and welcoming experience for every patient.
                        </p>
                    </div>
                    
                    <div class="reception-frame-wrapper">
                        <div class="reception-img-inner">
                            <img src="/assets/reception2.png" alt="Bhagat Hospital Reception" class="reception-main-img">
                        </div>
                    </div>
                </div>
            </section>

            <!-- ===== OPERATION THEATRE SECTION ===== -->
            <section class="section ot-section" style="background: white;">
                <div class="container">
                    <div class="section-header text-center" style="margin-bottom: 50px;">
                        <span class="ot-section-badge">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M2 13h20"/><path d="M12 2v20"/></svg>
                            Surgical Facility
                        </span>
                        <h2 style="color:#0D1B3E;">Our <span class="text-accent">Operation Theatre</span></h2>
                        <p style="color:#526484;max-width:580px;margin:16px auto 0;line-height:1.7;font-size:1.05rem;">
                            A look inside our state-of-the-art, laminar-airflow operation theatres — equipped with advanced surgical tools and strict infection control protocols.
                        </p>
                    </div>

                    <div class="ot-grid">
                        ${otImages.map(item => `
                            <div class="ot-card">
                                <div class="ot-img-wrap">
                                    <img src="${item.img}" alt="${item.title}" loading="lazy">
                                    <div class="ot-badge">
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M2 13h20"/><path d="M12 2v20"/></svg>
                                        OT
                                    </div>
                                </div>
                                <div class="ot-info">
                                    <h4>${item.title}</h4>
                                    <p>${item.desc}</p>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </section>

            <!-- ===== X-RAY & SURGERY RESULTS SECTION ===== -->
            <section class="section xray-section">
                <div class="container">
                    <div class="section-header text-center" style="margin-bottom: 50px;">
                        <span class="xray-section-badge">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 2v20M2 12h20"/></svg>
                            Clinical Documentation
                        </span>
                        <h2 style="color:#0D1B3E;">X-Ray &amp; <span class="text-accent">Surgery Results</span></h2>
                        <p style="color:#526484;max-width:580px;margin:16px auto 0;line-height:1.7;font-size:1.05rem;">
                            Real imaging outcomes from our successful orthopaedic procedures — demonstrating precision in joint replacement and surgical intervention.
                        </p>
                    </div>

                    <div class="xray-grid">
                        ${xrayItems.map(item => `
                            <div class="xray-card">
                                <div class="xray-img-wrap">
                                    <img src="${item.img}" alt="${item.title}" loading="lazy">
                                    <div class="xray-badge">
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 2v20M2 12h20"/></svg>
                                        X-Ray
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </section>

            <!-- ===== CLINICAL & FACILITY REELS (VIDEOS) ===== -->
            <section class="section video-gallery-section" style="background:#f8fafc;">
                <div class="container">
                    <div class="section-header text-center" style="margin-bottom: 50px;">
                        <span class="video-section-badge">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2" ry="2"/></svg>
                            Clinical Reels
                        </span>
                        <h2 style="color:#0D1B3E;">Facility &amp; <span class="text-accent">Surgical Reels</span></h2>
                        <p style="color:#526484;max-width:580px;margin:16px auto 0;line-height:1.7;font-size:1.05rem;">
                            Watch our state-of-the-art facilities and surgical precision in action through these clinical and walkthrough videos.
                        </p>
                    </div>

                    <div class="video-grid">
                        ${galleryVideos.map(video => `
                            <div class="video-card">
                                <div class="video-wrap">
                                    <video src="${video.src}" muted playsinline loop class="gallery-video"></video>
                                    <div class="video-overlay-play">
                                        <div class="play-btn-circle">
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="m7 4 12 8-12 8V4z"/></svg>
                                        </div>
                                    </div>
                                    <div class="video-badge-top">
                                        <span class="pulse-dot"></span> HD Reel
                                    </div>
                                </div>
                                <div class="video-info">
                                    <h4>${video.title}</h4>
                                    <p>${video.desc}</p>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </section>

            <!-- ===== AWARDS & ACHIEVEMENTS SECTION ===== -->
            <section class="section achievement-gallery-section">
                <div class="container">
                    <div class="section-header text-center" style="margin-bottom: 50px;">
                        <span class="achievement-gallery-badge">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/></svg>
                            Recognition & Honour
                        </span>
                        <h2 style="color:#0D1B3E;">Awards &amp; <span class="text-accent">Achievements</span></h2>
                        <p style="color:#526484;max-width:580px;margin:16px auto 0;line-height:1.7;font-size:1.05rem;">
                            A proud journey of national recognition — Dr. Mukesh Kumar's milestones in advancing orthopaedic excellence across India.
                        </p>
                    </div>

                    <!-- Featured Gold Medal Visual -->
                    <div class="ach-highlight-container ach-highlight-container--centered" style="margin-bottom: 60px;">
                        <div class="ach-medal-feature">
                            <div class="ach-medal-glow"></div>
                            <div class="ach-medal-frame">
                                <img src="/assets/fwdachievements/gold medal.jpeg" alt="Gold Medal Award" class="ach-medal-img">
                                <div class="ach-medal-overlay">
                                    <div class="ach-medal-shine"></div>
                                </div>
                            </div>
                            <div class="ach-medal-caption">
                                <i data-lucide="award" style="color:#F59E0B;"></i>
                                <span>Official KOACON Gold Medal Ceremony</span>
                            </div>
                        </div>
                    </div>

                    <div class="ach-gallery-grid">
                        <div class="ach-gallery-item">
                            <img src="/assets/fwdachievements/IMG-20230927-WA0004.jpg" alt="National Recognition Award">
                        </div>
                        <div class="ach-gallery-item">
                            <img src="/assets/fwdachievements/IMG-20231208-WA0016.jpg" alt="Excellence Certificate">
                        </div>
                        <div class="ach-gallery-item">
                            <img src="/assets/fwdachievements/IMG-20231223-WA0080.jpg" alt="Medical Achievement Moment">
                        </div>
                        <div class="ach-gallery-item">
                            <img src="/assets/fwdachievements/IMG20230927134114.jpg" alt="Conference Honour 2023">
                        </div>
                        <div class="ach-gallery-item">
                            <img src="/assets/fwdachievements/IMG_20230808_190043.jpg" alt="Dr. Mukesh Kumar Award Ceremony">
                        </div>
                        <div class="ach-gallery-item">
                            <img src="/assets/fwdachievements/_U3A3287.JPG" alt="Gold Medal Certificate">
                        </div>
                        <div class="ach-gallery-item">
                            <img src="/assets/fwdachievements/image.png" alt="State Merit Recognition">
                        </div>
                        <div class="ach-gallery-item">
                            <img src="/assets/fwdachievements/image copy.png" alt="Clinical Excellence Award">
                        </div>

                    </div>
                </div>
            </section>

            <!-- Technology Stats -->
            <section class="section tech-stats-grid-bg">
                <div class="container">
                    <div class="tech-stats-grid">
                        <div class="tech-stat-card">
                            <div class="tech-icon surgery">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 13h20"/><path d="M12 2v20"/><path d="m14 8 2 2-2 2"/><path d="m6 8 2 2-2 2"/><path d="m18 8 2 2-2 2"/><path d="m10 8 2 2-2 2"/></svg>
                            </div>
                            <h3>Safe OT Systems</h3>
                            <p>Laminar airflow and infection control mechanisms for critical surgeries.</p>
                        </div>
                        <div class="tech-stat-card">
                            <div class="tech-icon tech">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                            </div>
                            <h3>Precision Care</h3>
                            <p>Computer-assisted diagnostic tools for accurate bone and joint mapping.</p>
                        </div>
                        <div class="tech-stat-card">
                            <div class="tech-icon facility">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                            </div>
                            <h3>Emergency 24/7</h3>
                            <p>Fully equipped trauma units and digital X-ray available round the clock.</p>
                        </div>
                    </div>
                </div>
            </section>

            <!-- ===== PROMOTIONS & OUTREACH ===== -->
            <section class="section">
                <div class="container">
                    <div class="section-header text-center">
                        <span class="section-badge section-badge--gold">Informational Awareness</span>
                        <h2>Promotions & <span class="text-accent">Outreach</span></h2>
                        <p>Latest health scheme information, treatment flyers, and patient instructional guides.</p>
                    </div>

                    <div class="promotions-grid-page">
                        ${promotionalPosters.map(item => `
                            <div class="promo-card-gallery">
                                <div class="xray-img-wrap">
                                    <img src="${item.img}" alt="${item.title}" loading="lazy">
                                    <div class="promo-gallery-overlay">
                                        <div class="promo-zoom-btn">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
                                        </div>
                                    </div>
                                </div>
                                <div class="promo-info-gallery">
                                    <h4>${item.title}</h4>
                                    <p>${item.desc}</p>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </section>
        </div>
    `;
}

// Initialize filtering and video playback once
if (!window.galleryInitialized) {
    document.addEventListener('click', (e) => {
        // Filter logic
        if (e.target.classList.contains('filter-btn')) {
            const filter = e.target.getAttribute('data-filter');
            document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
            const cards = document.querySelectorAll('.gallery-card');
            cards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'block';
                    setTimeout(() => card.style.opacity = '1', 10);
                } else {
                    card.style.opacity = '0';
                    setTimeout(() => card.style.display = 'none', 300);
                }
            });
        }

        // Video click-to-play toggle
        const videoCard = e.target.closest('.video-card');
        if (videoCard) {
            const video = videoCard.querySelector('video');
            if (video.paused) {
                video.play();
                videoCard.classList.add('is-playing');
            } else {
                video.pause();
                videoCard.classList.remove('is-playing');
            }
        }
    });

    // Hover playback for desktop
    document.addEventListener('mouseover', (e) => {
        const videoCard = e.target.closest('.video-card');
        if (videoCard) {
            const video = videoCard.querySelector('video');
            video.play().catch(() => { }); // Play on hover
        }
    });

    document.addEventListener('mouseout', (e) => {
        const videoCard = e.target.closest('.video-card');
        if (videoCard) {
            const video = videoCard.querySelector('video');
            video.pause(); // Pause on leave
        }
    });

    window.galleryInitialized = true;
}
