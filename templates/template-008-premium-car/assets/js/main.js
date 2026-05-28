// Premium Car Interactive Engine - Antigravity Team
document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Drawer Navigation
    const burgerBtn = document.getElementById('car-burger-btn');
    const closeBtn = document.getElementById('car-drawer-close');
    const drawer = document.getElementById('car-drawer');
    const overlay = document.getElementById('car-overlay');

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

    // 2. Tab Spec Switcher (e.g. index/services page)
    const tabButtons = document.querySelectorAll('.car-tab-btn');
    const tabContents = document.querySelectorAll('.car-tab-content');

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
    const questions = document.querySelectorAll('.car-faq-q');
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

    // 4. Custom Configuration Price Estimator
    const configForm = document.getElementById('car-config-form');
    const basePriceElem = document.getElementById('config-base-price');
    const optionsPriceElem = document.getElementById('config-options-price');
    const totalPriceElem = document.getElementById('config-total-price');

    if (configForm && basePriceElem && optionsPriceElem && totalPriceElem) {
        const updatePrice = () => {
            const basePrice = parseInt(basePriceElem.getAttribute('data-price')) || 5200000;
            let optionsTotal = 0;

            // Query checked checkboxes or selected options
            const inputs = configForm.querySelectorAll('input[type="checkbox"]:checked, select');
            inputs.forEach(input => {
                let val = 0;
                if (input.tagName === 'SELECT') {
                    const selectedOpt = input.options[input.selectedIndex];
                    val = parseInt(selectedOpt.getAttribute('data-price')) || 0;
                } else {
                    val = parseInt(input.getAttribute('data-price')) || 0;
                }
                optionsTotal += val;
            });

            const total = basePrice + optionsTotal;
            optionsPriceElem.innerText = `NT$ ${optionsTotal.toLocaleString()}`;
            totalPriceElem.innerText = `NT$ ${total.toLocaleString()}`;
        };

        configForm.addEventListener('change', updatePrice);
        updatePrice(); // initial call
    }

    // 5. Test Drive Booking Form Mock
    const bookingForm = document.getElementById('car-booking-form');
    const bookingFeedback = document.getElementById('car-booking-feedback');

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('booking-name')?.value || '貴賓';
            const model = document.getElementById('booking-model')?.options[document.getElementById('booking-model').selectedIndex].text || '車款';
            const date = document.getElementById('booking-date')?.value || '';
            
            if (bookingFeedback) {
                bookingFeedback.innerHTML = `
                    <div class="p-4 border mb-4 text-center" style="background: rgba(225, 29, 72, 0.05); border-color: var(--car-primary) !important; border-radius: 8px;">
                        <i class="bi bi-calendar-check text-danger fs-1"></i>
                        <h4 class="mt-3 text-white">預約試駕成功！</h4>
                        <p class="mb-0 text-muted small mt-2">
                            尊榮貴賓 ${name} 您好，已為您預約 ${date} 現場試駕【${model}】。專屬銷售顧問將在 24 小時內與您致電聯絡，確認到場時段。
                        </p>
                    </div>
                `;
                bookingForm.reset();
                if (configForm) updatePrice(); // reset price too if applicable
            }
        });
    }

    // 6. Contact Form Mock
    const contactForm = document.getElementById('car-contact-form');
    const contactFeedback = document.getElementById('car-contact-feedback');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('contact-name')?.value || '貴賓';
            if (contactFeedback) {
                contactFeedback.innerHTML = `
                    <div class="p-4 border text-center mb-4" style="background: rgba(225, 29, 72, 0.05); border-color: var(--car-primary) !important; border-radius: 8px;">
                        <i class="bi bi-check2-circle text-danger fs-1"></i>
                        <h4 class="mt-2 text-white">訊息已傳送</h4>
                        <p class="mb-0 text-muted small mt-1">
                            感謝 ${name} 的聯絡。我們已收到您的諮詢，服務專員將儘速回覆。
                        </p>
                    </div>
                `;
                contactForm.reset();
            }
        });
    }
});
