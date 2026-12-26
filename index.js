/* SillyTavern 自用美化管理器 (Theme Manager)
 * 功能：本地主题卡片化预览、自动配色提取、分类标签、收藏置顶、备注、预览图、批量导入、GitHub 私有库一键备份与恢复
 */

const MODULE_NAME = 'st_theme_manager';
const TOKEN_STORAGE_KEY = 'st_theme_manager_gh_token';
const PRESET_TAGS = ['深色', '浅色', '阅读向', '复古', '二次元', '手机适配', '极简'];

const DEFAULT_SETTINGS = Object.freeze({
    meta: {},
    github: {
        repo: '',
        branch: 'main',
        filePath: 'st-theme-backup.json',
    },
});

let cachedThemes = [];
let activeFilter = 'all'; // 'all' | 'fav' | 'tag:<name>'
let searchQuery = '';
let sortMode = 'fav_first'; // 'fav_first' | 'name_asc' | 'name_desc'
let editingThemeName = null;

function getContextSafe() {
    return window.SillyTavern?.getContext?.() || {};
}

function getSettings() {
    const ctx = getContextSafe();
    const extSettings = ctx.extensionSettings;
    if (!extSettings) {
        return structuredClone(DEFAULT_SETTINGS);
    }
    if (!extSettings[MODULE_NAME]) {
        extSettings[MODULE_NAME] = structuredClone(DEFAULT_SETTINGS);
    }
    const s = extSettings[MODULE_NAME];
    if (!s.meta || typeof s.meta !== 'object') s.meta = {};
    if (!s.github || typeof s.github !== 'object') {
        s.github = structuredClone(DEFAULT_SETTINGS.github);
    }
    return s;
}

function saveSettings() {
    const ctx = getContextSafe();
    ctx.saveSettingsDebounced?.();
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

function getActiveThemeName() {
    const selectEl = document.getElementById('themes');
    if (selectEl && selectEl.value) return selectEl.value;
    const ctx = getContextSafe();
    return ctx.powerUserSettings?.theme || '';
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
                    if (t && t.name) {
                        themeMap.set(t.name, t);
                    }
                }
            }
        }
    } catch (err) {
        console.warn('[ThemeManager] 读取 /api/settings/get 失败，将回退到下拉列表：', err);
    }

    // 回退与补充：确保 #themes 下拉框里的每个主题都在列表中
    const selectEl = document.getElementById('themes');
    if (selectEl) {
        for (const opt of Array.from(selectEl.options)) {
            const name = opt.value || opt.textContent?.trim();
            if (name && !themeMap.has(name)) {
                themeMap.set(name, { name });
            }
        }
    }

    cachedThemes = Array.from(themeMap.values());
    return cachedThemes;
}

function ensureThemeOptionInSelect(themeName) {
    const selectEl = document.getElementById('themes');
    if (!selectEl) return;
    const exists = Array.from(selectEl.options).some(opt => opt.value === themeName);
    if (!exists) {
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
        if (opt.value === themeName) {
            opt.remove();
        }
    }
}

function applyThemeByName(themeName) {
    const selectEl = document.getElementById('themes');
    if (!selectEl) {
        notify('未找到酒馆主题选择器 (#themes)', 'error');
        return;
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

async function saveThemeToServer(themeObj) {
    if (!themeObj || typeof themeObj !== 'object' || !themeObj.name) {
        throw new Error('主题 JSON 缺少有效的 name 字段');
    }
    const res = await fetch('/api/themes/save', {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(themeObj),
    });
    if (!res.ok) {
        const text = await res.text();
        throw new Error(`保存失败 (${res.status}): ${text}`);
    }
    ensureThemeOptionInSelect(themeObj.name);
}

async function deleteThemeOnServer(themeName) {
    const res = await fetch('/api/themes/delete', {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ name: themeName }),
    });
    if (!res.ok) {
        const text = await res.text();
        throw new Error(`删除失败 (${res.status}): ${text}`);
    }
    removeThemeOptionFromSelect(themeName);
}

