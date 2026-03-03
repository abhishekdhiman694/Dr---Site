export default function DoctorPage() {
    return `
        <div class="doctor-profile-page">

            <!-- Doctor Hero -->
            <section class="doctor-hero">
                <div class="doctor-hero-bg"></div>
                <div class="container">
                    <div class="doctor-hero-grid">
                        <!-- Photo -->
                        <div class="doctor-hero-photo-wrap">
                            <div class="doctor-hero-photo-ring"></div>
                            <div class="doctor-hero-photo">
                                <img src="/assets/doctor2.jpg" alt="Dr. Mukesh Kumar">
                            </div>
                            <div class="doctor-hero-gold-badge">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>
                                Gold Medalist
                            </div>
                        </div>

                        <!-- Info -->
                        <div class="doctor-hero-info">
                            <span class="doctor-hero-badge">Orthopaedic Surgeon & Hospital Owner</span>
                            <h1>Dr. Mukesh Kumar</h1>
                            <p class="doctor-hero-quals">DNB (Orthopaedics) · MNAMS · Fellowship in Spine Surgery & Joint Replacement</p>
                            <p class="doctor-hero-org">Bhagat Orthopaedic Hospital, Ambala City, Haryana</p>

                            <div class="doctor-hero-contacts">
                                <a href="tel:+917494914293" class="doctor-contact-pill">
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 6.29 6.29l1.64-1.64a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                                    7494914293, 0171-2987297
                                </a>
                                <a href="mailto:contactusboh@gmail.com" class="doctor-contact-pill">
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                                    contactusboh@gmail.com
                                </a>
                                <span class="doctor-contact-pill">
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                                    Ambala City, Haryana
                                </span>
                            </div>

                            <a href="/contact" data-link class="btn-primary" style="display:inline-flex;align-items:center;gap:8px;margin-top:8px;">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                                Book Appointment
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Quick Stats -->
            <section class="doctor-stats-bar">
                <div class="container">
                    <div class="doctor-stats-grid">
                        <div class="doctor-stat">
                            <strong>10+</strong>
                            <span>Years Experience</span>
                        </div>
                        <div class="doctor-stat-divider"></div>
                        <div class="doctor-stat">
                            <strong>1000+</strong>
                            <span>Surgeries Done</span>
                        </div>
                        <div class="doctor-stat-divider"></div>
                        <div class="doctor-stat">
                            <strong>6</strong>
                            <span>Research Publications</span>
                        </div>
                        <div class="doctor-stat-divider"></div>
                        <div class="doctor-stat">
                            <strong>5</strong>
                            <span>Professional Memberships</span>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Education Timeline -->
            <section class="section">
                <div class="container">
                    <div class="section-header text-center">
                        <span class="section-badge">Academic Journey</span>
                        <h2>Educational Qualifications</h2>
                    </div>
                    <div class="dr-timeline">
                        <div class="dr-timeline-item">
                            <div class="dr-timeline-year">2023</div>
                            <div class="dr-timeline-dot"></div>
                            <div class="dr-timeline-card">
                                <h3>AO (Recon)</h3>
                                <p>Advanced Orthopaedic Reconstruction</p>
                            </div>
                        </div>
                        <div class="dr-timeline-item">
                            <div class="dr-timeline-year">2020</div>
                            <div class="dr-timeline-dot"></div>
                            <div class="dr-timeline-card">
                                <h3>PGDHHM — Symbiosis</h3>
                                <p>Post Graduate Diploma in Hospital & Healthcare Management</p>
                            </div>
                        </div>
                        <div class="dr-timeline-item">
                            <div class="dr-timeline-year">2019</div>
                            <div class="dr-timeline-dot"></div>
                            <div class="dr-timeline-card">
                                <h3>AO Master — Chennai</h3>
                                <p>Advanced AO Trauma Certification</p>
                            </div>
                        </div>
                        <div class="dr-timeline-item dr-timeline-item--highlight">
                            <div class="dr-timeline-year">2016</div>
                            <div class="dr-timeline-dot"></div>
                            <div class="dr-timeline-card">
                                <div class="dr-timeline-badge">Fellowship</div>
                                <h3>Fellowship in Joint Replacement</h3>
                                <p>SREE SUDHEENDRA MEDICAL MISSION, Kochi, Kerala</p>
                            </div>
                        </div>
                        <div class="dr-timeline-item dr-timeline-item--highlight">
                            <div class="dr-timeline-year">2015</div>
                            <div class="dr-timeline-dot"></div>
                            <div class="dr-timeline-card">
                                <div class="dr-timeline-badge">Fellowship</div>
                                <h3>Fellowship in Spine Surgery</h3>
                                <p>Amrita Institute of Medical Sciences & Research Centre, Kochi, Kerala</p>
                            </div>
                        </div>
                        <div class="dr-timeline-item">
                            <div class="dr-timeline-year">2015</div>
                            <div class="dr-timeline-dot"></div>
                            <div class="dr-timeline-card">
                                <h3>MNAMS (Orthopaedics)</h3>
                                <p>Member of National Academy of Medical Sciences</p>
                            </div>
                        </div>
                        <div class="dr-timeline-item">
                            <div class="dr-timeline-year">2014</div>
                            <div class="dr-timeline-dot"></div>
                            <div class="dr-timeline-card">
                                <h3>DNB (Orthopaedics)</h3>
                                <p>AIMS, Kochi, Kerala</p>
                            </div>
                        </div>
                        <div class="dr-timeline-item">
                            <div class="dr-timeline-year">2009</div>
                            <div class="dr-timeline-dot"></div>
                            <div class="dr-timeline-card">
                                <h3>MBBS</h3>
                                <p>Govt. T.D. Medical College, Alappuzha, Kerala</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Memberships -->
            <section class="section" style="background:#f8faff;">
                <div class="container">
                    <div class="section-header text-center">
                        <span class="section-badge">Professional Body</span>
                        <h2>Professional Memberships</h2>
                    </div>
                    <div class="dr-membership-grid">
                        <div class="dr-membership-card">
                            <div class="dr-membership-icon">
                                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>
                            </div>
                            <h3>Kerala Orthopaedic Association</h3>
                            <p>Life Member <span class="dr-mem-id">LM1084</span></p>
                        </div>
                        <div class="dr-membership-card">
                            <div class="dr-membership-icon">
                                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>
                            </div>
                            <h3>Indian Orthopaedic Association</h3>
                            <p>Life Member <span class="dr-mem-id">LM10989</span></p>
                        </div>
                        <div class="dr-membership-card">
                            <div class="dr-membership-icon">
                                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>
                            </div>
                            <h3>Association of Spine Surgeons of India</h3>
                            <p>Life Member <span class="dr-mem-id">2860</span></p>
                        </div>
                        <div class="dr-membership-card">
                            <div class="dr-membership-icon">
                                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>
                            </div>
                            <h3>National Academy of Medical Science</h3>
                            <p>Life Member</p>
                        </div>
                        <div class="dr-membership-card">
                            <div class="dr-membership-icon">
                                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>
                            </div>
                            <h3>Cochin Orthopaedic Society</h3>
                            <p>Member</p>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Work Experience -->
            <section class="section">
                <div class="container">
                    <div class="section-header text-center">
                        <span class="section-badge">Career</span>
                        <h2>Work Experience</h2>
                    </div>
                    <div class="dr-exp-list">
                        <div class="dr-exp-card dr-exp-card--current">
                            <div class="dr-exp-left">
                                <div class="dr-exp-dot dr-exp-dot--current"></div>
                                <div class="dr-exp-line"></div>
                            </div>
                            <div class="dr-exp-body">
                                <div class="dr-exp-header">
                                    <div>
                                        <span class="dr-exp-current-tag">Current</span>
                                        <h3>Consultant Orthopaedic Surgeon & Owner</h3>
                                        <p class="dr-exp-org">Bhagat Orthopaedic Hospital, Ambala City, Haryana</p>
                                    </div>
                                    <span class="dr-exp-period">2018 – Present</span>
                                </div>
                                <p class="dr-exp-desc">Leading comprehensive orthopaedic care with specialization in joint replacement and spine surgery.</p>
                            </div>
                        </div>
                        <div class="dr-exp-card">
                            <div class="dr-exp-left">
                                <div class="dr-exp-dot"></div>
                                <div class="dr-exp-line"></div>
                            </div>
                            <div class="dr-exp-body">
                                <div class="dr-exp-header">
                                    <div>
                                        <h3>Assistant Professor</h3>
                                        <p class="dr-exp-org">Dept. of Orthopaedics, MMIMSR Mullana, Ambala</p>
                                    </div>
                                    <span class="dr-exp-period">2016 – 2018</span>
                                </div>
                            </div>
                        </div>
                        <div class="dr-exp-card">
                            <div class="dr-exp-left">
                                <div class="dr-exp-dot"></div>
                                <div class="dr-exp-line"></div>
                            </div>
                            <div class="dr-exp-body">
                                <div class="dr-exp-header">
                                    <div>
                                        <h3>Consultant Orthopedic & Joint Replacement Surgeon</h3>
                                        <p class="dr-exp-org">Park Hospital, Faridabad</p>
                                    </div>
                                    <span class="dr-exp-period">Mar – Sep 2016</span>
                                </div>
                            </div>
                        </div>
                        <div class="dr-exp-card">
                            <div class="dr-exp-left">
                                <div class="dr-exp-dot"></div>
                                <div class="dr-exp-line"></div>
                            </div>
                            <div class="dr-exp-body">
                                <div class="dr-exp-header">
                                    <div>
                                        <h3>Joint Replacement Fellowship</h3>
                                        <p class="dr-exp-org">SREE SUDHEENDRA MEDICAL MISSION, Kochi, Kerala</p>
                                    </div>
                                    <span class="dr-exp-period">Sep 2015 – Feb 2016</span>
                                </div>
                            </div>
                        </div>
                        <div class="dr-exp-card">
                            <div class="dr-exp-left">
                                <div class="dr-exp-dot"></div>
                                <div class="dr-exp-line"></div>
                            </div>
                            <div class="dr-exp-body">
                                <div class="dr-exp-header">
                                    <div>
                                        <h3>Spine Fellowship</h3>
                                        <p class="dr-exp-org">Amrita Institute of Medical Sciences, Kochi, Kerala</p>
                                    </div>
                                    <span class="dr-exp-period">Sep 2014 – Aug 2015</span>
                                </div>
                            </div>
                        </div>
                        <div class="dr-exp-card">
                            <div class="dr-exp-left">
                                <div class="dr-exp-dot"></div>
                            </div>
                            <div class="dr-exp-body">
                                <div class="dr-exp-header">
                                    <div>
                                        <h3>DNB Training</h3>
                                        <p class="dr-exp-org">AIMS, Kochi, Kerala</p>
                                    </div>
                                    <span class="dr-exp-period">2011 – 2014</span>
                                </div>
                                <ul class="dr-exp-details">
                                    <li>Arthroplasty & Arthroscopy Division — 8 months</li>
                                    <li>Spine and Tumor Division — 6 months</li>
                                    <li>Trauma — 16 months</li>
                                    <li>Ilizarov & Deformity Correction — 6 months</li>
                                    <li>Pediatric Orthopedics — 6 months</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Publications -->
            <section class="section" style="background:#f8faff;">
                <div class="container">
                    <div class="section-header text-center">
                        <span class="section-badge">Research</span>
                        <h2>Publications</h2>
                        <p>Peer-reviewed research contributions to orthopaedic science</p>
                    </div>
                    <div class="dr-pub-grid">
                        ${generatePublications()}
                    </div>
                </div>
            </section>

        </div>
    `;
}

