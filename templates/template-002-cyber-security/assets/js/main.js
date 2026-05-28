// Cyber Security Template JS - Antigravity Team
document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Navigation Drawer
    const burgerBtn = document.getElementById('cyber-burger-btn');
    const closeBtn = document.getElementById('cyber-drawer-close');
    const drawer = document.getElementById('cyber-drawer');
    const overlay = document.getElementById('cyber-overlay');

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
    const questions = document.querySelectorAll('.cyber-accordion-question');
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

    // 3. Interactive Threat Simulator Mock (Homepage & Audit Page)
    const runScanBtn = document.getElementById('cyber-run-scan');
    const terminalBody = document.getElementById('cyber-terminal-body');

    if (runScanBtn && terminalBody) {
        runScanBtn.addEventListener('click', () => {
            runScanBtn.disabled = true;
            runScanBtn.innerText = '執行弱點掃描中...';
            terminalBody.innerHTML = `<span class="text-white">> 初始化核心防禦檢測組件...</span>\n`;
            
            const steps = [
                "> 正在讀取防火牆存取控制列表...",
                "> 正在掃描端點連接埠安全性...",
                "> 威脅情資對比資料庫連線中...",
                "> [WARN] 發現 port 443 存在潛在的未授權要求嘗試",
                "> [OK] 惡意代碼靜態特徵匹配完成",
                "> [OK] SSL 憑證金鑰強度檢測通過 (AES-256)",
                "> [INFO] 已驗證防火牆入侵防禦系統運作狀態",
                "> 報告產生完成：共發現 0 個致命威脅，1 個低風險警告。"
            ];

            let index = 0;
            const interval = setInterval(() => {
                if (index < steps.length) {
                    terminalBody.innerHTML += `<span>${steps[index]}</span>\n`;
                    terminalBody.scrollTop = terminalBody.scrollHeight;
                    index++;
                } else {
                    clearInterval(interval);
                    runScanBtn.disabled = false;
                    runScanBtn.innerText = '重啟防禦掃描';
                }
            }, 600);
        });
    }

    // 4. Vulnerability Assessment Booking Form Mock
    const auditForm = document.getElementById('cyber-audit-form');
    if (auditForm) {
        auditForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const company = document.getElementById('audit-company')?.value || '企業客戶';
            const feedback = document.getElementById('cyber-audit-feedback');
            if (feedback) {
                feedback.innerHTML = `
                    <div class="p-4 border rounded text-center" style="background: rgba(0, 255, 102, 0.05); border-color: var(--cyber-success) !important;">
                        <i class="bi bi-shield-fill-check text-success fs-1"></i>
                        <h4 class="mt-3 text-success">預約諮詢已排程！</h4>
                        <p class="mb-0 text-white mt-2">我們已收到來自 ${company} 的合規與威脅分析需求，資安架構師將在 12 小時內為您指派負責專員。</p>
                    </div>
                `;
                auditForm.reset();
            }
        });
    }

    // 5. Emergency Incident Response Form Mock
    const irForm = document.getElementById('cyber-ir-form');
    if (irForm) {
        irForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const contactName = document.getElementById('ir-contact')?.value || '負責人';
            const level = document.getElementById('ir-level')?.value || 'HIGH';
            const feedback = document.getElementById('cyber-ir-feedback');
            if (feedback) {
                feedback.innerHTML = `
                    <div class="p-4 border rounded text-center mt-3" style="background: rgba(255, 0, 85, 0.05); border-color: var(--cyber-danger) !important;">
                        <i class="bi bi-exclamation-triangle-fill text-danger fs-2"></i>
                        <h5 class="mt-3 text-danger">紅色警戒 IR-ROOM 已開啟</h5>
                        <p class="mb-0 text-white mt-2">已為 ${contactName} 建立層級 ${level} 安全防堵小組。熱線電話將立即撥打，或請撥打專線: 0800-999-666。</p>
                    </div>
                `;
                irForm.reset();
            }
        });
    }
});
