/* SillyTavern 自用美化管理器 (Theme Manager) v1.3.0
 * 极简设计版：去除渐变色，内置简约白黑/粉白/黑白/燕麦奶白/雾蓝白/青瓷白配色，全圆润胶囊按钮与轻盈卡片
 */

const MODULE_NAME = 'st_theme_manager';
const TOKEN_STORAGE_KEY = 'st_theme_manager_gh_token';
const VERSION_LABEL = 'v1.3';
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
        surface2: '#f6f6f8',
        inputBg: '#f3f4f6',
        text: '#18181b',
        muted: '#71717a',
        border: 'rgba(24, 24, 27, 0.09)',
        shadow: '0 20px 56px rgba(0, 0, 0, 0.16)',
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
        shadow: '0 20px 56px rgba(120, 55, 75, 0.14)',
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
        shadow: '0 24px 64px rgba(0, 0, 0, 0.58)',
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
        shadow: '0 20px 56px rgba(60, 48, 38, 0.14)',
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
        shadow: '0 20px 56px rgba(34, 58, 88, 0.14)',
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
        shadow: '0 20px 56px rgba(36, 62, 47, 0.13)',
    },
};

const DEFAULT_SETTINGS = Object.freeze({
    categories: ['日间浅色', '夜间深色', '阅读向', '特效/状态栏'],
    meta: {},
    ui: {
        themeKey: 'mono_light',
        customAccent: '',
        position: 'center',   // 'center' | 'bottom' | 'top'
        heightPct: 76,        // 65 | 76 | 84
        extraTopPx: 0,        // 0 ~ 140
        viewMode: 'grid',     // 'grid' | 'list'
    },
    github: {
        repo: '',
        branch: 'main',
        filePath: 'st-theme-backup.json',
    },
});

