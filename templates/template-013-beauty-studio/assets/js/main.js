// T013 Beauty Studio - Main JavaScript

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Drawer Toggle
    const burgerBtn = document.getElementById('beauty-burger-btn');
    const closeBtn = document.getElementById('beauty-drawer-close');
    const drawer = document.getElementById('beauty-drawer');
    const overlay = document.getElementById('beauty-overlay');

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
    const questions = document.querySelectorAll('.beauty-faq-question');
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

    // 3. Treatment Booking Form Mock
    const bookingForm = document.getElementById('beauty-booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('booking-name')?.value || '貴賓';
            const date = document.getElementById('booking-date')?.value || '';
            const feedback = document.getElementById('beauty-booking-feedback');
            
            if (feedback) {
                feedback.innerHTML = `
                    <div class="p-4 border rounded border-success text-center" style="background: rgba(212, 163, 115, 0.1);">
                        <i class="bi bi-calendar-check-fill text-rose fs-1" style="color: var(--primary-rose);"></i>
                        <h4 class="mt-3 text-rose" style="color: var(--primary-rose);">預約申請已送出！</h4>
                        <p class="mb-0 text-dark mt-2">親愛的 ${name}，我們已收到您於 ${date} 的預約申請。美容管家將於 2 小時內與您聯繫確認。</p>
                    </div>
                `;
                bookingForm.reset();
            }
        });
    }

    // 4. Contact Form Mock
    const contactForm = document.getElementById('beauty-contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('contact-name')?.value || '貴賓';
            const feedback = document.getElementById('beauty-contact-feedback');
            if (feedback) {
                feedback.innerHTML = `
                    <div class="p-4 border rounded border-success text-center mt-3" style="background: rgba(212, 163, 115, 0.1);">
                        <i class="bi bi-envelope-check-fill text-rose fs-2" style="color: var(--primary-rose);"></i>
                        <h5 class="mt-3 text-rose" style="color: var(--primary-rose);">訊息已發送</h5>
                        <p class="mb-0 text-dark mt-2">感謝 ${name} 的來信，我們將盡快回覆您。</p>
                    </div>
                `;
                contactForm.reset();
            }
        });
    }
});