function getThemeMeta(themeName) {
    const settings = getSettings();
    const raw = settings.meta[themeName] || {};
    return {
        favorite: Boolean(raw.favorite),
        tags: Array.isArray(raw.tags) ? raw.tags : [],
        note: typeof raw.note === 'string' ? raw.note : '',
        preview: typeof raw.preview === 'string' ? raw.preview : '',
    };
}

function updateThemeMeta(themeName, patch) {
    const settings = getSettings();
    const current = getThemeMeta(themeName);
    settings.meta[themeName] = {
        ...current,
        ...patch,
        updatedAt: Date.now(),
    };
    saveSettings();
}

function getAllTags() {
    const settings = getSettings();
    const tagSet = new Set();
    for (const t of cachedThemes) {
        const m = settings.meta[t.name];
        if (m && Array.isArray(m.tags)) {
            m.tags.forEach(tag => tag && tagSet.add(tag));
        }
    }
    return Array.from(tagSet);
}

function renderAutoPreviewHtml(theme) {
    const bg = theme.chat_tint_color || theme.blur_tint_color || '#1b1d26';
    const userBg = theme.user_mes_blur_tint_color || 'rgba(91, 124, 250, 0.22)';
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
                    <em style="color:${escapeHtml(italic)};"> *微风拂过*</em>
                </div>
                <div class="sttm-mock-msg" style="background:${escapeHtml(userBg)}; color:${escapeHtml(text)};">
                    主文字与气泡配色预览
                </div>
            </div>
            <div class="sttm-swatches">${swatches}</div>
        </div>
    `;
}

function renderFilterBar() {
    const bar = document.getElementById('sttm-filter-bar');
    if (!bar) return;

    const tags = getAllTags();
    const chips = [
        { key: 'all', label: `全部 (${cachedThemes.length})` },
        { key: 'fav', label: '⭐ 收藏' },
        ...tags.map(tag => ({ key: `tag:${tag}`, label: `# ${tag}` })),
    ];

    bar.innerHTML = chips.map(c => `
        <button type="button" class="sttm-chip ${activeFilter === c.key ? 'active' : ''}" data-filter="${escapeHtml(c.key)}">
            ${escapeHtml(c.label)}
        </button>
    `).join('');

    bar.querySelectorAll('.sttm-chip').forEach(btn => {
        btn.addEventListener('click', () => {
            activeFilter = btn.dataset.filter || 'all';
            renderFilterBar();
            renderGrid();
        });
    });
}

