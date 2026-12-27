/* 抹茶美化管理 (Matcha Theme Manager) v0.2
 * 分区：美化 + 功能 | 支持 17 套淡色/食物系配色、当前美化可拖动小悬浮窗、扩展内检查更新并自动刷新、本地封面缓存与 ZIP 批量导入导出
 */

const MODULE_NAME = 'st_theme_manager';
const VERSION_LABEL = 'v0.2';
const PAGE_SIZE = 36;
const COVER_DB_NAME = 'sttm_covers_db';
const COVER_STORE_NAME = 'covers';
const PALETTE_STORE_NAME = 'palettes';
const PRESET_TAGS = ['深色', '浅色', '阅读向', '复古', '二次元', '手机适配', '极简', '高对比'];
const SORT_OPTIONS = [
    { value: 'fav_first', label: '收藏优先' },
    { value: 'recent_import', label: '最新导入' },
    { value: 'recent_used', label: '最近使用' },
    { value: 'name_asc', label: '名称 A → Z' },
    { value: 'name_desc', label: '名称 Z → A' },
];

const THEME_PRESETS = {
    mono_light: {
        label: '护眼白',
        dot: '#2b2b2f',
        accent: '#2b2b2f',
        hover: '#3f3f46',
        accentText: '#ffffff',
        soft: 'rgba(43, 43, 47, 0.08)',
        surface: '#f6f5f0',
        surface2: '#eeece5',
        inputBg: '#e8e5dd',
        text: '#242427',
        muted: '#787880',
        border: 'rgba(36, 36, 39, 0.10)',
        shadow: '0 16px 48px rgba(0, 0, 0, 0.12)',
    },
    matcha_milk: {
        label: '抹茶奶盖',
        dot: '#7d987e',
        accent: '#7a957b',
        hover: '#69846a',
        accentText: '#ffffff',
        soft: 'rgba(122, 149, 123, 0.13)',
        surface: '#f6f5f0',
        surface2: '#eeece5',
        inputBg: '#e8e5dd',
        text: '#2f3b31',
        muted: '#7a8b7d',
        border: 'rgba(122, 149, 123, 0.18)',
        shadow: '0 16px 48px rgba(48, 72, 52, 0.10)',
    },
    strawberry_milk: {
        label: '草莓牛奶',
        dot: '#d99aa9',
        accent: '#d492a2',
        hover: '#c68192',
        accentText: '#ffffff',
        soft: 'rgba(212, 146, 162, 0.14)',
        surface: '#f6f5f0',
        surface2: '#eeece5',
        inputBg: '#e8e5dd',
        text: '#46373c',
        muted: '#998289',
        border: 'rgba(212, 146, 162, 0.20)',
        shadow: '0 16px 48px rgba(120, 68, 82, 0.10)',
    },
    taro_milk: {
        label: '香芋奶昔',
        dot: '#9b8fb0',
        accent: '#9689ab',
        hover: '#84769a',
        accentText: '#ffffff',
        soft: 'rgba(150, 137, 171, 0.14)',
        surface: '#f6f5f0',
        surface2: '#eeece5',
        inputBg: '#e8e5dd',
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
        surface: '#f6f5f0',
        surface2: '#eeece5',
        inputBg: '#e8e5dd',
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
        surface: '#f6f5f0',
        surface2: '#eeece5',
        inputBg: '#e8e5dd',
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
        surface: '#f6f5f0',
        surface2: '#eeece5',
        inputBg: '#e8e5dd',
        text: '#2c3742',
        muted: '#778796',
        border: 'rgba(120, 146, 170, 0.18)',
        shadow: '0 16px 48px rgba(42, 64, 86, 0.10)',
    },
    mint_soda: {
        label: '薄荷奶绿',
        dot: '#76a39b',
        accent: '#719e96',
        hover: '#608c84',
        accentText: '#ffffff',
        soft: 'rgba(113, 158, 150, 0.14)',
        surface: '#f6f5f0',
        surface2: '#eeece5',
        inputBg: '#e8e5dd',
        text: '#2a3a38',
        muted: '#748a86',
        border: 'rgba(113, 158, 150, 0.18)',
        shadow: '0 16px 48px rgba(40, 74, 68, 0.10)',
    },
    blueberry_yogurt: {
        label: '蓝莓酸奶',
        dot: '#8291b8',
        accent: '#7d8cb3',
        hover: '#6b7aa1',
        accentText: '#ffffff',
        soft: 'rgba(125, 140, 179, 0.14)',
        surface: '#f6f5f0',
        surface2: '#eeece5',
        inputBg: '#e8e5dd',
        text: '#2f3444',
        muted: '#7a8096',
        border: 'rgba(125, 140, 179, 0.19)',
        shadow: '0 16px 48px rgba(48, 58, 90, 0.10)',
    },
    apricot_pudding: {
        label: '杏子布丁',
        dot: '#c6a07c',
        accent: '#c09a75',
        hover: '#ae8863',
        accentText: '#ffffff',
        soft: 'rgba(192, 154, 117, 0.14)',
        surface: '#f6f5f0',
        surface2: '#eeece5',
        inputBg: '#e8e5dd',
        text: '#42372c',
        muted: '#948576',
        border: 'rgba(192, 154, 117, 0.19)',
        shadow: '0 16px 48px rgba(96, 70, 44, 0.10)',
    },
    fig_milk: {
        label: '无花果奶',
        dot: '#b38b9e',
        accent: '#ad8598',
        hover: '#9b7386',
        accentText: '#ffffff',
        soft: 'rgba(173, 133, 152, 0.14)',
        surface: '#f6f5f0',
        surface2: '#eeece5',
        inputBg: '#e8e5dd',
        text: '#42343b',
        muted: '#947f89',
        border: 'rgba(173, 133, 152, 0.19)',
        shadow: '0 16px 48px rgba(88, 56, 72, 0.10)',
    },
    pistachio_cream: {
        label: '开心果奶',
        dot: '#90a477',
        accent: '#8a9e71',
        hover: '#788c60',
        accentText: '#ffffff',
        soft: 'rgba(138, 158, 113, 0.14)',
        surface: '#f6f5f0',
        surface2: '#eeece5',
        inputBg: '#e8e5dd',
        text: '#343c2c',
        muted: '#808b74',
        border: 'rgba(138, 158, 113, 0.19)',
        shadow: '0 16px 48px rgba(62, 78, 44, 0.10)',
    },
    ice_grape: {
        label: '青提冰沙',
        dot: '#82a28d',
        accent: '#7c9c87',
        hover: '#6a8a75',
        accentText: '#ffffff',
        soft: 'rgba(124, 156, 135, 0.14)',
        surface: '#f6f5f0',
        surface2: '#eeece5',
        inputBg: '#e8e5dd',
        text: '#2d3b32',
        muted: '#788b7f',
        border: 'rgba(124, 156, 135, 0.18)',
        shadow: '0 16px 48px rgba(46, 74, 56, 0.10)',
    },
    oat_latte: {
        label: '燕麦拿铁',
        dot: '#8e7c6d',
        accent: '#8c7a6b',
        hover: '#7a695b',
        accentText: '#ffffff',
        soft: 'rgba(140, 122, 107, 0.12)',
        surface: '#f6f5f0',
        surface2: '#eeece5',
        inputBg: '#e8e5dd',
        text: '#3c332c',
        muted: '#8d8176',
        border: 'rgba(140, 122, 107, 0.16)',
        shadow: '0 16px 48px rgba(72, 58, 46, 0.10)',
    },
    pearl_milk_tea: {
        label: '珍珠奶茶',
        dot: '#b5957a',
        accent: '#b08f73',
        hover: '#9d7d62',
        accentText: '#ffffff',
        soft: 'rgba(176, 143, 115, 0.14)',
        surface: '#f6f5f0',
        surface2: '#eeece5',
        inputBg: '#e8e5dd',
        text: '#42352b',
        muted: '#938172',
        border: 'rgba(176, 143, 115, 0.19)',
        shadow: '0 16px 48px rgba(86, 62, 42, 0.10)',
    },
    iced_americano: {
        label: '冰美式',
        dot: '#7a6559',
        accent: '#766155',
        hover: '#645146',
        accentText: '#ffffff',
        soft: 'rgba(118, 97, 85, 0.13)',
        surface: '#f6f5f0',
        surface2: '#eeece5',
        inputBg: '#e8e5dd',
        text: '#332924',
        muted: '#82746c',
        border: 'rgba(118, 97, 85, 0.17)',
        shadow: '0 16px 48px rgba(58, 44, 36, 0.11)',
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
    coconut_latte: 'oat_latte',
    mocha_cocoa: 'iced_americano',
    black_tea_cream: 'pearl_milk_tea',
    chestnut_montblanc: 'oat_latte',
    roasted_milk_tea: 'pearl_milk_tea',
};

const META_BUNDLE_FILENAME = '_sttm_meta.json';
const MAX_RECENT_THEMES = 8;

const DEFAULT_SETTINGS = Object.freeze({
    categories: ['日间浅色', '夜间深色', '阅读向', '特效/状态栏'],
    meta: {},
    recentThemes: [],
    knownThemes: [],
    knownThemesReady: false,
    ui: {
        themeKey: 'mono_light',
        baseBgMode: 'eyecare', // 'eyecare' | 'white'
        customAccent: '',
        customBtnBg: '',
        extraTopPx: 0,
        viewMode: 'grid',
        gridCols: 2, // 2 | 3
        recentExpanded: false,
        autoReloadAfterUpdate: true,
        closeAfterApply: true,
        showCustomCovers: true,
        parseCustomCssPreview: true,
        autoCaptureLivePalette: true,
        enableSandboxPreview: true,
        showFloatingPill: true,
        pillPos: null, // { x, y }
    },
});

let dialogEl = null;
let floatingPillEl = null;
let cachedThemes = [];
let currentFilteredList = [];
let currentPage = 1;
let activeTab = 'themes'; // 'themes' | 'settings'
let activeCategory = 'all';
let activeTag = '';
let activeAuthor = '';
let authorBarExpanded = false;
let topControlsCollapsed = false;
let topControlsExpandScrollTop = 0;
let searchQuery = '';
let sortMode = 'fav_first';
let editingThemeName = null;
let editingPendingCoverDataUrl = null;
let previousThemeName = '';
let batchMode = false;
let searchTimer = null;
let reloadScheduled = false;
let powerUserModulePromise = null;
let coverDbPromise = null;
let storageReadyPromise = null;
let detectedExtMeta = null;
const selectedThemes = new Set();
const localCoverCache = new Map();
const cachedPaletteMap = new Map();
const parsedCssPaletteCache = new Map();
let sandboxThemeName = '';
let paletteScanRunning = false;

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
    if (!Array.isArray(s.recentThemes)) s.recentThemes = [];
    if (!Array.isArray(s.knownThemes)) s.knownThemes = [];
    if (typeof s.knownThemesReady !== 'boolean') s.knownThemesReady = false;
    if (!s.ui || typeof s.ui !== 'object') {
        s.ui = structuredClone(DEFAULT_SETTINGS.ui);
    } else {
        s.ui = { ...DEFAULT_SETTINGS.ui, ...s.ui };
        if (LEGACY_THEME_MAP[s.ui.themeKey]) {
            s.ui.themeKey = LEGACY_THEME_MAP[s.ui.themeKey];
        }
        if (!THEME_PRESETS[s.ui.themeKey]) s.ui.themeKey = 'matcha_milk';
        if (typeof s.ui.autoReloadAfterUpdate !== 'boolean') s.ui.autoReloadAfterUpdate = true;
        if (typeof s.ui.closeAfterApply !== 'boolean') s.ui.closeAfterApply = true;
        if (typeof s.ui.showCustomCovers !== 'boolean') s.ui.showCustomCovers = true;
        if (typeof s.ui.parseCustomCssPreview !== 'boolean') s.ui.parseCustomCssPreview = true;
        if (typeof s.ui.autoCaptureLivePalette !== 'boolean') s.ui.autoCaptureLivePalette = true;
        if (typeof s.ui.enableSandboxPreview !== 'boolean') s.ui.enableSandboxPreview = true;
        if (typeof s.ui.showFloatingPill !== 'boolean') s.ui.showFloatingPill = true;
        if (s.ui.baseBgMode !== 'white' && s.ui.baseBgMode !== 'eyecare') s.ui.baseBgMode = 'eyecare';
        if (typeof s.ui.customBtnBg !== 'string') s.ui.customBtnBg = '';
        if (s.ui.gridCols !== 3) s.ui.gridCols = 2;
        if (typeof s.ui.recentExpanded !== 'boolean') s.ui.recentExpanded = false;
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

let toastHideTimer = null;

function showDialogToast(message, type = 'info') {
    const toast = $('sttm-toast');
    if (!toast) return false;
    const textEl = toast.querySelector('.sttm-toast-text');
    if (textEl) textEl.textContent = String(message ?? '');
    toast.dataset.type = type || 'info';
    setHidden(toast, false);
    clearTimeout(toastHideTimer);
    toastHideTimer = setTimeout(() => setHidden(toast, true), 2300);
    return true;
}

function notify(message, type = 'info') {
    if (dialogEl?.open && showDialogToast(message, type)) {
        return;
    }
    if (window.toastr && typeof window.toastr[type] === 'function') {
        window.toastr[type](message, '抹茶美化管理');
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

/* ---------- 自动识别本扩展路径与检查/执行更新 ---------- */

function detectSelfExtensionInfo() {
    if (detectedExtMeta) return detectedExtMeta;
    try {
        const pathname = new URL(import.meta.url).pathname;
        const thirdPartyMatch = pathname.match(/\/scripts\/extensions\/third-party\/([^/]+)\//);
        if (thirdPartyMatch) {
            detectedExtMeta = { extensionName: decodeURIComponent(thirdPartyMatch[1]), global: false };
            return detectedExtMeta;
        }
        const globalMatch = pathname.match(/\/scripts\/extensions\/([^/]+)\//);
        if (globalMatch && globalMatch[1] !== 'third-party') {
            detectedExtMeta = { extensionName: decodeURIComponent(globalMatch[1]), global: true };
            return detectedExtMeta;
        }
    } catch {
        // 忽略解析异常
    }
    detectedExtMeta = { extensionName: 'st-theme-manager', global: false };
    return detectedExtMeta;
}

async function postExtensionApi(endpoint, info) {
    const attempts = [info, { ...info, global: !info.global }];
    let lastError = '请求失败';
    for (const payload of attempts) {
        try {
            const res = await fetch(endpoint, {
                method: 'POST',
                headers: getHeaders(),
                body: JSON.stringify(payload),
            });
            if (res.ok) {
                detectedExtMeta = payload;
                const data = await res.json().catch(() => ({}));
                return { ok: true, data, payload };
            }
            const errText = await res.text().catch(() => '');
            lastError = `${res.status}${errText ? ` (${errText.slice(0, 60)})` : ''}`;
        } catch (err) {
            lastError = err.message || '网络异常';
        }
    }
    return { ok: false, error: lastError };
}

async function checkSelfExtensionUpdate() {
    const statusEl = $('sttm-update-status');
    const checkBtn = $('sttm-btn-check-update');
    const applyBtn = $('sttm-btn-apply-update');
    if (checkBtn) checkBtn.disabled = true;
    setHidden(applyBtn, true);
    if (statusEl) {
        statusEl.textContent = '正在检查 GitHub 远程更新...';
        setHidden(statusEl, false);
    }

    const info = detectSelfExtensionInfo();
    const result = await postExtensionApi('/api/extensions/version', info);
    if (checkBtn) checkBtn.disabled = false;

    if (!result.ok) {
        if (statusEl) statusEl.textContent = `检查更新失败：${result.error}（请确认已通过 Git 链接安装本扩展）`;
        notify('检查更新失败，请确认扩展是通过链接安装的', 'warning');
        return;
    }

    const data = result.data || {};
    const hashLabel = data.currentCommitHash ? ` · ${String(data.currentCommitHash).slice(0, 7)}` : '';

    if (data.isUpToDate === false) {
        if (statusEl) statusEl.textContent = `检测到新版本可用！（当前 ${VERSION_LABEL}${hashLabel}）点击下方按钮即可更新并自动刷新。`;
        setHidden(applyBtn, false);
        const ok = await sttmConfirm({
            title: '发现新版本',
            message: `抹茶美化管理有可用更新（当前 ${VERSION_LABEL}${hashLabel}）。\n是否立即更新并自动刷新酒馆页面？`,
            confirmText: '立即更新',
            cancelText: '稍后再说',
        });
        if (ok) await applySelfExtensionUpdate();
    } else {
        if (statusEl) statusEl.textContent = `当前已是最新版本（${VERSION_LABEL}${hashLabel}）`;
        setHidden(applyBtn, true);
        await sttmConfirm({
            title: '检查更新',
            message: `当前已是最新版本（${VERSION_LABEL}${hashLabel}），无需更新。`,
            confirmText: '知道了',
            cancelText: '',
        });
    }
}

async function applySelfExtensionUpdate() {
    const statusEl = $('sttm-update-status');
    const applyBtn = $('sttm-btn-apply-update');
    if (applyBtn) {
        applyBtn.disabled = true;
        applyBtn.textContent = '正在更新...';
    }
    if (statusEl) {
        statusEl.textContent = '正在拉取最新文件，请稍候...';
        setHidden(statusEl, false);
    }

    const info = detectSelfExtensionInfo();
    const result = await postExtensionApi('/api/extensions/update', info);
    if (!result.ok) {
        if (applyBtn) {
            applyBtn.disabled = false;
            applyBtn.textContent = '点击更新并刷新';
        }
        if (statusEl) statusEl.textContent = `更新失败：${result.error}`;
        notify(`更新失败：${result.error}`, 'error');
        return;
    }

    if (statusEl) statusEl.textContent = '更新成功！即将自动刷新酒馆页面...';
    scheduleAutoReload();
}

/* ---------- 当前美化小悬浮窗（可拖动 + 点击打开管理器） ---------- */

function clampPillPosition(x, y) {
    const pillW = floatingPillEl?.offsetWidth || 130;
    const pillH = floatingPillEl?.offsetHeight || 32;
    const maxX = Math.max(8, window.innerWidth - pillW - 8);
    const maxY = Math.max(8, window.innerHeight - pillH - 8);
    return {
        x: Math.min(maxX, Math.max(8, x)),
        y: Math.min(maxY, Math.max(8, y)),
    };
}

function applyPillPosition() {
    if (!floatingPillEl) return;
    const { ui } = getSettings();
    if (ui.pillPos && typeof ui.pillPos.x === 'number' && typeof ui.pillPos.y === 'number') {
        const clamped = clampPillPosition(ui.pillPos.x, ui.pillPos.y);
        floatingPillEl.style.left = `${clamped.x}px`;
        floatingPillEl.style.top = `${clamped.y}px`;
        floatingPillEl.style.right = 'auto';
        floatingPillEl.style.bottom = 'auto';
    } else {
        floatingPillEl.style.left = '';
        floatingPillEl.style.top = '';
        floatingPillEl.style.right = '14px';
        floatingPillEl.style.bottom = '84px';
    }
}

function updateFloatingPill() {
    if (!floatingPillEl) return;
    const { ui } = getSettings();
    setHidden(floatingPillEl, !ui.showFloatingPill);
    const textEl = floatingPillEl.querySelector('.sttm-pill-text');
    const activeName = getActiveThemeName() || '未选择美化';
    if (textEl) textEl.textContent = activeName;
    floatingPillEl.title = `当前美化：${activeName}（点击打开抹茶美化管理，可拖动位置）`;
    const bannerName = $('sttm-current-name');
    if (bannerName) {
        bannerName.textContent = activeName;
        bannerName.title = activeName;
    }
    applyPillPosition();
}

function mountFloatingPill() {
    if (floatingPillEl && document.body.contains(floatingPillEl)) {
        updateFloatingPill();
        return;
    }
    document.getElementById('sttm-floating-pill')?.remove();

    floatingPillEl = document.createElement('div');
    floatingPillEl.id = 'sttm-floating-pill';
    floatingPillEl.setAttribute('role', 'button');
    floatingPillEl.innerHTML = `<span class="sttm-pill-dot"></span><span class="sttm-pill-text">加载中...</span>`;
    document.body.appendChild(floatingPillEl);

    let dragging = false;
    let moved = false;
    let startX = 0;
    let startY = 0;
    let originLeft = 0;
    let originTop = 0;

    floatingPillEl.addEventListener('pointerdown', (e) => {
        if (e.button !== undefined && e.button !== 0) return;
        dragging = true;
        moved = false;
        const rect = floatingPillEl.getBoundingClientRect();
        startX = e.clientX;
        startY = e.clientY;
        originLeft = rect.left;
        originTop = rect.top;
        floatingPillEl.setPointerCapture?.(e.pointerId);
    });

    floatingPillEl.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (!moved && Math.hypot(dx, dy) > 6) {
            moved = true;
            floatingPillEl.classList.add('sttm-dragging');
        }
        if (moved) {
            const clamped = clampPillPosition(originLeft + dx, originTop + dy);
            floatingPillEl.style.left = `${clamped.x}px`;
            floatingPillEl.style.top = `${clamped.y}px`;
            floatingPillEl.style.right = 'auto';
            floatingPillEl.style.bottom = 'auto';
        }
    });

    const endDrag = (e) => {
        if (!dragging) return;
        dragging = false;
        floatingPillEl.classList.remove('sttm-dragging');
        if (e?.pointerId !== undefined) {
            try { floatingPillEl.releasePointerCapture?.(e.pointerId); } catch {}
        }
        if (moved) {
            const rect = floatingPillEl.getBoundingClientRect();
            const s = getSettings();
            s.ui.pillPos = { x: Math.round(rect.left), y: Math.round(rect.top) };
            saveSettings();
        } else {
            openManager();
        }
    };

    floatingPillEl.addEventListener('pointerup', endDrag);
    floatingPillEl.addEventListener('pointercancel', endDrag);

    window.addEventListener('resize', () => {
        if (floatingPillEl) applyPillPosition();
    }, { passive: true });

    updateFloatingPill();
}

/* ---------- 卡片自定义封面 IndexedDB 本地存储 ---------- */

function openCoverDb() {
    if (typeof indexedDB === 'undefined') return Promise.resolve(null);
    if (!coverDbPromise) {
        coverDbPromise = new Promise((resolve) => {
            try {
                const req = indexedDB.open(COVER_DB_NAME, 2);
                req.onupgradeneeded = (e) => {
                    const db = e.target.result;
                    if (!db.objectStoreNames.contains(COVER_STORE_NAME)) {
                        db.createObjectStore(COVER_STORE_NAME);
                    }
                    if (!db.objectStoreNames.contains(PALETTE_STORE_NAME)) {
                        db.createObjectStore(PALETTE_STORE_NAME);
                    }
                };
                req.onsuccess = () => resolve(req.result);
                req.onerror = () => resolve(null);
            } catch {
                resolve(null);
            }
        });
    }
    return coverDbPromise;
}

async function loadAllCachedPalettes() {
    const db = await openCoverDb();
    if (!db || !db.objectStoreNames.contains(PALETTE_STORE_NAME)) return;
    return new Promise((resolve) => {
        try {
            const tx = db.transaction(PALETTE_STORE_NAME, 'readonly');
            const store = tx.objectStore(PALETTE_STORE_NAME);
            const req = store.openCursor();
            req.onsuccess = (e) => {
                const cursor = e.target.result;
                if (cursor) {
                    if (cursor.value && typeof cursor.value === 'object') {
                        cachedPaletteMap.set(String(cursor.key), cursor.value);
                    }
                    cursor.continue();
                } else {
                    resolve();
                }
            };
            req.onerror = () => resolve();
        } catch {
            resolve();
        }
    });
}

async function saveCachedPalette(themeName, paletteObj) {
    if (!themeName || !paletteObj) return;
    cachedPaletteMap.set(themeName, paletteObj);
    const db = await openCoverDb();
    if (!db || !db.objectStoreNames.contains(PALETTE_STORE_NAME)) return;
    return new Promise((resolve) => {
        try {
            const tx = db.transaction(PALETTE_STORE_NAME, 'readwrite');
            tx.objectStore(PALETTE_STORE_NAME).put(paletteObj, themeName);
            tx.oncomplete = () => resolve();
            tx.onerror = () => resolve();
        } catch {
            resolve();
        }
    });
}

async function deleteCachedPalette(themeName) {
    if (!themeName) return;
    cachedPaletteMap.delete(themeName);
    parsedCssPaletteCache.delete(themeName);
    const db = await openCoverDb();
    if (!db || !db.objectStoreNames.contains(PALETTE_STORE_NAME)) return;
    return new Promise((resolve) => {
        try {
            const tx = db.transaction(PALETTE_STORE_NAME, 'readwrite');
            tx.objectStore(PALETTE_STORE_NAME).delete(themeName);
            tx.oncomplete = () => resolve();
            tx.onerror = () => resolve();
        } catch {
            resolve();
        }
    });
}

async function clearAllCachedPalettes() {
    cachedPaletteMap.clear();
    parsedCssPaletteCache.clear();
    const db = await openCoverDb();
    if (!db || !db.objectStoreNames.contains(PALETTE_STORE_NAME)) return;
    return new Promise((resolve) => {
        try {
            const tx = db.transaction(PALETTE_STORE_NAME, 'readwrite');
            tx.objectStore(PALETTE_STORE_NAME).clear();
            tx.oncomplete = () => resolve();
            tx.onerror = () => resolve();
        } catch {
            resolve();
        }
    });
}

function ensureLocalStorageLoaded() {
    if (!storageReadyPromise) {
        storageReadyPromise = Promise.all([
            loadAllLocalCovers(),
            loadAllCachedPalettes(),
        ]).catch(() => {});
    }
    return storageReadyPromise;
}

async function loadAllLocalCovers() {
    const db = await openCoverDb();
    if (!db) return;
    return new Promise((resolve) => {
        try {
            const tx = db.transaction(COVER_STORE_NAME, 'readonly');
            const store = tx.objectStore(COVER_STORE_NAME);
            const req = store.openCursor();
            req.onsuccess = (e) => {
                const cursor = e.target.result;
                if (cursor) {
                    if (typeof cursor.value === 'string' && cursor.value) {
                        localCoverCache.set(String(cursor.key), cursor.value);
                    }
                    cursor.continue();
                } else {
                    resolve();
                }
            };
            req.onerror = () => resolve();
        } catch {
            resolve();
        }
    });
}

async function saveLocalCover(themeName, dataUrl) {
    if (!themeName) return;
    if (!dataUrl) {
        await deleteLocalCover(themeName);
        return;
    }
    localCoverCache.set(themeName, dataUrl);
    const db = await openCoverDb();
    if (!db) return;
    return new Promise((resolve) => {
        try {
            const tx = db.transaction(COVER_STORE_NAME, 'readwrite');
            tx.objectStore(COVER_STORE_NAME).put(dataUrl, themeName);
            tx.oncomplete = () => resolve();
            tx.onerror = () => resolve();
        } catch {
            resolve();
        }
    });
}

async function deleteLocalCover(themeName) {
    if (!themeName) return;
    localCoverCache.delete(themeName);
    const db = await openCoverDb();
    if (!db) return;
    return new Promise((resolve) => {
        try {
            const tx = db.transaction(COVER_STORE_NAME, 'readwrite');
            tx.objectStore(COVER_STORE_NAME).delete(themeName);
            tx.oncomplete = () => resolve();
            tx.onerror = () => resolve();
        } catch {
            resolve();
        }
    });
}

async function clearAllLocalCovers() {
    localCoverCache.clear();
    const db = await openCoverDb();
    if (!db) return;
    return new Promise((resolve) => {
        try {
            const tx = db.transaction(COVER_STORE_NAME, 'readwrite');
            tx.objectStore(COVER_STORE_NAME).clear();
            tx.oncomplete = () => resolve();
            tx.onerror = () => resolve();
        } catch {
            resolve();
        }
    });
}

function getEffectiveCoverUrl(themeName, meta) {
    const local = localCoverCache.get(themeName);
    if (local) return local;
    return meta?.preview || '';
}

/* ---------- 零依赖纯 JS ZIP 打包与解压（批量导出 / 批量导入） ---------- */

const CRC32_TABLE = (() => {
    const table = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
        let c = i;
        for (let k = 0; k < 8; k++) {
            c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
        }
        table[i] = c >>> 0;
    }
    return table;
})();

function calcCrc32(bytes) {
    let crc = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) {
        crc = CRC32_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
}

function sanitizeFilename(name) {
    const cleaned = String(name || 'theme')
        .replace(/[\\/:*?"<>|\x00-\x1f]/g, '_')
        .trim();
    return cleaned || 'theme';
}

function createZipUint8Array(entries) {
    const encoder = new TextEncoder();
    const localParts = [];
    const centralParts = [];
    let offset = 0;

    for (const entry of entries) {
        const nameBytes = encoder.encode(entry.name);
        const dataBytes = entry.data instanceof Uint8Array ? entry.data : encoder.encode(String(entry.data));
        const crc = calcCrc32(dataBytes);
        const size = dataBytes.length;

        const lh = new Uint8Array(30 + nameBytes.length);
        const ldv = new DataView(lh.buffer);
        ldv.setUint32(0, 0x04034b50, true);
        ldv.setUint16(4, 20, true);
        ldv.setUint16(6, 0x0800, true);
        ldv.setUint16(8, 0, true);
        ldv.setUint16(10, 0, true);
        ldv.setUint16(12, 0, true);
        ldv.setUint32(14, crc, true);
        ldv.setUint32(18, size, true);
        ldv.setUint32(22, size, true);
        ldv.setUint16(26, nameBytes.length, true);
        ldv.setUint16(28, 0, true);
        lh.set(nameBytes, 30);

        localParts.push(lh, dataBytes);

        const ch = new Uint8Array(46 + nameBytes.length);
        const cdv = new DataView(ch.buffer);
        cdv.setUint32(0, 0x02014b50, true);
        cdv.setUint16(4, 20, true);
        cdv.setUint16(6, 20, true);
        cdv.setUint16(8, 0x0800, true);
        cdv.setUint16(10, 0, true);
        cdv.setUint16(12, 0, true);
        cdv.setUint16(14, 0, true);
        cdv.setUint32(16, crc, true);
        cdv.setUint32(20, size, true);
        cdv.setUint32(24, size, true);
        cdv.setUint16(28, nameBytes.length, true);
        cdv.setUint16(30, 0, true);
        cdv.setUint16(32, 0, true);
        cdv.setUint16(34, 0, true);
        cdv.setUint16(36, 0, true);
        cdv.setUint32(38, 0, true);
        cdv.setUint32(42, offset, true);
        ch.set(nameBytes, 46);
        centralParts.push(ch);

        offset += lh.length + dataBytes.length;
    }

    const centralOffset = offset;
    let centralSize = 0;
    for (const part of centralParts) centralSize += part.length;

    const eocd = new Uint8Array(22);
    const edv = new DataView(eocd.buffer);
    edv.setUint32(0, 0x06054b50, true);
    edv.setUint16(4, 0, true);
    edv.setUint16(6, 0, true);
    edv.setUint16(8, entries.length, true);
    edv.setUint16(10, entries.length, true);
    edv.setUint32(12, centralSize, true);
    edv.setUint32(16, centralOffset, true);
    edv.setUint16(20, 0, true);

    const totalLen = centralOffset + centralSize + eocd.length;
    const out = new Uint8Array(totalLen);
    let pos = 0;
    for (const p of localParts) { out.set(p, pos); pos += p.length; }
    for (const p of centralParts) { out.set(p, pos); pos += p.length; }
    out.set(eocd, pos);
    return out;
}

async function inflateRawBytes(compressed) {
    if (typeof DecompressionStream !== 'function') {
        throw new Error('当前浏览器不支持解压 Deflate ZIP，请改用本插件导出的 ZIP 或直接多选 JSON');
    }
    try {
        const ds = new DecompressionStream('deflate-raw');
        const stream = new Blob([compressed]).stream().pipeThrough(ds);
        const buf = await new Response(stream).arrayBuffer();
        return new Uint8Array(buf);
    } catch {
        throw new Error('当前浏览器不支持解压 Deflate ZIP，请改用本插件导出的 ZIP 或直接多选 JSON');
    }
}

async function extractJsonFilesFromZip(arrayBuffer) {
    const bytes = new Uint8Array(arrayBuffer);
    const dv = new DataView(arrayBuffer);
    const decoder = new TextDecoder('utf-8');

    let eocdPos = -1;
    const minSearch = Math.max(0, bytes.length - 65557);
    for (let i = bytes.length - 22; i >= minSearch; i--) {
        if (dv.getUint32(i, true) === 0x06054b50) {
            eocdPos = i;
            break;
        }
    }
    if (eocdPos < 0) throw new Error('无效的 ZIP 压缩包（找不到目录尾）');

    const totalEntries = dv.getUint16(eocdPos + 10, true);
    const centralOffset = dv.getUint32(eocdPos + 16, true);

    const results = [];
    let ptr = centralOffset;

    for (let i = 0; i < totalEntries; i++) {
        if (ptr + 46 > bytes.length || dv.getUint32(ptr, true) !== 0x02014b50) break;
        const method = dv.getUint16(ptr + 10, true);
        const compSize = dv.getUint32(ptr + 20, true);
        const nameLen = dv.getUint16(ptr + 28, true);
        const extraLen = dv.getUint16(ptr + 30, true);
        const commentLen = dv.getUint16(ptr + 32, true);
        const localHeaderOffset = dv.getUint32(ptr + 42, true);

        const rawName = decoder.decode(bytes.subarray(ptr + 46, ptr + 46 + nameLen));
        ptr += 46 + nameLen + extraLen + commentLen;

        if (rawName.endsWith('/') || rawName.startsWith('__MACOSX/') || !/\.json$/i.test(rawName)) {
            continue;
        }

        if (localHeaderOffset + 30 > bytes.length || dv.getUint32(localHeaderOffset, true) !== 0x04034b50) {
            continue;
        }
        const lNameLen = dv.getUint16(localHeaderOffset + 26, true);
        const lExtraLen = dv.getUint16(localHeaderOffset + 28, true);
        const dataStart = localHeaderOffset + 30 + lNameLen + lExtraLen;
        const slice = bytes.subarray(dataStart, dataStart + compSize);

        let contentBytes;
        if (method === 0) {
            contentBytes = slice;
        } else if (method === 8) {
            contentBytes = await inflateRawBytes(slice);
        } else {
            throw new Error(`ZIP 内文件「${rawName}」使用了不支持的压缩方式 (${method})`);
        }

        const baseName = rawName.split('/').pop() || rawName;
        results.push({
            name: baseName,
            text: decoder.decode(contentBytes),
        });
    }

    return results;
}

function downloadBlob(filename, blob) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function downloadJson(filename, obj) {
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json;charset=utf-8' });
    downloadBlob(filename, blob);
}

function exportThemesAsZip(themeItems, zipFilename) {
    const usedNames = new Set();
    const entries = [];
    for (const item of themeItems) {
        if (!item || !item.name || Object.keys(item).length <= 1) continue;
        const base = sanitizeFilename(item.name);
        let fileName = `${base}.json`;
        let counter = 2;
        while (usedNames.has(fileName.toLowerCase())) {
            fileName = `${base} (${counter++}).json`;
        }
        usedNames.add(fileName.toLowerCase());
        entries.push({
            name: fileName,
            data: JSON.stringify(item, null, 2),
        });
    }
    if (!entries.length) {
        notify('没有可导出的完整美化 JSON 数据', 'warning');
        return 0;
    }
    // 顺带打包所选美化的整理记录（分类、作者、收藏、标签、备注）以便换机一键还原
    const settings = getSettings();
    const exportedMeta = {};
    for (const item of themeItems) {
        if (item?.name && settings.meta[item.name]) {
            exportedMeta[item.name] = settings.meta[item.name];
        }
    }
    entries.push({
        name: META_BUNDLE_FILENAME,
        data: JSON.stringify({
            type: 'sttm_meta',
            version: 1,
            categories: settings.categories || [],
            meta: exportedMeta,
        }, null, 2),
    });

    const zipBytes = createZipUint8Array(entries);
    const blob = new Blob([zipBytes], { type: 'application/zip' });
    downloadBlob(zipFilename, blob);
    return entries.length - 1;
}

function restoreImportedMetaBundle(bundleObj) {
    if (!bundleObj || bundleObj.type !== 'sttm_meta') return 0;
    const settings = getSettings();
    if (Array.isArray(bundleObj.categories)) {
        for (const cat of bundleObj.categories) {
            if (typeof cat === 'string' && cat.trim() && !settings.categories.includes(cat.trim())) {
                settings.categories.push(cat.trim());
            }
        }
    }
    let restored = 0;
    if (bundleObj.meta && typeof bundleObj.meta === 'object') {
        for (const [name, raw] of Object.entries(bundleObj.meta)) {
            if (!name || !raw || typeof raw !== 'object') continue;
            const current = getThemeMeta(name);
            settings.meta[name] = {
                ...current,
                favorite: typeof raw.favorite === 'boolean' ? raw.favorite : current.favorite,
                author: typeof raw.author === 'string' ? raw.author : current.author,
                category: typeof raw.category === 'string' ? raw.category : current.category,
                tags: Array.isArray(raw.tags) ? raw.tags.filter(Boolean) : current.tags,
                note: typeof raw.note === 'string' ? raw.note : current.note,
                preview: typeof raw.preview === 'string' ? raw.preview : current.preview,
                importedAt: Math.max(Number(raw.importedAt) || 0, current.importedAt || 0),
                lastUsedAt: Math.max(Number(raw.lastUsedAt) || 0, current.lastUsedAt || 0),
                updatedAt: Date.now(),
            };
            restored++;
        }
    }
    saveSettings();
    return restored;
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
            if (res.ok && reqUrl.includes('/api/themes/save')) {
                const rawBody = args[1]?.body;
                if (typeof rawBody === 'string' && rawBody.trim().startsWith('{')) {
                    const parsed = JSON.parse(rawBody);
                    const savedName = typeof parsed?.name === 'string' ? parsed.name.trim() : '';
                    if (savedName) {
                        recordThemeImported(savedName, Date.now());
                    }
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

    const showCoversChk = $('sttm-show-covers-chk');
    if (showCoversChk) showCoversChk.checked = Boolean(ui.showCustomCovers);

    const parseCssChk = $('sttm-parse-css-chk');
    if (parseCssChk) parseCssChk.checked = Boolean(ui.parseCustomCssPreview);

    const autoCaptureChk = $('sttm-auto-capture-chk');
    if (autoCaptureChk) autoCaptureChk.checked = Boolean(ui.autoCaptureLivePalette);

    const sandboxChk = $('sttm-sandbox-preview-chk');
    if (sandboxChk) sandboxChk.checked = Boolean(ui.enableSandboxPreview);

    const showPillChk = $('sttm-show-pill-chk');
    if (showPillChk) showPillChk.checked = Boolean(ui.showFloatingPill);

    const coverCountEl = $('sttm-cover-count');
    if (coverCountEl) coverCountEl.textContent = `已缓存 ${localCoverCache.size} 张本地封面`;

    const palCountEl = $('sttm-palette-cache-count');
    if (palCountEl) palCountEl.textContent = `已缓存 ${cachedPaletteMap.size} 套真实色卡`;

    const activePreset = THEME_PRESETS[ui.themeKey] || THEME_PRESETS.matcha_milk;
    const isDark = ui.themeKey === 'mono_dark';
    const defaultBtnHex = isDark ? '#2c2c33' : (ui.baseBgMode === 'white' ? '#f5f5f7' : '#eeece5');

    const colorInput = $('sttm-custom-color');
    if (colorInput) colorInput.value = ui.customAccent || activePreset.accent;
    const colorHex = $('sttm-custom-color-hex');
    if (colorHex) colorHex.textContent = ui.customAccent ? ui.customAccent.toUpperCase() : '跟随配色';

    const btnColorInput = $('sttm-custom-btn-color');
    if (btnColorInput) btnColorInput.value = ui.customBtnBg || defaultBtnHex;
    const btnColorHex = $('sttm-custom-btn-hex');
    if (btnColorHex) btnColorHex.textContent = ui.customBtnBg ? ui.customBtnBg.toUpperCase() : '默认';

    const offsetRange = $('sttm-offset-range');
    if (offsetRange) offsetRange.value = String(ui.extraTopPx || 0);
    const offsetVal = $('sttm-offset-val');
    if (offsetVal) offsetVal.textContent = `${ui.extraTopPx || 0}px`;

    const gridBtn = $('sttm-view-grid-btn');
    const grid3Btn = $('sttm-view-grid3-btn');
    const listBtn = $('sttm-view-list-btn');
    if (gridBtn) gridBtn.classList.toggle('sttm-btn-active', ui.viewMode !== 'list' && ui.gridCols !== 3);
    if (grid3Btn) grid3Btn.classList.toggle('sttm-btn-active', ui.viewMode !== 'list' && ui.gridCols === 3);
    if (listBtn) listBtn.classList.toggle('sttm-btn-active', ui.viewMode === 'list');

    const bgEyeBtn = $('sttm-bg-eyecare-btn');
    const bgWhiteBtn = $('sttm-bg-white-btn');
    if (bgEyeBtn) bgEyeBtn.classList.toggle('sttm-btn-active', ui.baseBgMode !== 'white');
    if (bgWhiteBtn) bgWhiteBtn.classList.toggle('sttm-btn-active', ui.baseBgMode === 'white');
}

/* ---------- 淡色主题应用 ---------- */

function applyUiAppearance() {
    const { ui } = getSettings();

    const p = THEME_PRESETS[ui.themeKey] || THEME_PRESETS.matcha_milk;
    const accent = ui.customAccent || p.accent;
    const hover = ui.customAccent || p.hover;
    const accentText = ui.customAccent ? getContrastText(ui.customAccent) : p.accentText;
    const soft = ui.customAccent ? hexToRgba(ui.customAccent, 0.14) : p.soft;

    const isDark = ui.themeKey === 'mono_dark';
    const isPureWhite = !isDark && ui.baseBgMode === 'white';
    const resolvedSurface = isDark ? p.surface : (isPureWhite ? '#ffffff' : '#f6f5f0');
    const resolvedSurface2 = isDark ? p.surface2 : (isPureWhite ? '#f5f5f7' : '#eeece5');
    const resolvedInputBg = isDark ? p.inputBg : (isPureWhite ? '#eff0f2' : '#e8e5dd');
    const resolvedModalBg = isDark ? '#1e1e23' : '#ffffff';

    if (dialogEl) {
        dialogEl.style.setProperty('--sttm-accent', accent);
        dialogEl.style.setProperty('--sttm-accent-hover', hover);
        dialogEl.style.setProperty('--sttm-accent-text', accentText);
        dialogEl.style.setProperty('--sttm-accent-soft', soft);
        dialogEl.style.setProperty('--sttm-surface', resolvedSurface);
        dialogEl.style.setProperty('--sttm-surface-2', resolvedSurface2);
        dialogEl.style.setProperty('--sttm-control-bg', isDark ? '#2c2c33' : '#ffffff');
        dialogEl.style.setProperty('--sttm-modal-bg', resolvedModalBg);
        dialogEl.style.setProperty('--sttm-input-bg', resolvedInputBg);
        dialogEl.style.setProperty('--sttm-text', p.text);
        dialogEl.style.setProperty('--sttm-text-muted', p.muted);
        dialogEl.style.setProperty('--sttm-border', p.border);
        dialogEl.style.setProperty('--sttm-shadow', p.shadow);
        dialogEl.style.setProperty('--sttm-extra-top', `${Number(ui.extraTopPx) || 0}px`);
        if (ui.customBtnBg) {
            dialogEl.style.setProperty('--sttm-btn-bg', ui.customBtnBg);
            dialogEl.style.setProperty('--sttm-btn-text', getContrastText(ui.customBtnBg));
        } else {
            dialogEl.style.removeProperty('--sttm-btn-bg');
            dialogEl.style.removeProperty('--sttm-btn-text');
        }
    }

    if (floatingPillEl) {
        floatingPillEl.style.setProperty('--sttm-accent', accent);
        floatingPillEl.style.setProperty('--sttm-surface', resolvedSurface);
        floatingPillEl.style.setProperty('--sttm-text', p.text);
        floatingPillEl.style.setProperty('--sttm-border', p.border);
    }

    const grid = $('sttm-grid');
    if (grid) {
        grid.classList.toggle('sttm-list-view', ui.viewMode === 'list');
        grid.classList.toggle('sttm-grid-3', ui.viewMode !== 'list' && ui.gridCols === 3);
    }
    syncSettingsControls();
    updateFloatingPill();
}

/* ---------- 分区切换：美化 / 功能 ---------- */

function hasActiveFilters() {
    return Boolean(
        searchQuery.trim()
        || activeCategory !== 'all'
        || activeTag
        || activeAuthor
    );
}

function updateTopControlsVisibility() {
    const topEl = $('sttm-top-controls');
    const toggleBtn = $('sttm-btn-toggle-top');
    setHidden(topEl, topControlsCollapsed);
    if (toggleBtn) {
        setHidden(toggleBtn, activeTab !== 'themes');
        const filtered = hasActiveFilters();
        if (topControlsCollapsed) {
            toggleBtn.textContent = filtered ? '展开筛选 · 已选 ▾' : '展开筛选 ▾';
            toggleBtn.classList.toggle('sttm-btn-active', filtered);
        } else {
            toggleBtn.textContent = '收起顶栏 ▴';
            toggleBtn.classList.remove('sttm-btn-active');
        }
    }
}

function setTopControlsCollapsed(collapsed) {
    topControlsCollapsed = Boolean(collapsed);
    if (!topControlsCollapsed) {
        topControlsExpandScrollTop = $('sttm-body')?.scrollTop || 0;
    }
    updateTopControlsVisibility();
}

function switchTab(tabName) {
    const nextTab = tabName === 'settings' ? 'settings' : 'themes';
    if (activeTab === nextTab && $('sttm-pane-themes') && !$('sttm-pane-themes').classList.contains('sttm-pane-inactive') === (nextTab === 'themes')) {
        updateTopControlsVisibility();
        return;
    }
    activeTab = nextTab;
    const isThemes = activeTab === 'themes';

    const themesPane = $('sttm-pane-themes');
    const settingsPane = $('sttm-pane-settings');
    if (themesPane) {
        themesPane.classList.toggle('sttm-pane-inactive', !isThemes);
        themesPane.setAttribute('aria-hidden', String(!isThemes));
    }
    if (settingsPane) {
        settingsPane.classList.toggle('sttm-pane-inactive', isThemes);
        settingsPane.setAttribute('aria-hidden', String(isThemes));
    }

    $('sttm-tab-themes')?.classList.toggle('active', isThemes);
    $('sttm-tab-settings')?.classList.toggle('active', !isThemes);
    updateTopControlsVisibility();
}

/* ---------- 酒馆主题读写与可靠应用 ---------- */

function getActiveThemeName() {
    const ctxTheme = getContextSafe().powerUserSettings?.theme;
    if (ctxTheme) return ctxTheme;
    const selectEl = document.getElementById('themes');
    if (selectEl && selectEl.value) return selectEl.value;
    return '';
}

function recordThemeImported(themeName, ts = Date.now()) {
    const clean = typeof themeName === 'string' ? themeName.trim() : '';
    if (!clean) return;
    const settings = getSettings();
    const cur = getThemeMeta(clean);
    settings.meta[clean] = {
        ...cur,
        importedAt: Math.max(Number(ts) || Date.now(), cur.importedAt || 0),
        updatedAt: Date.now(),
    };
    if (!settings.knownThemes.includes(clean)) {
        settings.knownThemes.push(clean);
    }
    saveSettings();
}

function syncKnownThemesAndDetectNew(themesList) {
    if (!Array.isArray(themesList) || !themesList.length) return;
    const settings = getSettings();
    const installedNames = themesList.map(t => t?.name).filter(Boolean);
    if (!settings.knownThemesReady) {
        settings.knownThemes = Array.from(new Set(installedNames));
        settings.knownThemesReady = true;
        saveSettings();
        return;
    }
    const knownSet = new Set(settings.knownThemes);
    let changed = false;
    const now = Date.now();
    let bump = 0;
    for (const name of installedNames) {
        if (!knownSet.has(name)) {
            knownSet.add(name);
            const cur = getThemeMeta(name);
            if (!cur.importedAt) {
                settings.meta[name] = { ...cur, importedAt: now + bump++, updatedAt: now };
            }
            changed = true;
        }
    }
    if (changed) {
        settings.knownThemes = Array.from(knownSet);
        saveSettings();
    }
}

function mergeRicherTheme(themeMap, candidate) {
    if (!candidate || !candidate.name) return;
    const prev = themeMap.get(candidate.name);
    if (!prev || Object.keys(candidate).length >= Object.keys(prev).length) {
        themeMap.set(candidate.name, candidate);
    }
}

async function fetchInstalledThemes() {
    const themeMap = new Map();

    // 1. 保留此前已拿到的完整对象，避免网络抖动时退化成空壳
    for (const prev of cachedThemes) {
        if (prev && prev.name && Object.keys(prev).length > 1) {
            themeMap.set(prev.name, prev);
        }
    }

    // 2. 优先秒读酒馆内存里的 power-user.js themes（包含完整配色与 custom_css）
    try {
        const pu = await getPowerUserModule();
        if (pu && Array.isArray(pu.themes)) {
            for (const t of pu.themes) mergeRicherTheme(themeMap, t);
        }
    } catch (err) {
        console.warn('[ThemeManager] 读取 power-user.js 内存主题失败：', err);
    }

    // 3. 再请求 /api/settings/get 合并最新完整数据（失败自动重试一次）
    for (let attempt = 0; attempt < 2; attempt++) {
        try {
            const res = await fetch('/api/settings/get', {
                method: 'POST',
                headers: getHeaders(),
                body: JSON.stringify({}),
            });
            if (res.ok) {
                const data = await res.json();
                if (Array.isArray(data?.themes)) {
                    for (const t of data.themes) mergeRicherTheme(themeMap, t);
                    break;
                }
            }
        } catch (err) {
            if (attempt === 1) console.warn('[ThemeManager] 读取 /api/settings/get 失败：', err);
        }
        if (attempt === 0) await new Promise(r => setTimeout(r, 300));
    }

    // 4. 最后用原生下拉框兜底补齐可能遗漏的名称
    const selectEl = document.getElementById('themes');
    if (selectEl) {
        for (const opt of Array.from(selectEl.options)) {
            const name = opt.value || opt.textContent?.trim();
            if (name && !themeMap.has(name)) themeMap.set(name, { name });
        }
    }

    cachedThemes = Array.from(themeMap.values());
    parsedCssPaletteCache.clear();
    syncKnownThemesAndDetectNew(cachedThemes);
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

async function applyThemeByName(themeName, isUndo = false) {
    if (!themeName) return;
    const current = getActiveThemeName();
    if (!isUndo && current && current !== themeName) {
        previousThemeName = current;
        updateUndoButton();
    }
    recordRecentTheme(themeName);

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
        updateFloatingPill();
        if (verified === themeName || appliedDirectly) {
            notify(`已切换到主题：${themeName}`, 'success');
            if (getSettings().ui.autoCaptureLivePalette) {
                setTimeout(() => captureLiveRenderedPalette(themeName), 450);
                if (hasCssImport) {
                    setTimeout(() => captureLiveRenderedPalette(themeName), 1700);
                }
            }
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

function recordRecentTheme(themeName) {
    if (!themeName) return;
    const settings = getSettings();
    const next = [themeName, ...settings.recentThemes.filter(n => n !== themeName)].slice(0, MAX_RECENT_THEMES);
    settings.recentThemes = next;
    const curMeta = getThemeMeta(themeName);
    settings.meta[themeName] = { ...curMeta, lastUsedAt: Date.now(), updatedAt: Date.now() };
    saveSettings();
    renderRecentBar();
}

function renderRecentBar() {
    const bar = $('sttm-recent-bar');
    const toggleBtn = $('sttm-btn-toggle-recent');
    if (!bar) return;
    const settings = getSettings();
    const installedSet = new Set(cachedThemes.map(t => t.name));
    const validRecent = (settings.recentThemes || []).filter(n => installedSet.has(n));
    if (!validRecent.length) {
        bar.innerHTML = '';
        setHidden(bar, true);
        setHidden(toggleBtn, true);
        return;
    }
    const expanded = Boolean(settings.ui.recentExpanded);
    if (toggleBtn) {
        setHidden(toggleBtn, false);
        toggleBtn.textContent = `最近用过 (${validRecent.length}) ${expanded ? '▴' : '▾'}`;
        toggleBtn.classList.toggle('sttm-btn-active', expanded);
    }
    if (!expanded) {
        setHidden(bar, true);
        return;
    }
    const activeName = getActiveThemeName();
    setHidden(bar, false);
    bar.innerHTML = `<span class="sttm-recent-label">最近用过：</span>` + validRecent.map(name => `
        <button type="button" class="sttm-chip sttm-chip-sub sttm-recent-chip ${name === activeName ? 'active' : ''}" data-recent-theme="${escapeHtml(name)}" title="${escapeHtml(name)}">
            ${escapeHtml(name)}
        </button>
    `).join('') + `<button type="button" class="sttm-chip sttm-chip-sub" data-recent-collapse="1">收起</button>`;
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
    await deleteLocalCover(themeName);
    await deleteCachedPalette(themeName);
    const settings = getSettings();
    if (Array.isArray(settings.knownThemes)) {
        settings.knownThemes = settings.knownThemes.filter(n => n !== themeName);
        saveSettings();
    }
}

function getThemeMeta(themeName) {
    const settings = getSettings();
    const raw = settings.meta[themeName] || {};
    return {
        favorite: Boolean(raw.favorite),
        author: typeof raw.author === 'string' ? raw.author : '',
        category: typeof raw.category === 'string' ? raw.category : '',
        tags: Array.isArray(raw.tags) ? raw.tags : [],
        note: typeof raw.note === 'string' ? raw.note : '',
        preview: typeof raw.preview === 'string' ? raw.preview : '',
        importedAt: Number(raw.importedAt) || 0,
        lastUsedAt: Number(raw.lastUsedAt) || 0,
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
    const metaMap = settings.meta || {};
    const catBar = $('sttm-cat-bar');
    const authorBar = $('sttm-author-bar');
    const tagBar = $('sttm-tag-bar');
    if (!catBar || !tagBar) return;

    const catCounts = new Map();
    const authorCounts = new Map();
    let favCount = 0;
    let uncatCount = 0;
    let noAuthorCount = 0;

    for (const t of cachedThemes) {
        const raw = metaMap[t.name];
        if (raw?.favorite) favCount++;
        const c = typeof raw?.category === 'string' ? raw.category : '';
        if (c) catCounts.set(c, (catCounts.get(c) || 0) + 1);
        else uncatCount++;
        const a = typeof raw?.author === 'string' ? raw.author.trim() : '';
        if (a) authorCounts.set(a, (authorCounts.get(a) || 0) + 1);
        else noAuthorCount++;
    }

    if (activeAuthor && !authorCounts.has(activeAuthor)) {
        activeAuthor = '';
    }

    const sortedAuthors = Array.from(authorCounts.entries()).sort((a, b) => {
        if (b[1] !== a[1]) return b[1] - a[1];
        return a[0].localeCompare(b[0], 'zh-CN');
    });

    const cats = settings.categories || [];
    const catChips = [
        { key: 'all', label: `全部 (${cachedThemes.length})` },
        { key: 'fav', label: `★ 收藏 (${favCount})` },
        { key: 'uncategorized', label: `未分类 (${uncatCount})` },
        { key: 'no_author', label: `无作者 (${noAuthorCount})` },
        ...cats.map(c => ({ key: `cat:${c}`, label: `${c} (${catCounts.get(c) || 0})` })),
    ];

    const authorToggleHtml = sortedAuthors.length > 0
        ? `<button type="button" class="sttm-chip ${activeAuthor || authorBarExpanded ? 'active' : ''}" id="sttm-btn-toggle-authors">${activeAuthor ? `作者：${escapeHtml(activeAuthor)}` : `按作者 (${sortedAuthors.length})`} ${authorBarExpanded ? '▴' : '▾'}</button>`
        : '';

    catBar.innerHTML = catChips.map(c => `
        <button type="button" class="sttm-chip ${activeCategory === c.key ? 'active' : ''}" data-cat="${escapeHtml(c.key)}">
            ${escapeHtml(c.label)}
        </button>
    `).join('') + authorToggleHtml + `<button type="button" class="sttm-chip" id="sttm-btn-manage-cats">＋ 分类</button>`;

    if (authorBar) {
        if (!sortedAuthors.length || !authorBarExpanded) {
            setHidden(authorBar, true);
        } else {
            setHidden(authorBar, false);
            authorBar.innerHTML = `
                <button type="button" class="sttm-chip sttm-chip-sub ${activeAuthor === '' ? 'active' : ''}" data-author-filter="">全部作者</button>
                ${sortedAuthors.map(([author, count]) => `
                    <button type="button" class="sttm-chip sttm-chip-sub ${activeAuthor === author ? 'active' : ''}" data-author-filter="${escapeHtml(author)}">
                        ${escapeHtml(author)} (${count})
                    </button>
                `).join('')}
            `;
        }
    }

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
    updateTopControlsVisibility();
}

function getFilteredThemes() {
    const q = searchQuery.trim().toLowerCase();
    const settings = getSettings();
    const metaMap = settings.meta || {};
    const catTarget = activeCategory.startsWith('cat:') ? activeCategory.slice(4) : '';
    const list = cachedThemes.filter(theme => {
        const raw = metaMap[theme.name];
        const fav = Boolean(raw?.favorite);
        const cat = typeof raw?.category === 'string' ? raw.category : '';
        const author = typeof raw?.author === 'string' ? raw.author.trim() : '';
        const tags = Array.isArray(raw?.tags) ? raw.tags : [];
        if (activeCategory === 'fav' && !fav) return false;
        if (activeCategory === 'uncategorized' && cat) return false;
        if (activeCategory === 'no_author' && author) return false;
        if (catTarget && cat !== catTarget) return false;
        if (activeAuthor && author !== activeAuthor) return false;
        if (activeTag && !tags.includes(activeTag)) return false;

        if (q) {
            const note = typeof raw?.note === 'string' ? raw.note : '';
            const haystack = `${theme.name} ${author} ${cat} ${note} ${tags.join(' ')}`.toLowerCase();
            if (!haystack.includes(q)) return false;
        }
        return true;
    });

    if (sortMode === 'fav_first') {
        list.sort((a, b) => {
            const fa = Boolean(metaMap[a.name]?.favorite);
            const fb = Boolean(metaMap[b.name]?.favorite);
            if (fa !== fb) return fa ? -1 : 1;
            return a.name.localeCompare(b.name, 'zh-CN');
        });
    } else if (sortMode === 'recent_import') {
        list.sort((a, b) => {
            const ta = Number(metaMap[a.name]?.importedAt) || 0;
            const tb = Number(metaMap[b.name]?.importedAt) || 0;
            if (ta !== tb) return tb - ta;
            return a.name.localeCompare(b.name, 'zh-CN');
        });
    } else if (sortMode === 'recent_used') {
        const recentOrder = new Map((settings.recentThemes || []).map((n, i) => [n, i]));
        list.sort((a, b) => {
            const ta = Number(metaMap[a.name]?.lastUsedAt) || 0;
            const tb = Number(metaMap[b.name]?.lastUsedAt) || 0;
            if (ta !== tb) return tb - ta;
            const ia = recentOrder.has(a.name) ? recentOrder.get(a.name) : 999999;
            const ib = recentOrder.has(b.name) ? recentOrder.get(b.name) : 999999;
            if (ia !== ib) return ia - ib;
            return a.name.localeCompare(b.name, 'zh-CN');
        });
    } else if (sortMode === 'name_desc') {
        list.sort((a, b) => b.name.localeCompare(a.name, 'zh-CN'));
    } else {
        list.sort((a, b) => a.name.localeCompare(b.name, 'zh-CN'));
    }
    return list;
}

/* ---------- 配色解析、实时抓色、批量扫描与单套沙盒预览引擎 ---------- */

function parseColorRgba(colorStr) {
    if (!colorStr || typeof colorStr !== 'string') return null;
    const s = colorStr.trim().toLowerCase();
    if (!s || s === 'transparent' || s === 'none' || s === 'inherit' || s === 'initial' || s === 'unset' || s === 'currentcolor') {
        return { r: 0, g: 0, b: 0, a: 0 };
    }
    const hexMatch = s.match(/^#([0-9a-f]{3,8})$/i);
    if (hexMatch) {
        const h = hexMatch[1];
        if (h.length === 3 || h.length === 4) {
            const r = parseInt(h[0] + h[0], 16);
            const g = parseInt(h[1] + h[1], 16);
            const b = parseInt(h[2] + h[2], 16);
            const a = h.length === 4 ? parseInt(h[3] + h[3], 16) / 255 : 1;
            return { r, g, b, a };
        }
        if (h.length === 6 || h.length === 8) {
            const r = parseInt(h.slice(0, 2), 16);
            const g = parseInt(h.slice(2, 4), 16);
            const b = parseInt(h.slice(4, 6), 16);
            const a = h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1;
            return { r, g, b, a };
        }
    }
    const rgbMatch = s.match(/^rgba?\(\s*([\d.]+)\s*[,\s]\s*([\d.]+)\s*[,\s]\s*([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/);
    if (rgbMatch) {
        let a = 1;
        if (rgbMatch[4] !== undefined) {
            a = rgbMatch[4].endsWith('%') ? parseFloat(rgbMatch[4]) / 100 : parseFloat(rgbMatch[4]);
        }
        return { r: Number(rgbMatch[1]), g: Number(rgbMatch[2]), b: Number(rgbMatch[3]), a: Number.isFinite(a) ? a : 1 };
    }
    const hslMatch = s.match(/^hsla?\(\s*([\d.]+)(?:deg)?\s*[,\s]\s*([\d.]+)%\s*[,\s]\s*([\d.]+)%(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/);
    if (hslMatch) {
        const h = (Number(hslMatch[1]) % 360) / 360;
        const sat = Number(hslMatch[2]) / 100;
        const lum = Number(hslMatch[3]) / 100;
        let a = 1;
        if (hslMatch[4] !== undefined) {
            a = hslMatch[4].endsWith('%') ? parseFloat(hslMatch[4]) / 100 : parseFloat(hslMatch[4]);
        }
        const q = lum < 0.5 ? lum * (1 + sat) : lum + sat - lum * sat;
        const p = 2 * lum - q;
        const hue2rgb = (t) => {
            let tt = t;
            if (tt < 0) tt += 1;
            if (tt > 1) tt -= 1;
            if (tt < 1 / 6) return p + (q - p) * 6 * tt;
            if (tt < 1 / 2) return q;
            if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
            return p;
        };
        return {
            r: Math.round(hue2rgb(h + 1 / 3) * 255),
            g: Math.round(hue2rgb(h) * 255),
            b: Math.round(hue2rgb(h - 1 / 3) * 255),
            a: Number.isFinite(a) ? a : 1,
        };
    }
    return null;
}

function isUsableSolidColor(val, minAlpha = 0.08) {
    if (!val || typeof val !== 'string') return false;
    const s = val.trim();
    if (!s || /gradient\(/i.test(s)) return false;
    const parsed = parseColorRgba(s);
    if (!parsed) return false;
    return parsed.a >= minAlpha;
}

function isUsableBgValue(val, minAlpha = 0.08) {
    if (!val || typeof val !== 'string') return false;
    const s = val.trim();
    if (!s) return false;
    if (/(?:linear|radial|conic)-gradient\(/i.test(s)) return true;
    return isUsableSolidColor(s, minAlpha);
}

function estimateBgLuminance(bgVal) {
    if (!bgVal || typeof bgVal !== 'string') return 35;
    let parsed = parseColorRgba(bgVal);
    if (!parsed) {
        const firstColor = bgVal.match(/#[0-9a-f]{3,8}|rgba?\([^)]+\)|hsla?\([^)]+\)/i);
        if (firstColor) parsed = parseColorRgba(firstColor[0]);
    }
    if (!parsed) return 35;
    return (parsed.r * 299 + parsed.g * 587 + parsed.b * 114) / 1000;
}

function extractColorToken(rawVal, allowGradient = false) {
    if (!rawVal || typeof rawVal !== 'string') return '';
    const cleaned = rawVal.replace(/!important/gi, '').trim();
    if (!cleaned) return '';
    if (allowGradient && /(?:linear|radial|conic)-gradient\(/i.test(cleaned)) {
        const m = cleaned.match(/(?:linear|radial|conic)-gradient\([^;]+\)/i);
        if (m) return m[0].trim();
    }
    const m = cleaned.match(/#[0-9a-f]{3,8}|rgba?\([^)]+\)|hsla?\([^)]+\)/i);
    return m ? m[0].trim() : '';
}

function resolveCssVarValue(rawVal, varMap, depth = 0) {
    if (!rawVal || depth > 4) return rawVal || '';
    return rawVal.replace(/var\(\s*(--[\w-]+)(?:\s*,\s*([^)]+))?\s*\)/g, (_, name, fallback) => {
        const hit = varMap.get(name.toLowerCase());
        if (hit) return resolveCssVarValue(hit, varMap, depth + 1);
        return fallback ? resolveCssVarValue(fallback.trim(), varMap, depth + 1) : '';
    });
}

function parsePaletteFromCssText(cssText) {
    if (!cssText || typeof cssText !== 'string') return null;
    const stripped = cssText.replace(/\/\*[\s\S]*?\*\//g, ' ');
    const varMap = new Map();
    const varRe = /(--[a-zA-Z0-9_-]+)\s*:\s*([^;{}]+);/g;
    let vm;
    while ((vm = varRe.exec(stripped)) !== null) {
        const k = vm[1].trim().toLowerCase();
        const v = vm[2].replace(/!important/gi, '').trim();
        if (v) varMap.set(k, v);
    }

    const pickVar = (names, allowGrad = false) => {
        for (const name of names) {
            const raw = varMap.get(name.toLowerCase());
            if (!raw) continue;
            const resolved = resolveCssVarValue(raw, varMap);
            const tok = extractColorToken(resolved, allowGrad);
            if (tok && (allowGrad ? isUsableBgValue(tok) : isUsableSolidColor(tok))) return tok;
        }
        return '';
    };

    const pickVarByPattern = (regex, allowGrad = false) => {
        for (const [k, raw] of varMap.entries()) {
            if (!regex.test(k)) continue;
            const resolved = resolveCssVarValue(raw, varMap);
            const tok = extractColorToken(resolved, allowGrad);
            if (tok && (allowGrad ? isUsableBgValue(tok) : isUsableSolidColor(tok))) return tok;
        }
        return '';
    };

    const blockResults = { bg: '', botBg: '', userBg: '', text: '', quote: '', italic: '' };
    const blockRe = /([^{}@]+)\{([^{}]+)\}/g;
    let bm;
    while ((bm = blockRe.exec(stripped)) !== null) {
        const sel = bm[1].trim().toLowerCase();
        const body = bm[2];
        const bgDecl = body.match(/(?:^|;)\s*background(?:-color)?\s*:\s*([^;]+)/i);
        const colDecl = body.match(/(?:^|;)\s*color\s*:\s*([^;]+)/i);
        const bgVal = bgDecl ? extractColorToken(resolveCssVarValue(bgDecl[1], varMap), true) : '';
        const colVal = colDecl ? extractColorToken(resolveCssVarValue(colDecl[1], varMap), false) : '';

        if (bgVal && isUsableBgValue(bgVal)) {
            if (!blockResults.bg && /(?:^|,|\s)(?:body|html|#chat|#sheld|#bg1)(?:$|,|\s|:|\[)/.test(sel)) {
                blockResults.bg = bgVal;
            }
            if (!blockResults.userBg && /is_user\s*=\s*["']?true["']?|\.user_mes/.test(sel)) {
                blockResults.userBg = bgVal;
            } else if (!blockResults.botBg && (/is_user\s*=\s*["']?false["']?|\.bot_mes/.test(sel) || /(?:^|,|\s)\.mes(?:_block|_text)?(?:$|,|\s|:|\[)/.test(sel))) {
                blockResults.botBg = bgVal;
            }
        }
        if (colVal && isUsableSolidColor(colVal)) {
            const isQuoteSel = /(?:^|,|\s)(?:\.mes_text\s+)?q(?:$|,|\s|:)/.test(sel);
            const isItalicSel = /(?:^|,|\s)(?:\.mes_text\s+)?(?:em|i)(?:$|,|\s|:)/.test(sel);
            if (isQuoteSel) {
                if (!blockResults.quote) blockResults.quote = colVal;
            } else if (isItalicSel) {
                if (!blockResults.italic) blockResults.italic = colVal;
            } else if (!blockResults.text && /(?:^|,|\s)(?:body|#chat|\.mes_text|\.mes)(?:$|,|\s|:|\[)/.test(sel)) {
                blockResults.text = colVal;
            }
        }
    }

    const bg = pickVar(['--smartthemechattintcolor', '--smartthemeblurtintcolor', '--chat-bg', '--bg-color', '--main-bg', '--theme-bg', '--surface-bg', '--background-color'], true)
        || blockResults.bg
        || pickVarByPattern(/chat.*bg|main.*bg|body.*bg|^--bg(?:-color|-main)?$/, true);
    const botBg = pickVar(['--smartthemebotmesblurtintcolor', '--bot-bg', '--bot-mes-bg', '--ai-bg', '--mes-bg', '--card-bg', '--bubble-bg'], true)
        || blockResults.botBg
        || pickVarByPattern(/bot.*bg|mes.*bg|bubble|card.*bg/, true);
    const userBg = pickVar(['--smartthemeusermesblurtintcolor', '--user-bg', '--user-mes-bg', '--me-bg', '--accent-soft'], true)
        || blockResults.userBg
        || pickVarByPattern(/user.*bg|me.*bg/, true);
    const text = pickVar(['--smartthemebodycolor', '--text-color', '--main-text', '--font-color', '--body-color', '--text-primary'])
        || blockResults.text
        || pickVarByPattern(/text.*color|main.*text|body.*color/);
    const quote = pickVar(['--smartthemequotecolor', '--quote-color', '--accent-color', '--accent', '--primary-color', '--theme-color'])
        || blockResults.quote
        || pickVarByPattern(/quote|accent|primary|highlight/);
    const italic = pickVar(['--smartthemeemcolor', '--italic-color', '--em-color', '--secondary-color', '--sub-color'])
        || blockResults.italic
        || pickVarByPattern(/italic|em-color|secondary/);

    if (!bg && !botBg && !userBg && !text && !quote && !italic) return null;
    return { bg, botBg, userBg, text, quote, italic };
}

function finalizeThemePalette(theme, overridePalette = null) {
    const jsonBg = isUsableBgValue(theme?.chat_tint_color)
        ? theme.chat_tint_color
        : (isUsableBgValue(theme?.blur_tint_color) ? theme.blur_tint_color : '');
    const jsonBot = isUsableBgValue(theme?.bot_mes_blur_tint_color) ? theme.bot_mes_blur_tint_color : '';
    const jsonUser = isUsableBgValue(theme?.user_mes_blur_tint_color) ? theme.user_mes_blur_tint_color : '';
    const jsonText = isUsableSolidColor(theme?.main_text_color) ? theme.main_text_color : '';
    const jsonQuote = isUsableSolidColor(theme?.quote_text_color) ? theme.quote_text_color : '';
    const jsonItalic = isUsableSolidColor(theme?.italics_text_color) ? theme.italics_text_color : '';

    const bg = (overridePalette?.bg && isUsableBgValue(overridePalette.bg))
        ? overridePalette.bg
        : (jsonBg || '#1b1d26');
    const isLight = estimateBgLuminance(bg) >= 150;

    const botBg = (overridePalette?.botBg && isUsableBgValue(overridePalette.botBg))
        ? overridePalette.botBg
        : (jsonBot || (isLight ? 'rgba(0, 0, 0, 0.05)' : 'rgba(255, 255, 255, 0.08)'));
    const userBg = (overridePalette?.userBg && isUsableBgValue(overridePalette.userBg))
        ? overridePalette.userBg
        : (jsonUser || (isLight ? 'rgba(0, 0, 0, 0.09)' : 'rgba(255, 255, 255, 0.14)'));

    let text = (overridePalette?.text && isUsableSolidColor(overridePalette.text))
        ? overridePalette.text
        : jsonText;
    if (!text) {
        text = isLight ? '#2b2d34' : '#e6e8ef';
    } else if (isLight && estimateBgLuminance(text) > 215 && !overridePalette?.text) {
        text = '#2b2d34';
    }

    const quote = (overridePalette?.quote && isUsableSolidColor(overridePalette.quote))
        ? overridePalette.quote
        : (jsonQuote || (isLight ? '#b45309' : '#f5d08a'));
    const italic = (overridePalette?.italic && isUsableSolidColor(overridePalette.italic))
        ? overridePalette.italic
        : (jsonItalic || (isLight ? '#6366f1' : '#a5b4fc'));

    const swatches = Array.from(new Set([bg, text, quote, italic, userBg, botBg].filter(Boolean))).slice(0, 5);
    return { bg, botBg, userBg, text, quote, italic, swatches, source: overridePalette?.source || 'json' };
}

function getResolvedThemePalette(theme) {
    if (!theme || !theme.name) return finalizeThemePalette(theme, null);
    const { ui } = getSettings();
    const cached = cachedPaletteMap.get(theme.name);
    if (cached && cached.source === 'live' && ui.autoCaptureLivePalette) {
        return finalizeThemePalette(theme, cached);
    }
    if (cached && cached.source === 'scan') {
        return finalizeThemePalette(theme, cached);
    }
    if (ui.parseCustomCssPreview && typeof theme.custom_css === 'string' && theme.custom_css.trim()) {
        let parsed = parsedCssPaletteCache.get(theme.name);
        if (parsed === undefined) {
            parsed = parsePaletteFromCssText(theme.custom_css) || null;
            parsedCssPaletteCache.set(theme.name, parsed);
        }
        if (parsed) {
            return finalizeThemePalette(theme, { ...parsed, source: 'css' });
        }
    }
    return finalizeThemePalette(theme, null);
}

async function captureLiveRenderedPalette(themeName) {
    if (!themeName || getActiveThemeName() !== themeName) return;
    try {
        const rootStyle = getComputedStyle(document.documentElement);
        const readVar = (name) => rootStyle.getPropertyValue(name).trim();
        const chatEl = document.getElementById('chat');
        const botEl = document.querySelector('#chat .mes[is_user="false"]') || document.querySelector('#chat .mes');
        const userEl = document.querySelector('#chat .mes[is_user="true"]');
        const textEl = document.querySelector('#chat .mes_text') || chatEl || document.body;
        const quoteEl = document.querySelector('#chat .mes_text q');
        const italicEl = document.querySelector('#chat .mes_text em');

        const readBg = (el) => {
            if (!el) return '';
            const st = getComputedStyle(el);
            if (st.backgroundImage && /gradient\(/i.test(st.backgroundImage)) return st.backgroundImage;
            return isUsableSolidColor(st.backgroundColor) ? st.backgroundColor : '';
        };

        const bg = readBg(chatEl)
            || (isUsableBgValue(readVar('--SmartThemeChatTintColor')) ? readVar('--SmartThemeChatTintColor') : '')
            || (isUsableBgValue(readVar('--SmartThemeBlurTintColor')) ? readVar('--SmartThemeBlurTintColor') : '')
            || readBg(document.body);
        const botBg = readBg(botEl)
            || (isUsableBgValue(readVar('--SmartThemeBotMesBlurTintColor')) ? readVar('--SmartThemeBotMesBlurTintColor') : '');
        const userBg = readBg(userEl)
            || (isUsableBgValue(readVar('--SmartThemeUserMesBlurTintColor')) ? readVar('--SmartThemeUserMesBlurTintColor') : '');
        const text = (textEl && isUsableSolidColor(getComputedStyle(textEl).color) ? getComputedStyle(textEl).color : '')
            || readVar('--SmartThemeBodyColor');
        const quote = (quoteEl && isUsableSolidColor(getComputedStyle(quoteEl).color) ? getComputedStyle(quoteEl).color : '')
            || readVar('--SmartThemeQuoteColor');
        const italic = (italicEl && isUsableSolidColor(getComputedStyle(italicEl).color) ? getComputedStyle(italicEl).color : '')
            || readVar('--SmartThemeEmColor');

        if (!bg && !botBg && !text) return;
        await saveCachedPalette(themeName, {
            bg, botBg, userBg, text, quote, italic,
            source: 'live',
            capturedAt: Date.now(),
        });
        syncSettingsControls();
        if (dialogEl?.open) renderGrid(false);
    } catch (err) {
        console.warn('[ThemeManager] 抓取真实渲染色失败：', err);
    }
}

async function fetchCssWithTimeout(url, timeoutMs = 3000) {
    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
    try {
        const res = await fetch(url, controller ? { signal: controller.signal } : undefined);
        if (!res.ok) return '';
        const text = await res.text();
        return text.slice(0, 120000);
    } catch {
        return '';
    } finally {
        if (timer) clearTimeout(timer);
    }
}

async function scanAllThemePalettes() {
    if (paletteScanRunning) return;
    await ensureLocalStorageLoaded();
    if (!cachedThemes.length || cachedThemes.some(t => Object.keys(t).length <= 1)) {
        await fetchInstalledThemes();
    }
    if (!cachedThemes.length) return notify('暂无可扫描的美化主题', 'info');

    paletteScanRunning = true;
    const btn = $('sttm-btn-scan-palettes');
    const statusEl = $('sttm-palette-scan-status');
    if (btn) btn.disabled = true;
    if (statusEl) {
        statusEl.textContent = `准备扫描 ${cachedThemes.length} 套美化...`;
        setHidden(statusEl, false);
    }

    const importUrlCache = new Map();
    let updated = 0;
    let remoteHits = 0;
    const total = cachedThemes.length;

    try {
        for (let i = 0; i < total; i++) {
            const theme = cachedThemes[i];
            const existing = cachedPaletteMap.get(theme.name);
            if (existing?.source !== 'live') {
                let cssText = typeof theme.custom_css === 'string' ? theme.custom_css : '';
                if (cssText && /@import/i.test(cssText)) {
                    const importRe = /@import\s+(?:url\(\s*["']?([^"')]+)["']?\s*\)|["']([^"']+)["'])/gi;
                    let im;
                    const extraChunks = [];
                    while ((im = importRe.exec(cssText)) !== null) {
                        const rawUrl = (im[1] || im[2] || '').trim();
                        if (!rawUrl || rawUrl.startsWith('data:')) continue;
                        if (!importUrlCache.has(rawUrl)) {
                            const fetched = await fetchCssWithTimeout(rawUrl, 2800);
                            importUrlCache.set(rawUrl, fetched);
                            if (fetched) remoteHits++;
                        }
                        const chunk = importUrlCache.get(rawUrl);
                        if (chunk) extraChunks.push(chunk);
                    }
                    if (extraChunks.length) {
                        cssText = extraChunks.join('\n') + '\n' + cssText;
                    }
                }
                const parsed = cssText ? parsePaletteFromCssText(cssText) : null;
                if (parsed) {
                    await saveCachedPalette(theme.name, { ...parsed, source: 'scan', capturedAt: Date.now() });
                    updated++;
                }
            }
            if ((i + 1) % 25 === 0 || i === total - 1) {
                if (statusEl) statusEl.textContent = `正在扫描 ${i + 1} / ${total}（已提取 ${updated} 套）...`;
                await new Promise(r => setTimeout(r, 0));
            }
        }
        if (statusEl) {
            statusEl.textContent = `扫描完成：共扫描 ${total} 套，成功缓存 ${updated} 套色卡${remoteHits > 0 ? `（含 ${remoteHits} 个外部样式表）` : ''}。`;
        }
        syncSettingsControls();
        renderGrid(false);
        notify(`色卡扫描完成，已更新 ${updated} 套美化预览`, 'success');
    } catch (err) {
        if (statusEl) statusEl.textContent = `扫描中断：${err.message}`;
        notify(`扫描失败：${err.message}`, 'error');
    } finally {
        paletteScanRunning = false;
        if (btn) btn.disabled = false;
    }
}

function buildSandboxSrcdoc(theme, pal) {
    const cssText = typeof theme?.custom_css === 'string' ? theme.custom_css : '';
    const safeCss = cssText.replace(/<\/style/gi, '<\\/style');
    const rootVars = [
        `--SmartThemeBodyColor: ${theme?.main_text_color || pal.text};`,
        `--SmartThemeEmColor: ${theme?.italics_text_color || pal.italic};`,
        `--SmartThemeQuoteColor: ${theme?.quote_text_color || pal.quote};`,
        `--SmartThemeChatTintColor: ${theme?.chat_tint_color || pal.bg};`,
        `--SmartThemeBlurTintColor: ${theme?.blur_tint_color || pal.bg};`,
        `--SmartThemeUserMesBlurTintColor: ${theme?.user_mes_blur_tint_color || pal.userBg};`,
        `--SmartThemeBotMesBlurTintColor: ${theme?.bot_mes_blur_tint_color || pal.botBg};`,
    ].join('\n');

    return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<style>
:root { ${rootVars} }
* { box-sizing: border-box; }
html, body {
    margin: 0;
    padding: 0;
    width: 100%;
    min-height: 100%;
    font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "MiSans", sans-serif;
    font-size: 13px;
    line-height: 1.55;
    background: ${pal.bg};
    color: ${pal.text};
}
#sheld, #chat {
    width: 100%;
    padding: 10px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    background: var(--SmartThemeChatTintColor, transparent);
}
.mes {
    display: flex;
    gap: 8px;
    padding: 10px 12px;
    border-radius: 12px;
    background: var(--SmartThemeBotMesBlurTintColor, ${pal.botBg});
}
.mes[is_user="true"] {
    background: var(--SmartThemeUserMesBlurTintColor, ${pal.userBg});
}
.avatar {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: rgba(128,128,128,0.28);
    flex-shrink: 0;
}
.mes_block { flex: 1; min-width: 0; }
.ch_name { font-weight: 600; font-size: 12px; margin-bottom: 4px; opacity: 0.9; }
.mes_text { color: var(--SmartThemeBodyColor, ${pal.text}); }
.mes_text q { color: var(--SmartThemeQuoteColor, ${pal.quote}); quotes: "“" "”"; }
.mes_text em { color: var(--SmartThemeEmColor, ${pal.italic}); }
#send_form {
    margin: 0 10px 10px;
    padding: 8px 12px;
    border-radius: 10px;
    background: var(--SmartThemeBlurTintColor, ${pal.botBg});
    border: 1px solid rgba(128,128,128,0.2);
    font-size: 12px;
    opacity: 0.85;
}
</style>
<style>${safeCss}</style>
</head>
<body>
<div id="sheld">
  <div id="chat">
    <div class="mes" is_user="false">
      <div class="avatar"></div>
      <div class="mes_block">
        <div class="ch_name">角色气泡</div>
        <div class="mes_text"><q>欢迎来到酒馆，这是当前美化的实时样式预览。</q> <em>*轻柔的微风拂过屏幕*</em> 普通正文排版与配色效果展示。</div>
      </div>
    </div>
    <div class="mes" is_user="true">
      <div class="avatar"></div>
      <div class="mes_block">
        <div class="ch_name">我的气泡</div>
        <div class="mes_text"><q>不用切换美化，也能先看看整体颜色和气泡舒不舒服～</q></div>
      </div>
    </div>
  </div>
  <div id="send_form">输入消息框预览...</div>
</div>
</body>
</html>`;
}

function openSandboxPreview(themeName) {
    const theme = cachedThemes.find(t => t.name === themeName);
    if (!theme) return;
    closeAllSubmodals();
    sandboxThemeName = themeName;
    const pal = getResolvedThemePalette(theme);
    const titleEl = $('sttm-sandbox-title');
    if (titleEl) titleEl.textContent = `实时预览 · ${themeName}`;
    const frame = $('sttm-sandbox-frame');
    if (frame) frame.srcdoc = buildSandboxSrcdoc(theme, pal);
    const swatchesEl = $('sttm-sandbox-swatches');
    if (swatchesEl) {
        const sourceLabel = pal.source === 'live' ? '真实渲染色' : (pal.source === 'scan' ? '扫描色卡' : (pal.source === 'css' ? 'CSS 解析' : '基础配色'));
        swatchesEl.innerHTML = `<span class="sttm-help">色卡来源：${sourceLabel}</span>` +
            pal.swatches.map(c => `<span class="sttm-swatch" style="background:${escapeHtml(c)}" title="${escapeHtml(c)}"></span>`).join('');
    }
    setHidden($('sttm-sandbox-backdrop'), false);
}

function closeSandboxPreview() {
    sandboxThemeName = '';
    setHidden($('sttm-sandbox-backdrop'), true);
    const frame = $('sttm-sandbox-frame');
    if (frame) frame.removeAttribute('srcdoc');
}

function renderAutoPreviewHtml(theme) {
    const pal = getResolvedThemePalette(theme);
    const swatches = pal.swatches
        .map(c => `<span class="sttm-swatch" style="background:${escapeHtml(c)}" title="${escapeHtml(c)}"></span>`)
        .join('');

    return `
        <div class="sttm-auto-preview" style="background:${escapeHtml(pal.bg)}; color:${escapeHtml(pal.text)};">
            <div class="sttm-mock-bubbles">
                <div class="sttm-mock-msg" style="background:${escapeHtml(pal.botBg)}; color:${escapeHtml(pal.text)};">
                    <span style="color:${escapeHtml(pal.quote)};">“欢迎回到酒馆”</span>
                    <em style="color:${escapeHtml(pal.italic)};"> *微风*</em>
                </div>
                <div class="sttm-mock-msg" style="background:${escapeHtml(pal.userBg)}; color:${escapeHtml(pal.text)};">
                    配色与气泡预览
                </div>
            </div>
            <div class="sttm-swatches">${swatches}</div>
        </div>
    `;
}

function buildCardHtml(theme, activeName) {
    const meta = getThemeMeta(theme.name);
    const { ui } = getSettings();
    const isActive = theme.name === activeName;
    const isSelected = selectedThemes.has(theme.name);
    const coverUrl = ui.showCustomCovers ? getEffectiveCoverUrl(theme.name, meta) : '';
    const previewHtml = coverUrl
        ? `<img class="sttm-preview-img" src="${escapeHtml(coverUrl)}" alt="${escapeHtml(theme.name)}" loading="lazy" />`
        : renderAutoPreviewHtml(theme);

    const tagsHtml = meta.tags.map(t => `<span class="sttm-tag-pill">#${escapeHtml(t)}</span>`).join('');

    return `
        <div class="sttm-card ${isActive ? 'sttm-active' : ''} ${batchMode && isSelected ? 'sttm-selected' : ''}" data-theme="${escapeHtml(theme.name)}">
            <button type="button" class="sttm-fav-btn ${meta.favorite ? 'is-fav' : ''}" data-action="fav" title="收藏">
                ${meta.favorite ? '★' : '☆'}
            </button>
            <div class="sttm-preview" data-action="preview" title="${batchMode ? '点击勾选' : '主题预览'}">
                ${previewHtml}
                ${batchMode
                    ? `<div class="sttm-batch-check ${isSelected ? 'checked' : ''}">${isSelected ? '✓' : ''}</div>`
                    : (isActive ? '<span class="sttm-badge-active">使用中</span>' : '')}
            </div>
            <div class="sttm-card-content">
                <div class="sttm-card-name-row">
                    <div class="sttm-card-name" title="${escapeHtml(theme.name)}">${escapeHtml(theme.name)}</div>
                    ${meta.category ? `<span class="sttm-cat-badge">${escapeHtml(meta.category)}</span>` : ''}
                </div>
                ${meta.author ? `<div class="sttm-card-author" data-action="filter-author" data-author="${escapeHtml(meta.author)}" title="点击筛选作者：${escapeHtml(meta.author)}">作者：${escapeHtml(meta.author)}</div>` : ''}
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

function getTotalPages() {
    return Math.max(1, Math.ceil(currentFilteredList.length / PAGE_SIZE));
}

function buildPageNumbers(cur, total) {
    if (total <= 5) {
        return Array.from({ length: total }, (_, i) => i + 1);
    }
    const pages = [1];
    const start = Math.max(2, cur - 1);
    const end = Math.min(total - 1, cur + 1);
    if (start > 2) pages.push('...');
    for (let p = start; p <= end; p++) pages.push(p);
    if (end < total - 1) pages.push('...');
    pages.push(total);
    return pages;
}

function renderPagination() {
    const pager = $('sttm-pagination');
    if (!pager) return;
    const total = getTotalPages();
    if (currentFilteredList.length === 0 || total <= 1) {
        pager.innerHTML = '';
        setHidden(pager, true);
        return;
    }
    setHidden(pager, false);
    const items = buildPageNumbers(currentPage, total);
    const pageBtns = items.map(item => {
        if (item === '...') {
            return `<span class="sttm-page-ellipsis">…</span>`;
        }
        return `<button type="button" class="sttm-page-btn ${item === currentPage ? 'active' : ''}" data-page="${item}">${item}</button>`;
    }).join('');

    pager.innerHTML = `
        <div class="sttm-pager-row">
            <button type="button" class="sttm-btn sttm-btn-sm sttm-page-nav" data-page="${currentPage - 1}" ${currentPage <= 1 ? 'disabled' : ''}>上一页</button>
            <div class="sttm-page-nums">${pageBtns}</div>
            <button type="button" class="sttm-btn sttm-btn-sm sttm-page-nav" data-page="${currentPage + 1}" ${currentPage >= total ? 'disabled' : ''}>下一页</button>
        </div>
        <div class="sttm-pager-meta">
            <span class="sttm-help">第 ${currentPage} / ${total} 页 · 共 ${currentFilteredList.length} 套</span>
            <button type="button" class="sttm-btn sttm-btn-sm" data-page-jump="1">跳页</button>
        </div>
    `;
}

function goToPage(pageNum) {
    const total = getTotalPages();
    const next = Math.min(total, Math.max(1, Number(pageNum) || 1));
    if (next === currentPage) return;
    currentPage = next;
    renderGrid(true, false);
}

function renderGrid(resetScroll = true, resetPage = resetScroll) {
    const grid = $('sttm-grid');
    const countBadge = $('sttm-count-badge');
    const bodyEl = $('sttm-body');
    if (!grid) return;

    const activeName = getActiveThemeName();
    currentFilteredList = getFilteredThemes();
    const totalPages = getTotalPages();
    if (resetPage) currentPage = 1;
    else if (currentPage > totalPages) currentPage = totalPages;

    if (countBadge) countBadge.textContent = `${currentFilteredList.length}/${cachedThemes.length}`;
    updateBatchBar();

    if (currentFilteredList.length === 0) {
        grid.innerHTML = `<div class="sttm-empty">没有找到匹配的美化主题</div>`;
        renderPagination();
        return;
    }

    const startIdx = (currentPage - 1) * PAGE_SIZE;
    const pageSlice = currentFilteredList.slice(startIdx, startIdx + PAGE_SIZE);
    grid.innerHTML = pageSlice.map(t => buildCardHtml(t, activeName)).join('');
    renderPagination();

    if (resetScroll && bodyEl) {
        bodyEl.scrollTop = 0;
        if (!topControlsCollapsed) topControlsExpandScrollTop = 0;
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

        if (activeCategory === 'fav' && !nextFav) {
            renderFilterBars();
            renderGrid(false, false);
        } else {
            actionEl.classList.toggle('is-fav', nextFav);
            actionEl.textContent = nextFav ? '★' : '☆';
        }
        return;
    }

    if (action === 'filter-author') {
        e.stopPropagation();
        const authorName = (actionEl.dataset.author || '').trim();
        if (!authorName) return;
        activeCategory = 'all';
        activeTag = '';
        activeAuthor = authorName;
        authorBarExpanded = true;
        renderFilterBars();
        renderGrid(true);
        notify(`已筛选作者：${authorName}`, 'info');
        return;
    }

    if (action === 'preview') {
        if (batchMode) {
            toggleSelect();
        } else {
            const { ui } = getSettings();
            const coverUrl = ui.showCustomCovers ? getEffectiveCoverUrl(themeName, getThemeMeta(themeName)) : '';
            if (coverUrl) openCoverLightbox(coverUrl, themeName);
            else if (ui.enableSandboxPreview) openSandboxPreview(themeName);
        }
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
        downloadJson(`${sanitizeFilename(themeName)}.json`, themeObj);
        return;
    }

    if (action === 'delete') {
        if (!await sttmConfirm({ title: '删除美化', message: `确定要从酒馆中永久删除主题「${themeName}」吗？`, confirmText: '确认删除', danger: true })) return;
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

/* ---------- 子弹窗互斥控制 ---------- */

function openCoverLightbox(url, caption) {
    const img = $('sttm-lightbox-img');
    const cap = $('sttm-lightbox-caption');
    if (img) img.src = url;
    if (cap) cap.textContent = caption || '';
    setHidden($('sttm-lightbox-backdrop'), false);
}

function closeCoverLightbox() {
    setHidden($('sttm-lightbox-backdrop'), true);
    const img = $('sttm-lightbox-img');
    if (img) img.removeAttribute('src');
}

let activeModalResolver = null;

function resolveCustomModal(value) {
    setHidden($('sttm-dialog-backdrop'), true);
    const fn = activeModalResolver;
    activeModalResolver = null;
    if (fn) fn(value);
}

function sttmConfirm({ title = '确认操作', message = '', confirmText = '确定', cancelText = '取消', danger = false } = {}) {
    return new Promise((resolve) => {
        if (activeModalResolver) resolveCustomModal(false);
        activeModalResolver = resolve;
        $('sttm-dialog-title').textContent = title;
        $('sttm-dialog-msg').textContent = message;
        setHidden($('sttm-dialog-input-wrap'), true);
        const okBtn = $('sttm-dialog-ok');
        const cancelBtn = $('sttm-dialog-cancel');
        okBtn.textContent = confirmText;
        okBtn.classList.toggle('sttm-btn-danger', Boolean(danger));
        okBtn.classList.toggle('sttm-btn-primary', !danger);
        cancelBtn.textContent = cancelText;
        setHidden(cancelBtn, !cancelText);
        setHidden($('sttm-dialog-backdrop'), false);
    });
}

function sttmPrompt({ title = '请输入', message = '', defaultValue = '', placeholder = '', confirmText = '确定', cancelText = '取消' } = {}) {
    return new Promise((resolve) => {
        if (activeModalResolver) resolveCustomModal(null);
        activeModalResolver = resolve;
        $('sttm-dialog-title').textContent = title;
        $('sttm-dialog-msg').textContent = message;
        const inputWrap = $('sttm-dialog-input-wrap');
        const inputEl = $('sttm-dialog-input');
        inputEl.value = defaultValue;
        inputEl.placeholder = placeholder;
        setHidden(inputWrap, false);
        const okBtn = $('sttm-dialog-ok');
        const cancelBtn = $('sttm-dialog-cancel');
        okBtn.textContent = confirmText;
        okBtn.classList.remove('sttm-btn-danger');
        okBtn.classList.add('sttm-btn-primary');
        cancelBtn.textContent = cancelText;
        setHidden(cancelBtn, false);
        setHidden($('sttm-dialog-backdrop'), false);
        setTimeout(() => { inputEl.focus(); inputEl.select(); }, 30);
    });
}

let activePickerResolver = null;

function resolvePickerModal(value) {
    setHidden($('sttm-picker-backdrop'), true);
    const fn = activePickerResolver;
    activePickerResolver = null;
    if (fn) fn(value);
}

function sttmPickOption({ title = '请选择', options = [], currentValue = '' } = {}) {
    return new Promise((resolve) => {
        if (activePickerResolver) resolvePickerModal(null);
        activePickerResolver = resolve;
        $('sttm-picker-title').textContent = title;
        const listEl = $('sttm-picker-list');
        listEl.innerHTML = options.map(opt => `
            <button type="button" class="sttm-btn sttm-picker-opt ${opt.value === currentValue ? 'sttm-btn-primary' : ''}" data-pick-val="${escapeHtml(opt.value)}">
                ${escapeHtml(opt.label)}
            </button>
        `).join('');
        setHidden($('sttm-picker-backdrop'), false);
    });
}

function closeAllSubmodals() {
    editingThemeName = null;
    editingPendingCoverDataUrl = null;
    setHidden($('sttm-import-backdrop'), true);
    setHidden($('sttm-cat-backdrop'), true);
    setHidden($('sttm-edit-backdrop'), true);
    closeCoverLightbox();
    closeSandboxPreview();
    if (activePickerResolver) resolvePickerModal(null);
    else setHidden($('sttm-picker-backdrop'), true);
    if (activeModalResolver) resolveCustomModal(null);
    else setHidden($('sttm-dialog-backdrop'), true);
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

async function handleCategoryListClick(e) {
    const btn = e.target.closest('[data-cat-act]');
    if (!btn) return;
    const item = btn.closest('.sttm-cat-item');
    const catName = item?.dataset.catName;
    if (!catName) return;

    const settings = getSettings();
    if (btn.dataset.catAct === 'rename') {
        const rawNext = await sttmPrompt({ title: '重命名分类', message: `为分类「${catName}」输入新名称：`, defaultValue: catName, placeholder: '输入新分类名' });
        const next = rawNext?.trim();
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
        if (!await sttmConfirm({ title: '删除分类', message: `确定删除分类「${catName}」吗？\n主题不会被删除，只会变为未分类。`, confirmText: '删除分类', danger: true })) return;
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

/* ---------- 编辑单个主题与封面 ---------- */

function renderEditCoverPreview(url) {
    const box = $('sttm-edit-cover-preview');
    if (!box) return;
    if (url) {
        box.innerHTML = `<img src="${escapeHtml(url)}" alt="封面预览" />`;
    } else {
        box.innerHTML = `<span>当前未设封面，卡片将展示自动配色预览</span>`;
    }
}

function openEditSubmodal(themeName) {
    closeAllSubmodals();
    editingThemeName = themeName;
    editingPendingCoverDataUrl = null;
    const settings = getSettings();
    const meta = getThemeMeta(themeName);
    const themeObj = cachedThemes.find(t => t.name === themeName);

    $('sttm-edit-title').textContent = `编辑 · ${themeName}`;

    const catInput = $('sttm-edit-category');
    const catBtn = $('sttm-edit-category-btn');
    if (catInput) catInput.value = meta.category || '';
    if (catBtn) catBtn.textContent = meta.category || '（未分类）';

    $('sttm-edit-author').value = meta.author;
    $('sttm-edit-tags').value = meta.tags.join(', ');
    $('sttm-edit-note').value = meta.note;
    $('sttm-edit-preview').value = meta.preview;
    $('sttm-edit-css').value = themeObj?.custom_css || '';

    renderEditCoverPreview(getEffectiveCoverUrl(themeName, meta));
    setHidden($('sttm-edit-backdrop'), false);
}

function closeEditSubmodal() {
    editingThemeName = null;
    editingPendingCoverDataUrl = null;
    setHidden($('sttm-edit-backdrop'), true);
}

function compressImageFile(file, maxWidth = 540, quality = 0.8) {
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
    if (!paletteGrid.childElementCount) {
        paletteGrid.innerHTML = Object.entries(THEME_PRESETS).map(([key, p]) => `
            <button type="button" class="sttm-palette-item" data-theme-key="${key}">
                <span class="sttm-palette-dot" style="background:${p.dot};"></span>
                <span>${p.label}</span>
            </button>
        `).join('');
    }
    const activeKey = ui.customAccent ? '' : ui.themeKey;
    for (const btn of paletteGrid.children) {
        btn.classList.toggle('active', btn.dataset.themeKey === activeKey);
    }
}

/* ---------- 单个 / 批量导入（支持 JSON 与 ZIP） ---------- */

async function importJsonText(jsonText, fallbackFilename) {
    const parsed = JSON.parse(jsonText);
    const items = Array.isArray(parsed) ? parsed : [parsed];
    let count = 0;
    const baseTs = Date.now();
    for (const item of items) {
        if (!item || typeof item !== 'object') continue;
        if (!item.name) item.name = fallbackFilename.replace(/\.json$/i, '');
        item.name = String(item.name).trim();
        await saveThemeToServer(item);
        recordThemeImported(item.name, baseTs + count);
        count++;
    }
    return count;
}

async function handleImportFiles(fileList) {
    const files = Array.from(fileList || []);
    if (!files.length) return;
    closeImportSubmodal();
    notify(`正在导入 ${files.length} 个文件，请稍候...`, 'info');

    let successCount = 0;
    let restoredMetaCount = 0;
    const errors = [];

    for (const file of files) {
        try {
            if (/\.zip$/i.test(file.name) || file.type === 'application/zip' || file.type === 'application/x-zip-compressed') {
                const buf = await file.arrayBuffer();
                const jsonEntries = await extractJsonFilesFromZip(buf);
                if (!jsonEntries.length) {
                    errors.push(`${file.name}: 压缩包内未找到 .json 文件`);
                    continue;
                }
                let metaEntry = null;
                for (const entry of jsonEntries) {
                    if (entry.name.toLowerCase() === META_BUNDLE_FILENAME) {
                        metaEntry = entry;
                        continue;
                    }
                    try {
                        const probe = JSON.parse(entry.text);
                        if (probe && !Array.isArray(probe) && probe.type === 'sttm_meta') {
                            metaEntry = entry;
                            continue;
                        }
                        successCount += await importJsonText(entry.text, entry.name);
                    } catch (err) {
                        errors.push(`${entry.name}: ${err.message}`);
                    }
                }
                if (metaEntry) {
                    try {
                        restoredMetaCount += restoreImportedMetaBundle(JSON.parse(metaEntry.text));
                    } catch (err) {
                        console.warn('[ThemeManager] 还原整理记录失败：', err);
                    }
                }
            } else {
                successCount += await importJsonText(await file.text(), file.name);
            }
        } catch (err) {
            errors.push(`${file.name}: ${err.message}`);
        }
    }

    await refreshAll(true);
    if (successCount > 0) notify(`成功导入 ${successCount} 个美化主题${restoredMetaCount > 0 ? `，并还原 ${restoredMetaCount} 条整理记录` : ''}`, 'success');
    else if (restoredMetaCount > 0) notify(`已还原 ${restoredMetaCount} 条整理记录`, 'success');
    if (errors.length > 0) notify(`部分导入失败：${errors.slice(0, 3).join('；')}${errors.length > 3 ? ` 等 ${errors.length} 项` : ''}`, 'warning');
}

/* ---------- 构建原生全屏 <dialog>（美化 + 功能） ---------- */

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
                <h2 class="sttm-title">抹茶美化管理</h2>
                <span class="sttm-ver">${VERSION_LABEL}</span>
                <span id="sttm-count-badge" class="sttm-count-badge">0</span>
            </div>
            <button type="button" id="sttm-btn-close" class="sttm-btn sttm-close-btn" title="关闭">✕</button>
        </div>

        <!-- 顶部分区导航：1. 美化  2. 功能 + 顶栏收起/展开按钮 -->
        <div class="sttm-nav-bar">
            <div class="sttm-nav-segmented">
                <button type="button" id="sttm-tab-themes" class="sttm-nav-tab active">美化</button>
                <button type="button" id="sttm-tab-settings" class="sttm-nav-tab">功能</button>
            </div>
            <button type="button" id="sttm-btn-toggle-top" class="sttm-btn sttm-btn-sm sttm-top-toggle-btn">收起顶栏 ▴</button>
        </div>

        <div class="sttm-pane-stack">
        <!-- 分区一：美化 -->
        <div id="sttm-pane-themes" class="sttm-pane">
            <div id="sttm-top-controls" class="sttm-top-controls">
            <div id="sttm-current-banner" class="sttm-current-banner">
                <div class="sttm-current-info">
                    <span class="sttm-current-dot"></span>
                    <span class="sttm-current-label">当前使用：</span>
                    <span id="sttm-current-name" class="sttm-current-name">未选择美化</span>
                </div>
                <div class="sttm-row">
                    <button type="button" id="sttm-btn-locate-current" class="sttm-btn sttm-btn-sm">定位</button>
                    <button type="button" id="sttm-btn-edit-current" class="sttm-btn sttm-btn-sm">编辑</button>
                </div>
            </div>
            <div class="sttm-action-strip">
                <button type="button" id="sttm-btn-import" class="sttm-btn sttm-btn-sm sttm-btn-primary">导入 JSON / ZIP</button>
                <input type="file" id="sttm-file-import-single" class="sttm-hidden" hidden accept=".json,application/json" />
                <input type="file" id="sttm-file-import-multi" class="sttm-hidden" hidden accept=".json,.zip,application/json,application/zip" multiple />
                <button type="button" id="sttm-btn-random" class="sttm-btn sttm-btn-sm" title="从当前筛选列表随机换一套">随机换一套</button>
                <button type="button" id="sttm-btn-toggle-recent" class="sttm-btn sttm-btn-sm sttm-hidden" hidden>最近用过 ▾</button>
                <button type="button" id="sttm-btn-batch" class="sttm-btn sttm-btn-sm">批量管理</button>
                <button type="button" id="sttm-btn-undo" class="sttm-btn sttm-btn-sm sttm-hidden" hidden>撤回上个主题</button>
                <button type="button" id="sttm-btn-refresh" class="sttm-btn sttm-btn-sm">刷新列表</button>
            </div>

            <div id="sttm-recent-bar" class="sttm-recent-bar sttm-hidden" hidden></div>

            <div class="sttm-toolbar">
                <div class="sttm-search-row">
                    <div class="sttm-search-wrap">
                        <input type="text" id="sttm-search" class="sttm-input sttm-search-input" placeholder="搜索主题名、作者、分类、标签或备注..." />
                        <button type="button" id="sttm-search-clear" class="sttm-search-clear sttm-hidden" hidden title="清空搜索">✕</button>
                    </div>
                    <button type="button" id="sttm-sort-btn" class="sttm-btn sttm-sort-pill" title="点击切换排序">收藏优先</button>
                </div>
                <div id="sttm-cat-bar" class="sttm-filter-row"></div>
                <div id="sttm-author-bar" class="sttm-filter-row sttm-author-bar sttm-hidden" hidden></div>
                <div id="sttm-tag-bar" class="sttm-filter-row sttm-hidden" hidden></div>
            </div>
            </div>

            <div id="sttm-batch-bar" class="sttm-batch-bar sttm-hidden" hidden>
                <span id="sttm-batch-info">已选 0 个</span>
                <div class="sttm-row">
                    <button type="button" id="sttm-batch-all" class="sttm-btn sttm-btn-sm">全选本页</button>
                    <button type="button" id="sttm-batch-author" class="sttm-btn sttm-btn-sm">设作者</button>
                    <button type="button" id="sttm-batch-cat" class="sttm-btn sttm-btn-sm">移入分类</button>
                    <button type="button" id="sttm-batch-tag" class="sttm-btn sttm-btn-sm">加标签</button>
                    <button type="button" id="sttm-batch-export" class="sttm-btn sttm-btn-sm sttm-btn-primary">打包 ZIP</button>
                    <button type="button" id="sttm-batch-del" class="sttm-btn sttm-btn-sm sttm-btn-danger">删除</button>
                    <button type="button" id="sttm-batch-exit" class="sttm-btn sttm-btn-sm">退出</button>
                </div>
            </div>

            <div id="sttm-body" class="sttm-body">
                <div id="sttm-grid" class="sttm-grid"></div>
                <div id="sttm-pagination" class="sttm-pagination sttm-hidden" hidden></div>
            </div>

            <button type="button" id="sttm-btn-top" class="sttm-btn sttm-fab-top sttm-hidden" hidden title="回到顶部">↑</button>
        </div>

        <!-- 分区二：功能 -->
        <div id="sttm-pane-settings" class="sttm-pane sttm-settings-pane sttm-pane-inactive" aria-hidden="true">
            <div class="sttm-settings-inner">
                <div class="sttm-setting-card">
                    <div class="sttm-setting-card-title">检查更新（${VERSION_LABEL}）</div>
                    <div class="sttm-help">检测 GitHub 仓库是否有新版本；发现更新后点击即可更新并自动刷新酒馆。</div>
                    <div id="sttm-update-status" class="sttm-update-status sttm-hidden" hidden></div>
                    <div class="sttm-row">
                        <button type="button" id="sttm-btn-check-update" class="sttm-btn sttm-btn-primary">检查更新</button>
                        <button type="button" id="sttm-btn-apply-update" class="sttm-btn sttm-btn-primary sttm-hidden" hidden>点击更新并刷新</button>
                    </div>
                </div>

                <div class="sttm-setting-card">
                    <div class="sttm-setting-card-title">界面配色与底色</div>
                    <div class="sttm-field">
                        <label>浅色底色风格</label>
                        <div class="sttm-row">
                            <button type="button" id="sttm-bg-eyecare-btn" class="sttm-btn sttm-btn-sm">护眼白</button>
                            <button type="button" id="sttm-bg-white-btn" class="sttm-btn sttm-btn-sm">纯白色</button>
                        </div>
                    </div>
                    <div class="sttm-help">支持护眼白与纯白底色自由切换，搭配低饱和淡色强调色，柔和舒适。</div>
                    <div id="sttm-palette-grid" class="sttm-palette-grid"></div>
                    <div class="sttm-color-picker-box">
                        <div class="sttm-color-picker-row">
                            <div class="sttm-row">
                                <input type="color" id="sttm-custom-color" class="sttm-color-dot-input" />
                                <div class="sttm-color-meta">
                                    <span class="sttm-color-label">自定义主按钮 / 强调色</span>
                                    <span id="sttm-custom-color-hex" class="sttm-help">跟随配色</span>
                                </div>
                            </div>
                            <button type="button" id="sttm-btn-reset-accent" class="sttm-btn sttm-btn-sm">恢复默认</button>
                        </div>
                        <div class="sttm-color-picker-row">
                            <div class="sttm-row">
                                <input type="color" id="sttm-custom-btn-color" class="sttm-color-dot-input" />
                                <div class="sttm-color-meta">
                                    <span class="sttm-color-label">自定义普通按钮颜色</span>
                                    <span id="sttm-custom-btn-hex" class="sttm-help">默认</span>
                                </div>
                            </div>
                            <button type="button" id="sttm-btn-reset-btn-color" class="sttm-btn sttm-btn-sm">恢复默认</button>
                        </div>
                    </div>
                </div>

                <div class="sttm-setting-card">
                    <div class="sttm-setting-card-title">悬浮窗与显示设置</div>
                    <label class="sttm-check-row">
                        <input type="checkbox" id="sttm-show-pill-chk" />
                        <span>显示“正在使用的美化”小悬浮窗</span>
                    </label>
                    <div class="sttm-row" style="justify-content:space-between;">
                        <span class="sttm-help">在酒馆界面随时查看当前美化，可拖动、轻点直达管理器。</span>
                        <button type="button" id="sttm-btn-reset-pill" class="sttm-btn sttm-btn-sm">重置悬浮窗位置</button>
                    </div>
                    <div class="sttm-field" style="margin-top:4px;">
                        <label>美化展示方式</label>
                        <div class="sttm-row">
                            <button type="button" id="sttm-view-grid-btn" class="sttm-btn sttm-btn-sm">双列卡片</button>
                            <button type="button" id="sttm-view-grid3-btn" class="sttm-btn sttm-btn-sm">三列卡片</button>
                            <button type="button" id="sttm-view-list-btn" class="sttm-btn sttm-btn-sm">紧凑列表</button>
                        </div>
                    </div>
                    <label class="sttm-check-row">
                        <input type="checkbox" id="sttm-show-covers-chk" />
                        <span>卡片显示自定义截图封面</span>
                    </label>
                    <div class="sttm-row" style="justify-content:space-between;">
                        <span id="sttm-cover-count" class="sttm-help">已缓存 0 张本地封面</span>
                        <button type="button" id="sttm-btn-clear-all-covers" class="sttm-btn sttm-btn-sm">清空本地封面缓存</button>
                    </div>
                    <div class="sttm-field">
                        <label>顶部安全留白微调：<strong id="sttm-offset-val">0px</strong></label>
                        <input type="range" id="sttm-offset-range" min="0" max="80" step="4" value="0" />
                        <div class="sttm-help">如遇挖孔屏状态栏贴顶，向右微调即可下移标题栏。</div>
                    </div>
                </div>


                <div class="sttm-setting-card">
                    <div class="sttm-setting-card-title">配色预览与色卡引擎</div>
                    <div class="sttm-help">自由组合 4 种方式，解决未应用美化时预览显示默认暗色的问题。</div>
                    <label class="sttm-check-row">
                        <input type="checkbox" id="sttm-parse-css-chk" />
                        <span>自动解析 Custom CSS 真实配色（推荐）</span>
                    </label>
                    <label class="sttm-check-row">
                        <input type="checkbox" id="sttm-auto-capture-chk" />
                        <span>应用美化后自动抓取真实渲染色并缓存</span>
                    </label>
                    <label class="sttm-check-row">
                        <input type="checkbox" id="sttm-sandbox-preview-chk" />
                        <span>点击无封面卡片预览区弹出单套实时小沙盒</span>
                    </label>
                    <div id="sttm-palette-scan-status" class="sttm-update-status sttm-hidden" hidden></div>
                    <div class="sttm-row" style="justify-content:space-between;">
                        <span id="sttm-palette-cache-count" class="sttm-help">已缓存 0 套真实色卡</span>
                        <div class="sttm-row">
                            <button type="button" id="sttm-btn-scan-palettes" class="sttm-btn sttm-btn-sm sttm-btn-primary">一键扫描补全色卡</button>
                            <button type="button" id="sttm-btn-clear-palettes" class="sttm-btn sttm-btn-sm">清空缓存</button>
                        </div>
                    </div>
                </div>

                <div class="sttm-setting-card">
                    <div class="sttm-setting-card-title">批量迁移（导入 / 导出 ZIP）</div>
                    <div class="sttm-help">方便换设备或整理时成批搬家；导出 ZIP 时会自动附带作者、分类、收藏与备注记录，导回时原样还原。</div>
                    <div class="sttm-row">
                        <button type="button" id="sttm-btn-export-all-zip" class="sttm-btn sttm-btn-primary">导出全部美化 (ZIP)</button>
                        <button type="button" id="sttm-btn-settings-import" class="sttm-btn">批量导入 JSON / ZIP</button>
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
        </div>

        <!-- 导入方式选择 -->
        <div id="sttm-import-backdrop" class="sttm-submodal-backdrop sttm-hidden" hidden>
            <div class="sttm-submodal">
                <h3>导入美化 (JSON / ZIP)</h3>
                <div class="sttm-help">支持单选或多选 .json 美化文件，也支持直接导入打包好的 .zip 美化压缩包。</div>
                <div class="sttm-import-options">
                    <button type="button" id="sttm-btn-import-single" class="sttm-btn sttm-btn-primary sttm-import-opt-btn">导入单个美化 (.json)</button>
                    <button type="button" id="sttm-btn-import-multi" class="sttm-btn sttm-import-opt-btn">批量导入多个美化 (.json / .zip)</button>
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
                    <label>自定义截图封面（本地独立缓存，不占酒馆配置）</label>
                    <div id="sttm-edit-cover-preview" class="sttm-cover-preview-box">
                        <span>当前未设封面，卡片将展示自动配色预览</span>
                    </div>
                    <div class="sttm-row">
                        <button type="button" id="sttm-btn-upload-img" class="sttm-btn sttm-btn-sm sttm-btn-primary">上传截图封面</button>
                        <button type="button" id="sttm-btn-clear-img" class="sttm-btn sttm-btn-sm">移除封面</button>
                        <input type="file" id="sttm-file-img" class="sttm-hidden" hidden accept="image/*" />
                    </div>
                    <input type="text" id="sttm-edit-preview" class="sttm-input" placeholder="也可粘贴在线图片链接（留空则用本地截图或自动预览）" />
                </div>
                <div class="sttm-field">
                    <label>作者</label>
                    <input type="text" id="sttm-edit-author" class="sttm-input" placeholder="填写美化作者，支持直接搜索作者名" />
                </div>
                <div class="sttm-field">
                    <label>所属分类</label>
                    <input type="hidden" id="sttm-edit-category" value="" />
                    <button type="button" id="sttm-edit-category-btn" class="sttm-btn sttm-cat-pick-btn">（未分类）</button>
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
                    <label>Custom CSS 预览</label>
                    <textarea id="sttm-edit-css" class="sttm-textarea" rows="3" readonly placeholder="该主题不含 Custom CSS"></textarea>
                    <div class="sttm-row">
                        <button type="button" id="sttm-btn-copy-css" class="sttm-btn sttm-btn-sm">复制 CSS</button>
                        <button type="button" id="sttm-btn-sandbox-from-edit" class="sttm-btn sttm-btn-sm">实时样式预览</button>
                        <button type="button" id="sttm-btn-dup-theme" class="sttm-btn sttm-btn-sm">另存为副本</button>
                    </div>
                </div>
                <div class="sttm-row" style="justify-content:flex-end;">
                    <button type="button" id="sttm-edit-cancel" class="sttm-btn">取消</button>
                    <button type="button" id="sttm-edit-save" class="sttm-btn sttm-btn-primary">保存</button>
                </div>
            </div>
        </div>

        <!-- 单套美化实时小沙盒预览 -->
        <div id="sttm-sandbox-backdrop" class="sttm-submodal-backdrop sttm-hidden" hidden>
            <div class="sttm-submodal sttm-sandbox-modal">
                <h3 id="sttm-sandbox-title">实时预览</h3>
                <iframe id="sttm-sandbox-frame" class="sttm-sandbox-frame" sandbox="allow-same-origin" title="美化实时样式预览"></iframe>
                <div id="sttm-sandbox-swatches" class="sttm-row"></div>
                <div class="sttm-row" style="justify-content:flex-end;">
                    <button type="button" id="sttm-sandbox-close" class="sttm-btn">关闭</button>
                    <button type="button" id="sttm-sandbox-apply" class="sttm-btn sttm-btn-primary">直接应用这套</button>
                </div>
            </div>
        </div>

        <!-- 封面大图预览 -->
        <div id="sttm-lightbox-backdrop" class="sttm-lightbox-backdrop sttm-hidden" hidden>
            <img id="sttm-lightbox-img" class="sttm-lightbox-img" alt="封面大图预览" />
            <div id="sttm-lightbox-caption" class="sttm-lightbox-caption"></div>
        </div>

        <!-- 圆润纯白通用确认/输入弹窗（用于删除、更新与批量输入） -->
        <div id="sttm-dialog-backdrop" class="sttm-submodal-backdrop sttm-dialog-top sttm-hidden" hidden>
            <div class="sttm-submodal sttm-submodal-compact">
                <h3 id="sttm-dialog-title">提示</h3>
                <div id="sttm-dialog-msg" class="sttm-modal-msg"></div>
                <div id="sttm-dialog-input-wrap" class="sttm-field sttm-hidden" hidden>
                    <input type="text" id="sttm-dialog-input" class="sttm-input" />
                </div>
                <div class="sttm-row" style="justify-content:flex-end; margin-top:2px;">
                    <button type="button" id="sttm-dialog-cancel" class="sttm-btn">取消</button>
                    <button type="button" id="sttm-dialog-ok" class="sttm-btn sttm-btn-primary">确定</button>
                </div>
            </div>
        </div>
        <!-- 圆润纯白选项选择弹窗（替代原生下拉弹框） -->
        <div id="sttm-picker-backdrop" class="sttm-submodal-backdrop sttm-dialog-top sttm-hidden" hidden>
            <div class="sttm-submodal sttm-submodal-compact">
                <h3 id="sttm-picker-title">请选择</h3>
                <div id="sttm-picker-list" class="sttm-picker-list"></div>
                <div class="sttm-row" style="justify-content:flex-end; margin-top:2px;">
                    <button type="button" id="sttm-picker-cancel" class="sttm-btn">取消</button>
                </div>
            </div>
        </div>

        <!-- 圆润纯白轻量提示气泡 -->
        <div id="sttm-toast" class="sttm-toast sttm-hidden" hidden data-type="info">
            <span class="sttm-toast-dot"></span>
            <span class="sttm-toast-text"></span>
        </div>
    `;

    document.body.appendChild(dialogEl);

    // 初始强制隐藏所有默认不可见元素
    closeAllSubmodals();
    renderPaletteGrid();
    setHidden($('sttm-batch-bar'), true);
    setHidden($('sttm-btn-undo'), true);
    setHidden($('sttm-author-bar'), true);
    setHidden($('sttm-tag-bar'), true);
    setHidden($('sttm-btn-toggle-recent'), true);
    setHidden($('sttm-recent-bar'), true);
    setHidden($('sttm-search-clear'), true);
    setHidden($('sttm-pagination'), true);
    setHidden($('sttm-btn-top'), true);
    setHidden($('sttm-update-status'), true);
    setHidden($('sttm-palette-scan-status'), true);
    setHidden($('sttm-btn-apply-update'), true);
    setHidden($('sttm-file-import-single'), true);
    setHidden($('sttm-file-import-multi'), true);
    setHidden($('sttm-file-img'), true);
    setHidden($('sttm-toast'), true);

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

    // 分区切换 + 顶栏收起/展开
    $('sttm-tab-themes').addEventListener('click', () => switchTab('themes'));
    $('sttm-tab-settings').addEventListener('click', () => switchTab('settings'));
    $('sttm-btn-toggle-top').addEventListener('click', () => {
        setTopControlsCollapsed(!topControlsCollapsed);
    });

    // 当前使用美化栏：快速定位 / 直接编辑
    $('sttm-btn-locate-current').addEventListener('click', () => {
        const cur = getActiveThemeName();
        if (!cur) return notify('当前未检测到正在使用的美化', 'info');
        activeCategory = 'all';
        activeTag = '';
        activeAuthor = '';
        searchQuery = cur;
        $('sttm-search').value = cur;
        setHidden($('sttm-search-clear'), false);
        renderFilterBars();
        renderGrid(true);
    });
    $('sttm-btn-edit-current').addEventListener('click', () => {
        const cur = getActiveThemeName();
        if (!cur) return notify('当前未检测到正在使用的美化', 'info');
        openEditSubmodal(cur);
    });

    // 检查更新与执行更新
    $('sttm-btn-check-update').addEventListener('click', checkSelfExtensionUpdate);
    $('sttm-btn-apply-update').addEventListener('click', applySelfExtensionUpdate);

    // 回到顶部按钮 + 下滑浏览时自动收起顶栏（点击按钮再展开，继续下滑超 110px 才再次收起）
    $('sttm-body').addEventListener('scroll', (e) => {
        const el = e.currentTarget;
        const st = el.scrollTop;
        setHidden($('sttm-btn-top'), st < 360);
        if (
            !topControlsCollapsed
            && !batchMode
            && st > 140
            && (st - topControlsExpandScrollTop > 110)
            && document.activeElement !== $('sttm-search')
        ) {
            setTopControlsCollapsed(true);
        }
    }, { passive: true });
    $('sttm-pagination').addEventListener('click', async (e) => {
        if (e.target.closest('[data-page-jump]')) {
            const total = getTotalPages();
            const raw = await sttmPrompt({
                title: '跳转到指定页',
                message: `请输入要跳转的页码（1 ~ ${total}）：`,
                defaultValue: String(currentPage),
                placeholder: `1 - ${total}`,
            });
            if (raw === null) return;
            const num = parseInt(raw.trim(), 10);
            if (!Number.isFinite(num) || num < 1 || num > total) {
                return notify(`请输入 1 到 ${total} 之间的页码`, 'warning');
            }
            goToPage(num);
            return;
        }
        const btn = e.target.closest('[data-page]');
        if (!btn || btn.disabled) return;
        goToPage(Number(btn.dataset.page));
    });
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
        const toggleAuthorsBtn = e.target.closest('#sttm-btn-toggle-authors');
        if (toggleAuthorsBtn) {
            authorBarExpanded = !authorBarExpanded;
            renderFilterBars();
            return;
        }
        const catBtn = e.target.closest('[data-cat]');
        if (!catBtn) return;
        activeCategory = catBtn.dataset.cat || 'all';
        if (activeCategory === 'no_author') activeAuthor = '';
        renderFilterBars();
        renderGrid(true);
    });

    $('sttm-author-bar').addEventListener('click', (e) => {
        const authorBtn = e.target.closest('[data-author-filter]');
        if (!authorBtn) return;
        const target = authorBtn.dataset.authorFilter || '';
        activeAuthor = (target && activeAuthor === target) ? '' : target;
        if (activeAuthor && activeCategory === 'no_author') activeCategory = 'all';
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

    $('sttm-btn-toggle-recent').addEventListener('click', () => {
        const s = getSettings();
        s.ui.recentExpanded = !s.ui.recentExpanded;
        saveSettings();
        renderRecentBar();
    });

    $('sttm-recent-bar').addEventListener('click', async (e) => {
        if (e.target.closest('[data-recent-collapse]')) {
            const s = getSettings();
            s.ui.recentExpanded = false;
            saveSettings();
            renderRecentBar();
            return;
        }
        const btn = e.target.closest('[data-recent-theme]');
        if (!btn) return;
        const name = btn.dataset.recentTheme;
        if (name) await applyThemeByName(name);
    });

    $('sttm-btn-random').addEventListener('click', async () => {
        const source = currentFilteredList.length ? currentFilteredList : cachedThemes;
        if (!source.length) return notify('暂无可切换的美化主题', 'info');
        const current = getActiveThemeName();
        const pool = source.length > 1 ? source.filter(t => t.name !== current) : source;
        const picked = pool[Math.floor(Math.random() * pool.length)];
        if (picked?.name) {
            await applyThemeByName(picked.name);
        }
    });

    $('sttm-lightbox-backdrop').addEventListener('click', closeCoverLightbox);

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
    dialogEl.addEventListener('close', () => {
        document.documentElement.classList.remove('sttm-lock-refresh');
        document.body.classList.remove('sttm-lock-refresh');
    });

    $('sttm-btn-undo').addEventListener('click', async () => {
        if (previousThemeName) await applyThemeByName(previousThemeName, true);
    });

    // 导入选择：单个 / 多个 (JSON & ZIP)
    $('sttm-btn-import').addEventListener('click', openImportSubmodal);
    $('sttm-btn-settings-import').addEventListener('click', openImportSubmodal);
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
        if (batchMode) {
            setTopControlsCollapsed(true);
        } else {
            selectedThemes.clear();
        }
        renderGrid(false, false);
    });
    $('sttm-btn-refresh').addEventListener('click', async () => {
        await refreshAll(true);
        notify('主题列表已刷新', 'info');
    });

    // 功能区控件
    $('sttm-show-pill-chk').addEventListener('change', (e) => {
        const s = getSettings();
        s.ui.showFloatingPill = Boolean(e.target.checked);
        saveSettings();
        updateFloatingPill();
    });
    $('sttm-btn-reset-pill').addEventListener('click', () => {
        const s = getSettings();
        s.ui.pillPos = null;
        s.ui.showFloatingPill = true;
        saveSettings();
        syncSettingsControls();
        updateFloatingPill();
        notify('已重置悬浮窗位置', 'info');
    });
    $('sttm-bg-eyecare-btn').addEventListener('click', () => {
        const s = getSettings();
        s.ui.baseBgMode = 'eyecare';
        saveSettings();
        applyUiAppearance();
    });
    $('sttm-bg-white-btn').addEventListener('click', () => {
        const s = getSettings();
        s.ui.baseBgMode = 'white';
        saveSettings();
        applyUiAppearance();
    });
    $('sttm-dialog-backdrop').addEventListener('click', (e) => {
        if (e.target.id === 'sttm-dialog-backdrop') {
            const isPrompt = !$('sttm-dialog-input-wrap').hidden;
            resolveCustomModal(isPrompt ? null : false);
        }
    });
    $('sttm-dialog-cancel').addEventListener('click', () => {
        const isPrompt = !$('sttm-dialog-input-wrap').hidden;
        resolveCustomModal(isPrompt ? null : false);
    });
    $('sttm-dialog-ok').addEventListener('click', () => {
        const isPrompt = !$('sttm-dialog-input-wrap').hidden;
        resolveCustomModal(isPrompt ? $('sttm-dialog-input').value : true);
    });
    $('sttm-dialog-input').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            resolveCustomModal($('sttm-dialog-input').value);
        }
    });
    $('sttm-view-grid-btn').addEventListener('click', () => {
        const s = getSettings();
        s.ui.viewMode = 'grid';
        s.ui.gridCols = 2;
        saveSettings();
        applyUiAppearance();
    });
    $('sttm-view-grid3-btn').addEventListener('click', () => {
        const s = getSettings();
        s.ui.viewMode = 'grid';
        s.ui.gridCols = 3;
        saveSettings();
        applyUiAppearance();
    });
    $('sttm-view-list-btn').addEventListener('click', () => {
        const s = getSettings();
        s.ui.viewMode = 'list';
        saveSettings();
        applyUiAppearance();
    });
    $('sttm-show-covers-chk').addEventListener('change', (e) => {
        const s = getSettings();
        s.ui.showCustomCovers = Boolean(e.target.checked);
        saveSettings();
        syncSettingsControls();
        renderGrid(false);
    });
    $('sttm-parse-css-chk').addEventListener('change', (e) => {
        const s = getSettings();
        s.ui.parseCustomCssPreview = Boolean(e.target.checked);
        saveSettings();
        syncSettingsControls();
        renderGrid(false);
    });
    $('sttm-auto-capture-chk').addEventListener('change', (e) => {
        const s = getSettings();
        s.ui.autoCaptureLivePalette = Boolean(e.target.checked);
        saveSettings();
        syncSettingsControls();
        renderGrid(false);
    });
    $('sttm-sandbox-preview-chk').addEventListener('change', (e) => {
        const s = getSettings();
        s.ui.enableSandboxPreview = Boolean(e.target.checked);
        saveSettings();
        syncSettingsControls();
    });
    $('sttm-btn-scan-palettes').addEventListener('click', scanAllThemePalettes);
    $('sttm-btn-clear-palettes').addEventListener('click', async () => {
        if (!cachedPaletteMap.size) return notify('目前没有已缓存的色卡', 'info');
        if (!await sttmConfirm({ title: '清空色卡缓存', message: `确定要清空已缓存的 ${cachedPaletteMap.size} 套色卡吗？\n不会影响美化主题本身。`, confirmText: '确认清空', danger: true })) return;
        await clearAllCachedPalettes();
        setHidden($('sttm-palette-scan-status'), true);
        syncSettingsControls();
        renderGrid(false);
        notify('已清空色卡缓存', 'success');
    });
    $('sttm-sandbox-backdrop').addEventListener('click', (e) => {
        if (e.target.id === 'sttm-sandbox-backdrop') closeSandboxPreview();
    });
    $('sttm-sandbox-close').addEventListener('click', closeSandboxPreview);
    $('sttm-sandbox-apply').addEventListener('click', async () => {
        const target = sandboxThemeName;
        closeSandboxPreview();
        if (target) await applyThemeByName(target);
    });
    $('sttm-btn-sandbox-from-edit').addEventListener('click', () => {
        if (editingThemeName) openSandboxPreview(editingThemeName);
    });
    $('sttm-btn-clear-all-covers').addEventListener('click', async () => {
        if (!localCoverCache.size) return notify('目前没有本地缓存的封面图', 'info');
        if (!await sttmConfirm({ title: '清空本地封面', message: `确定要清空全部 ${localCoverCache.size} 张本地自定义封面吗？\n不会影响美化主题本身。`, confirmText: '确认清空', danger: true })) return;
        await clearAllLocalCovers();
        syncSettingsControls();
        renderGrid(false);
        notify('已清空全部本地封面缓存', 'success');
    });
    $('sttm-btn-export-all-zip').addEventListener('click', () => {
        const exported = exportThemesAsZip(cachedThemes, `st-themes-all-${cachedThemes.length}.zip`);
        if (exported > 0) notify(`已打包导出 ${exported} 个美化 (ZIP)`, 'success');
    });
    $('sttm-custom-color').addEventListener('input', (e) => {
        const s = getSettings();
        s.ui.customAccent = e.target.value;
        saveSettings();
        applyUiAppearance();
        renderPaletteGrid();
    });
    $('sttm-btn-reset-accent').addEventListener('click', () => {
        const s = getSettings();
        s.ui.customAccent = '';
        saveSettings();
        applyUiAppearance();
        renderPaletteGrid();
    });
    $('sttm-custom-btn-color').addEventListener('input', (e) => {
        const s = getSettings();
        s.ui.customBtnBg = e.target.value;
        saveSettings();
        applyUiAppearance();
    });
    $('sttm-btn-reset-btn-color').addEventListener('click', () => {
        const s = getSettings();
        s.ui.customBtnBg = '';
        saveSettings();
        applyUiAppearance();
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
        updateTopControlsVisibility();
        clearTimeout(searchTimer);
        searchTimer = setTimeout(() => renderGrid(true), 120);
    });
    $('sttm-search-clear').addEventListener('click', () => {
        searchQuery = '';
        $('sttm-search').value = '';
        setHidden($('sttm-search-clear'), true);
        updateTopControlsVisibility();
        renderGrid(true);
    });
    $('sttm-sort-btn').addEventListener('click', async () => {
        const picked = await sttmPickOption({
            title: '选择排序方式',
            options: SORT_OPTIONS,
            currentValue: sortMode,
        });
        if (picked === null || picked === sortMode) return;
        sortMode = picked;
        const hit = SORT_OPTIONS.find(o => o.value === sortMode);
        if (hit) $('sttm-sort-btn').textContent = hit.label;
        renderGrid(true);
    });
    $('sttm-edit-category-btn').addEventListener('click', async () => {
        const settings = getSettings();
        const curVal = $('sttm-edit-category').value || '';
        const opts = [
            { value: '', label: '（未分类）' },
            ...(settings.categories || []).map(c => ({ value: c, label: c })),
        ];
        const picked = await sttmPickOption({
            title: '选择所属分类',
            options: opts,
            currentValue: curVal,
        });
        if (picked === null) return;
        $('sttm-edit-category').value = picked;
        $('sttm-edit-category-btn').textContent = picked || '（未分类）';
    });
    $('sttm-picker-backdrop').addEventListener('click', (e) => {
        if (e.target.id === 'sttm-picker-backdrop') resolvePickerModal(null);
    });
    $('sttm-picker-cancel').addEventListener('click', () => resolvePickerModal(null));
    $('sttm-picker-list').addEventListener('click', (e) => {
        const btn = e.target.closest('[data-pick-val]');
        if (!btn) return;
        resolvePickerModal(btn.dataset.pickVal ?? '');
    });

    $('sttm-batch-all').addEventListener('click', () => {
        const startIdx = (currentPage - 1) * PAGE_SIZE;
        const pageItems = currentFilteredList.slice(startIdx, startIdx + PAGE_SIZE);
        const allSelected = pageItems.length > 0 && pageItems.every(t => selectedThemes.has(t.name));
        if (allSelected) pageItems.forEach(t => selectedThemes.delete(t.name));
        else pageItems.forEach(t => selectedThemes.add(t.name));
        renderGrid(false, false);
    });
    $('sttm-batch-author').addEventListener('click', async () => {
        if (!selectedThemes.size) return notify('请先勾选至少一个主题', 'warning');
        const input = await sttmPrompt({ title: '批量设置作者', message: `已选 ${selectedThemes.size} 个美化，输入作者名（留空则清空作者）：`, placeholder: '输入作者昵称' });
        if (input === null) return;
        const clean = input.trim();
        selectedThemes.forEach(name => updateThemeMeta(name, { author: clean }));
        renderFilterBars();
        renderGrid(false);
        notify(clean ? `已为 ${selectedThemes.size} 个主题设置作者：${clean}` : `已清空 ${selectedThemes.size} 个主题的作者`, 'success');
    });
    $('sttm-batch-exit').addEventListener('click', () => {
        batchMode = false;
        selectedThemes.clear();
        renderGrid(false);
    });
    $('sttm-batch-cat').addEventListener('click', async () => {
        if (!selectedThemes.size) return notify('请先勾选至少一个主题', 'warning');
        const cats = getSettings().categories;
        const target = await sttmPrompt({ title: '批量移入分类', message: `现有分类：${cats.join(' / ') || '暂无'}\n留空则为未分类：`, placeholder: '输入分类名称' });
        if (target === null) return;
        const clean = target.trim();
        if (clean && !cats.includes(clean)) cats.push(clean);
        selectedThemes.forEach(name => updateThemeMeta(name, { category: clean }));
        renderFilterBars();
        renderGrid(false);
        notify(`已将 ${selectedThemes.size} 个主题移入「${clean || '未分类'}」`, 'success');
    });
    $('sttm-batch-tag').addEventListener('click', async () => {
        if (!selectedThemes.size) return notify('请先勾选至少一个主题', 'warning');
        const input = await sttmPrompt({ title: '批量添加标签', message: '多个标签请用逗号分隔：', placeholder: '例如：阅读向, 极简' });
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
        const items = cachedThemes.filter(t => selectedThemes.has(t.name));
        const exported = exportThemesAsZip(items, `st-themes-selected-${items.length}.zip`);
        if (exported > 0) notify(`已打包导出 ${exported} 个美化 (ZIP)`, 'success');
    });
    $('sttm-batch-del').addEventListener('click', async () => {
        if (!selectedThemes.size) return notify('请先勾选至少一个主题', 'warning');
        if (!await sttmConfirm({ title: '批量删除美化', message: `确定要永久删除选中的 ${selectedThemes.size} 个美化吗？此操作不可撤销。`, confirmText: '确认删除', danger: true })) return;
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
    $('sttm-edit-save').addEventListener('click', async () => {
        if (!editingThemeName) return;
        const targetName = editingThemeName;
        const author = $('sttm-edit-author').value.trim();
        const category = $('sttm-edit-category').value;
        const tags = Array.from(new Set(
            $('sttm-edit-tags').value.split(/[,，]/).map(s => s.trim()).filter(Boolean)
        ));
        const note = $('sttm-edit-note').value.trim();
        const preview = $('sttm-edit-preview').value.trim();

        if (editingPendingCoverDataUrl === '') {
            await deleteLocalCover(targetName);
        } else if (typeof editingPendingCoverDataUrl === 'string' && editingPendingCoverDataUrl) {
            await saveLocalCover(targetName, editingPendingCoverDataUrl);
        }

        updateThemeMeta(targetName, { author, category, tags, note, preview });
        closeEditSubmodal();
        syncSettingsControls();
        renderFilterBars();
        renderGrid(false);
        notify('已保存美化信息', 'success');
    });
    $('sttm-btn-upload-img').addEventListener('click', () => $('sttm-file-img').click());
    $('sttm-btn-clear-img').addEventListener('click', () => {
        $('sttm-edit-preview').value = '';
        editingPendingCoverDataUrl = '';
        renderEditCoverPreview('');
    });
    $('sttm-edit-preview').addEventListener('input', (e) => {
        const val = e.target.value.trim();
        if (val) renderEditCoverPreview(val);
        else if (editingPendingCoverDataUrl && editingPendingCoverDataUrl !== '') renderEditCoverPreview(editingPendingCoverDataUrl);
        else if (editingThemeName && editingPendingCoverDataUrl !== '' && localCoverCache.get(editingThemeName)) renderEditCoverPreview(localCoverCache.get(editingThemeName));
        else renderEditCoverPreview('');
    });
    $('sttm-file-img').addEventListener('change', async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
            const compressed = await compressImageFile(file);
            editingPendingCoverDataUrl = compressed;
            renderEditCoverPreview(compressed);
            notify('截图封面已压缩载入，点“保存”生效', 'info');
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
        const rawNewName = await sttmPrompt({ title: '另存为副本', message: '输入新副本的主题名称：', defaultValue: `${editingThemeName} - 副本`, placeholder: '输入主题名称' });
        const newName = rawNewName?.trim();
        if (!newName) return;
        try {
            await saveThemeToServer({ ...src, name: newName });
            updateThemeMeta(newName, { ...getThemeMeta(editingThemeName), importedAt: Date.now() });
            const existingCover = localCoverCache.get(editingThemeName);
            if (existingCover) await saveLocalCover(newName, existingCover);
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
    renderRecentBar();
    renderFilterBars();
    renderGrid(resetScroll);
    updateFloatingPill();
}

async function openManager() {
    buildModalDom();
    closeAllSubmodals();
    setTopControlsCollapsed(false);
    switchTab('themes');
    updateUndoButton();
    applyUiAppearance();
    document.documentElement.classList.add('sttm-lock-refresh');
    document.body.classList.add('sttm-lock-refresh');
    if (!dialogEl.open) {
        if (typeof dialogEl.showModal === 'function') {
            dialogEl.showModal();
        } else {
            dialogEl.setAttribute('open', '');
        }
    }
    await ensureLocalStorageLoaded();
    const hasFullThemes = cachedThemes.length > 0 && cachedThemes.some(t => Object.keys(t).length > 1);
    if (hasFullThemes) {
        renderRecentBar();
        renderFilterBars();
        renderGrid(false);
        fetchInstalledThemes().then(() => {
            if (dialogEl?.open) {
                renderRecentBar();
                renderFilterBars();
                renderGrid(false);
            }
            updateFloatingPill();
        });
    } else {
        await refreshAll(true);
    }
}

function closeManager() {
    closeAllSubmodals();
    document.documentElement.classList.remove('sttm-lock-refresh');
    document.body.classList.remove('sttm-lock-refresh');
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
                <b>抹茶美化管理 (${VERSION_LABEL})</b>
                <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
            </div>
            <div class="inline-drawer-content">
                <p style="font-size:12px; opacity:0.8; margin:6px 0 8px;">
                    顶层全屏分区管理本地美化（美化 + 功能），支持多种淡色系配色、当前美化小悬浮窗、扩展内检查更新、本地截图封面与 ZIP 批量导入导出。
                </p>
                <label class="checkbox_label" style="margin:6px 0 10px; display:flex; align-items:center; gap:6px; cursor:pointer;">
                    <input type="checkbox" id="sttm-settings-auto-reload" />
                    <span>更新扩展后自动刷新酒馆页面</span>
                </label>
                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                    <button type="button" id="sttm-open-from-settings" class="menu_button">打开抹茶美化管理</button>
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
        item.innerHTML = `<i class="fa-solid fa-palette"></i><span>抹茶美化管理</span>`;
        item.addEventListener('click', openManager);
        extMenu.appendChild(item);
    }

    const themesSelect = document.getElementById('themes');
    if (themesSelect && themesSelect.parentElement && !document.getElementById('sttm-inline-open-btn')) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'sttm-inline-open-btn';
        btn.className = 'menu_button sttm-inline-trigger';
        btn.textContent = `打开抹茶美化管理 (${VERSION_LABEL})`;
        btn.addEventListener('click', openManager);
        themesSelect.parentElement.appendChild(btn);
    }
}

function initExtension() {
    installExtensionUpdateAutoReload();
    mountEntryPoints();
    buildModalDom();
    mountFloatingPill();
    applyUiAppearance();
    syncSettingsControls();

    ensureLocalStorageLoaded().then(() => {
        syncSettingsControls();
        if (dialogEl?.open) renderGrid(false);
    });

    const themesSelect = document.getElementById('themes');
    if (themesSelect) {
        themesSelect.addEventListener('change', () => setTimeout(updateFloatingPill, 120));
    }

    const ctx = getContextSafe();
    const { eventSource, event_types } = ctx;
    if (eventSource && event_types?.THEME_UPDATED) {
        eventSource.on(event_types.THEME_UPDATED, () => {
            updateFloatingPill();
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