const SHADOW_CSS = `
:host {
    all: initial;
    font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "MiSans", "Segoe UI", "Microsoft YaHei", sans-serif;
    font-size: 14px;
    line-height: 1.45;
    -webkit-font-smoothing: antialiased;
    -webkit-text-size-adjust: 100%;
}

*, *::before, *::after {
    box-sizing: border-box;
}

.sttm-overlay {
    --sttm-accent: #18181b;
    --sttm-accent-hover: #2e2e33;
    --sttm-accent-text: #ffffff;
    --sttm-accent-soft: rgba(24, 24, 27, 0.08);
    --sttm-surface: #ffffff;
    --sttm-surface-2: #f6f6f8;
    --sttm-input-bg: #f3f4f6;
    --sttm-text: #18181b;
    --sttm-text-muted: #71717a;
    --sttm-border: rgba(24, 24, 27, 0.09);
    --sttm-shadow: 0 20px 56px rgba(0, 0, 0, 0.16);
    --sttm-extra-top: 0px;
    --sttm-modal-h: 76%;

    position: fixed;
    inset: 0;
    width: 100%;
    height: 100%;
    background: rgba(15, 17, 21, 0.42);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: calc(46px + env(safe-area-inset-top, 0px) + var(--sttm-extra-top, 0px))
             14px
             calc(20px + env(safe-area-inset-bottom, 0px))
             14px;
    overscroll-behavior: contain;
}

.sttm-overlay.sttm-hidden {
    display: none !important;
}

.sttm-overlay.sttm-pos-center { align-items: center; }
.sttm-overlay.sttm-pos-bottom { align-items: flex-end; }
.sttm-overlay.sttm-pos-top    { align-items: flex-start; }

.sttm-modal {
    width: min(1020px, 100%);
    height: var(--sttm-modal-h, 76%);
    max-height: 100%;
    background: var(--sttm-surface);
    color: var(--sttm-text);
    border: 1px solid var(--sttm-border);
    border-radius: 22px;
    box-shadow: var(--sttm-shadow);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    position: relative;
}

/* Header: 纯色极简，无渐变 */
.sttm-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 14px 16px 12px;
    border-bottom: 1px solid var(--sttm-border);
    background: var(--sttm-surface);
    flex-shrink: 0;
    flex-wrap: wrap;
}

.sttm-title-group {
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
}

.sttm-title {
    font-size: 15.5px;
    font-weight: 600;
    letter-spacing: -0.01em;
    margin: 0;
    white-space: nowrap;
}

.sttm-ver {
    font-size: 10.5px;
    padding: 2px 7px;
    border-radius: 999px;
    background: var(--sttm-accent-soft);
    color: var(--sttm-text);
    font-weight: 500;
}

.sttm-count-badge {
    font-size: 11px;
    color: var(--sttm-text-muted);
    font-weight: 500;
}

.sttm-header-actions {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
}

/* 圆润轻盈胶囊按钮 */
.sttm-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    padding: 6px 13px;
    font-size: 12px;
    font-weight: 500;
    line-height: 1.2;
    font-family: inherit;
    border-radius: 999px;
    border: 1px solid var(--sttm-border);
    background: var(--sttm-surface-2);
    color: var(--sttm-text);
    cursor: pointer;
    white-space: nowrap;
    transition: background 0.16s ease, border-color 0.16s ease, transform 0.12s ease, opacity 0.15s ease;
}

.sttm-btn:hover {
    background: var(--sttm-accent-soft);
    border-color: transparent;
}

.sttm-btn:active {
    transform: scale(0.97);
}

.sttm-btn-primary {
    background: var(--sttm-accent);
    border-color: transparent;
    color: var(--sttm-accent-text);
}

.sttm-btn-primary:hover {
    background: var(--sttm-accent-hover);
    color: var(--sttm-accent-text);
}

.sttm-btn-ghost {
    background: transparent;
    border-color: transparent;
    color: var(--sttm-text-muted);
}

.sttm-btn-ghost:hover {
    background: var(--sttm-surface-2);
    color: var(--sttm-text);
}

.sttm-btn-danger {
    background: rgba(239, 68, 68, 0.08);
    border-color: transparent;
    color: #dc2626;
}

.sttm-btn-danger:hover {
    background: rgba(239, 68, 68, 0.16);
}

.sttm-btn-sm {
    padding: 5px 11px;
    font-size: 11.5px;
}

.sttm-btn-active {
    background: var(--sttm-accent);
    border-color: transparent;
    color: var(--sttm-accent-text);
}

.sttm-close-btn {
    width: 30px;
    height: 30px;
    padding: 0;
    border-radius: 50%;
    font-size: 13px;
}

/* Toolbar */
.sttm-toolbar {
    display: flex;
    flex-direction: column;
    gap: 9px;
    padding: 10px 16px 12px;
    border-bottom: 1px solid var(--sttm-border);
    background: var(--sttm-surface);
    flex-shrink: 0;
}

.sttm-search-row {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
}

.sttm-input,
.sttm-select,
.sttm-textarea {
    font-family: inherit;
    background: var(--sttm-input-bg);
    color: var(--sttm-text);
    border: 1px solid transparent;
    border-radius: 999px;
    padding: 7px 14px;
    font-size: 12.5px;
    outline: none;
    transition: border-color 0.15s ease, background 0.15s ease;
}

.sttm-textarea {
    border-radius: 14px;
    padding: 9px 12px;
    resize: vertical;
}

.sttm-input:focus,
.sttm-select:focus,
.sttm-textarea:focus {
    border-color: var(--sttm-accent);
    background: var(--sttm-surface);
}

.sttm-search-input {
    flex: 1;
    min-width: 130px;
}

.sttm-filter-row {
    display: flex;
    align-items: center;
    gap: 6px;
    overflow-x: auto;
    padding-bottom: 1px;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
}

.sttm-filter-row::-webkit-scrollbar { display: none; }

.sttm-chip {
    font-family: inherit;
    padding: 5px 12px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 500;
    background: var(--sttm-surface-2);
    border: 1px solid transparent;
    color: var(--sttm-text-muted);
    cursor: pointer;
    white-space: nowrap;
    flex-shrink: 0;
    transition: all 0.15s ease;
}

.sttm-chip:hover {
    color: var(--sttm-text);
    background: var(--sttm-accent-soft);
}

.sttm-chip.active {
    background: var(--sttm-accent);
    color: var(--sttm-accent-text);
}

.sttm-chip-sub {
    font-size: 11px;
    padding: 3px 10px;
}

/* Batch Bar */
.sttm-batch-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    flex-wrap: wrap;
    padding: 8px 16px;
    background: var(--sttm-accent-soft);
    border-bottom: 1px solid var(--sttm-border);
    font-size: 12px;
    font-weight: 500;
    flex-shrink: 0;
}

.sttm-batch-bar.sttm-hidden { display: none !important; }

/* Body */
.sttm-body {
    flex: 1;
    overflow-y: auto;
    padding: 14px 16px 18px;
    background: var(--sttm-surface);
    -webkit-overflow-scrolling: touch;
}

.sttm-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(215px, 1fr));
    gap: 12px;
}

.sttm-grid.sttm-list-view {
    grid-template-columns: 1fr;
    gap: 9px;
}

.sttm-empty {
    text-align: center;
    padding: 44px 16px;
    color: var(--sttm-text-muted);
    font-size: 13px;
}

/* Card: 轻盈圆润卡片 */
.sttm-card {
    display: flex;
    flex-direction: column;
    border-radius: 18px;
    border: 1px solid var(--sttm-border);
    background: var(--sttm-surface-2);
    overflow: hidden;
    position: relative;
    transition: border-color 0.16s ease, box-shadow 0.16s ease, transform 0.14s ease;
}

.sttm-card.sttm-active {
    border-color: var(--sttm-accent);
    box-shadow: 0 0 0 1px var(--sttm-accent);
}

.sttm-card.sttm-selected {
    border-color: var(--sttm-accent);
    background: var(--sttm-accent-soft);
}

.sttm-preview {
    position: relative;
    height: 100px;
    margin: 7px 7px 0;
    border-radius: 13px;
    background: #18181b;
    overflow: hidden;
    cursor: pointer;
}

.sttm-preview-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}

.sttm-auto-preview {
    width: 100%;
    height: 100%;
    padding: 8px 10px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}

.sttm-mock-bubbles {
    display: flex;
    flex-direction: column;
    gap: 5px;
}

.sttm-mock-msg {
    border-radius: 9px;
    padding: 4px 8px;
    font-size: 10.5px;
    line-height: 1.3;
    border: 1px solid rgba(255, 255, 255, 0.08);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.sttm-swatches {
    display: flex;
    align-items: center;
    gap: 5px;
}

.sttm-swatch {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    border: 1px solid rgba(255, 255, 255, 0.4);
    display: inline-block;
}

.sttm-badge-active {
    position: absolute;
    top: 6px;
    left: 6px;
    padding: 2px 8px;
    border-radius: 999px;
    font-size: 10px;
    font-weight: 600;
    background: var(--sttm-accent);
    color: var(--sttm-accent-text);
}

.sttm-batch-check {
    position: absolute;
    top: 6px;
    left: 6px;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    border: 1.5px solid #fff;
    background: rgba(0, 0, 0, 0.42);
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 11px;
    font-weight: 600;
}

.sttm-batch-check.checked {
    background: var(--sttm-accent);
    border-color: var(--sttm-accent);
    color: var(--sttm-accent-text);
}

.sttm-fav-btn {
    position: absolute;
    top: 5px;
    right: 5px;
    width: 26px;
    height: 26px;
    border-radius: 50%;
    border: none;
    background: rgba(0, 0, 0, 0.36);
    backdrop-filter: blur(4px);
    color: rgba(255, 255, 255, 0.85);
    font-size: 13px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
}

.sttm-fav-btn.is-fav { color: #fbbf24; }

.sttm-card-content {
    padding: 9px 10px 10px;
    display: flex;
    flex-direction: column;
    gap: 5px;
    flex: 1;
}

.sttm-card-name-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
}

.sttm-card-name {
    font-size: 13px;
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.sttm-cat-badge {
    font-size: 10px;
    padding: 2px 7px;
    border-radius: 999px;
    background: var(--sttm-accent-soft);
    color: var(--sttm-text);
    white-space: nowrap;
    flex-shrink: 0;
}

.sttm-card-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
}

.sttm-tag-pill {
    font-size: 10px;
    padding: 1px 7px;
    border-radius: 999px;
    background: var(--sttm-surface);
    color: var(--sttm-text-muted);
}

.sttm-card-note {
    font-size: 11px;
    color: var(--sttm-text-muted);
    line-height: 1.4;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    min-height: 15px;
}

.sttm-card-actions {
    display: flex;
    flex-direction: column;
    gap: 5px;
    margin-top: auto;
    padding-top: 7px;
}

.sttm-card-actions-row {
    display: flex;
    align-items: center;
    gap: 5px;
    width: 100%;
}

.sttm-card-actions-row .sttm-btn {
    flex: 1;
    padding: 5px 6px;
    min-width: 0;
    background: var(--sttm-surface);
}

.sttm-card-actions-row .sttm-btn.sttm-btn-primary {
    background: var(--sttm-accent);
}

.sttm-card-actions-row .sttm-btn.sttm-btn-danger {
    background: rgba(239, 68, 68, 0.08);
}

/* List View */
.sttm-list-view .sttm-card {
    flex-direction: row;
    align-items: center;
    padding: 8px 11px;
    gap: 10px;
    border-radius: 16px;
}

.sttm-list-view .sttm-preview {
    width: 56px;
    height: 46px;
    margin: 0;
    border-radius: 10px;
    flex-shrink: 0;
}

.sttm-list-view .sttm-mock-bubbles,
.sttm-list-view .sttm-badge-active {
    display: none;
}

.sttm-list-view .sttm-auto-preview {
    padding: 5px;
    justify-content: center;
    align-items: center;
}

.sttm-list-view .sttm-card-content {
    padding: 0;
    min-width: 0;
    gap: 2px;
}

.sttm-list-view .sttm-card-note { -webkit-line-clamp: 1; }

.sttm-list-view .sttm-card-actions {
    flex-direction: row;
    margin-top: 0;
    padding-top: 0;
    flex-shrink: 0;
}

.sttm-list-view .sttm-card-actions-row {
    width: auto;
}

.sttm-list-view .sttm-card-actions-row .sttm-btn {
    flex: none;
    padding: 5px 10px;
}

/* Sub-modals */
.sttm-submodal-backdrop {
    position: absolute;
    inset: 0;
    background: rgba(15, 17, 21, 0.45);
    backdrop-filter: blur(4px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 14px;
    z-index: 30;
}

.sttm-submodal-backdrop.sttm-hidden { display: none !important; }

.sttm-submodal {
    width: min(460px, 100%);
    max-height: 90%;
    overflow-y: auto;
    background: var(--sttm-surface);
    color: var(--sttm-text);
    border: 1px solid var(--sttm-border);
    border-radius: 20px;
    padding: 18px;
    box-shadow: var(--sttm-shadow);
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.sttm-submodal h3 {
    margin: 0;
    font-size: 15px;
    font-weight: 600;
}

.sttm-field {
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.sttm-field label {
    font-size: 12px;
    color: var(--sttm-text-muted);
    font-weight: 500;
}

.sttm-row {
    display: flex;
    align-items: center;
    gap: 7px;
    flex-wrap: wrap;
}

.sttm-help {
    font-size: 11.5px;
    color: var(--sttm-text-muted);
    line-height: 1.45;
}

.sttm-sync-status {
    font-size: 12px;
    padding: 9px 12px;
    border-radius: 12px;
    background: var(--sttm-surface-2);
    min-height: 18px;
    word-break: break-word;
}

.sttm-palette-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
}

.sttm-palette-item {
    font-family: inherit;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 9px 12px;
    border-radius: 999px;
    border: 1px solid var(--sttm-border);
    background: var(--sttm-surface-2);
    color: var(--sttm-text);
    font-size: 12.5px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.15s ease;
}

.sttm-palette-item.active {
    border-color: var(--sttm-accent);
    background: var(--sttm-accent-soft);
}

.sttm-palette-dot {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    flex-shrink: 0;
    border: 1.5px solid rgba(128, 128, 128, 0.28);
}

.sttm-cat-list {
    display: flex;
    flex-direction: column;
    gap: 7px;
    max-height: 210px;
    overflow-y: auto;
}

.sttm-cat-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 7px 12px;
    border-radius: 999px;
    background: var(--sttm-surface-2);
    font-size: 12.5px;
}

input[type="range"] {
    accent-color: var(--sttm-accent);
}

@media (max-width: 640px) {
    .sttm-overlay {
        padding: calc(54px + env(safe-area-inset-top, 0px) + var(--sttm-extra-top, 0px))
                 10px
                 calc(18px + env(safe-area-inset-bottom, 0px))
                 10px;
    }
    .sttm-modal {
        border-radius: 24px;
    }
    .sttm-header {
        padding: 12px 14px 10px;
    }
    .sttm-toolbar {
        padding: 9px 14px 10px;
    }
    .sttm-body {
        padding: 12px 12px 16px;
    }
    .sttm-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
    }
    .sttm-preview {
        height: 86px;
    }
}
`;

