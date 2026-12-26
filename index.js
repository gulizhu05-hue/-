/* SillyTavern 自用美化管理器 (Theme Manager) v1.7.0
 * 原生 HTML5 <dialog>.showModal() 顶层全屏渲染
 * 修复：子弹窗/隐藏元素被 CSS 优先级覆盖导致一直显示且点不动关闭的问题；优化 700+ 主题事件委托与滚动性能
 */

const MODULE_NAME = 'st_theme_manager';
const VERSION_LABEL = 'v1.7';
const PRESET_TAGS = ['深色', '浅色', '阅读向', '复古', '二次元', '手机适配', '极简', '高对比'];

const THEME_PRESETS = {
    mono_light: {
        label: '极简白黑',
        dot: '#18181b',
        accent: '#18181b',
        hover: '#2e2e33',
        accentText: '#ffffff',
        soft: 'rgba(24, 24, 27, 0.08)',
        surface: '#ffffff',
        surface2: '#f5f5f7',
        inputBg: '#f1f2f5',
        text: '#18181b',
        muted: '#71717a',
        border: 'rgba(24, 24, 27, 0.10)',
        shadow: '0 16px 48px rgba(0, 0, 0, 0.14)',
    },
    pink_white: {
        label: '奶白樱粉',
        dot: '#e68ca4',
        accent: '#e2859e',
        hover: '#d4718c',
        accentText: '#ffffff',
        soft: 'rgba(226, 133, 158, 0.14)',
        surface: '#fffcfd',
        surface2: '#fdf3f6',
        inputBg: '#faedf1',
        text: '#38292e',
        muted: '#947882',
        border: 'rgba(226, 133, 158, 0.22)',
        shadow: '0 16px 48px rgba(120, 55, 75, 0.12)',
    },
    mono_dark: {
        label: '极简黑白',
        dot: '#f4f4f5',
        accent: '#f4f4f5',
        hover: '#e4e4e7',
        accentText: '#141416',
        soft: 'rgba(244, 244, 245, 0.12)',
        surface: '#141416',
        surface2: '#1e1e22',
        inputBg: '#232328',
        text: '#f4f4f5',
        muted: '#a1a1aa',
        border: 'rgba(255, 255, 255, 0.10)',
        shadow: '0 20px 56px rgba(0, 0, 0, 0.55)',
    },
    cream_milk: {
        label: '燕麦奶白',
        dot: '#5c5048',
        accent: '#5c5048',
        hover: '#473d36',
        accentText: '#ffffff',
        soft: 'rgba(92, 80, 72, 0.10)',
        surface: '#faf8f5',
        surface2: '#f2eee8',
        inputBg: '#ece7df',
        text: '#2f2925',
        muted: '#857b73',
        border: 'rgba(92, 80, 72, 0.13)',
        shadow: '0 16px 48px rgba(60, 48, 38, 0.12)',
    },
    mist_blue: {
        label: '雾蓝纯白',
        dot: '#6e8eb5',
        accent: '#6e8eb5',
        hover: '#5a7aa1',
        accentText: '#ffffff',
        soft: 'rgba(110, 142, 181, 0.14)',
        surface: '#fbfdff',
        surface2: '#f2f6fb',
        inputBg: '#ebf1f8',
        text: '#222d3a',
        muted: '#738499',
        border: 'rgba(110, 142, 181, 0.18)',
        shadow: '0 16px 48px rgba(34, 58, 88, 0.12)',
    },
    sage_white: {
        label: '青瓷白',
        dot: '#6f947e',
        accent: '#6f947e',
        hover: '#5c806b',
        accentText: '#ffffff',
        soft: 'rgba(111, 148, 126, 0.14)',
        surface: '#fbfdfb',
        surface2: '#f1f6f3',
        inputBg: '#eaf1ec',
        text: '#243029',
        muted: '#74877c',
        border: 'rgba(111, 148, 126, 0.18)',
        shadow: '0 16px 48px rgba(36, 62, 47, 0.12)',
    },
};

const DEFAULT_SETTINGS = Object.freeze({
    categories: ['日间浅色', '夜间深色', '阅读向', '特效/状态栏'],
    meta: {},
    ui: {
        themeKey: 'mono_light',
        customAccent: '',
        extraTopPx: 0,
        viewMode: 'grid',
    },
});

let dialogEl = null;
let cachedThemes = [];
let activeCategory = 'all';
let activeTag = '';
let searchQuery = '';
let sortMode = 'fav_first';
let editingThemeName = null;
let previousThemeName = '';
let batchMode = false;
let searchTimer = null;
const selectedThemes = new Set();

function $(id) {
    return document.getElementById(id);
}

/**
 * 统一控制显示/隐藏，三重保险（class + hidden 属性 + inline !important），
 * 彻底杜绝被酒馆主题或 CSS 优先级覆盖导致“关不掉/一直显示”的问题。
 */
function setHidden(el, shouldHide) {
    if (!el) return;
    if (shouldHide) {
        el.classList.add('sttm-hidden');
        el.hidden = true;
        el.style.setProperty('display', 'none', 'important');
    } else {
        el.classList.remove('sttm-hidden');
        el.hidden = false;
        el.style.removeProperty('display');
    }
}

function getContextSafe() {
    return window.SillyTavern?.getContext?.() || {};
}

function getSettings() {
    const ctx = getContextSafe();
    const extSettings = ctx.extensionSettings;
    if (!extSettings) return structuredClone(DEFAULT_SETTINGS);
    if (!extSettings[MODULE_NAME]) {
        extSettings[MODULE_NAME] = structuredClone(DEFAULT_SETTINGS);
    }
    const s = extSettings[MODULE_NAME];
    if (!Array.isArray(s.categories)) s.categories = [...DEFAULT_SETTINGS.categories];
    if (!s.meta || typeof s.meta !== 'object') s.meta = {};
    if (!s.ui || typeof s.ui !== 'object') {
        s.ui = structuredClone(DEFAULT_SETTINGS.ui);
    } else {
        s.ui = { ...DEFAULT_SETTINGS.ui, ...s.ui };
        if (!THEME_PRESETS[s.ui.themeKey]) s.ui.themeKey = 'mono_light';
    }
    return s;
}

function saveSettings() {
    getContextSafe().saveSettingsDebounced?.();
}

