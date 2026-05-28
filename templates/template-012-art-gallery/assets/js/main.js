// Art Gallery Interactive Script - Antigravity Team
document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Drawer Navigation
    const burgerBtn = document.getElementById('gallery-burger-btn');
    const closeBtn = document.getElementById('gallery-drawer-close');
    const drawer = document.getElementById('gallery-drawer');
    const overlay = document.getElementById('gallery-overlay');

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
    const questions = document.querySelectorAll('.gallery-faq-q');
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

    // 3. Ticket & Audio Guide Budget Calculator
    const calcForm = document.getElementById('gallery-calc-form');
    const totalElem = document.getElementById('calc-total');

    if (calcForm && totalElem) {
        const updateBudget = () => {
            const ticketSelect = document.getElementById('calc-ticket');
            const ticketPrice = parseInt(ticketSelect.options[ticketSelect.selectedIndex].getAttribute('data-price')) || 300;
            const qty = parseInt(document.getElementById('calc-qty').value) || 1;

            const audio = document.getElementById('calc-audio').checked ? 150 : 0;

            const total = (ticketPrice * qty) + (audio * qty);
            totalElem.innerText = `NT$ ${total.toLocaleString()}`;
        };

        calcForm.addEventListener('change', updateBudget);
        calcForm.addEventListener('input', updateBudget);
        updateBudget(); // initial call
    }

    // 4. VIP Booking Form Mock
    const bookingForm = document.getElementById('gallery-booking-form');
    const bookingFeedback = document.getElementById('gallery-booking-feedback');

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('booking-name')?.value || '貴賓';
            const date = document.getElementById('booking-date')?.value || '';
            const type = document.getElementById('booking-tour-type')?.options[document.getElementById('booking-tour-type').selectedIndex].text || '導覽';
            
            if (bookingFeedback) {
                bookingFeedback.innerHTML = `
                    <div class="p-4 border mb-4 text-center" style="background: rgba(249, 115, 22, 0.05); border-color: var(--gallery-primary) !important; border-radius: 4px;">
                        <i class="bi bi-ticket-perforated-fill text-warning fs-1" style="color: var(--gallery-primary) !important;"></i>
                        <h4 class="mt-3 text-white">VIP 專場導覽登錄成功</h4>
                        <p class="mb-0 text-muted small mt-2">
                            尊敬的 ${name} 貴賓您好，我們已為您登記於 ${date} 的【${type}】。專屬藝術顧問將在 24 小時內聯絡您，確認時間並寄送電子入場憑證。
                        </p>
                    </div>
                `;
                bookingForm.reset();
                if (calcForm) updateBudget(); // reset calculations
            }
        });
    }

    // 5. Contact Form Mock
    const contactForm = document.getElementById('gallery-contact-form');
    const contactFeedback = document.getElementById('gallery-contact-feedback');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('contact-name')?.value || '訪客';
            if (contactFeedback) {
                contactFeedback.innerHTML = `
                    <div class="p-4 border text-center mb-4" style="background: rgba(249, 115, 22, 0.05); border-color: var(--gallery-primary) !important; border-radius: 4px;">
                        <i class="bi bi-chat-heart text-warning fs-1" style="color: var(--gallery-primary) !important;"></i>
                        <h4 class="mt-2 text-white">來信已送出</h4>
                        <p class="mb-0 text-muted small mt-1">
                            感謝 ${name} 的聯絡。畫廊策展部專員將儘速回覆您的洽詢。
                        </p>
                    </div>
                `;
                contactForm.reset();
            }
        });
    }
});
