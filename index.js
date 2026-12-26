/* SillyTavern 自用美化管理器 (Theme Manager) v2.1.0
 * 优化：700+ 主题分批极速渲染 + 收藏/多选原地局部更新不卡顿不跳滚 + 按钮触控手感与搜索一键清空 + 回到顶部 + 避免重复触发 change
 */

const MODULE_NAME = 'st_theme_manager';
const VERSION_LABEL = 'v2.1';
const PAGE_SIZE = 36;
const PRESET_TAGS = ['深色', '浅色', '阅读向', '复古', '二次元', '手机适配', '极简', '高对比'];

const THEME_PRESETS = {
    mono_light: {
        label: '极简白黑',
        dot: '#2b2b2f',
        accent: '#2b2b2f',
        hover: '#3f3f46',
        accentText: '#ffffff',
        soft: 'rgba(43, 43, 47, 0.08)',
        surface: '#ffffff',
        surface2: '#f6f6f7',
        inputBg: '#f1f2f4',
        text: '#242427',
        muted: '#787880',
        border: 'rgba(36, 36, 39, 0.10)',
        shadow: '0 16px 48px rgba(0, 0, 0, 0.12)',
    },
    strawberry_milk: {
        label: '草莓牛奶',
        dot: '#d99aa9',
        accent: '#d492a2',
        hover: '#c68192',
        accentText: '#ffffff',
        soft: 'rgba(212, 146, 162, 0.14)',
        surface: '#fffbfc',
        surface2: '#fcf3f5',
        inputBg: '#f8ecef',
        text: '#46373c',
        muted: '#998289',
        border: 'rgba(212, 146, 162, 0.20)',
        shadow: '0 16px 48px rgba(120, 68, 82, 0.10)',
    },
    oat_latte: {
        label: '燕麦拿铁',
        dot: '#8e7c6d',
        accent: '#8c7a6b',
        hover: '#7a695b',
        accentText: '#ffffff',
        soft: 'rgba(140, 122, 107, 0.12)',
        surface: '#faf7f2',
        surface2: '#f3ede4',
        inputBg: '#ede5da',
        text: '#3c332c',
        muted: '#8d8176',
        border: 'rgba(140, 122, 107, 0.16)',
        shadow: '0 16px 48px rgba(72, 58, 46, 0.10)',
    },
    matcha_milk: {
        label: '抹茶奶盖',
        dot: '#7d987e',
        accent: '#7a957b',
        hover: '#69846a',
        accentText: '#ffffff',
        soft: 'rgba(122, 149, 123, 0.13)',
        surface: '#f9fbf8',
        surface2: '#eef4ed',
        inputBg: '#e7efe6',
        text: '#2f3b31',
        muted: '#7a8b7d',
        border: 'rgba(122, 149, 123, 0.18)',
        shadow: '0 16px 48px rgba(48, 72, 52, 0.10)',
    },
    taro_milk: {
        label: '香芋奶昔',
        dot: '#9b8fb0',
        accent: '#9689ab',
        hover: '#84769a',
        accentText: '#ffffff',
        soft: 'rgba(150, 137, 171, 0.14)',
        surface: '#fbfafd',
        surface2: '#f3eff8',
        inputBg: '#ece7f4',
        text: '#3b3646',
        muted: '#878096',
        border: 'rgba(150, 137, 171, 0.19)',
        shadow: '0 16px 48px rgba(70, 58, 92, 0.10)',
    },
    peach_oolong: {
        label: '白桃乌龙',
        dot: '#c99486',
        accent: '#c58f81',
        hover: '#b57e70',
        accentText: '#ffffff',
        soft: 'rgba(197, 143, 129, 0.14)',
        surface: '#fdfaf7',
        surface2: '#f7efe9',
        inputBg: '#f2e8e0',
        text: '#433531',
        muted: '#96837d',
        border: 'rgba(197, 143, 129, 0.19)',
        shadow: '0 16px 48px rgba(108, 68, 56, 0.10)',
    },
    lemon_cheese: {
        label: '芝士柠檬',
        dot: '#aba16f',
        accent: '#a49a68',
        hover: '#928858',
        accentText: '#ffffff',
        soft: 'rgba(164, 154, 104, 0.14)',
        surface: '#fcfcf7',
        surface2: '#f5f3e8',
        inputBg: '#efece0',
        text: '#3c3a2d',
        muted: '#8c8875',
        border: 'rgba(164, 154, 104, 0.19)',
        shadow: '0 16px 48px rgba(84, 78, 46, 0.10)',
    },
    sea_salt_soda: {
        label: '海盐苏打',
        dot: '#7d97af',
        accent: '#7892aa',
        hover: '#668098',
        accentText: '#ffffff',
        soft: 'rgba(120, 146, 170, 0.14)',
        surface: '#f8fbfd',
        surface2: '#edf3f8',
        inputBg: '#e6eef5',
        text: '#2c3742',
        muted: '#778796',
        border: 'rgba(120, 146, 170, 0.18)',
        shadow: '0 16px 48px rgba(42, 64, 86, 0.10)',
    },
    roasted_milk_tea: {
        label: '焦糖烤奶',
        dot: '#a8896f',
        accent: '#a3846a',
        hover: '#91735a',
        accentText: '#ffffff',
        soft: 'rgba(163, 132, 106, 0.14)',
        surface: '#fbf8f4',
        surface2: '#f4ece3',
        inputBg: '#ede4d9',
        text: '#3f332a',
        muted: '#8f7f73',
        border: 'rgba(163, 132, 106, 0.18)',
        shadow: '0 16px 48px rgba(82, 60, 44, 0.10)',
    },
    mono_dark: {
        label: '柔雾夜黑',
        dot: '#e4e4e7',
        accent: '#e4e4e7',
        hover: '#d4d4d8',
        accentText: '#17171a',
        soft: 'rgba(228, 228, 231, 0.12)',
        surface: '#17171a',
        surface2: '#212126',
        inputBg: '#26262c',
        text: '#ececef',
        muted: '#9f9fa8',
        border: 'rgba(255, 255, 255, 0.10)',
        shadow: '0 20px 56px rgba(0, 0, 0, 0.50)',
    },
};

