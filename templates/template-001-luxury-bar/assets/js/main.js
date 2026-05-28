// T001 Luxury Bar - Main Interactive Script

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Hamburger Drawer Toggle
    const toggleBtn = document.getElementById('bar-hamburger-btn');
    const closeBtn = document.getElementById('bar-drawer-close');
    const drawer = document.getElementById('bar-mobile-drawer');
    const overlay = document.getElementById('bar-mobile-overlay');

    if (toggleBtn && drawer) {
        toggleBtn.addEventListener('click', () => {
            drawer.classList.add('open');
            if (overlay) overlay.classList.add('active');
        });
    }

    const closeDrawer = () => {
        if (drawer) drawer.classList.remove('open');
        if (overlay) overlay.classList.remove('active');
    };

    if (closeBtn) {
        closeBtn.addEventListener('click', closeDrawer);
    }

    if (overlay) {
        overlay.addEventListener('click', closeDrawer);
    }

    // Close drawer when clicking a link
    const drawerLinks = document.querySelectorAll('.mobile-nav-drawer .bar-nav-link');
    drawerLinks.forEach(link => {
        link.addEventListener('click', closeDrawer);
    });

    // 2. FAQ Accordion Toggle
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(q => {
        q.addEventListener('click', () => {
            const answer = q.nextElementSibling;
            const icon = q.querySelector('i');
            
            // Toggle current answer
            if (answer.style.display === 'block') {
                answer.style.display = 'none';
                if (icon) {
                    icon.classList.remove('bi-chevron-up');
                    icon.classList.add('bi-chevron-down');
                }
            } else {
                answer.style.display = 'block';
                if (icon) {
                    icon.classList.remove('bi-chevron-down');
                    icon.classList.add('bi-chevron-up');
                }
            }
        });
    });

    // 3. Fake Form Submission
    const bookingForm = document.getElementById('bar-booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Collect info
            const name = document.getElementById('booking-name')?.value || '貴賓';
            const date = document.getElementById('booking-date')?.value || '';
            const people = document.getElementById('booking-people')?.value || '1';
            
            // Display feedback
            const feedbackContainer = document.getElementById('booking-feedback');
            if (feedbackContainer) {
                feedbackContainer.innerHTML = `
                    <div class="p-4 border border-success text-center" style="background: rgba(25, 135, 84, 0.1); border-color: rgba(25, 135, 84, 0.4) !important;">
                        <i class="bi bi-check-circle-fill text-success" style="font-size: 2.5rem;"></i>
                        <h4 class="mt-3 text-success">線上預約成功！</h4>
                        <p class="mb-0 mt-2 text-light">親愛的 ${name}，我們已為您預留 ${date} 共 ${people} 位的席位。</p>
                        <small class="text-muted d-block mt-2">（此為預留體驗，將有專人與您進行電話確認）</small>
                    </div>
                `;
                bookingForm.reset();
            }
        });
    }

    // 4. Contact Fake Form Submission
    const contactForm = document.getElementById('bar-contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('contact-name')?.value || '貴賓';
            
            const feedbackContainer = document.getElementById('contact-feedback');
            if (feedbackContainer) {
                feedbackContainer.innerHTML = `
                    <div class="p-4 border border-success text-center mt-3" style="background: rgba(25, 135, 84, 0.1); border-color: rgba(25, 135, 84, 0.4) !important;">
                        <i class="bi bi-send-fill text-success" style="font-size: 2rem;"></i>
                        <h5 class="mt-3 text-success">訊息已成功傳送</h5>
                        <p class="mb-0 mt-2 text-light">感謝 ${name} 的來信，我們的品牌經理將於 24 小時內回覆您。</p>
                    </div>
                `;
                contactForm.reset();
            }
        });
    }
});
