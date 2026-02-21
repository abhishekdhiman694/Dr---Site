export default function GalleryPage() {
    // Gallery Data with Categories
    const galleryItems = [
        { id: 1, category: 'facility', title: 'Hospital Building', desc: 'Main medical block in Ambala City', img: '/assets/HOSPITAL BUILDING.jpg', class: 'gallery-item-large' },
        { id: 2, category: 'facility', title: 'Reception Area', desc: 'Welcoming patient helpdesk', img: '/assets/IMG20231206183347.jpg' },
        { id: 3, category: 'facility', title: 'Patient Care Area', desc: 'Modern ward infrastructure', img: '/assets/IMG20231206183358.jpg' },
        { id: 4, category: 'tech', title: 'Advanced Imaging', desc: 'Digital diagnostic systems', img: '/assets/IMG20231224162005.jpg' },
        { id: 5, category: 'surgery', title: 'Operation Theatre', desc: 'Sterile surgical suite', img: '/assets/IMG20231224162033.jpg' },
        { id: 6, category: 'surgery', title: 'Modern OT Suite', desc: 'Equipped for complex procedures', img: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800' },
        { id: 7, category: 'facility', title: 'Consultation Room', desc: 'Private doctor desks', img: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800' },
        { id: 8, category: 'tech', title: 'Critical Care Monitoring', desc: 'Real-time patient tracking', img: 'https://images.unsplash.com/photo-1516549141258-37ed551068ba?auto=format&fit=crop&q=80&w=800' },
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

    // Operation Theatre Images
    const otImages = [
        { id: 'ot1', title: 'Sterile OT Setup', desc: 'Fully prepared surgical suite for orthopaedic procedures', img: '/assets/fwdoperationtheatre/IMG-20220808-WA0057.jpg' },
        { id: 'ot2', title: 'OT Equipment Overview', desc: 'State-of-the-art surgical equipment arrangement', img: '/assets/fwdoperationtheatre/IMG-20220808-WA0060.jpg' },
        { id: 'ot3', title: 'Anaesthesia Station', desc: 'Modern anaesthesia monitoring setup', img: '/assets/fwdoperationtheatre/IMG-20220808-WA0062.jpg' },
        { id: 'ot4', title: 'OT Suite Interior', desc: 'Laminar airflow operation theatre interior', img: '/assets/fwdoperationtheatre/IMG20231022105400.jpg' },
        { id: 'ot5', title: 'Surgical Table Setup', desc: 'Precision-positioned orthopaedic surgical table', img: '/assets/fwdoperationtheatre/IMG20231022105409.jpg' },
        { id: 'ot6', title: 'Instrument Tray', desc: 'Sterilised surgical instruments laid out for procedure', img: '/assets/fwdoperationtheatre/IMG20231022105431.jpg' },
        { id: 'ot7', title: 'OT Lighting System', desc: 'High-intensity shadowless OT lights', img: '/assets/fwdoperationtheatre/IMG20231022105505.jpg' },
        { id: 'ot8', title: 'Monitoring Systems', desc: 'Real-time vital signs monitoring during surgery', img: '/assets/fwdoperationtheatre/IMG20231022142108.jpg' },
        { id: 'ot9', title: 'Post-Op Prep Area', desc: 'Clean post-operative recovery preparation area', img: '/assets/fwdoperationtheatre/IMG20231022142111.jpg' },
        { id: 'ot10', title: 'Surgical Team Zone', desc: 'Dedicated scrub and sterile gowning area', img: '/assets/fwdoperationtheatre/IMG20231022142120.jpg' },
        { id: 'ot11', title: 'OT Corridor', desc: 'Clean-zone entry corridor to operation theatre', img: '/assets/fwdoperationtheatre/IMG20231022142122.jpg' },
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

            <!-- ===== OPERATION THEATRE SECTION ===== -->
            <section class="section ot-section">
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
                                <div class="xray-info">
                                    <h4>${item.title}</h4>
                                    <p>${item.desc}</p>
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

                    <div class="achievement-gallery-grid">
                        ${achievementImages.map(item => `
                            <div class="achievement-gallery-card">
                                <div class="achievement-gallery-img-wrap">
                                    <img src="${item.img}" alt="${item.title}" loading="lazy">
                                    <div class="achievement-gallery-ribbon">
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/></svg>
                                        Award
                                    </div>
                                </div>
                                <div class="achievement-gallery-info">
                                    <h4>${item.title}</h4>
                                    <p>${item.desc}</p>
                                </div>
                            </div>
                        `).join('')}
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