function getFilteredThemes() {
    const q = searchQuery.trim().toLowerCase();
    const list = cachedThemes.filter(theme => {
        const meta = getThemeMeta(theme.name);

        if (activeFilter === 'fav' && !meta.favorite) return false;
        if (activeFilter.startsWith('tag:')) {
            const targetTag = activeFilter.slice(4);
            if (!meta.tags.includes(targetTag)) return false;
        }

        if (q) {
            const haystack = [
                theme.name,
                meta.note,
                ...meta.tags,
            ].join(' ').toLowerCase();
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
        if (sortMode === 'name_desc') {
            return b.name.localeCompare(a.name, 'zh-CN');
        }
        return a.name.localeCompare(b.name, 'zh-CN');
    });

    return list;
}

function renderGrid() {
    const grid = document.getElementById('sttm-grid');
    const countBadge = document.getElementById('sttm-count-badge');
    if (!grid) return;

    const activeName = getActiveThemeName();
    const list = getFilteredThemes();

    if (countBadge) {
        countBadge.textContent = `${list.length} / ${cachedThemes.length}`;
    }

    if (list.length === 0) {
        grid.innerHTML = `<div class="sttm-empty">没有找到匹配的美化主题，试试清空搜索或导入新的 JSON 吧。</div>`;
        return;
    }

    grid.innerHTML = list.map(theme => {
        const meta = getThemeMeta(theme.name);
        const isActive = theme.name === activeName;
        const hasCss = Boolean(theme.custom_css && String(theme.custom_css).trim().length > 0);
        const previewHtml = meta.preview
            ? `<img class="sttm-preview-img" src="${escapeHtml(meta.preview)}" alt="${escapeHtml(theme.name)}" loading="lazy" />`
            : renderAutoPreviewHtml(theme);

        const tagsHtml = meta.tags.length > 0
            ? meta.tags.map(t => `<span class="sttm-tag-pill">${escapeHtml(t)}</span>`).join('')
            : `<span class="sttm-tag-pill" style="opacity:0.45;">未分类</span>`;

        return `
            <div class="sttm-card ${isActive ? 'sttm-active' : ''}" data-theme="${escapeHtml(theme.name)}">
                <div class="sttm-preview" title="点击应用此主题">
                    ${previewHtml}
                    ${isActive ? '<span class="sttm-badge-active">当前使用</span>' : ''}
                    <button type="button" class="sttm-fav-btn ${meta.favorite ? 'is-fav' : ''}" data-action="fav" title="收藏/取消收藏">
                        ${meta.favorite ? '★' : '☆'}
                    </button>
                </div>
                <div class="sttm-card-content">
                    <div class="sttm-card-name-row">
                        <div class="sttm-card-name" title="${escapeHtml(theme.name)}">${escapeHtml(theme.name)}</div>
                        ${hasCss ? '<span class="sttm-css-tag">CSS</span>' : ''}
                    </div>
                    <div class="sttm-card-tags">${tagsHtml}</div>
                    <div class="sttm-card-note" title="${escapeHtml(meta.note)}">${escapeHtml(meta.note || '暂无备注')}</div>
                    <div class="sttm-card-actions">
                        <button type="button" class="sttm-btn sttm-btn-sm sttm-btn-primary sttm-apply-btn" data-action="apply">
                            ${isActive ? '重新应用' : '应用'}
                        </button>
                        <button type="button" class="sttm-btn sttm-btn-sm" data-action="edit" title="编辑标签/备注/预览图">编辑</button>
                        <button type="button" class="sttm-btn sttm-btn-sm" data-action="export" title="导出 JSON">导出</button>
                        <button type="button" class="sttm-btn sttm-btn-sm sttm-btn-danger" data-action="delete" title="删除主题">删</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    grid.querySelectorAll('.sttm-card').forEach(card => {
        const themeName = card.dataset.theme;
        const themeObj = cachedThemes.find(t => t.name === themeName);

        card.querySelector('.sttm-preview')?.addEventListener('click', (e) => {
            if (e.target.closest('[data-action="fav"]')) return;
            applyThemeByName(themeName);
        });

        card.querySelector('[data-action="fav"]')?.addEventListener('click', (e) => {
            e.stopPropagation();
            const meta = getThemeMeta(themeName);
            updateThemeMeta(themeName, { favorite: !meta.favorite });
            renderGrid();
        });

        card.querySelector('[data-action="apply"]')?.addEventListener('click', () => {
            applyThemeByName(themeName);
        });

        card.querySelector('[data-action="edit"]')?.addEventListener('click', () => {
            openEditSubmodal(themeName);
        });

        card.querySelector('[data-action="export"]')?.addEventListener('click', () => {
            if (!themeObj || Object.keys(themeObj).length <= 1) {
                notify('未读取到该主题的完整 JSON 数据', 'warning');
                return;
            }
            downloadJson(`${themeName}.json`, themeObj);
        });

        card.querySelector('[data-action="delete"]')?.addEventListener('click', async () => {
            if (!confirm(`确定要从酒馆中永久删除主题「${themeName}」吗？\n（内置主题可能无法被删除）`)) {
                return;
            }
            try {
                await deleteThemeOnServer(themeName);
                const settings = getSettings();
                delete settings.meta[themeName];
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

/* ---------- 编辑单个主题元数据 ---------- */

function openEditSubmodal(themeName) {
    editingThemeName = themeName;
    const meta = getThemeMeta(themeName);
    const backdrop = document.getElementById('sttm-edit-backdrop');
    document.getElementById('sttm-edit-title').textContent = `编辑美化信息：${themeName}`;
    document.getElementById('sttm-edit-tags').value = meta.tags.join(', ');
    document.getElementById('sttm-edit-note').value = meta.note;
    document.getElementById('sttm-edit-preview').value = meta.preview;
    backdrop.classList.remove('sttm-hidden');
}

function closeEditSubmodal() {
    editingThemeName = null;
    document.getElementById('sttm-edit-backdrop')?.classList.add('sttm-hidden');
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
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, w, h);
                resolve(canvas.toDataURL('image/jpeg', quality));
            };
            img.src = reader.result;
        };
        reader.readAsDataURL(file);
    });
}

/* ---------- 批量导入主题 JSON ---------- */

async function handleBatchImportFiles(fileList) {
    const files = Array.from(fileList || []);
    if (!files.length) return;

    let successCount = 0;
    const errors = [];

    for (const file of files) {
        try {
            const text = await file.text();
            const parsed = JSON.parse(text);
            const items = Array.isArray(parsed) ? parsed : [parsed];
            for (const item of items) {
                if (!item.name) {
                    item.name = file.name.replace(/\.json$/i, '');
                }
                await saveThemeToServer(item);
                successCount++;
            }
        } catch (err) {
            errors.push(`${file.name}: ${err.message}`);
        }
    }

    await refreshAll();
    if (successCount > 0) {
        notify(`成功导入 ${successCount} 个美化主题`, 'success');
    }
    if (errors.length > 0) {
        notify(`部分导入失败：${errors.join('；')}`, 'warning');
    }
}

/* ---------- GitHub 私有库备份 & 恢复 ---------- */

function openSyncSubmodal() {
    const settings = getSettings();
    document.getElementById('sttm-gh-repo').value = settings.github.repo || '';
    document.getElementById('sttm-gh-branch').value = settings.github.branch || 'main';
    document.getElementById('sttm-gh-path').value = settings.github.filePath || 'st-theme-backup.json';
    document.getElementById('sttm-gh-token').value = localStorage.getItem(TOKEN_STORAGE_KEY) || '';
    setSyncStatus('配置好 GitHub 仓库与 Token 后，即可一键云端备份或恢复。');
    document.getElementById('sttm-sync-backdrop').classList.remove('sttm-hidden');
}

function closeSyncSubmodal() {
    document.getElementById('sttm-sync-backdrop')?.classList.add('sttm-hidden');
}

function setSyncStatus(msg) {
    const el = document.getElementById('sttm-sync-status');
    if (el) el.textContent = msg;
}

function readAndSaveGitHubConfig() {
    const repo = document.getElementById('sttm-gh-repo').value.trim().replace(/^https?:\/\/github\.com\//i, '').replace(/\.git$/i, '');
    const branch = document.getElementById('sttm-gh-branch').value.trim() || 'main';
    const filePath = document.getElementById('sttm-gh-path').value.trim().replace(/^\/+/, '') || 'st-theme-backup.json';
    const token = document.getElementById('sttm-gh-token').value.trim();

    const settings = getSettings();
    settings.github = { repo, branch, filePath };
    saveSettings();

    if (token) {
        localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
        localStorage.removeItem(TOKEN_STORAGE_KEY);
    }

    return { repo, branch, filePath, token };
}

function buildBackupPayload() {
    const settings = getSettings();
    // 仅备份有完整配置的主题（排除只有 name 的兜底项）
    const validThemes = cachedThemes.filter(t => t && t.name && Object.keys(t).length > 1);
    return {
        version: 1,
        exportedAt: new Date().toISOString(),
        themeCount: validThemes.length,
        meta: settings.meta,
        themes: validThemes,
    };
}

async function applyBackupPayload(payload, overwriteExisting = false) {
    if (!payload || typeof payload !== 'object') {
        throw new Error('备份文件格式无效');
    }
    const settings = getSettings();

    if (payload.meta && typeof payload.meta === 'object') {
        settings.meta = {
            ...settings.meta,
            ...payload.meta,
        };
        saveSettings();
    }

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
    if (!repo || !repo.includes('/')) {
        setSyncStatus('请填写正确的仓库名，格式为：用户名/仓库名');
        return;
    }
    if (!token) {
        setSyncStatus('请先填写 GitHub Personal Access Token（需要 Contents 读写权限）。');
        return;
    }

    setSyncStatus('正在打包主题并连接 GitHub...');
    try {
        await fetchInstalledThemes();
        const payload = buildBackupPayload();
        const jsonText = JSON.stringify(payload, null, 2);
        const apiUrl = `https://api.github.com/repos/${repo}/contents/${filePath}`;

        const commonHeaders = {
            Accept: 'application/vnd.github+json',
            Authorization: `Bearer ${token}`,
            'X-GitHub-Api-Version': '2022-11-28',
        };

        // 先检查远端是否已存在文件以获取 sha
        let sha = undefined;
        const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}`, {
            headers: commonHeaders,
        });
        if (getRes.ok) {
            const existing = await getRes.json();
            sha = existing.sha;
        } else if (getRes.status !== 404) {
            const errText = await getRes.text();
            throw new Error(`检查远端文件失败 (${getRes.status}): ${errText}`);
        }

        const nowLabel = new Date().toLocaleString('zh-CN', { hour12: false });
        const putBody = {
            message: `Backup SillyTavern themes (${nowLabel})`,
            content: utf8ToBase64(jsonText),
            branch,
            ...(sha ? { sha } : {}),
        };

        const putRes = await fetch(apiUrl, {
            method: 'PUT',
            headers: {
                ...commonHeaders,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(putBody),
        });

        if (!putRes.ok) {
            const errText = await putRes.text();
            throw new Error(`上传失败 (${putRes.status}): ${errText}`);
        }

        setSyncStatus(`✅ 备份成功！已上传 ${payload.themeCount} 个美化主题及全部标签/备注到 ${repo}/${filePath}`);
        notify('已成功备份到 GitHub', 'success');
    } catch (err) {
        setSyncStatus(`❌ ${err.message}`);
        notify('GitHub 备份失败', 'error');
    }
}

async function restoreFromGitHub() {
    const { repo, branch, filePath, token } = readAndSaveGitHubConfig();
    if (!repo || !repo.includes('/')) {
        setSyncStatus('请填写正确的仓库名，格式为：用户名/仓库名');
        return;
    }

    const overwrite = document.getElementById('sttm-gh-overwrite')?.checked || false;
    setSyncStatus('正在从 GitHub 拉取备份文件...');

    try {
        const apiUrl = `https://api.github.com/repos/${repo}/contents/${filePath}?ref=${encodeURIComponent(branch)}`;
        const headers = {
            Accept: 'application/vnd.github+json',
            'X-GitHub-Api-Version': '2022-11-28',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
        };

        const res = await fetch(apiUrl, { headers });
        if (!res.ok) {
            const errText = await res.text();
            throw new Error(`拉取失败 (${res.status}): ${errText}`);
        }

        const data = await res.json();
        let rawText = '';

        if (data.content) {
            rawText = base64ToUtf8(data.content);
        } else if (data.sha) {
            // 文件大于 1MB 时通过 Git Blob API 获取
            const blobRes = await fetch(`https://api.github.com/repos/${repo}/git/blobs/${data.sha}`, { headers });
            if (!blobRes.ok) throw new Error(`读取大文件失败 (${blobRes.status})`);
            const blobData = await blobRes.json();
            rawText = base64ToUtf8(blobData.content || '');
        } else {
            throw new Error('远端文件内容为空');
        }

        const payload = JSON.parse(rawText);
        const { imported, skipped } = await applyBackupPayload(payload, overwrite);
        setSyncStatus(`✅ 恢复完成！导入 ${imported} 个主题，跳过已存在 ${skipped} 个，分类与备注已同步。`);
        notify(`已从 GitHub 恢复 ${imported} 个主题`, 'success');
    } catch (err) {
        setSyncStatus(`❌ ${err.message}`);
        notify('GitHub 恢复失败', 'error');
    }
}

/* ---------- 弹窗 DOM 构建与挂载 ---------- */

function buildModalDom() {
    if (document.getElementById('sttm-overlay')) return;

    const overlay = document.createElement('div');
    overlay.id = 'sttm-overlay';
    overlay.className = 'sttm-hidden';
    overlay.innerHTML = `
        <div class="sttm-modal" role="dialog" aria-modal="true" aria-label="酒馆美化管理器">
            <div class="sttm-header">
                <div class="sttm-title-group">
                    <h2 class="sttm-title">🎨 酒馆美化管理器</h2>
                    <span id="sttm-count-badge" class="sttm-count-badge">0</span>
                </div>
                <div class="sttm-header-actions">
                    <button type="button" id="sttm-btn-import" class="sttm-btn">📥 批量导入 JSON</button>
                    <input type="file" id="sttm-file-import" accept=".json,application/json" multiple style="display:none;" />
                    <button type="button" id="sttm-btn-sync" class="sttm-btn">☁️ GitHub 备份/同步</button>
                    <button type="button" id="sttm-btn-refresh" class="sttm-btn" title="重新读取主题列表">🔄</button>
                    <button type="button" id="sttm-btn-close" class="sttm-btn sttm-close-btn" title="关闭">✕</button>
                </div>
            </div>

            <div class="sttm-toolbar">
                <div class="sttm-search-row">
                    <input type="text" id="sttm-search" class="sttm-input sttm-search-input" placeholder="搜索主题名称、标签或备注..." />
                    <select id="sttm-sort" class="sttm-select" title="排序方式">
                        <option value="fav_first">收藏优先</option>
                        <option value="name_asc">名称 A → Z</option>
                        <option value="name_desc">名称 Z → A</option>
                    </select>
                </div>
                <div id="sttm-filter-bar" class="sttm-filter-bar"></div>
            </div>

            <div class="sttm-body">
                <div id="sttm-grid" class="sttm-grid"></div>
            </div>

            <!-- 编辑元数据子弹窗 -->
            <div id="sttm-edit-backdrop" class="sttm-submodal-backdrop sttm-hidden">
                <div class="sttm-submodal">
                    <h3 id="sttm-edit-title">编辑美化信息</h3>
                    <div class="sttm-field">
                        <label>标签（用逗号分隔）</label>
                        <input type="text" id="sttm-edit-tags" class="sttm-input" placeholder="例如：深色, 阅读向, 手机适配" />
                        <div class="sttm-preset-tags" id="sttm-preset-tags"></div>
                    </div>
                    <div class="sttm-field">
                        <label>备注</label>
                        <textarea id="sttm-edit-note" class="sttm-textarea" rows="3" placeholder="记录搭配的背景图、字体或使用心得..."></textarea>
                    </div>
                    <div class="sttm-field">
                        <label>预览图（可填图片链接，或上传本地截图自动压缩）</label>
                        <div class="sttm-row">
                            <input type="text" id="sttm-edit-preview" class="sttm-input" style="flex:1;" placeholder="https://... 或留空使用自动配色预览" />
                            <button type="button" id="sttm-btn-upload-img" class="sttm-btn sttm-btn-sm">选图</button>
                            <button type="button" id="sttm-btn-clear-img" class="sttm-btn sttm-btn-sm">清空</button>
                            <input type="file" id="sttm-file-img" accept="image/*" style="display:none;" />
                        </div>
                    </div>
                    <div class="sttm-row" style="justify-content:flex-end; margin-top:4px;">
                        <button type="button" id="sttm-edit-cancel" class="sttm-btn">取消</button>
                        <button type="button" id="sttm-edit-save" class="sttm-btn sttm-btn-primary">保存</button>
                    </div>
                </div>
            </div>

            <!-- GitHub 备份同步子弹窗 -->
            <div id="sttm-sync-backdrop" class="sttm-submodal-backdrop sttm-hidden">
                <div class="sttm-submodal">
                    <h3>☁️ GitHub 私有库备份 & 同步</h3>
                    <div class="sttm-help">
                        把你所有的美化 JSON、分类标签、收藏与备注一键打包备份到自己的 GitHub 私有仓库；Token 仅保存在当前浏览器本地，不会随备份文件上传。
                    </div>
                    <div class="sttm-field">
                        <label>备份仓库（格式：用户名/仓库名）</label>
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
                        <label>GitHub Personal Access Token（需具备该仓库 Contents 读写权限）</label>
                        <input type="password" id="sttm-gh-token" class="sttm-input" placeholder="github_pat_..." />
                    </div>
                    <label class="sttm-row" style="font-size:12px; cursor:pointer;">
                        <input type="checkbox" id="sttm-gh-overwrite" />
                        <span>恢复时覆盖本地已存在的同名主题（默认仅导入缺失主题）</span>
                    </label>
                    <div class="sttm-row">
                        <button type="button" id="sttm-btn-gh-backup" class="sttm-btn sttm-btn-primary" style="flex:1;">⬆️ 备份到 GitHub</button>
                        <button type="button" id="sttm-btn-gh-restore" class="sttm-btn" style="flex:1;">⬇️ 从 GitHub 恢复</button>
                    </div>
                    <div class="sttm-row">
                        <button type="button" id="sttm-btn-local-backup" class="sttm-btn sttm-btn-sm" style="flex:1;">💾 导出本地备份包</button>
                        <button type="button" id="sttm-btn-local-restore" class="sttm-btn sttm-btn-sm" style="flex:1;">📂 导入本地备份包</button>
                        <input type="file" id="sttm-file-local-restore" accept=".json,application/json" style="display:none;" />
                    </div>
                    <div id="sttm-sync-status" class="sttm-sync-status"></div>
                    <div class="sttm-row" style="justify-content:flex-end;">
                        <button type="button" id="sttm-sync-close" class="sttm-btn">关闭</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(overlay);

    // 预设快捷标签
    const presetContainer = document.getElementById('sttm-preset-tags');
    PRESET_TAGS.forEach(tag => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'sttm-chip';
        chip.textContent = `+ ${tag}`;
        chip.addEventListener('click', () => {
            const input = document.getElementById('sttm-edit-tags');
            const current = input.value.split(/[,，]/).map(s => s.trim()).filter(Boolean);
            if (!current.includes(tag)) {
                current.push(tag);
                input.value = current.join(', ');
            }
        });
        presetContainer.appendChild(chip);
    });

    // 关闭弹窗
    document.getElementById('sttm-btn-close').addEventListener('click', closeManager);
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeManager();
    });

    // 搜索与排序
    document.getElementById('sttm-search').addEventListener('input', (e) => {
        searchQuery = e.target.value || '';
        renderGrid();
    });
    document.getElementById('sttm-sort').addEventListener('change', (e) => {
        sortMode = e.target.value;
        renderGrid();
    });

    // 刷新与批量导入
    document.getElementById('sttm-btn-refresh').addEventListener('click', async () => {
        await refreshAll();
        notify('主题列表已刷新', 'info');
    });
    document.getElementById('sttm-btn-import').addEventListener('click', () => {
        document.getElementById('sttm-file-import').click();
    });
    document.getElementById('sttm-file-import').addEventListener('change', async (e) => {
        await handleBatchImportFiles(e.target.files);
        e.target.value = '';
    });

    // 编辑子弹窗事件
    document.getElementById('sttm-edit-cancel').addEventListener('click', closeEditSubmodal);
    document.getElementById('sttm-edit-save').addEventListener('click', () => {
        if (!editingThemeName) return;
        const tags = document.getElementById('sttm-edit-tags').value
            .split(/[,，]/)
            .map(s => s.trim())
            .filter(Boolean);
        const uniqueTags = Array.from(new Set(tags));
        const note = document.getElementById('sttm-edit-note').value.trim();
        const preview = document.getElementById('sttm-edit-preview').value.trim();
        updateThemeMeta(editingThemeName, { tags: uniqueTags, note, preview });
        closeEditSubmodal();
        renderFilterBar();
        renderGrid();
        notify('已保存美化信息', 'success');
    });

    document.getElementById('sttm-btn-upload-img').addEventListener('click', () => {
        document.getElementById('sttm-file-img').click();
    });
    document.getElementById('sttm-btn-clear-img').addEventListener('click', () => {
        document.getElementById('sttm-edit-preview').value = '';
    });
    document.getElementById('sttm-file-img').addEventListener('change', async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
            const dataUrl = await compressImageFile(file);
            document.getElementById('sttm-edit-preview').value = dataUrl;
            notify('图片已压缩载入，点击保存即可生效', 'info');
        } catch (err) {
            notify(err.message, 'error');
        }
        e.target.value = '';
    });

    // GitHub 同步子弹窗事件
    document.getElementById('sttm-btn-sync').addEventListener('click', openSyncSubmodal);
    document.getElementById('sttm-sync-close').addEventListener('click', closeSyncSubmodal);
    document.getElementById('sttm-btn-gh-backup').addEventListener('click', backupToGitHub);
    document.getElementById('sttm-btn-gh-restore').addEventListener('click', restoreFromGitHub);

    document.getElementById('sttm-btn-local-backup').addEventListener('click', async () => {
        await fetchInstalledThemes();
        const payload = buildBackupPayload();
        const dateStr = new Date().toISOString().slice(0, 10);
        downloadJson(`st-theme-backup-${dateStr}.json`, payload);
        setSyncStatus(`✅ 已导出本地备份包（含 ${payload.themeCount} 个主题与全部标签/备注）。`);
    });

    document.getElementById('sttm-btn-local-restore').addEventListener('click', () => {
        document.getElementById('sttm-file-local-restore').click();
    });
    document.getElementById('sttm-file-local-restore').addEventListener('change', async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
            const payload = JSON.parse(await file.text());
            const overwrite = document.getElementById('sttm-gh-overwrite')?.checked || false;
            const { imported, skipped } = await applyBackupPayload(payload, overwrite);
            setSyncStatus(`✅ 本地恢复完成！导入 ${imported} 个主题，跳过已存在 ${skipped} 个。`);
            notify(`已从本地备份恢复 ${imported} 个主题`, 'success');
        } catch (err) {
            setSyncStatus(`❌ 本地恢复失败：${err.message}`);
        }
        e.target.value = '';
    });
}

async function refreshAll() {
    await fetchInstalledThemes();
    renderFilterBar();
    renderGrid();
}

async function openManager() {
    buildModalDom();
    document.getElementById('sttm-overlay').classList.remove('sttm-hidden');
    await refreshAll();
}

function closeManager() {
    document.getElementById('sttm-overlay')?.classList.add('sttm-hidden');
    closeEditSubmodal();
    closeSyncSubmodal();
}

function mountEntryPoints() {
    // 1. 挂载到扩展设置面板 (#extensions_settings2)
    const settingsContainer = document.getElementById('extensions_settings2') || document.getElementById('extensions_settings');
    if (settingsContainer && !document.getElementById('sttm-settings-block')) {
        const block = document.createElement('div');
        block.id = 'sttm-settings-block';
        block.className = 'inline-drawer';
        block.innerHTML = `
            <div class="inline-drawer-toggle inline-drawer-header">
                <b>🎨 酒馆美化管理器</b>
                <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
            </div>
            <div class="inline-drawer-content">
                <p style="font-size:12px; opacity:0.8; margin:6px 0 10px;">
                    卡片化管理本地美化 JSON，支持配色预览、标签收藏、备注、批量导入与 GitHub 私有库备份。
                </p>
                <div class="sttm-row">
                    <button type="button" id="sttm-open-from-settings" class="menu_button">打开美化管理器</button>
                </div>
            </div>
        `;
        settingsContainer.appendChild(block);
        block.querySelector('#sttm-open-from-settings')?.addEventListener('click', openManager);
    }

    // 2. 挂载到聊天输入框旁的扩展快捷菜单 (#extensionsMenu)
    const extMenu = document.getElementById('extensionsMenu');
    if (extMenu && !document.getElementById('sttm-menu-entry')) {
        const item = document.createElement('div');
        item.id = 'sttm-menu-entry';
        item.className = 'list-group-item flex-container flexGap5 interactable';
        item.innerHTML = `<i class="fa-solid fa-palette"></i><span>美化管理器</span>`;
        item.addEventListener('click', openManager);
        extMenu.appendChild(item);
    }

    // 3. 在酒馆原生主题下拉框 (#themes) 下方挂载快捷按钮
    const themesSelect = document.getElementById('themes');
    if (themesSelect && themesSelect.parentElement && !document.getElementById('sttm-inline-open-btn')) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'sttm-inline-open-btn';
        btn.className = 'menu_button sttm-inline-trigger';
        btn.textContent = '🎨 打开美化管理器（分类 / 预览 / 备份）';
        btn.addEventListener('click', openManager);
        themesSelect.parentElement.appendChild(btn);
    }
}

function initExtension() {
    mountEntryPoints();
    buildModalDom();

    const ctx = getContextSafe();
    const { eventSource, event_types } = ctx;
    if (eventSource && event_types?.THEME_UPDATED) {
        eventSource.on(event_types.THEME_UPDATED, () => {
            const overlay = document.getElementById('sttm-overlay');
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