const LEGACY_THEME_MAP = {
    pink_white: 'strawberry_milk',
    cream_milk: 'oat_latte',
    mist_blue: 'sea_salt_soda',
    sage_white: 'matcha_milk',
};

const DEFAULT_SETTINGS = Object.freeze({
    categories: ['日间浅色', '夜间深色', '阅读向', '特效/状态栏'],
    meta: {},
    ui: {
        themeKey: 'mono_light',
        customAccent: '',
        extraTopPx: 0,
        viewMode: 'grid',
        autoReloadAfterUpdate: true,
        closeAfterApply: true,
    },
});

let dialogEl = null;
let cachedThemes = [];
let currentFilteredList = [];
let renderedCount = 0;
let activeTab = 'themes'; // 'themes' | 'settings'
let activeCategory = 'all';
let activeTag = '';
let searchQuery = '';
let sortMode = 'fav_first';
let editingThemeName = null;
let previousThemeName = '';
let batchMode = false;
let searchTimer = null;
let reloadScheduled = false;
let powerUserModulePromise = null;
const selectedThemes = new Set();

function $(id) {
    return document.getElementById(id);
}

/**
 * 统一控制显示/隐藏，三重保险（class + hidden 属性 + inline !important）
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

async function getPowerUserModule() {
    if (!powerUserModulePromise) {
        powerUserModulePromise = (async () => {
            const candidates = ['/scripts/power-user.js', '../../../power-user.js', '../../power-user.js'];
            for (const path of candidates) {
                try {
                    const mod = await import(path);
                    if (mod) return mod;
                } catch {
                    // 尝试下一个路径
                }
            }
            return null;
        })();
    }
    return powerUserModulePromise;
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
        if (LEGACY_THEME_MAP[s.ui.themeKey]) {
            s.ui.themeKey = LEGACY_THEME_MAP[s.ui.themeKey];
        }
        if (!THEME_PRESETS[s.ui.themeKey]) s.ui.themeKey = 'mono_light';
        if (typeof s.ui.autoReloadAfterUpdate !== 'boolean') s.ui.autoReloadAfterUpdate = true;
        if (typeof s.ui.closeAfterApply !== 'boolean') s.ui.closeAfterApply = true;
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
    if (clean.length !== 6) return `rgba(43, 43, 47, ${alpha})`;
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
    return yiq >= 165 ? '#242427' : '#ffffff';
}

/* ---------- 扩展更新后自动刷新酒馆 ---------- */

function reloadSillyTavernPage() {
    window.location.reload();
}

function scheduleAutoReload() {
    if (reloadScheduled) return;
    reloadScheduled = true;
    notify('检测到扩展已更新，即将自动刷新酒馆页面...', 'success');
    setTimeout(() => {
        reloadSillyTavernPage();
    }, 1200);
}