let shadowRoot = null;
let hostEl = null;
let cachedThemes = [];
let activeCategory = 'all';
let activeTag = '';
let searchQuery = '';
let sortMode = 'fav_first';
let editingThemeName = null;
let previousThemeName = '';
let batchMode = false;
const selectedThemes = new Set();

function $(id) {
    return shadowRoot ? shadowRoot.getElementById(id) : null;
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
    if (!s.github || typeof s.github !== 'object') {
        s.github = structuredClone(DEFAULT_SETTINGS.github);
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

function utf8ToBase64(str) {
    const bytes = new TextEncoder().encode(str);
    let binary = '';
    const chunkSize = 0x8000;
    for (let i = 0; i < bytes.length; i += chunkSize) {
        binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
    }
    return btoa(binary);
}

function base64ToUtf8(b64) {
    const clean = b64.replace(/\s/g, '');
    const binary = atob(clean);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
}

/* ---------- 视口定位与极简主题色 ---------- */

function syncHostViewport() {
    if (!hostEl) return;
    const vv = window.visualViewport;
    if (vv) {
        hostEl.style.setProperty('top', `${Math.max(0, Math.round(vv.offsetTop))}px`, 'important');
        hostEl.style.setProperty('left', `${Math.max(0, Math.round(vv.offsetLeft))}px`, 'important');
        hostEl.style.setProperty('width', `${Math.round(vv.width)}px`, 'important');
        hostEl.style.setProperty('height', `${Math.round(vv.height)}px`, 'important');
    } else {
        hostEl.style.setProperty('top', '0px', 'important');
        hostEl.style.setProperty('left', '0px', 'important');
        hostEl.style.setProperty('width', '100vw', 'important');
        hostEl.style.setProperty('height', `${window.innerHeight}px`, 'important');
    }
}

function applyUiAppearance() {
    const overlay = $('sttm-overlay');
    if (!overlay) return;
    const { ui } = getSettings();

    const p = THEME_PRESETS[ui.themeKey] || THEME_PRESETS.mono_light;
    const accent = ui.customAccent || p.accent;
    const hover = ui.customAccent || p.hover;
    const accentText = ui.customAccent ? getContrastText(ui.customAccent) : p.accentText;
    const soft = ui.customAccent ? hexToRgba(ui.customAccent, 0.14) : p.soft;

    overlay.style.setProperty('--sttm-accent', accent);
    overlay.style.setProperty('--sttm-accent-hover', hover);
    overlay.style.setProperty('--sttm-accent-text', accentText);
    overlay.style.setProperty('--sttm-accent-soft', soft);
    overlay.style.setProperty('--sttm-surface', p.surface);
    overlay.style.setProperty('--sttm-surface-2', p.surface2);
    overlay.style.setProperty('--sttm-input-bg', p.inputBg);
    overlay.style.setProperty('--sttm-text', p.text);
    overlay.style.setProperty('--sttm-text-muted', p.muted);
    overlay.style.setProperty('--sttm-border', p.border);
    overlay.style.setProperty('--sttm-shadow', p.shadow);

    overlay.classList.remove('sttm-pos-center', 'sttm-pos-bottom', 'sttm-pos-top');
    overlay.classList.add(`sttm-pos-${ui.position || 'center'}`);
    overlay.style.setProperty('--sttm-modal-h', `${ui.heightPct || 76}%`);
    overlay.style.setProperty('--sttm-extra-top', `${Number(ui.extraTopPx) || 0}px`);

    const grid = $('sttm-grid');
    if (grid) grid.classList.toggle('sttm-list-view', ui.viewMode === 'list');
    const viewBtn = $('sttm-btn-view');
    if (viewBtn) viewBtn.textContent = ui.viewMode === 'list' ? '卡片' : '列表';

    syncHostViewport();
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
    btn.style.display = previousThemeName ? 'inline-flex' : 'none';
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
    const catChips = [
        { key: 'all', label: `全部 (${cachedThemes.length})` },
        { key: 'fav', label: '★ 收藏' },
        ...cats.map(c => {
            const count = cachedThemes.filter(t => getThemeMeta(t.name).category === c).length;
            return { key: `cat:${c}`, label: `${c} (${count})` };
        }),
        { key: 'uncategorized', label: '未分类' },
    ];

    catBar.innerHTML = catChips.map(c => `
        <button type="button" class="sttm-chip ${activeCategory === c.key ? 'active' : ''}" data-cat="${escapeHtml(c.key)}">
            ${escapeHtml(c.label)}
        </button>
    `).join('') + `<button type="button" class="sttm-chip" id="sttm-btn-manage-cats">＋ 分类</button>`;

    catBar.querySelectorAll('[data-cat]').forEach(btn => {
        btn.addEventListener('click', () => {
            activeCategory = btn.dataset.cat || 'all';
            renderFilterBars();
            renderGrid();
        });
    });
    catBar.querySelector('#sttm-btn-manage-cats')?.addEventListener('click', openCategorySubmodal);

    const allTags = getAllTags();
    if (allTags.length === 0) {
        tagBar.style.display = 'none';
        tagBar.innerHTML = '';
    } else {
        tagBar.style.display = 'flex';
        tagBar.innerHTML = `
            <button type="button" class="sttm-chip sttm-chip-sub ${activeTag === '' ? 'active' : ''}" data-tag="">全部标签</button>
            ${allTags.map(tag => `
                <button type="button" class="sttm-chip sttm-chip-sub ${activeTag === tag ? 'active' : ''}" data-tag="${escapeHtml(tag)}">
                    #${escapeHtml(tag)}
                </button>
            `).join('')}
        `;
        tagBar.querySelectorAll('[data-tag]').forEach(btn => {
            btn.addEventListener('click', () => {
                activeTag = btn.dataset.tag || '';
                renderFilterBars();
                renderGrid();
            });
        });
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
    if (bar) bar.classList.toggle('sttm-hidden', !batchMode);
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
                <div class="sttm-preview" title="${batchMode ? '点击勾选' : '点击应用'}">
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

    grid.querySelectorAll('.sttm-card').forEach(card => {
        const themeName = card.dataset.theme;
        const themeObj = cachedThemes.find(t => t.name === themeName);

        const toggleSelect = () => {
            if (selectedThemes.has(themeName)) selectedThemes.delete(themeName);
            else selectedThemes.add(themeName);
            renderGrid();
        };

        card.querySelector('.sttm-preview')?.addEventListener('click', (e) => {
            if (e.target.closest('[data-action="fav"]')) return;
            if (batchMode) toggleSelect();
            else applyThemeByName(themeName);
        });

        card.querySelector('[data-action="fav"]')?.addEventListener('click', (e) => {
            e.stopPropagation();
            const meta = getThemeMeta(themeName);
            updateThemeMeta(themeName, { favorite: !meta.favorite });
            renderGrid();
        });

        card.querySelector('[data-action="apply"]')?.addEventListener('click', () => {
            if (batchMode) toggleSelect();
            else applyThemeByName(themeName);
        });

        card.querySelector('[data-action="edit"]')?.addEventListener('click', () => openEditSubmodal(themeName));

        card.querySelector('[data-action="export"]')?.addEventListener('click', () => {
            if (!themeObj || Object.keys(themeObj).length <= 1) {
                notify('未读取到该主题的完整 JSON 数据', 'warning');
                return;
            }
            downloadJson(`${themeName}.json`, themeObj);
        });

        card.querySelector('[data-action="delete"]')?.addEventListener('click', async () => {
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
        });
    });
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

/* ---------- 分类管理 ---------- */

function openCategorySubmodal() {
    renderCategoryManageList();
    $('sttm-cat-backdrop').classList.remove('sttm-hidden');
}

function closeCategorySubmodal() {
    $('sttm-cat-backdrop')?.classList.add('sttm-hidden');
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

    listEl.querySelectorAll('.sttm-cat-item').forEach(item => {
        const catName = item.dataset.catName;
        item.querySelector('[data-cat-act="rename"]')?.addEventListener('click', () => {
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
        });

        item.querySelector('[data-cat-act="del"]')?.addEventListener('click', () => {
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
        });
    });
}

/* ---------- 编辑单个主题 ---------- */

function openEditSubmodal(themeName) {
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

    $('sttm-edit-backdrop').classList.remove('sttm-hidden');
}

function closeEditSubmodal() {
    editingThemeName = null;
    $('sttm-edit-backdrop')?.classList.add('sttm-hidden');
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

/* ---------- 插件主题色 & 位置微调 ---------- */

function openAppearanceSubmodal() {
    const { ui } = getSettings();
    const paletteGrid = $('sttm-palette-grid');
    paletteGrid.innerHTML = Object.entries(THEME_PRESETS).map(([key, p]) => `
        <button type="button" class="sttm-palette-item ${ui.themeKey === key && !ui.customAccent ? 'active' : ''}" data-theme-key="${key}">
            <span class="sttm-palette-dot" style="background:${p.dot};"></span>
            <span>${p.label}</span>
        </button>
    `).join('');

    paletteGrid.querySelectorAll('.sttm-palette-item').forEach(btn => {
        btn.addEventListener('click', () => {
            const s = getSettings();
            s.ui.themeKey = btn.dataset.themeKey;
            s.ui.customAccent = '';
            saveSettings();
            applyUiAppearance();
            openAppearanceSubmodal();
        });
    });

    const activePreset = THEME_PRESETS[ui.themeKey] || THEME_PRESETS.mono_light;
    $('sttm-custom-color').value = ui.customAccent || activePreset.accent;
    $('sttm-pos-select').value = ui.position || 'center';
    $('sttm-height-select').value = String(ui.heightPct || 76);
    $('sttm-offset-range').value = String(ui.extraTopPx || 0);
    $('sttm-offset-val').textContent = `${ui.extraTopPx || 0}px`;

    $('sttm-appear-backdrop').classList.remove('sttm-hidden');
}

function closeAppearanceSubmodal() {
    $('sttm-appear-backdrop')?.classList.add('sttm-hidden');
}

/* ---------- 批量导入 & GitHub 备份恢复 ---------- */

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

function openSyncSubmodal() {
    const settings = getSettings();
    $('sttm-gh-repo').value = settings.github.repo || '';
    $('sttm-gh-branch').value = settings.github.branch || 'main';
    $('sttm-gh-path').value = settings.github.filePath || 'st-theme-backup.json';
    $('sttm-gh-token').value = localStorage.getItem(TOKEN_STORAGE_KEY) || '';
    setSyncStatus('配置好 GitHub 私有仓库与 Token 后，即可一键备份全部美化、分类、标签与外观配置。');
    $('sttm-sync-backdrop').classList.remove('sttm-hidden');
}

function closeSyncSubmodal() {
    $('sttm-sync-backdrop')?.classList.add('sttm-hidden');
}

function setSyncStatus(msg) {
    const el = $('sttm-sync-status');
    if (el) el.textContent = msg;
}

function readAndSaveGitHubConfig() {
    const repo = $('sttm-gh-repo').value.trim().replace(/^https?:\/\/github\.com\//i, '').replace(/\.git$/i, '');
    const branch = $('sttm-gh-branch').value.trim() || 'main';
    const filePath = $('sttm-gh-path').value.trim().replace(/^\/+/, '') || 'st-theme-backup.json';
    const token = $('sttm-gh-token').value.trim();

    const settings = getSettings();
    settings.github = { repo, branch, filePath };
    saveSettings();

    if (token) localStorage.setItem(TOKEN_STORAGE_KEY, token);
    else localStorage.removeItem(TOKEN_STORAGE_KEY);
    return { repo, branch, filePath, token };
}

function buildBackupPayload() {
    const settings = getSettings();
    const validThemes = cachedThemes.filter(t => t && t.name && Object.keys(t).length > 1);
    return {
        version: 2,
        exportedAt: new Date().toISOString(),
        themeCount: validThemes.length,
        categories: settings.categories,
        ui: settings.ui,
        meta: settings.meta,
        themes: validThemes,
    };
}

async function applyBackupPayload(payload, overwriteExisting = false) {
    if (!payload || typeof payload !== 'object') throw new Error('备份文件格式无效');
    const settings = getSettings();

    if (Array.isArray(payload.categories)) {
        settings.categories = Array.from(new Set([...settings.categories, ...payload.categories]));
    }
    if (payload.ui && typeof payload.ui === 'object') {
        settings.ui = { ...settings.ui, ...payload.ui };
        if (!THEME_PRESETS[settings.ui.themeKey]) settings.ui.themeKey = 'mono_light';
    }
    if (payload.meta && typeof payload.meta === 'object') {
        settings.meta = { ...settings.meta, ...payload.meta };
    }
    saveSettings();
    applyUiAppearance();

    const existingNames = new Set(cachedThemes.map(t => t.name));
    let imported = 0;
    let skipped = 0;

    if (Array.isArray(payload.themes)) {
        for (const t of payload.themes) {
            if (!t || !t.name) continue;
            if (!overwriteExisting && existingNames.has(t.name)) {
                skipped++;
                continue;
            }
            await saveThemeToServer(t);
            imported++;
        }
    }

    await refreshAll();
    return { imported, skipped };
}

async function backupToGitHub() {
    const { repo, branch, filePath, token } = readAndSaveGitHubConfig();
    if (!repo || !repo.includes('/')) return setSyncStatus('请填写正确的仓库名，格式为：用户名/仓库名');
    if (!token) return setSyncStatus('请先填写 GitHub Personal Access Token（需 Contents 读写权限）。');

    setSyncStatus('正在打包主题并连接 GitHub...');
    try {
        await fetchInstalledThemes();
        const payload = buildBackupPayload();
        const apiUrl = `https://api.github.com/repos/${repo}/contents/${filePath}`;
        const commonHeaders = {
            Accept: 'application/vnd.github+json',
            Authorization: `Bearer ${token}`,
            'X-GitHub-Api-Version': '2022-11-28',
        };

        let sha;
        const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}`, { headers: commonHeaders });
        if (getRes.ok) sha = (await getRes.json()).sha;
        else if (getRes.status !== 404) throw new Error(`检查远端文件失败 (${getRes.status})`);

        const nowLabel = new Date().toLocaleString('zh-CN', { hour12: false });
        const putRes = await fetch(apiUrl, {
            method: 'PUT',
            headers: { ...commonHeaders, 'Content-Type': 'application/json' },
            body: JSON.stringify({
                message: `Backup SillyTavern themes (${nowLabel})`,
                content: utf8ToBase64(JSON.stringify(payload, null, 2)),
                branch,
                ...(sha ? { sha } : {}),
            }),
        });
        if (!putRes.ok) throw new Error(`上传失败 (${putRes.status}): ${await putRes.text()}`);

        setSyncStatus(`备份成功：已上传 ${payload.themeCount} 个美化主题及分类/备注到 ${repo}/${filePath}`);
        notify('已成功备份到 GitHub', 'success');
    } catch (err) {
        setSyncStatus(`失败：${err.message}`);
        notify('GitHub 备份失败', 'error');
    }
}

async function restoreFromGitHub() {
    const { repo, branch, filePath, token } = readAndSaveGitHubConfig();
    if (!repo || !repo.includes('/')) return setSyncStatus('请填写正确的仓库名，格式为：用户名/仓库名');

    const overwrite = $('sttm-gh-overwrite')?.checked || false;
    setSyncStatus('正在从 GitHub 拉取备份文件...');
    try {
        const apiUrl = `https://api.github.com/repos/${repo}/contents/${filePath}?ref=${encodeURIComponent(branch)}`;
        const headers = {
            Accept: 'application/vnd.github+json',
            'X-GitHub-Api-Version': '2022-11-28',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
        };
        const res = await fetch(apiUrl, { headers });
        if (!res.ok) throw new Error(`拉取失败 (${res.status}): ${await res.text()}`);

        const data = await res.json();
        let rawText = '';
        if (data.content) {
            rawText = base64ToUtf8(data.content);
        } else if (data.sha) {
            const blobRes = await fetch(`https://api.github.com/repos/${repo}/git/blobs/${data.sha}`, { headers });
            if (!blobRes.ok) throw new Error(`读取大文件失败 (${blobRes.status})`);
            rawText = base64ToUtf8((await blobRes.json()).content || '');
        } else {
            throw new Error('远端文件内容为空');
        }

        const { imported, skipped } = await applyBackupPayload(JSON.parse(rawText), overwrite);
        setSyncStatus(`恢复完成：导入 ${imported} 个主题，跳过已存在 ${skipped} 个。`);
        notify(`已从 GitHub 恢复 ${imported} 个主题`, 'success');
    } catch (err) {
        setSyncStatus(`失败：${err.message}`);
        notify('GitHub 恢复失败', 'error');
    }
}

/* ---------- Shadow DOM 挂载与事件绑定 ---------- */

function buildModalDom() {
    if (hostEl && shadowRoot) return;

    document.getElementById('sttm-overlay')?.remove();
    document.getElementById('sttm-host')?.remove();

    hostEl = document.createElement('div');
    hostEl.id = 'sttm-host';
    hostEl.style.cssText = 'all: initial !important; position: fixed !important; top: 0 !important; left: 0 !important; width: 100vw !important; height: 100dvh !important; z-index: 2147483640 !important; pointer-events: none !important; display: none !important;';
    document.documentElement.appendChild(hostEl);

    shadowRoot = hostEl.attachShadow({ mode: 'open' });
    shadowRoot.innerHTML = `
        <style>${SHADOW_CSS}</style>
        <div id="sttm-overlay" class="sttm-overlay sttm-hidden">
            <div class="sttm-modal" role="dialog" aria-modal="true" aria-label="酒馆美化管理器">
                <div class="sttm-header">
                    <div class="sttm-title-group">
                        <h2 class="sttm-title">美化管理</h2>
                        <span class="sttm-ver">${VERSION_LABEL}</span>
                        <span id="sttm-count-badge" class="sttm-count-badge">0</span>
                    </div>
                    <div class="sttm-header-actions">
                        <button type="button" id="sttm-btn-undo" class="sttm-btn sttm-btn-sm" style="display:none;">撤回</button>
                        <button type="button" id="sttm-btn-import" class="sttm-btn sttm-btn-sm">导入</button>
                        <input type="file" id="sttm-file-import" accept=".json,application/json" multiple style="display:none;" />
                        <button type="button" id="sttm-btn-batch" class="sttm-btn sttm-btn-sm">批量</button>
                        <button type="button" id="sttm-btn-view" class="sttm-btn sttm-btn-sm">列表</button>
                        <button type="button" id="sttm-btn-appear" class="sttm-btn sttm-btn-sm">配色与位置</button>
                        <button type="button" id="sttm-btn-sync" class="sttm-btn sttm-btn-sm">备份</button>
                        <button type="button" id="sttm-btn-close" class="sttm-btn sttm-close-btn" title="关闭">✕</button>
                    </div>
                </div>

                <div class="sttm-toolbar">
                    <div class="sttm-search-row">
                        <input type="text" id="sttm-search" class="sttm-input sttm-search-input" placeholder="搜索主题名、分类、标签或备注..." />
                        <select id="sttm-sort" class="sttm-select" title="排序">
                            <option value="fav_first">收藏优先</option>
                            <option value="name_asc">名称 A → Z</option>
                            <option value="name_desc">名称 Z → A</option>
                        </select>
                        <button type="button" id="sttm-btn-refresh" class="sttm-btn sttm-btn-sm" title="刷新">刷新</button>
                    </div>
                    <div id="sttm-cat-bar" class="sttm-filter-row"></div>
                    <div id="sttm-tag-bar" class="sttm-filter-row"></div>
                </div>

                <div id="sttm-batch-bar" class="sttm-batch-bar sttm-hidden">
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
                <div id="sttm-cat-backdrop" class="sttm-submodal-backdrop sttm-hidden">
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
                <div id="sttm-edit-backdrop" class="sttm-submodal-backdrop sttm-hidden">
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
                                <input type="file" id="sttm-file-img" accept="image/*" style="display:none;" />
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

                <!-- 配色与位置 -->
                <div id="sttm-appear-backdrop" class="sttm-submodal-backdrop sttm-hidden">
                    <div class="sttm-submodal">
                        <h3>配色与位置</h3>
                        <div class="sttm-field">
                            <label>简约主题色</label>
                            <div id="sttm-palette-grid" class="sttm-palette-grid"></div>
                        </div>
                        <div class="sttm-field">
                            <label>自定义强调色（可选）</label>
                            <div class="sttm-row">
                                <input type="color" id="sttm-custom-color" style="width:36px; height:36px; border:none; border-radius:50%; background:none; cursor:pointer;" />
                                <span class="sttm-help">点色块微调按钮主色</span>
                            </div>
                        </div>
                        <div class="sttm-row">
                            <div class="sttm-field" style="flex:1;">
                                <label>弹窗停靠位置</label>
                                <select id="sttm-pos-select" class="sttm-select">
                                    <option value="center">屏幕正中</option>
                                    <option value="bottom">偏下（单手友好）</option>
                                    <option value="top">顶栏下方</option>
                                </select>
                            </div>
                            <div class="sttm-field" style="flex:1;">
                                <label>弹窗高度</label>
                                <select id="sttm-height-select" class="sttm-select">
                                    <option value="65">紧凑 (65%)</option>
                                    <option value="76">适中 (76%)</option>
                                    <option value="84">大屏 (84%)</option>
                                </select>
                            </div>
                        </div>
                        <div class="sttm-field">
                            <label>顶部额外下移微调：<strong id="sttm-offset-val">0px</strong></label>
                            <input type="range" id="sttm-offset-range" min="0" max="140" step="4" value="0" />
                        </div>
                        <div class="sttm-row" style="justify-content:flex-end;">
                            <button type="button" id="sttm-appear-close" class="sttm-btn sttm-btn-primary">完成</button>
                        </div>
                    </div>
                </div>

                <!-- GitHub 备份同步 -->
                <div id="sttm-sync-backdrop" class="sttm-submodal-backdrop sttm-hidden">
                    <div class="sttm-submodal">
                        <h3>GitHub 备份与同步</h3>
                        <div class="sttm-help">
                            将美化 JSON、分类、标签、收藏、备注与配色备份到你的 GitHub 私有仓库；Token 仅存本地浏览器。
                        </div>
                        <div class="sttm-field">
                            <label>备份仓库（用户名/仓库名）</label>
                            <input type="text" id="sttm-gh-repo" class="sttm-input" placeholder="例如：yourname/my-st-themes-backup" />
                        </div>
                        <div class="sttm-row">
                            <div class="sttm-field" style="flex:1;">
                                <label>分支名</label>
                                <input type="text" id="sttm-gh-branch" class="sttm-input" placeholder="main" />
                            </div>
                            <div class="sttm-field" style="flex:1;">
                                <label>备份文件名</label>
                                <input type="text" id="sttm-gh-path" class="sttm-input" placeholder="st-theme-backup.json" />
                            </div>
                        </div>
                        <div class="sttm-field">
                            <label>GitHub Token（Contents 读写权限）</label>
                            <input type="password" id="sttm-gh-token" class="sttm-input" placeholder="github_pat_..." />
                        </div>
                        <label class="sttm-row" style="font-size:12px; cursor:pointer;">
                            <input type="checkbox" id="sttm-gh-overwrite" />
                            <span>恢复时覆盖本地同名主题</span>
                        </label>
                        <div class="sttm-row">
                            <button type="button" id="sttm-btn-gh-backup" class="sttm-btn sttm-btn-primary" style="flex:1;">备份到 GitHub</button>
                            <button type="button" id="sttm-btn-gh-restore" class="sttm-btn" style="flex:1;">从 GitHub 恢复</button>
                        </div>
                        <div class="sttm-row">
                            <button type="button" id="sttm-btn-local-backup" class="sttm-btn sttm-btn-sm" style="flex:1;">本地导出备份</button>
                            <button type="button" id="sttm-btn-local-restore" class="sttm-btn sttm-btn-sm" style="flex:1;">本地恢复备份</button>
                            <input type="file" id="sttm-file-local-restore" accept=".json,application/json" style="display:none;" />
                        </div>
                        <div id="sttm-sync-status" class="sttm-sync-status"></div>
                        <div class="sttm-row" style="justify-content:flex-end;">
                            <button type="button" id="sttm-sync-close" class="sttm-btn">关闭</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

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

    const overlay = $('sttm-overlay');
    $('sttm-btn-close').addEventListener('click', closeManager);
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeManager();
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
    $('sttm-btn-sync').addEventListener('click', openSyncSubmodal);
    $('sttm-btn-refresh').addEventListener('click', async () => {
        await refreshAll();
        notify('主题列表已刷新', 'info');
    });

    $('sttm-search').addEventListener('input', (e) => {
        searchQuery = e.target.value || '';
        renderGrid();
    });
    $('sttm-sort').addEventListener('change', (e) => {
        sortMode = e.target.value;
        renderGrid();
    });

    $('sttm-batch-all').addEventListener('click', () => {
        const list = getFilteredThemes();
        const allSelected = list.every(t => selectedThemes.has(t.name));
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

    $('sttm-appear-close').addEventListener('click', closeAppearanceSubmodal);
    $('sttm-custom-color').addEventListener('input', (e) => {
        const s = getSettings();
        s.ui.customAccent = e.target.value;
        saveSettings();
        applyUiAppearance();
    });
    $('sttm-pos-select').addEventListener('change', (e) => {
        const s = getSettings();
        s.ui.position = e.target.value;
        saveSettings();
        applyUiAppearance();
    });
    $('sttm-height-select').addEventListener('change', (e) => {
        const s = getSettings();
        s.ui.heightPct = Number(e.target.value) || 76;
        saveSettings();
        applyUiAppearance();
    });
    $('sttm-offset-range').addEventListener('input', (e) => {
        const val = Number(e.target.value) || 0;
        $('sttm-offset-val').textContent = `${val}px`;
        const s = getSettings();
        s.ui.extraTopPx = val;
        saveSettings();
        applyUiAppearance();
    });

    $('sttm-sync-close').addEventListener('click', closeSyncSubmodal);
    $('sttm-btn-gh-backup').addEventListener('click', backupToGitHub);
    $('sttm-btn-gh-restore').addEventListener('click', restoreFromGitHub);
    $('sttm-btn-local-backup').addEventListener('click', async () => {
        await fetchInstalledThemes();
        const payload = buildBackupPayload();
        downloadJson(`st-theme-backup-${new Date().toISOString().slice(0, 10)}.json`, payload);
        setSyncStatus(`已导出本地备份包（含 ${payload.themeCount} 个主题）。`);
    });
    $('sttm-btn-local-restore').addEventListener('click', () => $('sttm-file-local-restore').click());
    $('sttm-file-local-restore').addEventListener('change', async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
            const overwrite = $('sttm-gh-overwrite')?.checked || false;
            const { imported, skipped } = await applyBackupPayload(JSON.parse(await file.text()), overwrite);
            setSyncStatus(`本地恢复完成：导入 ${imported} 个，跳过 ${skipped} 个。`);
            notify(`已恢复 ${imported} 个主题`, 'success');
        } catch (err) {
            setSyncStatus(`本地恢复失败：${err.message}`);
        }
        e.target.value = '';
    });

    if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', syncHostViewport);
        window.visualViewport.addEventListener('scroll', syncHostViewport);
    }
    window.addEventListener('resize', syncHostViewport);
}

async function refreshAll() {
    await fetchInstalledThemes();
    renderFilterBars();
    renderGrid();
}

async function openManager() {
    buildModalDom();
    applyUiAppearance();
    hostEl.style.setProperty('display', 'block', 'important');
    hostEl.style.setProperty('pointer-events', 'auto', 'important');
    $('sttm-overlay').classList.remove('sttm-hidden');
    syncHostViewport();
    await refreshAll();
}

function closeManager() {
    $('sttm-overlay')?.classList.add('sttm-hidden');
    if (hostEl) {
        hostEl.style.setProperty('display', 'none', 'important');
        hostEl.style.setProperty('pointer-events', 'none', 'important');
    }
    closeEditSubmodal();
    closeSyncSubmodal();
    closeCategorySubmodal();
    closeAppearanceSubmodal();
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
                    极简卡片/列表管理本地美化 JSON，支持分类、标签、配色预览、白黑/粉白等极简主题色与 GitHub 备份。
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
            const overlay = $('sttm-overlay');
            if (overlay && !overlay.classList.contains('sttm-hidden')) {
                renderGrid();
            }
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
