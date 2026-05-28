/* T014 Family Clinic — Main JS */
(function() {
    'use strict';

    // ─── Mobile Drawer ───
    const burgerBtn = document.getElementById('clinic-burger-btn');
    const overlay   = document.getElementById('clinic-overlay');
    const drawer    = document.getElementById('clinic-drawer');
    const closeBtn  = document.getElementById('clinic-drawer-close');

    function openDrawer() {
        overlay.classList.add('active');
        drawer.classList.add('open');
        document.body.style.overflow = 'hidden';
    }
    function closeDrawer() {
        overlay.classList.remove('active');
        drawer.classList.remove('open');
        document.body.style.overflow = '';
    }

    if (burgerBtn) burgerBtn.addEventListener('click', openDrawer);
    if (closeBtn)  closeBtn.addEventListener('click',  closeDrawer);
    if (overlay)   overlay.addEventListener('click',   closeDrawer);

    // ─── FAQ Accordion ───
    document.querySelectorAll('.clinic-faq-q').forEach(q => {
        q.addEventListener('click', function() {
            const id  = this.dataset.faq;
            const ans = document.getElementById('faq-' + id);
            const icon = document.getElementById('faq-icon-' + id);
            if (!ans) return;
            const isOpen = ans.style.display === 'block';
            // close all
            document.querySelectorAll('.clinic-faq-a').forEach(a => a.style.display = 'none');
            document.querySelectorAll('.clinic-faq-q i').forEach(i => { i.className = 'bi bi-plus-circle fs-5'; i.style.color = ''; });
            // open clicked
            if (!isOpen) {
                ans.style.display = 'block';
                if (icon) { icon.className = 'bi bi-dash-circle fs-5'; icon.style.color = 'var(--clinic-primary)'; }
            }
        });
    });

    // ─── Health Risk Calculator ───
    const riskForm = document.getElementById('health-risk-form');
    if (riskForm) {
        riskForm.addEventListener('input', calcRisk);
        riskForm.addEventListener('change', calcRisk);
    }

    function calcRisk() {
        const age    = parseInt(document.getElementById('risk-age')?.value) || 0;
        const bmi    = parseFloat(document.getElementById('risk-bmi')?.value) || 0;
        const smoke  = document.getElementById('risk-smoke')?.value === 'yes';
        const bp     = document.getElementById('risk-bp')?.value === 'yes';
        const dm     = document.getElementById('risk-diabetes')?.value === 'yes';
        const exercise = document.getElementById('risk-exercise')?.value || 'moderate';
        const resultBox = document.getElementById('risk-result');
        if (!resultBox) return;

        let score = 0;
        if (age >= 50) score += 2; else if (age >= 35) score += 1;
        if (bmi > 30) score += 2; else if (bmi > 25) score += 1;
        if (smoke) score += 2;
        if (bp)    score += 2;
        if (dm)    score += 2;
        if (exercise === 'low') score += 1;
        if (exercise === 'none') score += 2;

        let level = '', color = '', advice = '';
        if (score <= 2) {
            level = '低風險 Low Risk'; color = 'var(--clinic-secondary)';
            advice = '您目前的健康指標良好！建議每年一次例行健檢，維持現有的健康生活習慣。';
        } else if (score <= 5) {
            level = '中等風險 Moderate Risk'; color = '#f59e0b';
            advice = '部分健康指標需要關注，建議半年健檢一次，並諮詢家庭醫師規劃個人化的預防保健方案。';
        } else {
            level = '高風險 High Risk'; color = '#ef4444';
            advice = '您有多項健康風險因子，強烈建議盡快預約醫師諮詢，進行完整健康評估並擬定管理計畫。';
        }

        resultBox.innerHTML = `
            <div style="font-size:1.1rem; font-weight:800; color:${color}; margin-bottom:0.5rem;">${level}</div>
            <div style="font-size:0.85rem; color:var(--clinic-text-muted);">${advice}</div>
        `;
        resultBox.style.borderColor = color;
    }

    // ─── Header scroll shadow ───
    const header = document.querySelector('.clinic-header');
    if (header) {
        window.addEventListener('scroll', () => {
            header.style.boxShadow = window.scrollY > 30
                ? '0 4px 20px rgba(42,123,181,0.12)'
                : '0 2px 12px rgba(42,123,181,0.07)';
        });
    }

})();
