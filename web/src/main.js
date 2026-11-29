import { call, isTauri, onDownloadProgress } from './api/client.js';
import { findApp, restoreCatalogView, state } from './state/store.js';
import {
    closeAllModals,
    closeDetailModal,
    closeDownloadModal,
    dom,
    openDownloadModal,
    renderAll,
    renderAppDetail,
    renderCategories,
    showStatus,
    toggleMenu,
    updateDownloadModal,
} from './ui/render.js';
import { esc, safeUrl } from './utils/format.js';

let searchTimer = null;

async function init() {
    bindEvents();
    try {
        await Promise.all([loadCatalog(false), loadInstalled(), loadCategories(), loadDownloadsPath()]);
        renderAll();
        await updateAllButton();

        if (!isTauri) {
            showStatus('Browser mode (demo): live catalog from GitHub. To install apps locally, download the desktop app from Releases or run: npm run tauri:dev', 10000);
        }

        await onDownloadProgress((p) => {
            state.downloading[p.app_id] = p;
            updateDownloadModal(p);
            if (p.status === 'concluído' || p.status === 'cancelado' || p.status.startsWith('falha')) {
                setTimeout(async () => {
                    closeDownloadModal();
                    await Promise.all([loadCatalog(false), loadInstalled()]);
                    renderAll();
                    await updateAllButton();
                }, 1200);
            }
            renderAll();
        });

        console.log('Open Source Store (Rust/Tauri) initialized');
    } catch (error) {
        console.error('Initialization failed:', error);
        dom.appsGrid.innerHTML = `<div class="no-results"><p>Failed to load: ${esc(error?.message || error)}</p></div>`;
    }
}

async function loadCatalog(forceRefresh) {
    const res = await call('get_catalog', { forceRefresh });
    state.catalogApps = res.apps || [];
    state.apps = [...state.catalogApps];
    if (res.offline) {
        showStatus('GitHub API unavailable (rate limit or offline). Open ☰ → Settings and paste a GitHub token to load live data.', 12000);
    } else if (res.from_seed) {
        showStatus(`Curated catalog loaded: ${res.total} apps (use search to query GitHub live)`);
    } else if (res.from_cache) {
        showStatus('Catalog loaded from local cache');
    } else {
        showStatus(`Catalog updated from GitHub: ${res.total} apps`);
    }
}

async function loadInstalled() {
    try {
        const res = await call('get_installed');
        state.installedApps = res.apps || [];
    } catch {
        state.installedApps = state.catalogApps.filter(a => a.installed);
    }
}

async function loadCategories() {
    try {
        const cats = await call('get_categories');
        renderCategories(cats);
    } catch (e) {
        console.error(e);
    }
}

async function loadDownloadsPath() {
    try {
        const p = await call('get_downloads_path');
        dom.downloadsPath.textContent = 'Downloads saved to: ' + p;
    } catch {
        /* running outside Tauri (browser mode) */
    }
}

async function refreshCatalog() {
    showStatus('Fetching from GitHub...');
    try {
        await Promise.all([loadCatalog(true), loadInstalled()]);
        renderAll();
        await updateAllButton();
    } catch (e) {
        showStatus('Update failed: ' + (e?.message || e));
    }
}

function onSearchKey(e) {
    if (e.key === 'Enter') {
        searchGitHub();
        return;
    }
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
        const q = dom.searchInput.value.trim();
        if (q.length === 0) {
            state.apps = [...state.catalogApps];
            state.currentSearch = '';
            state.currentFilter = 'all';
            dom.storeTitle.textContent = 'AVAILABLE APPS';
            renderAll();
        } else if (q.length >= 3) {
            // filter locally first for instant feedback, then search GitHub
            state.currentSearch = q;
            renderAll();
            searchGitHub();
        } else {
            // 1-2 chars: local filter only (instant)
            state.currentSearch = q;
            renderAll();
        }
    }, 300);
}

async function searchGitHub() {
    const q = dom.searchInput.value.trim();
    if (!q) {
        state.apps = [...state.catalogApps];
        state.currentFilter = 'all';
        dom.storeTitle.textContent = 'AVAILABLE APPS';
        renderAll();
        return;
    }
    showStatus(`Searching "${q}" on GitHub...`);
    try {
        const res = await call('search_apps', { query: q });
        state.apps = res.apps || [];
        state.currentFilter = 'all';
        dom.storeTitle.textContent = `RESULTS FOR "${q.toUpperCase()}" (${res.total})`;
        renderAll();
        await updateAllButton();
        showStatus(`${res.total} results for "${q}"`);
    } catch (e) {
        showStatus('Search error: ' + (e?.message || e));
    }
}

function setActiveTab(tab) {
    const isInstalled = tab === 'installed';
    dom.tabApps.classList.toggle('active', !isInstalled);
    dom.tabApps.setAttribute('aria-selected', String(!isInstalled));
    dom.tabInstalled.classList.toggle('active', isInstalled);
    dom.tabInstalled.setAttribute('aria-selected', String(isInstalled));
}

function setViewMode(mode) {
    state.viewMode = mode === 'list' ? 'list' : 'grid';
    dom.viewGridBtn.classList.toggle('active', state.viewMode === 'grid');
    dom.viewListBtn.classList.toggle('active', state.viewMode === 'list');
    renderAll();
}

function closeMenuIfOpen() {
    if (!dom.menuSidebar.classList.contains('hidden')) {
        toggleMenu();
    }
}

function openSettings() {
    if (dom.menuSidebar.classList.contains('hidden')) toggleMenu();
    setTimeout(() => dom.githubTokenInput.focus(), 50);
}

