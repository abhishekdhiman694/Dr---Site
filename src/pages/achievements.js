export default function AchievementsPage() {
    return `
        <div class="achievements-page">

            <!-- Hero -->
            <section class="ach-hero">
                <div class="ach-hero-bg"></div>
                
                <!-- Decorative Elements -->
                <div class="ach-hero-dots"></div>
                <div class="ach-hero-ring ach-hero-ring--1"></div>
                <div class="ach-hero-ring ach-hero-ring--2"></div>
                
                <div class="ach-float-icons">
                    <div class="ach-float-icon ach-float-icon--1"><i data-lucide="trophy"></i></div>
                    <div class="ach-float-icon ach-float-icon--2"><i data-lucide="medal"></i></div>
                    <div class="ach-float-icon ach-float-icon--3"><i data-lucide="star"></i></div>
                </div>

                <div class="container" style="position:relative;z-index:2;">
                    <div class="ach-hero-flex">
                        <div class="ach-hero-content">
                            <span class="section-badge" style="background:rgba(245,158,11,0.15);color:#F59E0B;border:1px solid rgba(245,158,11,0.3);">Recognition of Excellence</span>
                            <h1>Awards &amp; <span style="color:#F59E0B;">Achievements</span></h1>
                            <p>A legacy of recognition in orthopaedic surgery, research, and medical education — from national conferences to state-level honours.</p>
                        </div>
                        
                        <div class="ach-hero-visual">
                            <div class="hero-visual-badge hero-visual-badge--ach">
                                <div class="badge-icon badge-icon--gold">
                                    <i data-lucide="trophy"></i>
                                </div>
                                <div class="badge-text">
                                    <strong>National Recognition</strong>
                                    <span>Award Winning Care</span>
                                </div>
                            </div>
                            <div class="hero-decorative-cross hero-decorative-cross--ach">
                                <svg width="220" height="220" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="0.4" style="opacity:0.08;color:#F59E0B;">
                                    <path d="M12 2v20M2 12h20"/>
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Quick Stats -->
            <section class="ach-stats-bar">
                <div class="container">
                    <div class="ach-stats-grid">
                        <div class="ach-stat">
                            <strong>2</strong>
                            <span>Major Awards</span>
                        </div>
                        <div class="ach-stat-divider"></div>
                        <div class="ach-stat">
                            <strong>7+</strong>
                            <span>Papers & Posters</span>
                        </div>
                        <div class="ach-stat-divider"></div>
                        <div class="ach-stat">
                            <strong>50+</strong>
                            <span>Conferences Attended</span>
                        </div>
                        <div class="ach-stat-divider"></div>
                        <div class="ach-stat">
                            <strong>10+</strong>
                            <span>Workshops Conducted</span>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Major Awards -->
            <section class="section">
                <div class="container">
                    <div class="section-header text-center">
                        <span class="section-badge">Prestigious Honours</span>
                        <h2>Major Awards</h2>
                        <p>Nationally recognised for excellence in orthopaedic research and medical service</p>
                    </div>
                    
                    <div class="ach-highlight-container ach-highlight-container--centered">
                        <!-- Featured Gold Medal Visual -->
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
                </div>
            </section>

            <!-- Major Award Cards -->
            <section class="section" style="background: white; padding-top: 0;">
                <div class="container">
                    <div class="ach-awards-grid" style="display: flex; justify-content: center;">
                        <!-- Haryana Chikitsak Award -->
                        <div class="ach-award-card ach-award-card--navy" style="max-width: 600px; width: 100%;">
                            <div class="ach-award-glow ach-award-glow--navy"></div>
                            <div class="ach-award-top">
                                <div class="ach-award-icon ach-award-icon--navy">
                                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                                    </svg>
                                </div>
                                <span class="ach-award-year">2023</span>
                            </div>
                            <div class="ach-award-label">🏆 State Honour</div>
                            <h3>Haryana Chikitsak Award</h3>
                            <p>Presented by Hon'ble Health Minister Shri Anil Vij Ji for Outstanding Medical Service in Haryana</p>
                            <div class="ach-award-footer">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                                Government of Haryana
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Achievements Gallery Section -->
            <section class="section" style="background: white; border-top: 1px solid #eee;">
                <div class="container">
                    <div class="section-header text-center">
                        <span class="section-badge" style="background:rgba(30,58,138,0.08);color:#1E3A8A;border:1px solid rgba(30,58,138,0.15);">Gallery of Honour</span>
                        <h2>Visual Milestones</h2>
                        <p>A collection of certificates, moments, and recognition from prestigious medical platforms.</p>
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
                            <img src="/assets/fwdachievements/_U3A3287.JPG" alt="KOACON Gold Medal Certificate">
                        </div>
                        <div class="ach-gallery-item">
                            <img src="/assets/fwdachievements/image.png" alt="Recent Achievement Update">
                        </div>
                        <div class="ach-gallery-item">
                            <img src="/assets/fwdachievements/image copy.png" alt="Clinical Excellence Award">
                        </div>

                    </div>
                </div>
            </section>

            <!-- Paper & Poster Presentations -->
            <section class="section" style="background:#f8faff;">
                <div class="container">
                    <div class="section-header text-center">
                        <span class="section-badge">Research</span>
                        <h2>Paper &amp; Poster Presentations</h2>
                        <p>Contributions to orthopaedic knowledge presented at national conferences</p>
                    </div>
                    <div class="ach-pres-grid">
                        ${generatePresentations()}
                    </div>
                </div>
            </section>

            <!-- Conferences & CME -->
            <section class="section">
                <div class="container">
                    <div class="section-header text-center">
                        <span class="section-badge">Continuous Learning</span>
                        <h2>Conferences &amp; CME</h2>
                        <p>Continuous professional development through national and international conferences</p>
                    </div>

                    <!-- Conference highlights -->
                    <div class="ach-conf-grid">
                        <div class="ach-conf-card ach-conf-card--faculty">
                            <div class="ach-conf-icon">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                            </div>
                            <span class="ach-conf-tag">Faculty</span>
                            <h4>KOACON 2022</h4>
                            <p>Alleppey, Kerala</p>
                        </div>
                        <div class="ach-conf-card ach-conf-card--faculty">
                            <div class="ach-conf-icon">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                            </div>
                            <span class="ach-conf-tag">Faculty</span>
                            <h4>CIOS 2023</h4>
                            <p>Kochi, Kerala</p>
                        </div>
                        <div class="ach-conf-card">
                            <div class="ach-conf-icon">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
                            </div>
                            <span class="ach-conf-tag ach-conf-tag--intl">International</span>
                            <h4>APAS 2018</h4>
                            <p>Bangkok, Thailand</p>
                        </div>
                        <div class="ach-conf-card">
                            <div class="ach-conf-icon">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                            </div>
                            <span class="ach-conf-tag">National</span>
                            <h4>IOACON 2016</h4>
                            <p>Kochi, Kerala</p>
                        </div>
                        <div class="ach-conf-card">
                            <div class="ach-conf-icon">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                            </div>
                            <span class="ach-conf-tag">National</span>
                            <h4>ASSICON Goa 2015</h4>
                            <p>Association of Spine Surgeons of India</p>
                        </div>
                        <div class="ach-conf-card ach-conf-card--more">
                            <div class="ach-conf-icon">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
                            </div>
                            <span class="ach-conf-tag">And More</span>
                            <h4>45+ More Conferences</h4>
                            <p>National & International CME programmes</p>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    `;
}