function getHeaders(extra = {}) {
    const ctx = getContextSafe();
    const base = typeof ctx.getRequestHeaders === 'function'
        ? ctx.getRequestHeaders()
        : { 'Content-Type': 'application/json' };
    return { ...base, ...extra };
}

function notify(message, type = 'info') {
    if (window.toastr && typeof window.toastr[type] === 'function') {
        window.toastr[type](message, '美化管理器');
    } else {
        console.log(`[ThemeManager][${type}] ${message}`);
    }
}

function escapeHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function hexToRgba(hex, alpha = 0.14) {
    const clean = hex.replace('#', '');
    if (clean.length !== 6) return `rgba(24, 24, 27, ${alpha})`;
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function getContrastText(hex) {
    const clean = hex.replace('#', '');
    if (clean.length !== 6) return '#ffffff';
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    const yiq = (r * 299 + g * 587 + b * 114) / 1000;
    return yiq >= 165 ? '#18181b' : '#ffffff';
}

/* ---------- 极简主题色应用 ---------- */

function applyUiAppearance() {
    if (!dialogEl) return;
    const { ui } = getSettings();

    const p = THEME_PRESETS[ui.themeKey] || THEME_PRESETS.mono_light;
    const accent = ui.customAccent || p.accent;
    const hover = ui.customAccent || p.hover;
    const accentText = ui.customAccent ? getContrastText(ui.customAccent) : p.accentText;
    const soft = ui.customAccent ? hexToRgba(ui.customAccent, 0.14) : p.soft;

    dialogEl.style.setProperty('--sttm-accent', accent);
    dialogEl.style.setProperty('--sttm-accent-hover', hover);
    dialogEl.style.setProperty('--sttm-accent-text', accentText);
    dialogEl.style.setProperty('--sttm-accent-soft', soft);
    dialogEl.style.setProperty('--sttm-surface', p.surface);
    dialogEl.style.setProperty('--sttm-surface-2', p.surface2);
    dialogEl.style.setProperty('--sttm-input-bg', p.inputBg);
    dialogEl.style.setProperty('--sttm-text', p.text);
    dialogEl.style.setProperty('--sttm-text-muted', p.muted);
    dialogEl.style.setProperty('--sttm-border', p.border);
    dialogEl.style.setProperty('--sttm-shadow', p.shadow);
    dialogEl.style.setProperty('--sttm-extra-top', `${Number(ui.extraTopPx) || 0}px`);

    const grid = $('sttm-grid');
    if (grid) grid.classList.toggle('sttm-list-view', ui.viewMode === 'list');
    const viewBtn = $('sttm-btn-view');
    if (viewBtn) viewBtn.textContent = ui.viewMode === 'list' ? '卡片视图' : '列表视图';
}

/* ---------- 酒馆主题读写 ---------- */

function getActiveThemeName() {
    const selectEl = document.getElementById('themes');
    if (selectEl && selectEl.value) return selectEl.value;
    return getContextSafe().powerUserSettings?.theme || '';
}

async function fetchInstalledThemes() {
    const themeMap = new Map();
    try {
        const res = await fetch('/api/settings/get', {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify({}),
        });
        if (res.ok) {
            const data = await res.json();
            if (Array.isArray(data?.themes)) {
                for (const t of data.themes) {
                    if (t && t.name) themeMap.set(t.name, t);
                }
            }
        }
    } catch (err) {
        console.warn('[ThemeManager] 读取 /api/settings/get 失败：', err);
    }

    const selectEl = document.getElementById('themes');
    if (selectEl) {
        for (const opt of Array.from(selectEl.options)) {
            const name = opt.value || opt.textContent?.trim();
            if (name && !themeMap.has(name)) themeMap.set(name, { name });
        }
    }

    cachedThemes = Array.from(themeMap.values());
    return cachedThemes;
}

function ensureThemeOptionInSelect(themeName) {
    const selectEl = document.getElementById('themes');
    if (!selectEl) return;
    if (!Array.from(selectEl.options).some(opt => opt.value === themeName)) {
        const opt = document.createElement('option');
        opt.value = themeName;
        opt.textContent = themeName;
        selectEl.appendChild(opt);
    }
}

function removeThemeOptionFromSelect(themeName) {
    const selectEl = document.getElementById('themes');
    if (!selectEl) return;
    for (const opt of Array.from(selectEl.options)) {
        if (opt.value === themeName) opt.remove();
    }
}

function applyThemeByName(themeName, isUndo = false) {
    const selectEl = document.getElementById('themes');
    if (!selectEl) return notify('未找到酒馆主题选择器 (#themes)', 'error');

    const current = getActiveThemeName();
    if (!isUndo && current && current !== themeName) {
        previousThemeName = current;
        updateUndoButton();
    }

    ensureThemeOptionInSelect(themeName);
    selectEl.value = themeName;
    if (window.jQuery) {
        window.jQuery(selectEl).val(themeName).trigger('change');
    } else {
        selectEl.dispatchEvent(new Event('change', { bubbles: true }));
    }
    notify(`已切换到主题：${themeName}`, 'success');
    setTimeout(renderGrid, 120);
}

function updateUndoButton() {
    const btn = $('sttm-btn-undo');
    if (!btn) return;
    setHidden(btn, !previousThemeName);
    if (previousThemeName) btn.title = `切回上一个主题：${previousThemeName}`;
}

async function saveThemeToServer(themeObj) {
    if (!themeObj || typeof themeObj !== 'object' || !themeObj.name) {
        throw new Error('主题 JSON 缺少有效的 name 字段');
    }
    const res = await fetch('/api/themes/save', {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(themeObj),
    });
    if (!res.ok) throw new Error(`保存失败 (${res.status}): ${await res.text()}`);
    ensureThemeOptionInSelect(themeObj.name);
}

async function deleteThemeOnServer(themeName) {
    const res = await fetch('/api/themes/delete', {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ name: themeName }),
    });
    if (!res.ok) throw new Error(`删除失败 (${res.status}): ${await res.text()}`);
    removeThemeOptionFromSelect(themeName);
}

function getThemeMeta(themeName) {
    const settings = getSettings();
    const raw = settings.meta[themeName] || {};
    return {
        favorite: Boolean(raw.favorite),
        category: typeof raw.category === 'string' ? raw.category : '',
        tags: Array.isArray(raw.tags) ? raw.tags : [],
        note: typeof raw.note === 'string' ? raw.note : '',
        preview: typeof raw.preview === 'string' ? raw.preview : '',
    };
}

