// Helper to parse template tags safely
function getTemplateTags(template) {
    if (Array.isArray(template.tags)) {
        return template.tags;
    }

    if (template.tags && typeof template.tags === 'object') {
        return Object.values(template.tags).flat().filter(Boolean);
    }

    return [];
}

// Global state
let currentFilters = {
    search: '',
    industryCategory: '全部',
    backgroundMode: '全部',
    layoutType: '全部'
};
let currentView = 'grid'; // 'grid' or 'list'

// Initialize Gallery
function initGallery() {
    renderFilters();
    renderTemplates();
    setupEventListeners();
    updateStatistics();
}

// Update counters on Sidebar and Hero
function updateStatistics() {
    const templates = typeof TEMPLATES_DATA !== 'undefined' ? TEMPLATES_DATA : [];
    
    // Total count
    const totalCountEl = document.getElementById('total-templates-count');
    if (totalCountEl) totalCountEl.textContent = templates.length;

    const totalPagesEl = document.getElementById('total-pages-count');
    if (totalPagesEl) totalPagesEl.textContent = templates.length * 12;

    const darkCountEl = document.getElementById('total-dark-count');
    if (darkCountEl) darkCountEl.textContent = templates.filter(t => t.backgroundMode === 'dark').length;

    const lightCountEl = document.getElementById('total-light-count');
    if (lightCountEl) lightCountEl.textContent = templates.filter(t => t.backgroundMode === 'light').length;
}

// Render filter lists with counts
function renderFilters() {
    const templates = typeof TEMPLATES_DATA !== 'undefined' ? TEMPLATES_DATA : [];
    
    // 1. Industry Categories
    const categories = ['全部', ...new Set(templates.map(t => t.industryCategory))];
    const indContainer = document.getElementById('filter-industry-list');
    if (indContainer) {
        indContainer.innerHTML = categories.map(cat => {
            const count = cat === '全部' ? templates.length : templates.filter(t => t.industryCategory === cat).length;
            const activeClass = currentFilters.industryCategory === cat ? 'active' : '';
            return `
                <div class="filter-item ${activeClass}" data-filter-type="industryCategory" data-value="${cat}">
                    <span>${cat}</span>
                    <span class="filter-badge">${count}</span>
                </div>
            `;
        }).join('');
    }

    // 2. Background Mode
    const bgModes = ['全部', 'dark', 'light'];
    const modeLabels = { '全部': '全部', 'dark': '深色底', 'light': '淺色底' };
    const bgContainer = document.getElementById('filter-background-list');
    if (bgContainer) {
        bgContainer.innerHTML = bgModes.map(mode => {
            const count = mode === '全部' ? templates.length : templates.filter(t => t.backgroundMode === mode).length;
            const activeClass = currentFilters.backgroundMode === mode ? 'active' : '';
            return `
                <div class="filter-item ${activeClass}" data-filter-type="backgroundMode" data-value="${mode}">
                    <span>${modeLabels[mode]}</span>
                    <span class="filter-badge">${count}</span>
                </div>
            `;
        }).join('');
    }

    // 3. Layout Types
    const layoutTypes = ['全部', ...new Set(templates.map(t => t.layoutType))];
    const layoutContainer = document.getElementById('filter-layout-list');
    if (layoutContainer) {
        layoutContainer.innerHTML = layoutTypes.map(layout => {
            const count = layout === '全部' ? templates.length : templates.filter(t => t.layoutType === layout).length;
            const activeClass = currentFilters.layoutType === layout ? 'active' : '';
            return `
                <div class="filter-item ${activeClass}" data-filter-type="layoutType" data-value="${layout}">
                    <span>${layout}</span>
                    <span class="filter-badge">${count}</span>
                </div>
            `;
        }).join('');
    }
}