function installExtensionUpdateAutoReload() {
    if (window.__sttmAutoReloadHooked || typeof window.fetch !== 'function') return;
    window.__sttmAutoReloadHooked = true;

    const originalFetch = window.fetch.bind(window);
    window.fetch = async function (...args) {
        const res = await originalFetch(...args);
        try {
            const reqUrl = typeof args[0] === 'string'
                ? args[0]
                : (args[0] && typeof args[0].url === 'string' ? args[0].url : '');

            if (res.ok && reqUrl.includes('/api/extensions/update') && getSettings().ui.autoReloadAfterUpdate) {
                const cloned = res.clone();
                const data = await cloned.json().catch(() => null);
                if (!data || data.isUpToDate !== true) {
                    scheduleAutoReload();
                }
            }
        } catch (err) {
            console.warn('[ThemeManager] 监听扩展更新状态失败：', err);
        }
        return res;
    };
}

function syncSettingsControls() {
    const { ui } = getSettings();
    const autoReloadChk = $('sttm-auto-reload-chk');
    if (autoReloadChk) autoReloadChk.checked = Boolean(ui.autoReloadAfterUpdate);
    const settingsAutoReload = $('sttm-settings-auto-reload');
    if (settingsAutoReload) settingsAutoReload.checked = Boolean(ui.autoReloadAfterUpdate);

    const closeAfterApplyChk = $('sttm-close-after-apply-chk');
    if (closeAfterApplyChk) closeAfterApplyChk.checked = Boolean(ui.closeAfterApply);

    const activePreset = THEME_PRESETS[ui.themeKey] || THEME_PRESETS.mono_light;
    const colorInput = $('sttm-custom-color');
    if (colorInput) colorInput.value = ui.customAccent || activePreset.accent;

    const offsetRange = $('sttm-offset-range');
    if (offsetRange) offsetRange.value = String(ui.extraTopPx || 0);
    const offsetVal = $('sttm-offset-val');
    if (offsetVal) offsetVal.textContent = `${ui.extraTopPx || 0}px`;

    const gridBtn = $('sttm-view-grid-btn');
    const listBtn = $('sttm-view-list-btn');
    if (gridBtn) gridBtn.classList.toggle('sttm-btn-active', ui.viewMode !== 'list');
    if (listBtn) listBtn.classList.toggle('sttm-btn-active', ui.viewMode === 'list');
}

/* ---------- 淡色主题应用 ---------- */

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
    syncSettingsControls();
}

/* ---------- 分区切换：美化区 / 一些设置 ---------- */

function switchTab(tabName) {
    activeTab = tabName === 'settings' ? 'settings' : 'themes';
    const isThemes = activeTab === 'themes';

    setHidden($('sttm-pane-themes'), !isThemes);
    setHidden($('sttm-pane-settings'), isThemes);

    $('sttm-tab-themes')?.classList.toggle('active', isThemes);
    $('sttm-tab-settings')?.classList.toggle('active', !isThemes);

    if (!isThemes) {
        renderPaletteGrid();
        syncSettingsControls();
    }
}

/* ---------- 酒馆主题读写与可靠应用 ---------- */

function getActiveThemeName() {
    const ctxTheme = getContextSafe().powerUserSettings?.theme;
    if (ctxTheme) return ctxTheme;
    const selectEl = document.getElementById('themes');
    if (selectEl && selectEl.value) return selectEl.value;
    return '';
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
    if (!selectEl) return null;
    let found = Array.from(selectEl.options).find(
        opt => opt.value === themeName || opt.textContent?.trim() === themeName
    );
    if (!found) {
        found = document.createElement('option');
        found.value = themeName;
        found.textContent = themeName;
        selectEl.appendChild(found);
    }
    return found;
}

function removeThemeOptionFromSelect(themeName) {
    const selectEl = document.getElementById('themes');
    if (!selectEl) return;
    for (const opt of Array.from(selectEl.options)) {
        if (opt.value === themeName || opt.textContent?.trim() === themeName) opt.remove();
    }
}

async function syncThemeToPowerUserCache(themeObj) {
    if (!themeObj || !themeObj.name) return;
    const pu = await getPowerUserModule();
    if (pu && Array.isArray(pu.themes)) {
        const idx = pu.themes.findIndex(t => t && t.name === themeObj.name);
        if (idx >= 0) pu.themes[idx] = themeObj;
        else pu.themes.push(themeObj);
    }
}

async function removeThemeFromPowerUserCache(themeName) {
    const pu = await getPowerUserModule();
    if (pu && Array.isArray(pu.themes)) {
        const idx = pu.themes.findIndex(t => t && t.name === themeName);
        if (idx >= 0) pu.themes.splice(idx, 1);
    }
}

/**
 * 可靠应用主题（避免重复触发 change 事件导致卡顿或弹出两次确认框）：
 * 1) 同步主题到 power-user.js 内存列表
 * 2) 若含 @import 或开启了“应用后自动关闭”，先关闭顶层 <dialog>
 * 3) 优先直连 power-user.js 的 applyTheme；若未导出则单次派发原生 change 事件；仍未生效再走 /theme 命令兜底
 */
