// Night Spa Zen Interactive Script - Antigravity Team
document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Drawer Navigation
    const burgerBtn = document.getElementById('spa-burger-btn');
    const closeBtn = document.getElementById('spa-drawer-close');
    const drawer = document.getElementById('spa-drawer');
    const overlay = document.getElementById('spa-overlay');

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
    const questions = document.querySelectorAll('.spa-faq-q');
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

    // 3. Body Fatigue & Spa Treatment Matcher Calculator
    const calcForm = document.getElementById('spa-calc-form');
    const recomBox = document.getElementById('spa-recom-box');
    const recomTitle = document.getElementById('spa-recom-title');
    const recomPrice = document.getElementById('spa-recom-price');

    if (calcForm && recomTitle && recomPrice) {
        const calculateMatch = () => {
            const level = document.getElementById('calc-level')?.value || 'mild';
            const duration = parseInt(document.getElementById('calc-duration')?.value) || 60;
            const oil = document.getElementById('calc-oil')?.value || 'lavender';
            
            let basePrice = 2200;
            let packageName = "靜心芬多精草本療程";

            if (level === 'medium') {
                basePrice = 2800;
                packageName = "深夜經絡熱石深層釋壓療程";
            } else if (level === 'extreme') {
                basePrice = 3600;
                packageName = "奢華五感蓮華湯屋禪修套裝";
            }

            // Duration multipliers
            let durationCost = 0;
            if (duration === 90) {
                durationCost = 1000;
            } else if (duration === 120) {
                durationCost = 1800;
            }

            // Oil premium
            let oilCost = 0;
            if (oil === 'rosewood') oilCost = 300;
            if (oil === 'sandalwood') oilCost = 500;

            const total = basePrice + durationCost + oilCost;
            recomTitle.innerText = `${packageName} (${duration}分鐘)`;
            recomPrice.innerText = `NT$ ${total.toLocaleString()}`;
        };

        calcForm.addEventListener('change', calculateMatch);
        calculateMatch(); // initial match
    }

    // 4. Booking Form Mock
    const bookingForm = document.getElementById('spa-booking-form');
    const bookingFeedback = document.getElementById('spa-booking-feedback');

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('booking-name')?.value || '來賓';
            const treatment = document.getElementById('booking-treatment')?.options[document.getElementById('booking-treatment').selectedIndex].text || '療程';
            const date = document.getElementById('booking-date')?.value || '';
            const time = document.getElementById('booking-time')?.value || '';

            if (bookingFeedback) {
                bookingFeedback.innerHTML = `
                    <div class="p-4 border mb-4 text-center" style="background: rgba(20, 184, 166, 0.05); border-color: var(--spa-primary) !important; border-radius: 8px;">
                        <i class="bi bi-calendar-heart text-success fs-1"></i>
                        <h4 class="mt-3 text-white">療程預約登記成功</h4>
                        <p class="mb-0 text-muted small mt-2">
                            親愛的 ${name} 您好，已為您登記於 ${date} ${time} 進行【${treatment}】。我們將發送簡訊確認碼，請留意您的手機訊息。
                        </p>
                    </div>
                `;
                bookingForm.reset();
            }
        });
    }

    // 5. Contact Form Mock
    const contactForm = document.getElementById('spa-contact-form');
    const contactFeedback = document.getElementById('spa-contact-feedback');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('contact-name')?.value || '來賓';
            if (contactFeedback) {
                contactFeedback.innerHTML = `
                    <div class="p-4 border text-center mb-4" style="background: rgba(20, 184, 166, 0.05); border-color: var(--spa-primary) !important; border-radius: 8px;">
                        <i class="bi bi-check2-circle text-success fs-1"></i>
                        <h4 class="mt-2 text-white">訊息已安全寄出</h4>
                        <p class="mb-0 text-muted small mt-1">
                            感謝您的來信。禪修山莊專員將於營業時間內儘快與您連繫。
                        </p>
                    </div>
                `;
                contactForm.reset();
            }
        });
    }
});