function filterByCategory(cat) {
    restoreCatalogView();
    state.currentFilter = cat;
    state.currentSearch = '';
    dom.searchInput.value = '';
    dom.storeTitle.textContent = cat.toUpperCase();
    setActiveTab('apps');
    renderAll();
    closeMenuIfOpen();
}

function showAllApps(fromMenu = false) {
    restoreCatalogView();
    state.currentFilter = 'all';
    state.currentSearch = '';
    dom.searchInput.value = '';
    dom.storeTitle.textContent = 'AVAILABLE APPS';
    setActiveTab('apps');
    renderAll();
    if (fromMenu) closeMenuIfOpen();
}

function showInstalled(fromMenu = false) {
    restoreCatalogView();
    state.currentFilter = 'installed';
    dom.storeTitle.textContent = 'INSTALLED';
    setActiveTab('installed');
    renderAll();
    if (fromMenu) closeMenuIfOpen();
}

function showUpdates() {
    restoreCatalogView();
    state.currentFilter = 'updates';
    dom.storeTitle.textContent = 'AVAILABLE UPDATES';
    setActiveTab('apps');
    renderAll();
    closeMenuIfOpen();
}

async function updateAllButton() {
    try {
        const res = await call('get_apps_to_update');
        const n = res.total || 0;
        dom.updateCount.textContent = `UPDATE ALL (${n})`;
        dom.updateCount.parentElement.disabled = n === 0;
        if (dom.notifDot) {
            dom.notifDot.classList.toggle('hidden', n === 0);
        }
    } catch (e) {
        console.error(e);
    }
}

async function updateAll() {
    try {
        const res = await call('get_apps_to_update');
        const updates = res.apps || [];
        if (updates.length === 0) {
            showStatus('No apps to update');
            return;
        }
        for (const app of updates) await downloadApp(app.id);
    } catch (e) {
        showStatus('Error: ' + (e?.message || e));
    }
}

async function downloadApp(appId) {
    try {
        const app = findApp(appId);
        openDownloadModal(app ? app.name : appId);
        const res = await call('download_app', { appId });
        if (res && res.success === false) {
            dom.downloadStatus.textContent = res.message || 'Download failed';
        }
    } catch (e) {
        dom.downloadStatus.textContent = 'Error: ' + (e?.message || e);
    }
}

async function cancelDownload() {
    const active = Object.keys(state.downloading).find(id =>
        state.downloading[id].status === 'baixando' || state.downloading[id].status === 'iniciando',
    );
    if (active) {
        try { await call('cancel_download', { appId: active }); } catch { /* noop */ }
    }
    closeDownloadModal();
}

async function openInstalled(appId) {
    try {
        await call('open_installed', { appId });
        showStatus('Opening app...');
    } catch (e) {
        showStatus('Failed to open: ' + (e?.message || e));
    }
}

async function uninstallApp(appId) {
    if (!confirm('Uninstall this app? The downloaded file will be removed.')) return;
    try {
        await call('uninstall_app', { appId });
        showStatus('App uninstalled');
        await Promise.all([loadCatalog(false), loadInstalled()]);
        renderAll();
        await updateAllButton();
    } catch (e) {
        showStatus('Error: ' + (e?.message || e));
    }
}

function openGitHub(url) {
    const safe = safeUrl(url);
    if (!safe) return;
    call('open_url', { url: safe }).catch(console.error);
}

function openAppDetail(appId) {
    const app = findApp(appId);
    if (app) renderAppDetail(app);
}

async function saveToken() {
    const token = dom.githubTokenInput.value;
    try {
        await call('save_github_token', { token });
        showStatus('Token saved. Refreshing catalog...');
        await Promise.all([loadCatalog(true), loadInstalled()]);
        renderAll();
    } catch (e) {
        showStatus('Failed to save token: ' + (e?.message || e));
    }
}

function bindEvents() {
    dom.sortSelect.addEventListener('change', () => {
        state.currentSort = dom.sortSelect.value;
        renderAll();
    });

    dom.searchInput.addEventListener('keyup', onSearchKey);

    document.addEventListener('error', (e) => {
        const img = e.target;
        if (img instanceof HTMLImageElement && img.dataset.fallback && !img.dataset.fallbackApplied) {
            img.dataset.fallbackApplied = '1';
            img.src = img.dataset.fallback;
        }
    }, true);

    document.addEventListener('click', (e) => {
        const el = e.target.closest('[data-action]');
        if (!el) return;

        const action = el.dataset.action;
        if (action === 'filter-category' || action === 'show-all-apps' || action === 'show-installed' || action === 'show-updates') {
            e.preventDefault();
        }
        e.stopPropagation();

        const appId = el.dataset.appId;
        switch (action) {
            case 'tab-apps': showAllApps(false); break;
            case 'tab-installed': showInstalled(false); break;
            case 'set-view': setViewMode(el.dataset.view); break;
            case 'filter-category': filterByCategory(el.dataset.category); break;
            case 'show-all-apps': showAllApps(true); break;
            case 'show-installed': showInstalled(true); break;
            case 'show-updates': showUpdates(); break;
            case 'toggle-menu': toggleMenu(); break;
            case 'open-settings': openSettings(); break;
            case 'update-all': updateAll(); break;
            case 'refresh-catalog': refreshCatalog(); break;
            case 'search-github': searchGitHub(); break;
            case 'save-token': saveToken(); break;
            case 'close-detail-modal': closeDetailModal(); break;
            case 'cancel-download': cancelDownload(); break;
            case 'close-all-modals': closeAllModals(); break;
            case 'download': downloadApp(appId); break;
            case 'open-installed': openInstalled(appId); break;
            case 'uninstall': uninstallApp(appId); break;
            case 'detail': openAppDetail(appId); break;
            case 'open-url': openGitHub(el.dataset.url); break;
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeAllModals();
    });
}

document.addEventListener('DOMContentLoaded', init);