async function applyThemeByName(themeName, isUndo = false) {
    if (!themeName) return;
    const current = getActiveThemeName();
    if (!isUndo && current && current !== themeName) {
        previousThemeName = current;
        updateUndoButton();
    }

    const themeObj = cachedThemes.find(t => t.name === themeName);
    const hasCssImport = typeof themeObj?.custom_css === 'string' && /@import/i.test(themeObj.custom_css);
    const shouldClose = Boolean(getSettings().ui.closeAfterApply) || hasCssImport;

    if (shouldClose && dialogEl?.open) {
        closeManager();
    }

    let appliedDirectly = false;

    try {
        const pu = await getPowerUserModule();
        if (pu) {
            if (themeObj) await syncThemeToPowerUserCache(themeObj);
            if (typeof pu.applyTheme === 'function') {
                await pu.applyTheme(themeName);
                if (pu.power_user && typeof pu.power_user === 'object') {
                    pu.power_user.theme = themeName;
                }
                appliedDirectly = true;
            }
        }
    } catch (err) {
        console.warn('[ThemeManager] 直接调用 power-user.applyTheme 失败，使用事件回退：', err);
    }

    // 同步原生 #themes 下拉框；未直连成功时仅派发一次原生 change（同时兼容原生监听与 jQuery .on('change')）
    const selectEl = document.getElementById('themes');
    if (selectEl) {
        const opt = ensureThemeOptionInSelect(themeName);
        const targetVal = opt ? opt.value : themeName;
        if (opt) opt.selected = true;
        selectEl.value = targetVal;

        if (!appliedDirectly) {
            selectEl.dispatchEvent(new Event('change', { bubbles: true }));
        }
    }

    // 若仍未切换成功，尝试酒馆内置 /theme 斜杠命令兜底
    const ctx = getContextSafe();
    if (!appliedDirectly && getActiveThemeName() !== themeName && typeof ctx.executeSlashCommandsWithOptions === 'function') {
        try {
            await ctx.executeSlashCommandsWithOptions(`/theme ${themeName}`, { handleParserErrors: false });
        } catch (err) {
            console.warn('[ThemeManager] /theme 命令兜底失败：', err);
        }
    }

    saveSettings();

    setTimeout(() => {
        const verified = getActiveThemeName();
        if (verified === themeName || appliedDirectly) {
            notify(`已切换到主题：${themeName}`, 'success');
        } else {
            notify(`未能自动切换到「${themeName}」，请刷新酒馆后重试`, 'warning');
        }
        if (dialogEl?.open) renderGrid(false);
    }, 180);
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
    await syncThemeToPowerUserCache(themeObj);
}

async function deleteThemeOnServer(themeName) {
    const res = await fetch('/api/themes/delete', {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ name: themeName }),
    });
    if (!res.ok) throw new Error(`删除失败 (${res.status}): ${await res.text()}`);
    removeThemeOptionFromSelect(themeName);
    await removeThemeFromPowerUserCache(themeName);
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

/* ---------- 渲染分类、标签与分批网格 ---------- */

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

