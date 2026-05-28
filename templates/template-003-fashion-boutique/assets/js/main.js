// Fashion Boutique JS - Antigravity Team
document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Drawer Navigation
    const burgerBtn = document.getElementById('fashion-burger-btn');
    const closeBtn = document.getElementById('fashion-drawer-close');
    const drawer = document.getElementById('fashion-drawer');
    const overlay = document.getElementById('fashion-overlay');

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
    const questions = document.querySelectorAll('.fashion-accordion-question');
    questions.forEach(q => {
        q.addEventListener('click', () => {
            const answer = q.nextElementSibling;
            const icon = q.querySelector('.accordion-icon');
            if (answer.style.display === 'block') {
                answer.style.display = 'none';
                if (icon) icon.className = 'accordion-icon bi bi-plus-lg';
            } else {
                answer.style.display = 'block';
                if (icon) icon.className = 'accordion-icon bi bi-dash-lg';
            }
        });
    });

    // 3. Simple Hero Slider / Crossfade
    const heroSlides = document.querySelectorAll('.fashion-hero-slide');
    let currentSlide = 0;
    if (heroSlides.length > 1) {
        // Hide all except first
        heroSlides.forEach((slide, i) => {
            if (i !== 0) slide.style.display = 'none';
        });

        setInterval(() => {
            heroSlides[currentSlide].style.display = 'none';
            currentSlide = (currentSlide + 1) % heroSlides.length;
            heroSlides[currentSlide].style.display = 'flex';
        }, 5000);
    }

    // 4. Runway/Fit Booking Mock
    const bookingForm = document.getElementById('fashion-booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('booking-name')?.value || '貴賓';
            const date = document.getElementById('booking-date')?.value || '';
            const feedback = document.getElementById('fashion-booking-feedback');
            if (feedback) {
                feedback.innerHTML = `
                    <div class="p-4 border border-white text-center mt-3" style="background: rgba(255,255,255,0.05);">
                        <i class="bi bi-calendar-check text-white fs-2"></i>
                        <h5 class="mt-3 text-white">專屬預約已為您排程</h5>
                        <p class="mb-0 text-white mt-2">尊貴的 ${name} 您好，我們已登記您於 ${date} 的私人展示預約。時尚顧問將於 24 小時內與您電話確認行程。</p>
                    </div>
                `;
                bookingForm.reset();
            }
        });
    }

    // 5. Contact / Message Mock
    const contactForm = document.getElementById('fashion-contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('contact-name')?.value || '訪客';
            const feedback = document.getElementById('fashion-contact-feedback');
            if (feedback) {
                feedback.innerHTML = `
                    <div class="p-4 border border-white text-center mt-3" style="background: rgba(255,255,255,0.05);">
                        <i class="bi bi-envelope-check text-white fs-3"></i>
                        <h6 class="mt-3 text-white">留言已傳送</h6>
                        <p class="mb-0 text-white small mt-1">感謝 ${name} 的來信，客服團隊將盡速與您聯繫。</p>
                    </div>
                `;
                contactForm.reset();
            }
        });
    }
});