// Render Template Cards
function renderTemplates() {
    const templates = typeof TEMPLATES_DATA !== 'undefined' ? TEMPLATES_DATA : [];
    const container = document.getElementById('templates-container');
    if (!container) return;

    // Filter logic
    const filtered = templates.filter(template => {
        // Search filter
        const matchSearch = currentFilters.search === '' || 
            template.name.toLowerCase().includes(currentFilters.search.toLowerCase()) ||
            template.description.toLowerCase().includes(currentFilters.search.toLowerCase()) ||
            template.industry.toLowerCase().includes(currentFilters.search.toLowerCase()) ||
            getTemplateTags(template).some(tag => tag.toLowerCase().includes(currentFilters.search.toLowerCase()));
        
        // Industry filter
        const matchIndustry = currentFilters.industryCategory === '全部' || template.industryCategory === currentFilters.industryCategory;

        // Background Mode filter
        const matchBg = currentFilters.backgroundMode === '全部' || template.backgroundMode === currentFilters.backgroundMode;

        // Layout Type filter
        const matchLayout = currentFilters.layoutType === '全部' || template.layoutType === currentFilters.layoutType;

        return matchSearch && matchIndustry && matchBg && matchLayout;
    });

    // Check empty state
    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="col-12 text-center py-5">
                <i class="bi bi-search" style="font-size: 3rem; color: var(--text-muted);"></i>
                <h4 class="mt-3 text-light">無符合篩選條件的樣板</h4>
                <p class="text-muted">請嘗試調整您的關鍵字或篩選分類項目</p>
                <button class="btn btn-primary-custom mt-2" onclick="resetFilters()">重置篩選</button>
            </div>
        `;
        return;
    }

    // Render list
    container.innerHTML = filtered.map(template => {
        const tags = getTemplateTags(template);
        const tagsHtml = tags.slice(0, 4).map(tag => `<span class="card-tag">${tag}</span>`).join('');
        const modeBadge = template.backgroundMode === 'dark' 
            ? '<span class="mode-indicator mode-dark"><i class="bi bi-moon-fill"></i> 深色底</span>' 
            : '<span class="mode-indicator mode-light"><i class="bi bi-sun-fill"></i> 淺色底</span>';
        
        const zipBtnHtml = template.hasZip 
            ? `<a href="${template.zipUrl}" class="card-btn btn-secondary-custom"><i class="bi bi-file-earmark-zip"></i> 下載 ZIP</a>`
            : `<button class="card-btn btn-secondary-custom btn-disabled" disabled title="ZIP 待打包"><i class="bi bi-lock-fill"></i> ZIP 待打包</button>`;

        return `
            <div class="template-card-wrapper">
                <div class="template-card">
                    <div class="card-img-wrapper">
                        <img src="${template.previewImage}" alt="${template.name}" onerror="this.src='https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=60'">
                        <div class="card-badge-top">${modeBadge}</div>
                        <div class="card-badge-theme">${template.layoutType}</div>
                    </div>
                    <div class="card-body">
                        <div class="card-title-row">
                            <h3 class="card-title">${template.name}</h3>
                            <span class="card-number">${template.id.toUpperCase()}</span>
                        </div>
                        <p class="card-description">${template.description}</p>
                        <div class="card-tags">
                            ${tagsHtml}
                        </div>
                        <div class="card-meta">
                            <span><i class="bi bi-files"></i> ${template.pageCount} 頁面</span>
                            <span><i class="bi bi-stars"></i> 圖片豐富</span>
                        </div>
                        <div class="card-actions mt-3">
                            <a href="template-detail.html?id=${template.id}" class="card-btn btn-primary-custom"><i class="bi bi-eye"></i> 查看詳情</a>
                            ${zipBtnHtml}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Reset filters to defaults
function resetFilters() {
    currentFilters = {
        search: '',
        industryCategory: '全部',
        backgroundMode: '全部',
        layoutType: '全部'
    };
    
    const searchInput = document.getElementById('search-input');
    if (searchInput) searchInput.value = '';

    renderFilters();
    renderTemplates();
}

// Set up UI listeners
function setupEventListeners() {
    // 1. Search filter event
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentFilters.search = e.target.value.trim();
            renderTemplates();
        });
    }

    // 2. Sidebar filter items events
    document.addEventListener('click', (e) => {
        const filterItem = e.target.closest('.filter-item');
        if (filterItem) {
            const filterType = filterItem.getAttribute('data-filter-type');
            const val = filterItem.getAttribute('data-value');
            
            currentFilters[filterType] = val;
            
            // Re-render filters highlight and templates list
            renderFilters();
            renderTemplates();
        }
    });

    // 3. Grid / List view toggle
    const gridBtn = document.getElementById('view-grid-btn');
    const listBtn = document.getElementById('view-list-btn');
    const container = document.getElementById('templates-container');

    if (gridBtn && listBtn && container) {
        gridBtn.addEventListener('click', () => {
            currentView = 'grid';
            gridBtn.classList.add('active');
            listBtn.classList.remove('active');
            container.classList.remove('list-view');
            renderTemplates();
        });

        listBtn.addEventListener('click', () => {
            currentView = 'list';
            listBtn.classList.add('active');
            gridBtn.classList.remove('active');
            container.classList.add('list-view');
            renderTemplates();
        });
    }
}