function buildCardHtml(theme, activeName) {
    const meta = getThemeMeta(theme.name);
    const isActive = theme.name === activeName;
    const isSelected = selectedThemes.has(theme.name);
    const previewHtml = meta.preview
        ? `<img class="sttm-preview-img" src="${escapeHtml(meta.preview)}" alt="${escapeHtml(theme.name)}" loading="lazy" />`
        : renderAutoPreviewHtml(theme);

    const tagsHtml = meta.tags.map(t => `<span class="sttm-tag-pill">#${escapeHtml(t)}</span>`).join('');

    return `
        <div class="sttm-card ${isActive ? 'sttm-active' : ''} ${batchMode && isSelected ? 'sttm-selected' : ''}" data-theme="${escapeHtml(theme.name)}">
            <div class="sttm-preview" data-action="preview" title="${batchMode ? '点击勾选' : '主题预览'}">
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
}

function updateBatchBar() {
    const bar = $('sttm-batch-bar');
    const btn = $('sttm-btn-batch');
    setHidden(bar, !batchMode);
    if (btn) btn.classList.toggle('sttm-btn-active', batchMode);
    const info = $('sttm-batch-info');
    if (info) info.textContent = `已选 ${selectedThemes.size} 个`;
}

function updateLoadMoreFooter() {
    const footer = $('sttm-load-more');
    if (!footer) return;
    const remaining = currentFilteredList.length - renderedCount;
    if (remaining > 0) {
        setHidden(footer, false);
        footer.textContent = `下拉自动加载更多（还有 ${remaining} 个）`;
    } else {
        setHidden(footer, true);
    }
}

function appendNextBatch() {
    const grid = $('sttm-grid');
    if (!grid || renderedCount >= currentFilteredList.length) {
        updateLoadMoreFooter();
        return;
    }
    const activeName = getActiveThemeName();
    const slice = currentFilteredList.slice(renderedCount, renderedCount + PAGE_SIZE);
    grid.insertAdjacentHTML('beforeend', slice.map(t => buildCardHtml(t, activeName)).join(''));
    renderedCount += slice.length;
    updateLoadMoreFooter();
}

function renderGrid(resetScroll = true) {
    const grid = $('sttm-grid');
    const countBadge = $('sttm-count-badge');
    const bodyEl = $('sttm-body');
    if (!grid) return;

    const activeName = getActiveThemeName();
    currentFilteredList = getFilteredThemes();
    renderedCount = 0;

    if (countBadge) countBadge.textContent = `${currentFilteredList.length}/${cachedThemes.length}`;
    updateBatchBar();

    if (currentFilteredList.length === 0) {
        grid.innerHTML = `<div class="sttm-empty">没有找到匹配的美化主题</div>`;
        updateLoadMoreFooter();
        return;
    }

    const firstSlice = currentFilteredList.slice(0, PAGE_SIZE);
    grid.innerHTML = firstSlice.map(t => buildCardHtml(t, activeName)).join('');
    renderedCount = firstSlice.length;
    updateLoadMoreFooter();

    if (resetScroll && bodyEl) {
        bodyEl.scrollTop = 0;
        setHidden($('sttm-btn-top'), true);
    }
}

function updateCardSelectionInPlace(card, themeName) {
    const isSelected = selectedThemes.has(themeName);
    card.classList.toggle('sttm-selected', batchMode && isSelected);
    const check = card.querySelector('.sttm-batch-check');
    if (check) {
        check.classList.toggle('checked', isSelected);
        check.textContent = isSelected ? '✓' : '';
    }
    updateBatchBar();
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
        updateCardSelectionInPlace(card, themeName);
    };

    if (action === 'fav') {
        e.stopPropagation();
        const meta = getThemeMeta(themeName);
        const nextFav = !meta.favorite;
        updateThemeMeta(themeName, { favorite: nextFav });

        // 原地更新星标，不整页重绘、不丢失滚动位置
        if (activeCategory === 'fav' && !nextFav) {
            card.remove();
            currentFilteredList = currentFilteredList.filter(t => t.name !== themeName);
            renderedCount = Math.max(0, renderedCount - 1);
            const countBadge = $('sttm-count-badge');
            if (countBadge) countBadge.textContent = `${currentFilteredList.length}/${cachedThemes.length}`;
            if (currentFilteredList.length === 0) renderGrid(false);
        } else {
            actionEl.classList.toggle('is-fav', nextFav);
            actionEl.textContent = nextFav ? '★' : '☆';
        }
        return;
    }

    if (action === 'preview') {
        if (batchMode) toggleSelect();
        return;
    }

    if (action === 'apply') {
        if (batchMode) toggleSelect();
        else await applyThemeByName(themeName);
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
            await refreshAll(false);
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
    setHidden($('sttm-import-backdrop'), true);
    setHidden($('sttm-cat-backdrop'), true);
    setHidden($('sttm-edit-backdrop'), true);
}

/* ---------- 导入选择弹窗 ---------- */

function openImportSubmodal() {
    closeAllSubmodals();
    setHidden($('sttm-import-backdrop'), false);
}

function closeImportSubmodal() {
    setHidden($('sttm-import-backdrop'), true);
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
        renderGrid(false);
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
        renderGrid(false);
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

/* ---------- 配色色板渲染 ---------- */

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

/* ---------- 单个 / 批量导入 ---------- */

async function handleImportFiles(fileList) {
    const files = Array.from(fileList || []);
    if (!files.length) return;
    closeImportSubmodal();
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
    await refreshAll(true);
    if (successCount > 0) notify(`成功导入 ${successCount} 个美化主题`, 'success');
    if (errors.length > 0) notify(`部分导入失败：${errors.join('；')}`, 'warning');
}

/* ---------- 构建原生全屏 <dialog>（美化区 + 一些设置） ---------- */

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

        <!-- 顶部分区导航：1. 美化区  2. 一些设置 -->
        <div class="sttm-nav-bar">
            <div class="sttm-nav-segmented">
                <button type="button" id="sttm-tab-themes" class="sttm-nav-tab active">美化区</button>
                <button type="button" id="sttm-tab-settings" class="sttm-nav-tab">一些设置</button>
            </div>
        </div>

        <!-- 分区一：美化区 -->
        <div id="sttm-pane-themes" class="sttm-pane">
            <div class="sttm-action-strip">
                <button type="button" id="sttm-btn-import" class="sttm-btn sttm-btn-sm sttm-btn-primary">导入 JSON</button>
                <input type="file" id="sttm-file-import-single" class="sttm-hidden" hidden accept=".json,application/json" />
                <input type="file" id="sttm-file-import-multi" class="sttm-hidden" hidden accept=".json,application/json" multiple />
                <button type="button" id="sttm-btn-batch" class="sttm-btn sttm-btn-sm">批量管理</button>
                <button type="button" id="sttm-btn-undo" class="sttm-btn sttm-btn-sm sttm-hidden" hidden>撤回上个主题</button>
                <button type="button" id="sttm-btn-refresh" class="sttm-btn sttm-btn-sm">刷新列表</button>
            </div>

            <div class="sttm-toolbar">
                <div class="sttm-search-row">
                    <div class="sttm-search-wrap">
                        <input type="text" id="sttm-search" class="sttm-input sttm-search-input" placeholder="搜索主题名、分类、标签或备注..." />
                        <button type="button" id="sttm-search-clear" class="sttm-search-clear sttm-hidden" hidden title="清空搜索">✕</button>
                    </div>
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

            <div id="sttm-body" class="sttm-body">
                <div id="sttm-grid" class="sttm-grid"></div>
                <button type="button" id="sttm-load-more" class="sttm-load-more sttm-hidden" hidden>加载更多</button>
            </div>

            <button type="button" id="sttm-btn-top" class="sttm-btn sttm-fab-top sttm-hidden" hidden title="回到顶部">↑</button>
        </div>

        <!-- 分区二：一些设置 -->
        <div id="sttm-pane-settings" class="sttm-pane sttm-settings-pane sttm-hidden" hidden>
            <div class="sttm-settings-inner">
                <div class="sttm-setting-card">
                    <div class="sttm-setting-card-title">界面配色</div>
                    <div class="sttm-help">自然低饱和淡色与食物系配色，柔和不刺眼。</div>
                    <div id="sttm-palette-grid" class="sttm-palette-grid"></div>
                    <div class="sttm-row" style="margin-top:4px;">
                        <input type="color" id="sttm-custom-color" style="width:34px; height:34px; border:none; border-radius:50%; background:none; cursor:pointer;" />
                        <span class="sttm-help">点色块自定义强调色</span>
                    </div>
                </div>

                <div class="sttm-setting-card">
                    <div class="sttm-setting-card-title">显示与布局</div>
                    <div class="sttm-field">
                        <label>美化展示方式</label>
                        <div class="sttm-row">
                            <button type="button" id="sttm-view-grid-btn" class="sttm-btn sttm-btn-sm">双列卡片</button>
                            <button type="button" id="sttm-view-list-btn" class="sttm-btn sttm-btn-sm">紧凑列表</button>
                        </div>
                    </div>
                    <div class="sttm-field">
                        <label>顶部安全留白微调：<strong id="sttm-offset-val">0px</strong></label>
                        <input type="range" id="sttm-offset-range" min="0" max="80" step="4" value="0" />
                        <div class="sttm-help">如遇挖孔屏状态栏贴顶，向右微调即可下移标题栏。</div>
                    </div>
                </div>

                <div class="sttm-setting-card">
                    <div class="sttm-setting-card-title">使用习惯与自动刷新</div>
                    <label class="sttm-check-row">
                        <input type="checkbox" id="sttm-close-after-apply-chk" />
                        <span>应用主题后自动关闭面板</span>
                    </label>
                    <div class="sttm-help">点“应用”后立刻返回酒馆看效果，且可正常看到含 @import 主题的确认提示。</div>
                    <label class="sttm-check-row" style="margin-top:6px;">
                        <input type="checkbox" id="sttm-auto-reload-chk" />
                        <span>更新扩展后自动刷新酒馆页面</span>
                    </label>
                    <div class="sttm-help">在扩展管理里点击更新完成后，1 秒自动刷新生效，无需退出重进。</div>
                </div>

                <div class="sttm-setting-card">
                    <div class="sttm-setting-card-title">分类与页面操作</div>
                    <div class="sttm-row">
                        <button type="button" id="sttm-settings-manage-cats" class="sttm-btn">管理自定义分类</button>
                        <button type="button" id="sttm-btn-reload-now" class="sttm-btn">立即刷新酒馆页面</button>
                    </div>
                </div>
            </div>
        </div>

        <!-- 导入方式选择 -->
        <div id="sttm-import-backdrop" class="sttm-submodal-backdrop sttm-hidden" hidden>
            <div class="sttm-submodal">
                <h3>导入美化 JSON</h3>
                <div class="sttm-help">选择要导入单个美化文件，还是一次性勾选多个 JSON 文件批量导入。</div>
                <div class="sttm-import-options">
                    <button type="button" id="sttm-btn-import-single" class="sttm-btn sttm-btn-primary sttm-import-opt-btn">导入单个美化</button>
                    <button type="button" id="sttm-btn-import-multi" class="sttm-btn sttm-import-opt-btn">批量导入多个美化</button>
                </div>
                <div class="sttm-row" style="justify-content:flex-end;">
                    <button type="button" id="sttm-import-close" class="sttm-btn">取消</button>
                </div>
            </div>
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
    `;

    document.body.appendChild(dialogEl);

    // 初始强制隐藏所有默认不可见元素
    closeAllSubmodals();
    setHidden($('sttm-pane-settings'), true);
    setHidden($('sttm-batch-bar'), true);
    setHidden($('sttm-btn-undo'), true);
    setHidden($('sttm-tag-bar'), true);
    setHidden($('sttm-search-clear'), true);
    setHidden($('sttm-load-more'), true);
    setHidden($('sttm-btn-top'), true);
    setHidden($('sttm-file-import-single'), true);
    setHidden($('sttm-file-import-multi'), true);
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

    // 分区切换
    $('sttm-tab-themes').addEventListener('click', () => switchTab('themes'));
    $('sttm-tab-settings').addEventListener('click', () => switchTab('settings'));

    // 触底自动分批加载 + 回到顶部按钮显示控制
    $('sttm-body').addEventListener('scroll', (e) => {
        const el = e.currentTarget;
        setHidden($('sttm-btn-top'), el.scrollTop < 360);
        if (renderedCount < currentFilteredList.length && el.scrollTop + el.clientHeight >= el.scrollHeight - 280) {
            appendNextBatch();
        }
    }, { passive: true });
    $('sttm-load-more').addEventListener('click', appendNextBatch);
    $('sttm-btn-top').addEventListener('click', () => {
        $('sttm-body')?.scrollTo({ top: 0, behavior: 'smooth' });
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
        renderGrid(true);
    });

    $('sttm-tag-bar').addEventListener('click', (e) => {
        const tagBtn = e.target.closest('[data-tag]');
        if (!tagBtn) return;
        activeTag = tagBtn.dataset.tag || '';
        renderFilterBars();
        renderGrid(true);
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
    });

    $('sttm-btn-close').addEventListener('click', closeManager);
    dialogEl.addEventListener('cancel', (e) => {
        e.preventDefault();
        closeManager();
    });

    $('sttm-btn-undo').addEventListener('click', async () => {
        if (previousThemeName) await applyThemeByName(previousThemeName, true);
    });

    // 导入选择：单个 / 多个
    $('sttm-btn-import').addEventListener('click', openImportSubmodal);
    $('sttm-import-backdrop').addEventListener('click', (e) => {
        if (e.target.id === 'sttm-import-backdrop') closeImportSubmodal();
    });
    $('sttm-import-close').addEventListener('click', closeImportSubmodal);
    $('sttm-btn-import-single').addEventListener('click', () => $('sttm-file-import-single').click());
    $('sttm-btn-import-multi').addEventListener('click', () => $('sttm-file-import-multi').click());
    $('sttm-file-import-single').addEventListener('change', async (e) => {
        await handleImportFiles(e.target.files);
        e.target.value = '';
    });
    $('sttm-file-import-multi').addEventListener('change', async (e) => {
        await handleImportFiles(e.target.files);
        e.target.value = '';
    });

    $('sttm-btn-batch').addEventListener('click', () => {
        batchMode = !batchMode;
        if (!batchMode) selectedThemes.clear();
        renderGrid(false);
    });
    $('sttm-btn-refresh').addEventListener('click', async () => {
        await refreshAll(true);
        notify('主题列表已刷新', 'info');
    });

    // 设置区控件
    $('sttm-view-grid-btn').addEventListener('click', () => {
        const s = getSettings();
        s.ui.viewMode = 'grid';
        saveSettings();
        applyUiAppearance();
    });
    $('sttm-view-list-btn').addEventListener('click', () => {
        const s = getSettings();
        s.ui.viewMode = 'list';
        saveSettings();
        applyUiAppearance();
    });
    $('sttm-custom-color').addEventListener('input', (e) => {
        const s = getSettings();
        s.ui.customAccent = e.target.value;
        saveSettings();
        applyUiAppearance();
        renderPaletteGrid();
    });
    $('sttm-offset-range').addEventListener('input', (e) => {
        const val = Number(e.target.value) || 0;
        const s = getSettings();
        s.ui.extraTopPx = val;
        saveSettings();
        applyUiAppearance();
    });
    $('sttm-close-after-apply-chk').addEventListener('change', (e) => {
        const s = getSettings();
        s.ui.closeAfterApply = Boolean(e.target.checked);
        saveSettings();
        syncSettingsControls();
    });
    $('sttm-auto-reload-chk').addEventListener('change', (e) => {
        const s = getSettings();
        s.ui.autoReloadAfterUpdate = Boolean(e.target.checked);
        saveSettings();
        syncSettingsControls();
        notify(s.ui.autoReloadAfterUpdate ? '已开启更新后自动刷新' : '已关闭更新后自动刷新', 'info');
    });
    $('sttm-settings-manage-cats').addEventListener('click', openCategorySubmodal);
    $('sttm-btn-reload-now').addEventListener('click', reloadSillyTavernPage);

    // 搜索与一键清空
    $('sttm-search').addEventListener('input', (e) => {
        searchQuery = e.target.value || '';
        setHidden($('sttm-search-clear'), !searchQuery);
        clearTimeout(searchTimer);
        searchTimer = setTimeout(() => renderGrid(true), 120);
    });
    $('sttm-search-clear').addEventListener('click', () => {
        searchQuery = '';
        $('sttm-search').value = '';
        setHidden($('sttm-search-clear'), true);
        renderGrid(true);
    });
    $('sttm-sort').addEventListener('change', (e) => {
        sortMode = e.target.value;
        renderGrid(true);
    });

    $('sttm-batch-all').addEventListener('click', () => {
        const list = currentFilteredList;
        const allSelected = list.length > 0 && list.every(t => selectedThemes.has(t.name));
        if (allSelected) list.forEach(t => selectedThemes.delete(t.name));
        else list.forEach(t => selectedThemes.add(t.name));
        renderGrid(false);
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
        renderGrid(false);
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
        renderGrid(false);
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
        await refreshAll(false);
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
        renderGrid(false);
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
            await refreshAll(true);
            notify(`已另存为：${newName}`, 'success');
        } catch (err) {
            notify(err.message, 'error');
        }
    });
}

