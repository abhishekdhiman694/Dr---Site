export default function ContactPage() {
    return `
        <div class="contact-page">

            <!-- Premium Hero -->
            <section class="contact-hero">
                <div class="contact-hero-bg"></div>
                <div class="contact-hero-circles">
                    <div class="hero-circle circle-1"></div>
                    <div class="hero-circle circle-2"></div>
                </div>
                <div class="container" style="position:relative;z-index:2;">
                    <div class="contact-hero-content">
                        <span class="section-badge" style="background:rgba(245,158,11,0.15);color:#F59E0B;border:1px solid rgba(245,158,11,0.3);">Location & Appointments</span>
                        <h1>Get in <span class="contact-hero-highlight">Touch</span><br>with Our Experts</h1>
                        <p>We are dedicated to providing the highest quality orthopaedic care. Reach out to book an appointment or for any medical inquiries.</p>
                    </div>
                </div>
            </section>

            <!-- Main Content -->
            <section class="section" style="background:#f8faff;">
                <div class="container">
                    <div class="contact-grid-premium">
                        
                        <!-- LEFT: Contact Cards -->
                        <div class="contact-info-panel">
                            <div class="info-card-grid">
                                
                                <div class="info-card">
                                    <div class="info-card-icon phone">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 6.29 6.29l1.64-1.64a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                                    </div>
                                    <div class="info-card-body">
                                        <h3>Phone Numbers</h3>
                                        <p>Main Line: <strong>7494914293, 0171-2987297</strong></p>
                                        <p class="emergency-tag">Available 24/7 for Emergencies</p>
                                    </div>
                                </div>

                                <div class="info-card">
                                    <div class="info-card-icon email">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                                    </div>
                                    <div class="info-card-body">
                                        <h3>Email Support</h3>
                                        <p>General: <a href="mailto:contactusboh@gmail.com">contactusboh@gmail.com</a></p>
                                        <p>Appointments: contactusboh@gmail.com</p>
                                    </div>
                                </div>

                                <div class="info-card">
                                    <div class="info-card-icon location">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                                    </div>
                                    <div class="info-card-body">
                                        <h3>Our Location</h3>
                                        <p>Jalbera Road, Near Manav Chowk</p>
                                        <p>Ambala City, Haryana - 134003</p>
                                    </div>
                                </div>

                                <div class="info-card">
                                    <div class="info-card-icon clock">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                                    </div>
                                    <div class="info-card-body">
                                        <h3>OPD Timings</h3>
                                        <p>Morning: <strong>10:00 AM - 01:00 PM</strong></p>
                                        <p>Evening: <strong>05:00 PM - 07:00 PM</strong></p>
                                        <p class="text-sm">Available Mon - Sat (Sunday Closed)</p>
                                    </div>
                                </div>

                            </div>
                        </div>

                        <!-- RIGHT: Appointment Form -->
                        <div class="contact-form-panel">
                            <div class="contact-form-box">
                                <div class="form-header">
                                    <div class="form-icon">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                                    </div>
                                    <div>
                                        <h2>Request Appointment</h2>
                                        <p>Fill out the form below and we'll confirm your slot.</p>
                                    </div>
                                </div>

                                <form id="appointment-form" action="https://api.web3forms.com/submit" method="POST" class="premium-form">
                                    <!-- Web3Forms Config -->
                                    <input type="hidden" name="access_key" value="7170d5af-9804-4244-8711-e34e1af4e37f">
                                    <input type="hidden" name="subject" value="New Appointment Request - Bhagat Hospital">
                                    <input type="hidden" name="from_name" value="Hospital Website">
                                    <input type="checkbox" name="botcheck" id="" style="display: none;">

                                    <div class="form-group-wrap">
                                        <div class="form-group">
                                            <label>Your Full Name *</label>
                                            <input type="text" name="name" placeholder="e.g. Rahul Sharma" required>
                                        </div>
                                        <div class="form-group">
                                            <label>Mobile Number *</label>
                                            <input type="tel" name="phone" placeholder="+91-0000000000" required>
                                        </div>
                                    </div>

                                    <div class="form-group">
                                        <label>Specialty Required *</label>
                                        <select name="specialty" required>
                                            <option value="">Select Specialty</option>
                                            <option value="joint">Joint Replacement</option>
                                            <option value="spine">Spine Surgery</option>
                                            <option value="trauma">Trauma Care</option>
                                            <option value="pedatric">Pediatric Orthopaedics</option>
                                            <option value="sports">Sports Medicine</option>
                                            <option value="opd">General Consultation</option>
                                        </select>
                                    </div>

                                    <div class="form-group-wrap">
                                        <div class="form-group">
                                            <label>Preferred Date</label>
                                            <input type="date" name="date">
                                        </div>
                                        <div class="form-group">
                                            <label>Preferred Shift</label>
                                            <select name="shift">
                                                <option value="morning">Morning (10 AM - 01 PM)</option>
                                                <option value="evening">Evening (05 PM - 07 PM)</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div class="form-group">
                                        <label>Briefly describe your symptoms</label>
                                        <textarea name="message" rows="4" placeholder="How can we help you?"></textarea>
                                    </div>

                                    <!-- Redirect on Success -->
                                    <input type="hidden" name="redirect" value="https://web3forms.com/success">

                                    <button type="submit" class="form-submit-btn">
                                        <span>Confirm Appointment Request</span>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
                                    </button>
                                </form>

                                <!-- Success Animation Container -->
                                <div id="form-success-state" class="form-success-state" style="display: none;">
                                    <div class="success-icon-wrap">
                                        <div class="success-circle"></div>
                                        <svg class="success-checkmark" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                                            <polyline points="20 6 9 17 4 12"></polyline>
                                        </svg>
                                    </div>
                                    <h2>Request Submitted!</h2>
                                    <p>Thank you for choosing Bhagat Hospital. Our team will contact you shortly to confirm your slot.</p>
                                    <button class="btn-secondary" onclick="window.location.reload()">Send Another Request</button>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </div>
    `;
}
