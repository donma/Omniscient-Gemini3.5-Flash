// Fitness Coach JS - Antigravity Team
document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Drawer Navigation
    const burgerBtn = document.getElementById('fit-burger-btn');
    const closeBtn = document.getElementById('fit-drawer-close');
    const drawer = document.getElementById('fit-drawer');
    const overlay = document.getElementById('fit-overlay');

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
    const questions = document.querySelectorAll('.fit-accordion-question');
    questions.forEach(q => {
        q.addEventListener('click', () => {
            const answer = q.nextElementSibling;
            const icon = q.querySelector('i');
            if (answer.style.display === 'block') {
                answer.style.display = 'none';
                if (icon) {
                    icon.classList.remove('bi-dash-lg');
                    icon.classList.add('bi-plus-lg');
                }
            } else {
                answer.style.display = 'block';
                if (icon) {
                    icon.classList.remove('bi-plus-lg');
                    icon.classList.add('bi-dash-lg');
                }
            }
        });
    });

    // 3. Calorie & Goal Booking Form Mock
    const fitForm = document.getElementById('fit-booking-form');
    if (fitForm) {
        fitForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('fit-name')?.value || '運動者';
            const weight = document.getElementById('fit-weight')?.value || '70';
            const goal = document.getElementById('fit-goal')?.value || '增肌減脂';
            const feedback = document.getElementById('fit-booking-feedback');

            if (feedback) {
                // Calculate rough target protein
                const targetProtein = Math.round(weight * 1.8);
                feedback.innerHTML = `
                    <div class="p-4 border rounded text-center" style="background: rgba(204, 255, 0, 0.05); border-color: var(--fit-primary) !important;">
                        <i class="bi bi-fire text-primary fs-1"></i>
                        <h4 class="mt-3 text-primary font-impact">評估表已成功遞交！</h4>
                        <p class="mb-0 text-white mt-2">
                            你好 ${name}，根據您的目標 [${goal}]，初步建議每日蛋白質攝取量為 ${targetProtein}g。教練將在 12 小時內聯絡您，安排免費 30 分鐘一對一諮詢與體態評估。
                        </p>
                    </div>
                `;
                fitForm.reset();
            }
        });
    }

    // 4. Contact / Message Mock
    const contactForm = document.getElementById('fit-contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('contact-name')?.value || '訪客';
            const feedback = document.getElementById('fit-contact-feedback');
            if (feedback) {
                feedback.innerHTML = `
                    <div class="p-4 border rounded text-center mt-3" style="background: rgba(204, 255, 0, 0.05); border-color: var(--fit-primary) !important;">
                        <i class="bi bi-envelope-check-fill text-primary fs-2"></i>
                        <h5 class="mt-3 text-primary font-impact">訊息已送出</h5>
                        <p class="mb-0 text-white mt-2">我們已收到 ${name} 的訊息，私教團隊將盡快回覆您。</p>
                    </div>
                `;
                contactForm.reset();
            }
        });
    }
});