// Details Page dynamic data loader
function loadTemplateDetail() {
    const params = new URLSearchParams(window.location.search);
    const templateId = params.get('id');
    const templates = typeof TEMPLATES_DATA !== 'undefined' ? TEMPLATES_DATA : [];

    const template = templates.find(t => t.id === templateId);
    if (!template) {
        const detailContainer = document.getElementById('detail-content-area');
        if (detailContainer) {
            detailContainer.innerHTML = `
                <div class="text-center py-5">
                    <i class="bi bi-exclamation-triangle" style="font-size: 3rem; color: var(--gold);"></i>
                    <h3 class="mt-3">找不到指定的樣板資訊</h3>
                    <p class="text-muted">請確認網址參數或返回大廳重新選擇。</p>
                    <a href="index.html" class="btn btn-primary-custom mt-3">返回樣板大廳</a>
                </div>
            `;
        }
        return;
    }

    // Populate metadata fields
    document.title = `${template.name} 樣板詳情 - 全職設計視角`;
    
    const elements = {
        name: 'detail-name',
        id: 'detail-id',
        desc: 'detail-desc',
        industry: 'detail-industry',
        category: 'detail-category',
        theme: 'detail-theme',
        layout: 'detail-layout',
        mode: 'detail-mode',
        previewImg: 'detail-preview-img',
        demoBtn: 'detail-demo-btn',
        zipBtn: 'detail-zip-btn',
        promptBtn: 'detail-prompt-btn'
    };

    if (document.getElementById(elements.name)) document.getElementById(elements.name).textContent = template.name;
    if (document.getElementById(elements.id)) document.getElementById(elements.id).textContent = template.id.toUpperCase();
    if (document.getElementById(elements.desc)) document.getElementById(elements.desc).textContent = template.description;
    
    if (document.getElementById(elements.industry)) document.getElementById(elements.industry).textContent = template.industry;
    if (document.getElementById(elements.category)) document.getElementById(elements.category).textContent = template.industryCategory;
    if (document.getElementById(elements.theme)) document.getElementById(elements.theme).textContent = template.colorTheme;
    if (document.getElementById(elements.layout)) document.getElementById(elements.layout).textContent = template.layoutType;
    if (document.getElementById(elements.mode)) {
        document.getElementById(elements.mode).textContent = template.backgroundMode === 'dark' ? '深色底' : '淺色底';
    }

    if (document.getElementById(elements.previewImg)) {
        document.getElementById(elements.previewImg).src = template.previewImage;
        document.getElementById(elements.previewImg).alt = template.name;
    }

    // Actions
    if (document.getElementById(elements.demoBtn)) {
        document.getElementById(elements.demoBtn).href = template.demoUrl;
    }

    if (document.getElementById(elements.promptBtn)) {
        document.getElementById(elements.promptBtn).href = template.promptUrl;
    }

    const zipBtn = document.getElementById(elements.zipBtn);
    if (zipBtn) {
        if (template.hasZip) {
            zipBtn.href = template.zipUrl;
            zipBtn.classList.remove('btn-disabled');
            zipBtn.removeAttribute('disabled');
            zipBtn.innerHTML = '<i class="bi bi-file-earmark-zip"></i> 下載 ZIP 原始碼';
        } else {
            zipBtn.classList.add('btn-disabled');
            zipBtn.setAttribute('disabled', 'true');
            zipBtn.innerHTML = '<i class="bi bi-lock-fill"></i> ZIP 待打包';
            zipBtn.removeAttribute('href');
        }
    }

    // Dynamic Pages List (12 pages specification)
    const pagesListEl = document.getElementById('detail-pages-list');
    if (pagesListEl) {
        const defaultPages = [
            { file: 'index.html', title: '首頁 / Portal' },
            { file: 'about.html', title: '關於我們 / About' },
            { file: 'services.html', title: '服務項目 / Services' },
            { file: 'service-detail.html', title: '服務詳情 / Service Detail' },
            { file: 'portfolio.html', title: '作品案例 / Portfolio' },
            { file: 'reviews.html', title: '學員或客戶回饋 / Reviews' },
            { file: 'faq.html', title: '常見問題 / FAQ' },
            { file: 'booking.html', title: '預約表單 / Booking' },
            { file: 'process.html', title: '流程說明 / Process' },
            { file: 'blog.html', title: '部落格專欄 / Blog' },
            { file: 'blog-detail.html', title: '專欄詳情 / Blog Detail' },
            { file: 'contact.html', title: '聯絡我們 / Contact' }
        ];

        // Format according to templates subfolders path
        const parentFolder = template.demoUrl.substring(0, template.demoUrl.lastIndexOf('/') + 1);

        pagesListEl.innerHTML = defaultPages.map(page => `
            <div class="col-md-6 col-lg-4 mb-3">
                <div class="p-3 border rounded" style="background: rgba(255,255,255,0.02); border-color: var(--border-color-dark) !important;">
                    <div class="d-flex align-items-center justify-content-between">
                        <div>
                            <div class="fw-bold">${page.title}</div>
                            <small class="text-muted">${page.file}</small>
                        </div>
                        <a href="${parentFolder}${page.file}" class="btn btn-sm btn-secondary-custom" target="_blank">
                            <i class="bi bi-arrow-up-right"></i>
                        </a>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Tags
    const tagsContainer = document.getElementById('detail-tags-container');
    if (tagsContainer) {
        const tags = getTemplateTags(template);
        tagsContainer.innerHTML = tags.map(tag => `<span class="badge bg-secondary me-2 mb-2 p-2">${tag}</span>`).join('');
    }
}