async function refreshAll(resetScroll = true) {
    await fetchInstalledThemes();
    renderFilterBars();
    renderGrid(resetScroll);
}

async function openManager() {
    buildModalDom();
    closeAllSubmodals();
    switchTab('themes');
    updateUndoButton();
    applyUiAppearance();
    if (!dialogEl.open) {
        if (typeof dialogEl.showModal === 'function') {
            dialogEl.showModal();
        } else {
            dialogEl.setAttribute('open', '');
        }
    }
    // 若已有缓存先秒开展示，再静默拉取最新列表，打开零白屏
    if (cachedThemes.length > 0) {
        renderFilterBars();
        renderGrid(false);
        fetchInstalledThemes().then(() => {
            if (dialogEl?.open) {
                renderFilterBars();
                renderGrid(false);
            }
        });
    } else {
        await refreshAll(true);
    }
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
                <p style="font-size:12px; opacity:0.8; margin:6px 0 8px;">
                    顶层全屏分区管理本地美化（美化区 + 一些设置），支持分批流畅加载、单/多选导入、10 套淡色食物系配色与更新后自动刷新。
                </p>
                <label class="checkbox_label" style="margin:6px 0 10px; display:flex; align-items:center; gap:6px; cursor:pointer;">
                    <input type="checkbox" id="sttm-settings-auto-reload" />
                    <span>更新扩展后自动刷新酒馆页面</span>
                </label>
                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                    <button type="button" id="sttm-open-from-settings" class="menu_button">打开美化管理器</button>
                    <button type="button" id="sttm-reload-from-settings" class="menu_button">立即刷新酒馆</button>
                </div>
            </div>
        `;
        settingsContainer.appendChild(block);
        block.querySelector('#sttm-open-from-settings')?.addEventListener('click', openManager);
        block.querySelector('#sttm-reload-from-settings')?.addEventListener('click', reloadSillyTavernPage);
        block.querySelector('#sttm-settings-auto-reload')?.addEventListener('change', (e) => {
            const s = getSettings();
            s.ui.autoReloadAfterUpdate = Boolean(e.target.checked);
            saveSettings();
            syncSettingsControls();
        });
        syncSettingsControls();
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
    installExtensionUpdateAutoReload();
    mountEntryPoints();
    buildModalDom();
    applyUiAppearance();
    syncSettingsControls();

    const ctx = getContextSafe();
    const { eventSource, event_types } = ctx;
    if (eventSource && event_types?.THEME_UPDATED) {
        eventSource.on(event_types.THEME_UPDATED, () => {
            if (dialogEl && dialogEl.open) renderGrid(false);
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
