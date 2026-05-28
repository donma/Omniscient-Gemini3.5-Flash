// T019 Home Decor - Main JavaScript

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Drawer Toggle
    const burgerBtn = document.getElementById('decor-burger-btn');
    const closeBtn = document.getElementById('decor-drawer-close');
    const drawer = document.getElementById('decor-drawer');
    const overlay = document.getElementById('decor-overlay');

    if (burgerBtn && drawer) {
        burgerBtn.addEventListener('click', () => {
            drawer.classList.add('open');
            if (overlay) overlay.classList.add('active');
        });
    }

    const closeDrawer = () => {
        if (drawer) drawer.classList.remove('open');
        if (overlay) overlay.classList.remove('active');
    };

    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (overlay) overlay.addEventListener('click', closeDrawer);

    // 2. FAQ Accordion
    const questions = document.querySelectorAll('.decor-faq-question');
    questions.forEach(q => {
        q.addEventListener('click', () => {
            const answer = q.nextElementSibling;
            const icon = q.querySelector('i');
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

    // 3. Consultation Booking Form Mock
    const bookingForm = document.getElementById('decor-booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('booking-name')?.value || '貴賓';
            const date = document.getElementById('booking-date')?.value || '';
            const feedback = document.getElementById('decor-booking-feedback');
            
            if (feedback) {
                feedback.innerHTML = `
                    <div class="p-4 border rounded border-dark text-center" style="background: rgba(28, 27, 25, 0.05);">
                        <i class="bi bi-calendar-check-fill text-dark fs-1"></i>
                        <h4 class="mt-3 text-dark">諮詢預約已受理！</h4>
                        <p class="mb-0 text-dark mt-2">親愛的 ${name}，我們已登記您於 ${date} 的軟裝預約。設計總監將在 24 小時內與您聯繫對接。</p>
                    </div>
                `;
                bookingForm.reset();
            }
        });
    }

    // 4. Contact Form Mock
    const contactForm = document.getElementById('decor-contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('contact-name')?.value || '貴賓';
            const feedback = document.getElementById('decor-contact-feedback');
            if (feedback) {
                feedback.innerHTML = `
                    <div class="p-4 border rounded border-dark text-center mt-3" style="background: rgba(28, 27, 25, 0.05);">
                        <i class="bi bi-envelope-check-fill text-dark fs-2"></i>
                        <h5 class="mt-3 text-dark">訊息已成功傳送</h5>
                        <p class="mb-0 text-dark mt-2">感謝 ${name} 的來信，我們將盡快回覆您。</p>
                    </div>
                `;
                contactForm.reset();
            }
        });
    }
});
