// Film Studio JS - Antigravity Team
document.addEventListener('DOMContentLoaded', () => {
    // 1. Fullscreen Menu Overlay Toggle
    const triggerBtn = document.getElementById('film-menu-trigger');
    const closeMenuBtn = document.getElementById('film-menu-close');
    const menuOverlay = document.getElementById('film-menu-overlay');

    if (triggerBtn && menuOverlay) {
        triggerBtn.addEventListener('click', () => {
            menuOverlay.classList.add('open');
        });
    }

    if (closeMenuBtn && menuOverlay) {
        closeMenuBtn.addEventListener('click', () => {
            menuOverlay.classList.remove('open');
        });
    }

    // 2. Video Player Modal Popup Simulator
    const playTriggers = document.querySelectorAll('.play-trigger');
    const videoModal = document.getElementById('film-video-modal');
    const videoModalClose = document.getElementById('film-video-modal-close');
    const mockPlayerTitle = document.getElementById('film-mock-player-title');

    if (playTriggers && videoModal) {
        playTriggers.forEach(trigger => {
            trigger.addEventListener('click', () => {
                const title = trigger.getAttribute('data-title') || '作品精選集';
                if (mockPlayerTitle) mockPlayerTitle.innerText = title;
                videoModal.style.display = 'flex';
            });
        });
    }

    if (videoModalClose && videoModal) {
        videoModalClose.addEventListener('click', () => {
            videoModal.style.display = 'none';
        });
    }

    // 3. FAQ Accordion
    const questions = document.querySelectorAll('.film-faq-question');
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

    // 4. Shooting Reservation Booking Form Mock
    const bookingForm = document.getElementById('film-booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const company = document.getElementById('booking-company')?.value || '製片方';
            const projectType = document.getElementById('booking-type')?.value || '影片拍攝';
            const feedback = document.getElementById('film-booking-feedback');
            
            if (feedback) {
                feedback.innerHTML = `
                    <div class="p-4 border text-center" style="background: rgba(255, 59, 48, 0.05); border-color: var(--film-accent) !important;">
                        <i class="bi bi-camera-reels-fill text-danger fs-1"></i>
                        <h4 class="mt-3 text-danger font-weight-bold">製片洽談已啟動！</h4>
                        <p class="mb-0 text-white mt-2">
                            我們已受理來自 ${company} 的 [${projectType}] 攝製申請。監製主管將在 24 小時內與您聯繫對接，安排腳本大綱討論會。
                        </p>
                    </div>
                `;
                bookingForm.reset();
            }
        });
    }

    // 5. Contact Form Mock
    const contactForm = document.getElementById('film-contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('contact-name')?.value || '訪客';
            const feedback = document.getElementById('film-contact-feedback');
            if (feedback) {
                feedback.innerHTML = `
                    <div class="p-4 border text-center mt-3" style="background: rgba(255, 59, 48, 0.05); border-color: var(--film-accent) !important;">
                        <i class="bi bi-send-check-fill text-danger fs-2"></i>
                        <h5 class="mt-3 text-danger">訊息已成功傳送</h5>
                        <p class="mb-0 text-white mt-2">感謝 ${name} 的來信，我們將盡快回覆您。</p>
                    </div>
                `;
                contactForm.reset();
            }
        });
    }
});
