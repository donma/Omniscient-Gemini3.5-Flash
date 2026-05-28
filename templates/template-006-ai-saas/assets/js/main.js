// T006 AI SaaS - Main JavaScript

document.addEventListener('DOMContentLoaded', () => {
    // 1. Drawer Toggle
    const burgerBtn = document.getElementById('tech-burger-btn');
    const closeBtn = document.getElementById('tech-drawer-close');
    const drawer = document.getElementById('tech-drawer');
    const overlay = document.getElementById('tech-overlay');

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
    const questions = document.querySelectorAll('.tech-faq-question');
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

    // 3. Demo Booking Form Mock
    const demoForm = document.getElementById('tech-demo-form');
    if (demoForm) {
        demoForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('demo-name')?.value || '貴賓';
            const email = document.getElementById('demo-email')?.value || '';
            const feedback = document.getElementById('tech-demo-feedback');
            
            if (feedback) {
                feedback.innerHTML = `
                    <div class="p-4 border rounded border-info text-center" style="background: rgba(6, 182, 212, 0.1);">
                        <i class="bi bi-calendar-check-fill text-info fs-1"></i>
                        <h4 class="mt-3 text-info">Demo 預約成功！</h4>
                        <p class="mb-0 text-light mt-2">親愛的 ${name}，我們已傳送確認信至 ${email}，我們將在 24 小時內與您聯繫確認簡報細節。</p>
                    </div>
                `;
                demoForm.reset();
            }
        });
    }

    // 4. Contact Form Mock
    const contactForm = document.getElementById('tech-contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('contact-name')?.value || '貴賓';
            const feedback = document.getElementById('tech-contact-feedback');
            if (feedback) {
                feedback.innerHTML = `
                    <div class="p-4 border rounded border-success text-center mt-3" style="background: rgba(16, 185, 129, 0.1);">
                        <i class="bi bi-envelope-check-fill text-success fs-2"></i>
                        <h5 class="mt-3 text-success">諮詢已成功送出</h5>
                        <p class="mb-0 text-light mt-2">感謝 ${name} 的來信，技術支援小組將盡速回覆您。</p>
                    </div>
                `;
                contactForm.reset();
            }
        });
    }
});