function updateThemeMeta(themeName, patch) {
    const settings = getSettings();
    const current = getThemeMeta(themeName);
    settings.meta[themeName] = { ...current, ...patch, updatedAt: Date.now() };
    saveSettings();
}

function getAllTags() {
    const settings = getSettings();
    const tagSet = new Set();
    for (const t of cachedThemes) {
        const m = settings.meta[t.name];
        if (m && Array.isArray(m.tags)) m.tags.forEach(tag => tag && tagSet.add(tag));
    }
    return Array.from(tagSet);
}

/* ---------- 渲染分类、标签与网格 ---------- */

function renderFilterBars() {
    const settings = getSettings();
    const catBar = $('sttm-cat-bar');
    const tagBar = $('sttm-tag-bar');
    if (!catBar || !tagBar) return;

    const cats = settings.categories || [];
    const catCounts = new Map();
    for (const t of cachedThemes) {
        const c = getThemeMeta(t.name).category;
        if (c) catCounts.set(c, (catCounts.get(c) || 0) + 1);
    }

    const catChips = [
        { key: 'all', label: `全部 (${cachedThemes.length})` },
        { key: 'fav', label: '★ 收藏' },
        ...cats.map(c => ({ key: `cat:${c}`, label: `${c} (${catCounts.get(c) || 0})` })),
        { key: 'uncategorized', label: '未分类' },
    ];

    catBar.innerHTML = catChips.map(c => `
        <button type="button" class="sttm-chip ${activeCategory === c.key ? 'active' : ''}" data-cat="${escapeHtml(c.key)}">
            ${escapeHtml(c.label)}
        </button>
    `).join('') + `<button type="button" class="sttm-chip" id="sttm-btn-manage-cats">＋ 分类</button>`;

    const allTags = getAllTags();
    if (allTags.length === 0) {
        tagBar.innerHTML = '';
        setHidden(tagBar, true);
    } else {
        setHidden(tagBar, false);
        tagBar.innerHTML = `
            <button type="button" class="sttm-chip sttm-chip-sub ${activeTag === '' ? 'active' : ''}" data-tag="">全部标签</button>
            ${allTags.map(tag => `
                <button type="button" class="sttm-chip sttm-chip-sub ${activeTag === tag ? 'active' : ''}" data-tag="${escapeHtml(tag)}">
                    #${escapeHtml(tag)}
                </button>
            `).join('')}
        `;
    }
}

function getFilteredThemes() {
    const q = searchQuery.trim().toLowerCase();
    const list = cachedThemes.filter(theme => {
        const meta = getThemeMeta(theme.name);
        if (activeCategory === 'fav' && !meta.favorite) return false;
        if (activeCategory === 'uncategorized' && meta.category) return false;
        if (activeCategory.startsWith('cat:') && meta.category !== activeCategory.slice(4)) return false;
        if (activeTag && !meta.tags.includes(activeTag)) return false;

        if (q) {
            const haystack = [theme.name, meta.category, meta.note, ...meta.tags].join(' ').toLowerCase();
            if (!haystack.includes(q)) return false;
        }
        return true;
    });

    list.sort((a, b) => {
        const ma = getThemeMeta(a.name);
        const mb = getThemeMeta(b.name);
        if (sortMode === 'fav_first') {
            if (ma.favorite !== mb.favorite) return ma.favorite ? -1 : 1;
            return a.name.localeCompare(b.name, 'zh-CN');
        }
        if (sortMode === 'name_desc') return b.name.localeCompare(a.name, 'zh-CN');
        return a.name.localeCompare(b.name, 'zh-CN');
    });
    return list;
}

function renderAutoPreviewHtml(theme) {
    const bg = theme.chat_tint_color || theme.blur_tint_color || '#1b1d26';
    const userBg = theme.user_mes_blur_tint_color || 'rgba(255, 255, 255, 0.14)';
    const botBg = theme.bot_mes_blur_tint_color || 'rgba(255, 255, 255, 0.08)';
    const text = theme.main_text_color || '#e6e8ef';
    const quote = theme.quote_text_color || '#f5d08a';
    const italic = theme.italics_text_color || '#a5b4fc';

    const swatches = [bg, text, quote, italic, userBg]
        .filter(Boolean)
        .map(c => `<span class="sttm-swatch" style="background:${escapeHtml(c)}" title="${escapeHtml(c)}"></span>`)
        .join('');

    return `
        <div class="sttm-auto-preview" style="background:${escapeHtml(bg)}; color:${escapeHtml(text)};">
            <div class="sttm-mock-bubbles">
                <div class="sttm-mock-msg" style="background:${escapeHtml(botBg)}; color:${escapeHtml(text)};">
                    <span style="color:${escapeHtml(quote)};">“欢迎回到酒馆”</span>
                    <em style="color:${escapeHtml(italic)};"> *微风*</em>
                </div>
                <div class="sttm-mock-msg" style="background:${escapeHtml(userBg)}; color:${escapeHtml(text)};">
                    配色与气泡预览
                </div>
            </div>
            <div class="sttm-swatches">${swatches}</div>
        </div>
    `;
}

function updateBatchBar() {
    const bar = $('sttm-batch-bar');
    const btn = $('sttm-btn-batch');
    setHidden(bar, !batchMode);
    if (btn) btn.classList.toggle('sttm-btn-active', batchMode);
    const info = $('sttm-batch-info');
    if (info) info.textContent = `已选 ${selectedThemes.size} 个`;
}