function generatePublications() {
    const publications = [
        {
            title: "Long jump – An unusual cause of knee dislocation and multiple ligament injuries",
            journal: "Indian Journal of Orthopaedics Surgery",
            year: "2020",
            volume: "6(2):144–146"
        },
        {
            title: "Vascular Groove Sign in Osteoid Osteoma of the Vertebral Body",
            journal: "Journal of Orthopaedics and Spine",
            year: "2020",
            volume: "Volume 8, Issue 1"
        },
        {
            title: "Functional outcome of Primary total knee replacement in severe flexion deformity",
            journal: "Indian Journal of Orthopaedics Surgery",
            year: "2017",
            volume: "3(1):100-104"
        },
        {
            title: "Unusual proximal femur fracture in children treated with PHILOS plate",
            journal: "Journal of Orthopaedics and Allied Sciences",
            year: "2017",
            volume: "Volume 5, Issue 1"
        },
        {
            title: "Sciatica Mimickers",
            journal: "International Journal of Current Research",
            year: "2016",
            volume: "Vol. 8, Issue 12, pp.43895-43900"
        },
        {
            title: "Comparative study of outcomes of pertrochanteric fracture treated with DHS & PFN",
            journal: "International Journal of Multidisciplinary Research and Development",
            year: "2016",
            volume: "Volume 3; Issue 12; Page No. 84-89"
        }
    ];

    return publications.map((pub, i) => `
        <div class="dr-pub-card">
            <div class="dr-pub-number">${String(i + 1).padStart(2, '0')}</div>
            <div class="dr-pub-body">
                <h4>${pub.title}</h4>
                <p class="dr-pub-journal">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                    ${pub.journal}
                </p>
                <div class="dr-pub-meta">
                    <span>${pub.year}</span>
                    <span>${pub.volume}</span>
                </div>
            </div>
        </div>
    `).join('');
}