function generatePresentations() {
    const presentations = [
        {
            title: "Congenital Vertical talus in Freeman Sheldon Syndrome treated with Reverse Ponseti Method",
            event: "POSICON 2013",
            type: "Poster"
        },
        {
            title: "Articular Aspergillosis of Hip and Knee joint — A Case Series",
            event: "KOACON 2014",
            type: "Poster",
            award: "Gold Medal"
        },
        {
            title: "Multiple Ligament Injuries after Long Jump — A Case Report",
            event: "Current Concept in Trauma 2014",
            type: "Poster"
        },
        {
            title: "Comparative Study of outcomes of Pertrochanteric fracture treated with DHS and PFN",
            event: "Current Concept in Trauma 2014",
            type: "Paper"
        },
        {
            title: "Sciatica Mimickers",
            event: "KOACON 2015 & ASSICON 2015",
            type: "Poster"
        },
        {
            title: "Pedicle Morphometry in Adolescent Idiopathic Scoliosis in Indian Population",
            event: "ASSICON 2015 & KOACON 2016",
            type: "Paper"
        },
        {
            title: "Functional outcome of Primary Total knee Replacement in severe fixed flexion deformity",
            event: "KOACON 2016",
            type: "Paper"
        }
    ];

    return presentations.map((pres, i) => `
        <div class="ach-pres-card ${pres.award ? 'ach-pres-card--awarded' : ''}">
            ${pres.award ? `
            <div class="ach-pres-award-badge">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>
                ${pres.award}
            </div>` : ''}
            <div class="ach-pres-header">
                <span class="ach-pres-type ach-pres-type--${pres.type.toLowerCase()}">${pres.type}</span>
                <span class="ach-pres-num">${String(i + 1).padStart(2, '0')}</span>
            </div>
            <h4>${pres.title}</h4>
            <div class="ach-pres-event">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                ${pres.event}
            </div>
        </div>
    `).join('');
}