function renderGrid() {
    const grid = $('sttm-grid');
    const countBadge = $('sttm-count-badge');
    if (!grid) return;

    const activeName = getActiveThemeName();
    const list = getFilteredThemes();

    if (countBadge) countBadge.textContent = `${list.length}/${cachedThemes.length}`;
    updateBatchBar();

    if (list.length === 0) {
        grid.innerHTML = `<div class="sttm-empty">没有找到匹配的美化主题</div>`;
        return;
    }

    grid.innerHTML = list.map(theme => {
        const meta = getThemeMeta(theme.name);
        const isActive = theme.name === activeName;
        const isSelected = selectedThemes.has(theme.name);
        const previewHtml = meta.preview
            ? `<img class="sttm-preview-img" src="${escapeHtml(meta.preview)}" alt="${escapeHtml(theme.name)}" loading="lazy" />`
            : renderAutoPreviewHtml(theme);

        const tagsHtml = meta.tags.map(t => `<span class="sttm-tag-pill">#${escapeHtml(t)}</span>`).join('');

        return `
            <div class="sttm-card ${isActive ? 'sttm-active' : ''} ${batchMode && isSelected ? 'sttm-selected' : ''}" data-theme="${escapeHtml(theme.name)}">
                <div class="sttm-preview" data-action="preview" title="${batchMode ? '点击勾选' : '点击应用'}">
                    ${previewHtml}
                    ${batchMode
                        ? `<div class="sttm-batch-check ${isSelected ? 'checked' : ''}">${isSelected ? '✓' : ''}</div>`
                        : (isActive ? '<span class="sttm-badge-active">使用中</span>' : '')}
                    <button type="button" class="sttm-fav-btn ${meta.favorite ? 'is-fav' : ''}" data-action="fav" title="收藏">
                        ${meta.favorite ? '★' : '☆'}
                    </button>
                </div>
                <div class="sttm-card-content">
                    <div class="sttm-card-name-row">
                        <div class="sttm-card-name" title="${escapeHtml(theme.name)}">${escapeHtml(theme.name)}</div>
                        ${meta.category ? `<span class="sttm-cat-badge">${escapeHtml(meta.category)}</span>` : ''}
                    </div>
                    ${tagsHtml ? `<div class="sttm-card-tags">${tagsHtml}</div>` : ''}
                    <div class="sttm-card-note" title="${escapeHtml(meta.note)}">${escapeHtml(meta.note || '暂无备注')}</div>
                    <div class="sttm-card-actions">
                        <div class="sttm-card-actions-row">
                            <button type="button" class="sttm-btn sttm-btn-sm sttm-btn-primary" data-action="apply">
                                ${isActive ? '当前' : '应用'}
                            </button>
                            <button type="button" class="sttm-btn sttm-btn-sm" data-action="edit">编辑</button>
                        </div>
                        <div class="sttm-card-actions-row">
                            <button type="button" class="sttm-btn sttm-btn-sm" data-action="export">导出</button>
                            <button type="button" class="sttm-btn sttm-btn-sm sttm-btn-danger" data-action="delete">删除</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

async function handleGridClick(e) {
    const card = e.target.closest('.sttm-card');
    if (!card) return;
    const themeName = card.dataset.theme;
    if (!themeName) return;

    const actionEl = e.target.closest('[data-action]');
    if (!actionEl) return;
    const action = actionEl.dataset.action;

    const toggleSelect = () => {
        if (selectedThemes.has(themeName)) selectedThemes.delete(themeName);
        else selectedThemes.add(themeName);
        renderGrid();
    };

    if (action === 'fav') {
        e.stopPropagation();
        const meta = getThemeMeta(themeName);
        updateThemeMeta(themeName, { favorite: !meta.favorite });
        renderGrid();
        return;
    }

    if (action === 'preview' || action === 'apply') {
        if (batchMode) toggleSelect();
        else applyThemeByName(themeName);
        return;
    }

    if (action === 'edit') {
        openEditSubmodal(themeName);
        return;
    }

    if (action === 'export') {
        const themeObj = cachedThemes.find(t => t.name === themeName);
        if (!themeObj || Object.keys(themeObj).length <= 1) {
            notify('未读取到该主题的完整 JSON 数据', 'warning');
            return;
        }
        downloadJson(`${themeName}.json`, themeObj);
        return;
    }

    if (action === 'delete') {
        if (!confirm(`确定要从酒馆中永久删除主题「${themeName}」吗？`)) return;
        try {
            await deleteThemeOnServer(themeName);
            const settings = getSettings();
            delete settings.meta[themeName];
            selectedThemes.delete(themeName);
            saveSettings();
            await refreshAll();
            notify(`已删除主题：${themeName}`, 'success');
        } catch (err) {
            notify(err.message, 'error');
        }
    }
}

function downloadJson(filename, obj) {
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
}

/* ---------- 子弹窗互斥控制 ---------- */

function closeAllSubmodals() {
    editingThemeName = null;
    setHidden($('sttm-cat-backdrop'), true);
    setHidden($('sttm-edit-backdrop'), true);
    setHidden($('sttm-appear-backdrop'), true);
}

/* ---------- 分类管理 ---------- */

function openCategorySubmodal() {
    closeAllSubmodals();
    renderCategoryManageList();
    setHidden($('sttm-cat-backdrop'), false);
}

function closeCategorySubmodal() {
    setHidden($('sttm-cat-backdrop'), true);
}

function renderCategoryManageList() {
    const settings = getSettings();
    const listEl = $('sttm-cat-list');
    if (!listEl) return;

    if (!settings.categories.length) {
        listEl.innerHTML = `<div class="sttm-help">还没有自定义分类，在上方输入名称添加吧。</div>`;
        return;
    }

    listEl.innerHTML = settings.categories.map(cat => `
        <div class="sttm-cat-item" data-cat-name="${escapeHtml(cat)}">
            <span>${escapeHtml(cat)}</span>
            <div class="sttm-row">
                <button type="button" class="sttm-btn sttm-btn-sm" data-cat-act="rename">改名</button>
                <button type="button" class="sttm-btn sttm-btn-sm sttm-btn-danger" data-cat-act="del">删除</button>
            </div>
        </div>
    `).join('');
}

function handleCategoryListClick(e) {
    const btn = e.target.closest('[data-cat-act]');
    if (!btn) return;
    const item = btn.closest('.sttm-cat-item');
    const catName = item?.dataset.catName;
    if (!catName) return;

    const settings = getSettings();
    if (btn.dataset.catAct === 'rename') {
        const next = prompt(`重命名分类「${catName}」：`, catName)?.trim();
        if (!next || next === catName) return;
        if (settings.categories.includes(next)) return notify('该分类名已存在', 'warning');
        settings.categories = settings.categories.map(c => (c === catName ? next : c));
        for (const key of Object.keys(settings.meta)) {
            if (settings.meta[key]?.category === catName) settings.meta[key].category = next;
        }
        if (activeCategory === `cat:${catName}`) activeCategory = `cat:${next}`;
        saveSettings();
        renderCategoryManageList();
        renderFilterBars();
        renderGrid();
    } else if (btn.dataset.catAct === 'del') {
        if (!confirm(`删除分类「${catName}」？（主题不会被删除，只会变为未分类）`)) return;
        settings.categories = settings.categories.filter(c => c !== catName);
        for (const key of Object.keys(settings.meta)) {
            if (settings.meta[key]?.category === catName) settings.meta[key].category = '';
        }
        if (activeCategory === `cat:${catName}`) activeCategory = 'all';
        saveSettings();
        renderCategoryManageList();
        renderFilterBars();
        renderGrid();
    }
}

/* ---------- 编辑单个主题 ---------- */

function openEditSubmodal(themeName) {
    closeAllSubmodals();
    editingThemeName = themeName;
    const settings = getSettings();
    const meta = getThemeMeta(themeName);
    const themeObj = cachedThemes.find(t => t.name === themeName);

    $('sttm-edit-title').textContent = `编辑 · ${themeName}`;

    const catSelect = $('sttm-edit-category');
    catSelect.innerHTML = `<option value="">（未分类）</option>` +
        settings.categories.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
    catSelect.value = meta.category || '';

    $('sttm-edit-tags').value = meta.tags.join(', ');
    $('sttm-edit-note').value = meta.note;
    $('sttm-edit-preview').value = meta.preview;
    $('sttm-edit-css').value = themeObj?.custom_css || '';

    setHidden($('sttm-edit-backdrop'), false);
}

function closeEditSubmodal() {
    editingThemeName = null;
    setHidden($('sttm-edit-backdrop'), true);
}

function compressImageFile(file, maxWidth = 480, quality = 0.78) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(new Error('读取图片失败'));
        reader.onload = () => {
            const img = new Image();
            img.onerror = () => reject(new Error('解析图片失败'));
            img.onload = () => {
                const scale = Math.min(1, maxWidth / img.width);
                const w = Math.max(1, Math.round(img.width * scale));
                const h = Math.max(1, Math.round(img.height * scale));
                const canvas = document.createElement('canvas');
                canvas.width = w;
                canvas.height = h;
                canvas.getContext('2d').drawImage(img, 0, 0, w, h);
                resolve(canvas.toDataURL('image/jpeg', quality));
            };
            img.src = reader.result;
        };
        reader.readAsDataURL(file);
    });
}

/* ---------- 插件主题色 ---------- */

function renderPaletteGrid() {
    const { ui } = getSettings();
    const paletteGrid = $('sttm-palette-grid');
    if (!paletteGrid) return;
    paletteGrid.innerHTML = Object.entries(THEME_PRESETS).map(([key, p]) => `
        <button type="button" class="sttm-palette-item ${ui.themeKey === key && !ui.customAccent ? 'active' : ''}" data-theme-key="${key}">
            <span class="sttm-palette-dot" style="background:${p.dot};"></span>
            <span>${p.label}</span>
        </button>
    `).join('');
}

function openAppearanceSubmodal() {
    closeAllSubmodals();
    const { ui } = getSettings();
    renderPaletteGrid();

    const activePreset = THEME_PRESETS[ui.themeKey] || THEME_PRESETS.mono_light;
    $('sttm-custom-color').value = ui.customAccent || activePreset.accent;
    $('sttm-offset-range').value = String(ui.extraTopPx || 0);
    $('sttm-offset-val').textContent = `${ui.extraTopPx || 0}px`;

    setHidden($('sttm-appear-backdrop'), false);
}

function closeAppearanceSubmodal() {
    setHidden($('sttm-appear-backdrop'), true);
}

/* ---------- 批量导入 ---------- */

async function handleBatchImportFiles(fileList) {
    const files = Array.from(fileList || []);
    if (!files.length) return;
    let successCount = 0;
    const errors = [];

    for (const file of files) {
        try {
            const parsed = JSON.parse(await file.text());
            const items = Array.isArray(parsed) ? parsed : [parsed];
            for (const item of items) {
                if (!item.name) item.name = file.name.replace(/\.json$/i, '');
                await saveThemeToServer(item);
                successCount++;
            }
        } catch (err) {
            errors.push(`${file.name}: ${err.message}`);
        }
    }
    await refreshAll();
    if (successCount > 0) notify(`成功导入 ${successCount} 个美化主题`, 'success');
    if (errors.length > 0) notify(`部分导入失败：${errors.join('；')}`, 'warning');
}

/* ---------- 构建原生全屏 <dialog> ---------- */

function buildModalDom() {
    if (dialogEl && document.body.contains(dialogEl)) return;

    document.getElementById('sttm-overlay')?.remove();
    document.getElementById('sttm-host')?.remove();
    document.getElementById('sttm-dialog')?.remove();

    dialogEl = document.createElement('dialog');
    dialogEl.id = 'sttm-dialog';
    dialogEl.innerHTML = `
        <div class="sttm-header">
            <div class="sttm-title-group">
                <h2 class="sttm-title">美化管理</h2>
                <span class="sttm-ver">${VERSION_LABEL}</span>
                <span id="sttm-count-badge" class="sttm-count-badge">0</span>
            </div>
            <button type="button" id="sttm-btn-close" class="sttm-btn sttm-close-btn" title="关闭">✕</button>
        </div>

        <div class="sttm-action-strip">
            <button type="button" id="sttm-btn-undo" class="sttm-btn sttm-btn-sm sttm-hidden" hidden>撤回上个主题</button>
            <button type="button" id="sttm-btn-import" class="sttm-btn sttm-btn-sm sttm-btn-primary">导入 JSON</button>
            <input type="file" id="sttm-file-import" class="sttm-hidden" hidden accept=".json,application/json" multiple />
            <button type="button" id="sttm-btn-appear" class="sttm-btn sttm-btn-sm">配色主题</button>
            <button type="button" id="sttm-btn-batch" class="sttm-btn sttm-btn-sm">批量管理</button>
            <button type="button" id="sttm-btn-view" class="sttm-btn sttm-btn-sm">列表视图</button>
            <button type="button" id="sttm-btn-refresh" class="sttm-btn sttm-btn-sm">刷新</button>
        </div>

        <div class="sttm-toolbar">
            <div class="sttm-search-row">
                <input type="text" id="sttm-search" class="sttm-input sttm-search-input" placeholder="搜索主题名、分类、标签或备注..." />
                <select id="sttm-sort" class="sttm-select" title="排序">
                    <option value="fav_first">收藏优先</option>
                    <option value="name_asc">名称 A → Z</option>
                    <option value="name_desc">名称 Z → A</option>
                </select>
            </div>
            <div id="sttm-cat-bar" class="sttm-filter-row"></div>
            <div id="sttm-tag-bar" class="sttm-filter-row sttm-hidden" hidden></div>
        </div>

        <div id="sttm-batch-bar" class="sttm-batch-bar sttm-hidden" hidden>
            <span id="sttm-batch-info">已选 0 个</span>
            <div class="sttm-row">
                <button type="button" id="sttm-batch-all" class="sttm-btn sttm-btn-sm">全选</button>
                <button type="button" id="sttm-batch-cat" class="sttm-btn sttm-btn-sm">移入分类</button>
                <button type="button" id="sttm-batch-tag" class="sttm-btn sttm-btn-sm">加标签</button>
                <button type="button" id="sttm-batch-export" class="sttm-btn sttm-btn-sm">导出</button>
                <button type="button" id="sttm-batch-del" class="sttm-btn sttm-btn-sm sttm-btn-danger">删除</button>
            </div>
        </div>

        <div class="sttm-body">
            <div id="sttm-grid" class="sttm-grid"></div>
        </div>

        <!-- 分类管理 -->
        <div id="sttm-cat-backdrop" class="sttm-submodal-backdrop sttm-hidden" hidden>
            <div class="sttm-submodal">
                <h3>管理分类</h3>
                <div class="sttm-row">
                    <input type="text" id="sttm-new-cat-input" class="sttm-input" style="flex:1;" placeholder="输入新分类名称（如：古风、极简）" />
                    <button type="button" id="sttm-btn-add-cat" class="sttm-btn sttm-btn-primary">添加</button>
                </div>
                <div id="sttm-cat-list" class="sttm-cat-list"></div>
                <div class="sttm-row" style="justify-content:flex-end;">
                    <button type="button" id="sttm-cat-close" class="sttm-btn">完成</button>
                </div>
            </div>
        </div>

        <!-- 编辑单个主题 -->
        <div id="sttm-edit-backdrop" class="sttm-submodal-backdrop sttm-hidden" hidden>
            <div class="sttm-submodal">
                <h3 id="sttm-edit-title">编辑美化</h3>
                <div class="sttm-field">
                    <label>所属分类</label>
                    <select id="sttm-edit-category" class="sttm-select"></select>
                </div>
                <div class="sttm-field">
                    <label>标签（逗号分隔）</label>
                    <input type="text" id="sttm-edit-tags" class="sttm-input" placeholder="例如：深色, 阅读向, 手机适配" />
                    <div class="sttm-row" id="sttm-preset-tags"></div>
                </div>
                <div class="sttm-field">
                    <label>备注</label>
                    <textarea id="sttm-edit-note" class="sttm-textarea" rows="2" placeholder="记录搭配的背景图、字体或使用心得..."></textarea>
                </div>
                <div class="sttm-field">
                    <label>预览图（链接或上传本地截图自动压缩）</label>
                    <div class="sttm-row">
                        <input type="text" id="sttm-edit-preview" class="sttm-input" style="flex:1;" placeholder="留空则使用自动配色预览" />
                        <button type="button" id="sttm-btn-upload-img" class="sttm-btn sttm-btn-sm">选图</button>
                        <button type="button" id="sttm-btn-clear-img" class="sttm-btn sttm-btn-sm">清空</button>
                        <input type="file" id="sttm-file-img" class="sttm-hidden" hidden accept="image/*" />
                    </div>
                </div>
                <div class="sttm-field">
                    <label>Custom CSS 预览</label>
                    <textarea id="sttm-edit-css" class="sttm-textarea" rows="3" readonly placeholder="该主题不含 Custom CSS"></textarea>
                    <div class="sttm-row">
                        <button type="button" id="sttm-btn-copy-css" class="sttm-btn sttm-btn-sm">复制 CSS</button>
                        <button type="button" id="sttm-btn-dup-theme" class="sttm-btn sttm-btn-sm">另存为副本</button>
                    </div>
                </div>
                <div class="sttm-row" style="justify-content:flex-end;">
                    <button type="button" id="sttm-edit-cancel" class="sttm-btn">取消</button>
                    <button type="button" id="sttm-edit-save" class="sttm-btn sttm-btn-primary">保存</button>
                </div>
            </div>
        </div>

        <!-- 配色主题 -->
        <div id="sttm-appear-backdrop" class="sttm-submodal-backdrop sttm-hidden" hidden>
            <div class="sttm-submodal">
                <h3>配色主题</h3>
                <div class="sttm-field">
                    <label>简约纯色方案</label>
                    <div id="sttm-palette-grid" class="sttm-palette-grid"></div>
                </div>
                <div class="sttm-field">
                    <label>自定义强调色（可选）</label>
                    <div class="sttm-row">
                        <input type="color" id="sttm-custom-color" style="width:36px; height:36px; border:none; border-radius:50%; background:none; cursor:pointer;" />
                        <span class="sttm-help">点色块微调按钮主色</span>
                    </div>
                </div>
                <div class="sttm-field">
                    <label>顶部安全留白微调：<strong id="sttm-offset-val">0px</strong></label>
                    <input type="range" id="sttm-offset-range" min="0" max="80" step="4" value="0" />
                    <div class="sttm-help">如遇挖孔屏状态栏贴顶，向右微调即可下移标题栏。</div>
                </div>
                <div class="sttm-row" style="justify-content:flex-end;">
                    <button type="button" id="sttm-appear-close" class="sttm-btn sttm-btn-primary">完成</button>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(dialogEl);

    // 初始强制隐藏所有默认不可见元素
    closeAllSubmodals();
    setHidden($('sttm-batch-bar'), true);
    setHidden($('sttm-btn-undo'), true);
    setHidden($('sttm-tag-bar'), true);
    setHidden($('sttm-file-import'), true);
    setHidden($('sttm-file-img'), true);

    const presetContainer = $('sttm-preset-tags');
    PRESET_TAGS.forEach(tag => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'sttm-chip sttm-chip-sub';
        chip.textContent = `+ ${tag}`;
        chip.addEventListener('click', () => {
            const input = $('sttm-edit-tags');
            const current = input.value.split(/[,，]/).map(s => s.trim()).filter(Boolean);
            if (!current.includes(tag)) {
                current.push(tag);
                input.value = current.join(', ');
            }
        });
        presetContainer.appendChild(chip);
    });

    // 网格、分类栏、标签栏、分类列表、色板均使用事件委托
    $('sttm-grid').addEventListener('click', handleGridClick);
    $('sttm-cat-list').addEventListener('click', handleCategoryListClick);

    $('sttm-cat-bar').addEventListener('click', (e) => {
        const manageBtn = e.target.closest('#sttm-btn-manage-cats');
        if (manageBtn) {
            openCategorySubmodal();
            return;
        }
        const catBtn = e.target.closest('[data-cat]');
        if (!catBtn) return;
        activeCategory = catBtn.dataset.cat || 'all';
        renderFilterBars();
        renderGrid();
    });

    $('sttm-tag-bar').addEventListener('click', (e) => {
        const tagBtn = e.target.closest('[data-tag]');
        if (!tagBtn) return;
        activeTag = tagBtn.dataset.tag || '';
        renderFilterBars();
        renderGrid();
    });

    $('sttm-palette-grid').addEventListener('click', (e) => {
        const btn = e.target.closest('[data-theme-key]');
        if (!btn) return;
        const s = getSettings();
        s.ui.themeKey = btn.dataset.themeKey;
        s.ui.customAccent = '';
        saveSettings();
        applyUiAppearance();
        renderPaletteGrid();
        const preset = THEME_PRESETS[s.ui.themeKey] || THEME_PRESETS.mono_light;
        $('sttm-custom-color').value = preset.accent;
    });

    $('sttm-btn-close').addEventListener('click', closeManager);
    dialogEl.addEventListener('cancel', (e) => {
        e.preventDefault();
        closeManager();
    });

    $('sttm-btn-undo').addEventListener('click', () => {
        if (previousThemeName) applyThemeByName(previousThemeName, true);
    });
    $('sttm-btn-import').addEventListener('click', () => $('sttm-file-import').click());
    $('sttm-file-import').addEventListener('change', async (e) => {
        await handleBatchImportFiles(e.target.files);
        e.target.value = '';
    });
    $('sttm-btn-batch').addEventListener('click', () => {
        batchMode = !batchMode;
        if (!batchMode) selectedThemes.clear();
        renderGrid();
    });
    $('sttm-btn-view').addEventListener('click', () => {
        const s = getSettings();
        s.ui.viewMode = s.ui.viewMode === 'list' ? 'grid' : 'list';
        saveSettings();
        applyUiAppearance();
    });
    $('sttm-btn-appear').addEventListener('click', openAppearanceSubmodal);
    $('sttm-btn-refresh').addEventListener('click', async () => {
        await refreshAll();
        notify('主题列表已刷新', 'info');
    });

    $('sttm-search').addEventListener('input', (e) => {
        searchQuery = e.target.value || '';
        clearTimeout(searchTimer);
        searchTimer = setTimeout(renderGrid, 150);
    });
    $('sttm-sort').addEventListener('change', (e) => {
        sortMode = e.target.value;
        renderGrid();
    });

    $('sttm-batch-all').addEventListener('click', () => {
        const list = getFilteredThemes();
        const allSelected = list.length > 0 && list.every(t => selectedThemes.has(t.name));
        if (allSelected) list.forEach(t => selectedThemes.delete(t.name));
        else list.forEach(t => selectedThemes.add(t.name));
        renderGrid();
    });
    $('sttm-batch-cat').addEventListener('click', () => {
        if (!selectedThemes.size) return notify('请先勾选至少一个主题', 'warning');
        const cats = getSettings().categories;
        const target = prompt(`输入要移入的分类名（留空则为未分类）\n现有分类：${cats.join(' / ')}`);
        if (target === null) return;
        const clean = target.trim();
        if (clean && !cats.includes(clean)) cats.push(clean);
        selectedThemes.forEach(name => updateThemeMeta(name, { category: clean }));
        renderFilterBars();
        renderGrid();
        notify(`已将 ${selectedThemes.size} 个主题移入「${clean || '未分类'}」`, 'success');
    });
    $('sttm-batch-tag').addEventListener('click', () => {
        if (!selectedThemes.size) return notify('请先勾选至少一个主题', 'warning');
        const input = prompt('输入要批量添加的标签（多个用逗号分隔）：');
        if (!input) return;
        const newTags = input.split(/[,，]/).map(s => s.trim()).filter(Boolean);
        if (!newTags.length) return;
        selectedThemes.forEach(name => {
            const meta = getThemeMeta(name);
            updateThemeMeta(name, { tags: Array.from(new Set([...meta.tags, ...newTags])) });
        });
        renderFilterBars();
        renderGrid();
        notify(`已为 ${selectedThemes.size} 个主题添加标签`, 'success');
    });
    $('sttm-batch-export').addEventListener('click', () => {
        if (!selectedThemes.size) return notify('请先勾选至少一个主题', 'warning');
        const items = cachedThemes.filter(t => selectedThemes.has(t.name) && Object.keys(t).length > 1);
        if (!items.length) return notify('选中的主题没有完整 JSON 数据', 'warning');
        downloadJson(`st-themes-selected-${items.length}.json`, items);
    });
    $('sttm-batch-del').addEventListener('click', async () => {
        if (!selectedThemes.size) return notify('请先勾选至少一个主题', 'warning');
        if (!confirm(`确定要永久删除选中的 ${selectedThemes.size} 个主题吗？`)) return;
        const settings = getSettings();
        let ok = 0;
        for (const name of Array.from(selectedThemes)) {
            try {
                await deleteThemeOnServer(name);
                delete settings.meta[name];
                selectedThemes.delete(name);
                ok++;
            } catch (err) {
                console.warn(err);
            }
        }
        saveSettings();
        await refreshAll();
        notify(`已批量删除 ${ok} 个主题`, 'success');
    });

    $('sttm-cat-backdrop').addEventListener('click', (e) => {
        if (e.target.id === 'sttm-cat-backdrop') closeCategorySubmodal();
    });
    $('sttm-cat-close').addEventListener('click', closeCategorySubmodal);
    $('sttm-btn-add-cat').addEventListener('click', () => {
        const input = $('sttm-new-cat-input');
        const name = input.value.trim();
        if (!name) return;
        const settings = getSettings();
        if (settings.categories.includes(name)) return notify('该分类已存在', 'warning');
        settings.categories.push(name);
        saveSettings();
        input.value = '';
        renderCategoryManageList();
        renderFilterBars();
    });

    $('sttm-edit-backdrop').addEventListener('click', (e) => {
        if (e.target.id === 'sttm-edit-backdrop') closeEditSubmodal();
    });
    $('sttm-edit-cancel').addEventListener('click', closeEditSubmodal);
    $('sttm-edit-save').addEventListener('click', () => {
        if (!editingThemeName) return;
        const category = $('sttm-edit-category').value;
        const tags = Array.from(new Set(
            $('sttm-edit-tags').value.split(/[,，]/).map(s => s.trim()).filter(Boolean)
        ));
        const note = $('sttm-edit-note').value.trim();
        const preview = $('sttm-edit-preview').value.trim();
        updateThemeMeta(editingThemeName, { category, tags, note, preview });
        closeEditSubmodal();
        renderFilterBars();
        renderGrid();
        notify('已保存美化信息', 'success');
    });
    $('sttm-btn-upload-img').addEventListener('click', () => $('sttm-file-img').click());
    $('sttm-btn-clear-img').addEventListener('click', () => { $('sttm-edit-preview').value = ''; });
    $('sttm-file-img').addEventListener('change', async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
            $('sttm-edit-preview').value = await compressImageFile(file);
            notify('图片已压缩载入，点保存生效', 'info');
        } catch (err) {
            notify(err.message, 'error');
        }
        e.target.value = '';
    });
    $('sttm-btn-copy-css').addEventListener('click', async () => {
        const css = $('sttm-edit-css').value;
        if (!css) return notify('该主题没有 Custom CSS', 'info');
        try {
            await navigator.clipboard.writeText(css);
            notify('已复制 Custom CSS', 'success');
        } catch {
            $('sttm-edit-css').select();
            document.execCommand('copy');
            notify('已复制 Custom CSS', 'success');
        }
    });
    $('sttm-btn-dup-theme').addEventListener('click', async () => {
        const src = cachedThemes.find(t => t.name === editingThemeName);
        if (!src || Object.keys(src).length <= 1) return notify('无法读取完整主题数据', 'warning');
        const newName = prompt('输入新副本的主题名称：', `${editingThemeName} - 副本`)?.trim();
        if (!newName) return;
        try {
            await saveThemeToServer({ ...src, name: newName });
            updateThemeMeta(newName, { ...getThemeMeta(editingThemeName) });
            closeEditSubmodal();
            await refreshAll();
            notify(`已另存为：${newName}`, 'success');
        } catch (err) {
            notify(err.message, 'error');
        }
    });

    $('sttm-appear-backdrop').addEventListener('click', (e) => {
        if (e.target.id === 'sttm-appear-backdrop') closeAppearanceSubmodal();
    });
    $('sttm-appear-close').addEventListener('click', closeAppearanceSubmodal);
    $('sttm-custom-color').addEventListener('input', (e) => {
        const s = getSettings();
        s.ui.customAccent = e.target.value;
        saveSettings();
        applyUiAppearance();
        renderPaletteGrid();
    });
    $('sttm-offset-range').addEventListener('input', (e) => {
        const val = Number(e.target.value) || 0;
        $('sttm-offset-val').textContent = `${val}px`;
        const s = getSettings();
        s.ui.extraTopPx = val;
        saveSettings();
        applyUiAppearance();
    });
}

