// Jazz Club JS - Antigravity Team
document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Drawer Navigation
    const burgerBtn = document.getElementById('jazz-burger-btn');
    const closeBtn = document.getElementById('jazz-drawer-close');
    const drawer = document.getElementById('jazz-drawer');
    const overlay = document.getElementById('jazz-overlay');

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
    const questions = document.querySelectorAll('.jazz-faq-question');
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

    // 3. Retro Vinyl Player Music Simulator
    const playBtn = document.getElementById('jazz-play-btn');
    const vinylRecord = document.getElementById('jazz-vinyl-record');
    const musicStatus = document.getElementById('jazz-music-status');

    if (playBtn && vinylRecord && musicStatus) {
        let isPlaying = false;
        playBtn.addEventListener('click', () => {
            isPlaying = !isPlaying;
            if (isPlaying) {
                vinylRecord.classList.add('playing');
                playBtn.innerText = '暫停音樂';
                musicStatus.innerText = 'NOW PLAYING: "Blue In Green" - Live Saxophone';
                musicStatus.style.color = 'var(--jazz-primary)';
            } else {
                vinylRecord.classList.remove('playing');
                playBtn.innerText = '播放音樂';
                musicStatus.innerText = 'PLAYER IDLE: Click Play to spin vinyl';
                musicStatus.style.color = 'var(--jazz-text-muted)';
            }
        });
    }

    // 4. Gig Booking Ticket Form Mock
    const bookingForm = document.getElementById('jazz-booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('booking-name')?.value || '貴賓';
            const date = document.getElementById('booking-date')?.value || '';
            const qty = document.getElementById('booking-qty')?.value || '1';
            const feedback = document.getElementById('jazz-booking-feedback');
            
            if (feedback) {
                feedback.innerHTML = `
                    <div class="p-4 border text-center" style="background: rgba(197, 160, 89, 0.05); border-color: var(--jazz-primary) !important;">
                        <i class="bi bi-ticket-perforated text-primary fs-1"></i>
                        <h4 class="mt-3 text-primary font-display">入場席位預約成功！</h4>
                        <p class="mb-0 text-white mt-2">
                            親愛的 ${name}，我們已為您保留 ${date} 現場演出共 ${qty} 位座席。入場序號及低消扣抵資訊已透過簡訊傳送。
                        </p>
                    </div>
                `;
                bookingForm.reset();
            }
        });
    }

    // 5. Contact Form Mock
    const contactForm = document.getElementById('jazz-contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('contact-name')?.value || '訪客';
            const feedback = document.getElementById('jazz-contact-feedback');
            if (feedback) {
                feedback.innerHTML = `
                    <div class="p-4 border text-center mt-3" style="background: rgba(197, 160, 89, 0.05); border-color: var(--jazz-primary) !important;">
                        <i class="bi bi-envelope-heart text-primary fs-2"></i>
                        <h5 class="mt-3 text-primary font-display">信件已寄出</h5>
                        <p class="mb-0 text-white mt-2">感謝 ${name} 的來信，我們將於營業時間內盡快與您連繫。</p>
                    </div>
                `;
                contactForm.reset();
            }
        });
    }
});
