// Architecture Dark Interactive Script - Antigravity Team
document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Drawer Navigation
    const burgerBtn = document.getElementById('arch-burger-btn');
    const closeBtn = document.getElementById('arch-drawer-close');
    const drawer = document.getElementById('arch-drawer');
    const overlay = document.getElementById('arch-overlay');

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
    const questions = document.querySelectorAll('.arch-faq-q');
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

    // 3. Project Budget Cost Estimator Calculator
    const calcForm = document.getElementById('arch-calc-form');
    const designFeeElem = document.getElementById('calc-design-fee');
    const constructionFeeElem = document.getElementById('calc-construction-fee');
    const totalBudgetElem = document.getElementById('calc-total-budget');

    if (calcForm && designFeeElem && constructionFeeElem && totalBudgetElem) {
        const calculateBudget = () => {
            const area = parseFloat(document.getElementById('calc-area')?.value) || 30; // default 30 ping
            const type = document.getElementById('calc-type')?.value || 'both'; // both / arch / interior
            const level = document.getElementById('calc-level')?.value || 'premium'; // standard / premium / luxury

            let designRate = 8000; // per ping
            let constructionRate = 120000; // per ping

            if (type === 'arch') {
                designRate = 12000;
                constructionRate = 150000;
            } else if (type === 'both') {
                designRate = 15000;
                constructionRate = 180000;
            }

            // Adjust by level
            if (level === 'standard') {
                designRate *= 0.8;
                constructionRate *= 0.8;
            } else if (level === 'luxury') {
                designRate *= 1.5;
                constructionRate *= 1.6;
            }

            const designFee = Math.round(area * designRate);
            const constructionFee = Math.round(area * constructionRate);
            const total = designFee + constructionFee;

            designFeeElem.innerText = `NT$ ${designFee.toLocaleString()}`;
            constructionFeeElem.innerText = `NT$ ${constructionFee.toLocaleString()}`;
            totalBudgetElem.innerText = `NT$ ${total.toLocaleString()}`;
        };

        calcForm.addEventListener('input', calculateBudget);
        calcForm.addEventListener('change', calculateBudget);
        calculateBudget(); // initial call
    }

    // 4. Design Inquiry Form Mock
    const bookingForm = document.getElementById('arch-booking-form');
    const bookingFeedback = document.getElementById('arch-booking-feedback');

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('booking-name')?.value || '委託人';
            const type = document.getElementById('booking-project-type')?.options[document.getElementById('booking-project-type').selectedIndex].text || '建案';
            
            if (bookingFeedback) {
                bookingFeedback.innerHTML = `
                    <div class="p-4 border mb-4 text-center" style="background: rgba(202, 138, 4, 0.05); border-color: var(--arch-primary) !important; border-radius: 4px;">
                        <i class="bi bi-file-earmark-ruled text-warning fs-1"></i>
                        <h4 class="mt-3 text-white">設計委託提案已登記</h4>
                        <p class="mb-0 text-muted small mt-2">
                            尊敬的 ${name} 貴賓您好，我們已收到您的【${type}】空間委託需求。資深建築師將在 48 小時內主動與您連繫，確認現勘與提案時段。
                        </p>
                    </div>
                `;
                bookingForm.reset();
            }
        });
    }

    // 5. Contact Form Mock
    const contactForm = document.getElementById('arch-contact-form');
    const contactFeedback = document.getElementById('arch-contact-feedback');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('contact-name')?.value || '訪客';
            if (contactFeedback) {
                contactFeedback.innerHTML = `
                    <div class="p-4 border text-center mb-4" style="background: rgba(202, 138, 4, 0.05); border-color: var(--arch-primary) !important; border-radius: 4px;">
                        <i class="bi bi-envelope-check text-warning fs-1"></i>
                        <h4 class="mt-2 text-white">聯絡訊息已傳送</h4>
                        <p class="mb-0 text-muted small mt-1">
                            感謝您的來信。工坊秘書將儘速回覆您的洽詢。
                        </p>
                    </div>
                `;
                contactForm.reset();
            }
        });
    }
});