async function refreshAll() {
    await fetchInstalledThemes();
    renderFilterBars();
    renderGrid();
}

async function openManager() {
    buildModalDom();
    closeAllSubmodals();
    updateUndoButton();
    applyUiAppearance();
    if (!dialogEl.open) {
        if (typeof dialogEl.showModal === 'function') {
            dialogEl.showModal();
        } else {
            dialogEl.setAttribute('open', '');
        }
    }
    await refreshAll();
}

function closeManager() {
    closeAllSubmodals();
    if (dialogEl && dialogEl.open) {
        if (typeof dialogEl.close === 'function') dialogEl.close();
        else dialogEl.removeAttribute('open');
    }
}

function mountEntryPoints() {
    const settingsContainer = document.getElementById('extensions_settings2') || document.getElementById('extensions_settings');
    if (settingsContainer && !document.getElementById('sttm-settings-block')) {
        const block = document.createElement('div');
        block.id = 'sttm-settings-block';
        block.className = 'inline-drawer';
        block.innerHTML = `
            <div class="inline-drawer-toggle inline-drawer-header">
                <b>酒馆美化管理器 (${VERSION_LABEL})</b>
                <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
            </div>
            <div class="inline-drawer-content">
                <p style="font-size:12px; opacity:0.8; margin:6px 0 10px;">
                    原生顶层全屏管理本地美化 JSON，支持分类、标签、配色预览与白黑/粉白等极简配色。
                </p>
                <div style="display:flex; gap:8px;">
                    <button type="button" id="sttm-open-from-settings" class="menu_button">打开美化管理器</button>
                </div>
            </div>
        `;
        settingsContainer.appendChild(block);
        block.querySelector('#sttm-open-from-settings')?.addEventListener('click', openManager);
    }

    const extMenu = document.getElementById('extensionsMenu');
    if (extMenu && !document.getElementById('sttm-menu-entry')) {
        const item = document.createElement('div');
        item.id = 'sttm-menu-entry';
        item.className = 'list-group-item flex-container flexGap5 interactable';
        item.innerHTML = `<i class="fa-solid fa-palette"></i><span>美化管理器</span>`;
        item.addEventListener('click', openManager);
        extMenu.appendChild(item);
    }

    const themesSelect = document.getElementById('themes');
    if (themesSelect && themesSelect.parentElement && !document.getElementById('sttm-inline-open-btn')) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'sttm-inline-open-btn';
        btn.className = 'menu_button sttm-inline-trigger';
        btn.textContent = `打开美化管理器 (${VERSION_LABEL})`;
        btn.addEventListener('click', openManager);
        themesSelect.parentElement.appendChild(btn);
    }
}

function initExtension() {
    mountEntryPoints();
    buildModalDom();
    applyUiAppearance();

    const ctx = getContextSafe();
    const { eventSource, event_types } = ctx;
    if (eventSource && event_types?.THEME_UPDATED) {
        eventSource.on(event_types.THEME_UPDATED, () => {
            if (dialogEl && dialogEl.open) renderGrid();
        });
    }
}

if (window.jQuery) {
    window.jQuery(() => initExtension());
} else if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initExtension);
} else {
    initExtension();
}
