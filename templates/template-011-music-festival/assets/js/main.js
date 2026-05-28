// Music Festival Interactive Engine - Antigravity Team
document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Drawer Navigation
    const burgerBtn = document.getElementById('fest-burger-btn');
    const closeBtn = document.getElementById('fest-drawer-close');
    const drawer = document.getElementById('fest-drawer');
    const overlay = document.getElementById('fest-overlay');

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

    // 2. Timetable Day Switcher Tabs
    const tabButtons = document.querySelectorAll('.fest-tab-btn');
    const tabContents = document.querySelectorAll('.fest-tab-content');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            
            tabButtons.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            const targetContent = document.getElementById(targetId);
            if (targetContent) targetContent.classList.add('active');
        });
    });

    // 3. FAQ Accordion
    const questions = document.querySelectorAll('.fest-faq-q');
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

    // 4. Ticket Checkout Calculator
    const checkoutForm = document.getElementById('fest-checkout-form');
    const totalElem = document.getElementById('calc-total-price');

    if (checkoutForm && totalElem) {
        const updateBudget = () => {
            const typeSelect = document.getElementById('calc-ticket-type');
            const ticketPrice = parseInt(typeSelect.options[typeSelect.selectedIndex].getAttribute('data-price')) || 2200;
            const qty = parseInt(document.getElementById('calc-qty').value) || 1;

            const camping = document.getElementById('calc-camping').checked ? 1500 : 0;
            const shuttle = document.getElementById('calc-shuttle').checked ? 400 : 0;

            const total = (ticketPrice * qty) + camping + shuttle;
            totalElem.innerText = `NT$ ${total.toLocaleString()}`;
        };

        checkoutForm.addEventListener('change', updateBudget);
        checkoutForm.addEventListener('input', updateBudget);
        updateBudget(); // initial call
    }

    // 5. Booking Pre-Sale Ticket Form Mock
    const bookingForm = document.getElementById('fest-booking-form');
    const bookingFeedback = document.getElementById('fest-booking-feedback');

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('booking-name')?.value || '樂迷';
            const qty = document.getElementById('booking-qty')?.value || '1';
            const type = document.getElementById('booking-ticket-type')?.options[document.getElementById('booking-ticket-type').selectedIndex].text || '單日票';

            if (bookingFeedback) {
                bookingFeedback.innerHTML = `
                    <div class="p-4 border mb-4 text-center" style="background: rgba(132, 204, 22, 0.05); border-color: var(--fest-secondary) !important; border-radius: 6px;">
                        <i class="bi bi-qr-code text-success fs-1" style="color: var(--fest-secondary) !important;"></i>
                        <h4 class="mt-3 text-white">搶票登記預約成功</h4>
                        <p class="mb-0 text-muted small mt-2">
                            親愛的 ${name} 您好，已為您搶購【${type}】共 ${qty} 張。專屬付款虛擬帳號已傳送至您的手機簡訊，請於 10 分鐘內完成匯款以保留票券。
                        </p>
                    </div>
                `;
                bookingForm.reset();
                if (checkoutForm) updateBudget(); // reset calculations
            }
        });
    }

    // 6. Contact Organizer Form Mock
    const contactForm = document.getElementById('fest-contact-form');
    const contactFeedback = document.getElementById('fest-contact-feedback');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('contact-name')?.value || '訪客';
            if (contactFeedback) {
                contactFeedback.innerHTML = `
                    <div class="p-4 border text-center mb-4" style="background: rgba(168, 85, 247, 0.05); border-color: var(--fest-primary) !important; border-radius: 6px;">
                        <i class="bi bi-send-check text-primary fs-1" style="color: var(--fest-primary) !important;"></i>
                        <h4 class="mt-2 text-white">留言已送出</h4>
                        <p class="mb-0 text-muted small mt-1">
                            感謝您的聯絡。大會客服小組將儘速與您聯繫。
                        </p>
                    </div>
                `;
                contactForm.reset();
            }
        });
    }
});
