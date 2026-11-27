import { COMPONENT_TYPES, createComponent, GOOGLE_FONT_GROUPS } from './lib/componentRegistry';
import { escapeHtml, SOCIAL_PLATFORMS, uiIconSvg } from './lib/icons';
import { buildMailtoUrl, buildWhatsAppUrl, isValidSlug, validateComponent } from './lib/validators';
import { uploadFile } from './lib/upload';
import { createImageCropper } from './lib/cropper';
import { renderLivePreview } from './lib/previewRenderer';
import { initModernColorPicker } from './lib/colorPicker';
import { ANIMATED_BG_PRESETS } from './lib/animatedBg';
import { createQrStudio } from './lib/qrStudio';

const initialData = window.__ADMIN_DATA__;
if (!initialData) throw new Error('Admin data missing.');

const updateUrl = initialData.updateUrl || `/admin/api/microsites/${initialData.id}`;
const importUrl = initialData.importUrl || `/admin/api/microsites/${initialData.id}/import`;
let payload = structuredClone(initialData.payload);
let savedSlug = initialData.slug;
const clicks = initialData.clicks || {};
const maxComponents = initialData.maxComponents || 50;
const appUrl = (initialData.appUrl || window.location.origin).replace(/\/$/, '');

let expandedId = null;
let confirmDeleteId = null;
let draggedIdx = null;
let dropTargetIdx = null;
let dropPosition = 'before'; // 'before' | 'after'
let lastMovedId = null;
let saveTimer = null;
let importStatus = null; // { type: 'success' | 'error' | 'loading', text: string }

// DOM refs
const listEl = document.getElementById('component-list');
const settingsEl = document.getElementById('tab-settings');
const previewViewport = document.getElementById('phone-preview-viewport');
const previewUrlLink = document.getElementById('preview-url-link');
const previewOpenLink = document.getElementById('preview-open-link');
const previewShareBtn = document.getElementById('preview-share-btn');
const previewShareText = document.getElementById('preview-share-text');
const quotaText = document.getElementById('quota-text');
const quotaBar = document.getElementById('quota-bar');
const btnAdd = document.getElementById('btn-add-component');
const addModal = document.getElementById('add-modal');
const addModalGrid = document.getElementById('add-modal-grid');
const autosaveBadge = document.getElementById('autosave-badge');
const autosaveText = document.getElementById('autosave-text');

const cropper = createImageCropper();
const qrStudio = createQrStudio();

function openCurrentQrStudio() {
    const slug = savedSlug || payload.settings?.slug || 'microsite';
    const profile = (payload.components || []).find((c) => c.type === 'profile')?.data || {};
    qrStudio.open({
        url: `${appUrl}/${slug}`,
        slug,
        name: profile.name || slug,
    });
}

import { renderEditorForm } from './lib/editorForms';

function setSaveBadge(status, text) {
    autosaveBadge.className = `inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
        status === 'saved'
            ? 'bg-emerald-50 text-emerald-700'
            : status === 'saving'
            ? 'bg-slate-100 text-slate-600'
            : 'bg-red-50 text-red-600'
    }`;
    autosaveText.textContent = text;
}

function scheduleAutosave() {
    const slug = payload?.settings?.slug || '';
    if (!isValidSlug(slug)) {
        setSaveBadge('error', 'Slug tidak valid');
        return;
    }
    setSaveBadge('saving', 'Saving...');
    clearTimeout(saveTimer);
    saveTimer = setTimeout(async () => {
        try {
            const csrf = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';
            const res = await fetch(updateUrl, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': csrf, Accept: 'application/json' },
                body: JSON.stringify({ payload }),
            });
            const data = await res.json();
            if (!res.ok) {
                const msg = data?.errors ? Object.values(data.errors).flat()[0] : data?.message;
                setSaveBadge('error', msg || 'Gagal menyimpan');
            } else {
                savedSlug = data.slug;
                updatePreviewUrl();
                setSaveBadge('saved', 'Saved');
            }
        } catch {
            setSaveBadge('error', 'Koneksi terputus');
        }
    }, 650);
}

function updatePreviewUrl() {
    const slug = savedSlug || payload.settings?.slug || 'namakamu';
    const fullUrl = `${appUrl}/${slug}`;
    previewUrlLink.href = fullUrl;
    previewOpenLink.href = fullUrl;
    previewUrlLink.textContent = fullUrl.replace(/^https?:\/\//, '');
}

function updatePreviewOnly() {
    const slug = savedSlug || payload.settings?.slug || 'namakamu';
    renderLivePreview(previewViewport, payload, `${appUrl}/${slug}`);
}

function updateQuota() {
    const count = payload.components.length;
    const pct = Math.min(100, Math.round((count / maxComponents) * 100));
    quotaText.textContent = `${count} of ${maxComponents} Components`;
    quotaBar.style.width = `${pct}%`;
    quotaBar.className = `h-full rounded-full transition-all duration-300 ${pct >= 90 ? 'bg-amber-500' : 'bg-slate-900'}`;
    btnAdd.disabled = count >= maxComponents;
}

function renderComponentList() {
    updateQuota();
    listEl.innerHTML = payload.components
        .map((comp, idx) => {
            const meta = COMPONENT_TYPES[comp.type] || {};
            const isExpanded = expandedId === comp.id;
            const errors = validateComponent(comp);
            const hasErr = Object.keys(errors).length > 0;
            const summary = meta.getSummary ? meta.getSummary(comp.data) : comp.type;
            const clickCount = clicks[comp.id] || 0;

            return `
            <div data-comp-id="${comp.id}" data-idx="${idx}" role="listitem" class="overflow-hidden rounded-xl border bg-white transition-all ${hasErr ? 'border-red-300' : 'border-slate-200 hover:border-slate-300'} ${!comp.enabled ? 'opacity-60' : ''} ${lastMovedId === comp.id ? 'comp-just-moved' : ''}">
                <div class="flex items-center gap-1.5 px-2 py-2.5 sm:px-3">
                    <!-- Drag Handle + Quick Up/Down Buttons -->
                    <div class="flex items-center gap-0.5 shrink-0">
                        <button type="button" data-drag-handle="${idx}" aria-label="Geser urutan ${meta.label}" title="Tahan & geser (drag) untuk memindahkan urutan" class="flex h-8 w-6 cursor-grab items-center justify-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-700 active:cursor-grabbing">
                            <svg viewBox="0 0 16 16" fill="currentColor" class="h-4 w-4"><circle cx="5.5" cy="3.5" r="1.2"/><circle cx="10.5" cy="3.5" r="1.2"/><circle cx="5.5" cy="8" r="1.2"/><circle cx="10.5" cy="8" r="1.2"/><circle cx="5.5" cy="12.5" r="1.2"/><circle cx="10.5" cy="12.5" r="1.2"/></svg>
                        </button>
                        <div class="flex flex-col">
                            <button type="button" data-move-up="${idx}" ${idx === 0 ? 'disabled' : ''} title="Pindah ke atas" aria-label="Pindah ${meta.label} ke atas" class="flex h-4 w-5 cursor-pointer items-center justify-center rounded text-slate-400 hover:bg-slate-100 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-25">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="h-3 w-3"><path d="m18 15-6-6-6 6"/></svg>
                            </button>
                            <button type="button" data-move-down="${idx}" ${idx === payload.components.length - 1 ? 'disabled' : ''} title="Pindah ke bawah" aria-label="Pindah ${meta.label} ke bawah" class="flex h-4 w-5 cursor-pointer items-center justify-center rounded text-slate-400 hover:bg-slate-100 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-25">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="h-3 w-3"><path d="m6 9 6 6 6-6"/></svg>
                            </button>
                        </div>
                    </div>

                    <button type="button" data-expand="${comp.id}" class="flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 text-left">
                        <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700">${uiIconSvg(comp.type, 'h-4 w-4')}</span>
                        <div class="min-w-0 flex-1">
                            <div class="flex items-center gap-1.5">
                                <span data-row-summary="${comp.id}" class="truncate text-sm font-semibold text-slate-900">${escapeHtml(meta.label)} : <span class="font-normal text-slate-600">${escapeHtml(summary)}</span></span>
                                ${hasErr ? `<span class="shrink-0 text-red-500" title="Ada input yang perlu diperbaiki">${uiIconSvg('alert', 'h-3.5 w-3.5')}</span>` : ''}
                            </div>
                            ${meta.trackable ? `<div class="mt-0.5 flex items-center gap-1 text-[11px] text-slate-400">${uiIconSvg('click', 'h-3 w-3')}<span>${clickCount} klik</span></div>` : ''}
                        </div>
                    </button>

                    <button type="button" role="switch" aria-checked="${comp.enabled}" data-toggle-enabled="${comp.id}" class="relative inline-flex h-6 w-10 shrink-0 cursor-pointer items-center rounded-full transition-colors ${comp.enabled ? 'bg-slate-900' : 'bg-slate-300'}">
                        <span class="inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${comp.enabled ? 'translate-x-5' : 'translate-x-1'}"></span>
                    </button>

                    ${meta.deletable !== false
                        ? confirmDeleteId === comp.id
                            ? `<div class="flex items-center gap-1">
                                   <button type="button" data-confirm-delete="${comp.id}" class="cursor-pointer rounded-md bg-red-600 px-2 py-1 text-[11px] font-semibold text-white hover:bg-red-700">Hapus</button>
                                   <button type="button" data-cancel-delete="1" class="cursor-pointer rounded-md bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-600 hover:bg-slate-200">Batal</button>
                               </div>`
                            : `<button type="button" data-ask-delete="${comp.id}" title="Hapus komponen" class="cursor-pointer rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600">${uiIconSvg('trash', 'h-4 w-4')}</button>`
                        : `<span class="w-7 text-center text-[10px] font-semibold text-slate-400" title="Profile tidak dapat dihapus">Pin</span>`
                    }

                    <button type="button" data-expand="${comp.id}" aria-expanded="${isExpanded}" class="cursor-pointer rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900">
                        ${uiIconSvg(isExpanded ? 'chevronUp' : 'chevronDown', 'h-4 w-4')}
                    </button>
                </div>

                ${isExpanded ? `<div data-editor-body="${comp.id}" class="border-t border-slate-100 bg-slate-50/70 px-4 py-4">${renderEditorForm(comp, errors)}</div>` : ''}
            </div>`;
        })
        .join('');
}

function reorderComponents(fromIdx, toIdx) {
    if (fromIdx === toIdx || fromIdx < 0 || toIdx < 0 || toIdx >= payload.components.length) return;
    const copy = [...payload.components];
    const [moved] = copy.splice(fromIdx, 1);
    copy.splice(toIdx, 0, moved);
    payload.components = copy.map((c, i) => ({ ...c, order: i }));
    lastMovedId = moved.id;
    renderComponentList();
    updatePreviewOnly();
    scheduleAutosave();
    setTimeout(() => { lastMovedId = null; }, 700);
}

function renderSettingsPanel() {
    const s = payload.settings || {};
    const theme = s.theme || {};
    const seo = s.seo || {};
    const displayHost = appUrl.replace(/^https?:\/\//, '');
    const bgType = theme.bgType || 'gradient';

    settingsEl.innerHTML = `
        <section class="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
            <h3 class="text-sm font-bold text-slate-900">URL Halaman (Slug)</h3>
            <div class="flex items-center overflow-hidden rounded-lg border border-slate-300 bg-slate-50">
                <span class="px-3 text-xs font-medium text-slate-500 select-none">${escapeHtml(displayHost)}/</span>
                <input type="text" data-setting="slug" value="${escapeHtml(s.slug || '')}" placeholder="namakamu" class="min-w-0 flex-1 bg-white px-2.5 py-2 text-sm font-semibold text-slate-900 focus:outline-none">
            </div>
            <div class="flex items-center justify-between border-t border-slate-100 pt-3">
                <div>
                    <div class="text-xs font-semibold text-slate-800">Tombol Share di Halaman Publik</div>
                    <p class="text-[11px] text-slate-500">Tampilkan tombol salin URL & share native di bagian paling bawah halaman.</p>
                </div>
                <button type="button" data-toggle-share="1" role="switch" aria-checked="${s.showShareButton !== false}" class="relative inline-flex h-6 w-10 shrink-0 cursor-pointer items-center rounded-full transition-colors ${s.showShareButton !== false ? 'bg-slate-900' : 'bg-slate-300'}">
                    <span class="inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${s.showShareButton !== false ? 'translate-x-5' : 'translate-x-1'}"></span>
                </button>
            </div>

            <div class="space-y-2.5 border-t border-slate-100 pt-3">
                <div class="flex items-center justify-between">
                    <div>
                        <div class="text-xs font-semibold text-slate-800">Teks Footer</div>
                        <p class="text-[11px] text-slate-500">Ubah atau sembunyikan teks "Dibuat dengan EO TOKABE" di bagian bawah.</p>
                    </div>
                    <button type="button" data-toggle-footer="1" role="switch" aria-checked="${s.showFooter !== false}" class="relative inline-flex h-6 w-10 shrink-0 cursor-pointer items-center rounded-full transition-colors ${s.showFooter !== false ? 'bg-slate-900' : 'bg-slate-300'}">
                        <span class="inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${s.showFooter !== false ? 'translate-x-5' : 'translate-x-1'}"></span>
                    </button>
                </div>
                ${s.showFooter !== false ? `
                    <div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        <input type="text" data-setting="footerText" value="${escapeHtml(s.footerText ?? 'Dibuat dengan EO TOKABE')}" placeholder="Contoh: © 2026 EO TOKABE" class="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900">
                        <input type="url" data-setting="footerUrl" value="${escapeHtml(s.footerUrl || '')}" placeholder="Link footer opsional (https://...)" class="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900">
                    </div>
                ` : ''}
            </div>
        </section>

        <section class="rounded-2xl border border-slate-200 bg-white p-4 space-y-4">
            <div class="flex items-center justify-between">
                <h3 class="text-sm font-bold text-slate-900">Tipografi & Gaya Tombol</h3>
                <span class="text-[11px] text-slate-400">Background diatur via komponen Background</span>
            </div>

            <div>
                <label class="mb-1 block text-xs font-semibold text-slate-700">Font (Google Fonts)</label>
                <select data-theme="font" class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
                    ${GOOGLE_FONT_GROUPS.map(
                        (g) =>
                            `<optgroup label="${escapeHtml(g.group)}">${g.fonts
                                .map(
                                    (f) =>
                                        `<option value="${f}" ${(theme.font || 'Plus Jakarta Sans') === f ? 'selected' : ''}>${f}</option>`
                                )
                                .join('')}</optgroup>`
                    ).join('')}
                </select>
            </div>

            <div class="space-y-3">
                <div>
                    <label class="mb-1.5 block text-xs font-semibold text-slate-700">Bentuk Tombol</label>
                    <div class="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                        ${[
                            ['sharp', 'Tajam'],
                            ['square', 'Kotak'],
                            ['rounded', 'Membulat'],
                            ['soft', 'Ekstra Bulat'],
                            ['pill', 'Pill'],
                            ['leaf', 'Asimetris'],
                            ['cyber', 'Cyber Cut'],
                            ['bevel', 'Octa Bevel'],
                        ].map(([id, lbl]) => `
                            <button type="button" data-theme-set="buttonShape" data-val="${id}" class="cursor-pointer rounded-lg border py-1.5 text-xs font-semibold transition ${(theme.buttonShape || 'rounded') === id ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'}">${lbl}</button>
                        `).join('')}
                    </div>
                </div>
                <div>
                    <label class="mb-1.5 block text-xs font-semibold text-slate-700">Gaya & Efek Tombol</label>
                    <div class="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                        ${[
                            ['solid', 'Solid'],
                            ['outline', 'Outline'],
                            ['soft', 'Soft / Pastel'],
                            ['glass', 'Glass'],
                            ['shadow', 'Neo-Brutal'],
                            ['offset', 'Outline 3D'],
                            ['gradient', 'Gradient'],
                            ['3d', '3D Push'],
                            ['neon', 'Neon Glow'],
                            ['neon_pulse', 'Neon Pulse'],
                            ['cyberpunk', 'Cyberpunk'],
                            ['holo', 'Hologram'],
                        ].map(([id, lbl]) => `
                            <button type="button" data-theme-set="buttonStyle" data-val="${id}" class="cursor-pointer rounded-lg border py-1.5 text-xs font-semibold transition ${(theme.buttonStyle || 'solid') === id ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'}">${lbl}</button>
                        `).join('')}
                    </div>
                </div>
            </div>
        </section>

        <section class="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
            <div>
                <h3 class="text-sm font-bold text-slate-900">SEO & Open Graph</h3>
                <p class="mt-0.5 text-[11px] text-slate-500">Atur judul, deskripsi, gambar preview saat link dibagikan (WhatsApp/Sosmed), dan Favicon PNG transparan di tab browser.</p>
            </div>
            <div>
                <label class="mb-1 block text-xs font-semibold text-slate-700">Meta Title</label>
                <input type="text" data-seo="title" value="${escapeHtml(seo.title || '')}" placeholder="Contoh: IAEI — Event Microsite" class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm">
            </div>
            <div>
                <label class="mb-1 block text-xs font-semibold text-slate-700">Meta Description</label>
                <textarea rows="2" data-seo="description" placeholder="Deskripsi singkat yang muncul saat link dibagikan..." class="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs">${escapeHtml(seo.description || '')}</textarea>
            </div>
            <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                ${[['ogImage', 'Open Graph Image (16:9)', 'image/*'], ['favicon', 'Favicon (PNG Transparan)', 'image/png,image/svg+xml,image/webp,image/*']].map(([k, lbl, acc]) => `
                    <div>
                        <label class="mb-1 block text-xs font-semibold text-slate-700">${lbl}</label>
                        <div class="flex items-center gap-1.5">
                            ${seo[k] ? `<span class="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 ${k === 'favicon' ? 'qr-checkerboard p-1' : 'bg-slate-100'}"><img src="${escapeHtml(seo[k])}" alt="${lbl}" class="h-full w-full ${k === 'favicon' ? 'object-contain' : 'object-cover'}"></span>` : ''}
                            <input type="text" data-seo="${k}" value="${escapeHtml(seo[k] || '')}" placeholder="https://..." class="min-w-0 flex-1 rounded-lg border border-slate-300 px-2.5 py-2 text-xs">
                            ${seo[k] ? `<button type="button" data-setting-crop-existing="${k}" title="Crop" class="inline-flex h-9 cursor-pointer items-center rounded-lg border border-slate-300 bg-white px-2 text-slate-700 hover:bg-slate-100">${uiIconSvg('crop', 'h-3.5 w-3.5')}</button>` : ''}
                            <label title="Upload ${lbl}" class="inline-flex h-9 cursor-pointer items-center rounded-lg border border-slate-300 bg-slate-50 px-2.5 text-slate-700 hover:bg-slate-100">
                                ${uiIconSvg('upload', 'h-3.5 w-3.5')}
                                <input type="file" accept="${acc}" class="hidden" data-setting-upload="${k}">
                            </label>
                        </div>
                        ${k === 'favicon' ? '<p class="mt-1 text-[10px] text-slate-400">Mendukung PNG/SVG tanpa background — transparansi otomatis dipertahankan.</p>' : '<p class="mt-1 text-[10px] text-slate-400">Rekomendasi 1200×630px untuk preview WhatsApp & media sosial.</p>'}
                    </div>
                `).join('')}
            </div>
        </section>

        <section class="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
            <div class="flex items-start justify-between gap-3">
                <div>
                    <h3 class="text-sm font-bold text-slate-900">QR Code Event (PNG)</h3>
                    <p class="mt-0.5 text-xs text-slate-500">Ekspor QR Code resolusi tinggi dengan background warna atau transparan tanpa background, lengkap dengan kustomisasi warna QR.</p>
                </div>
            </div>
            <button type="button" id="btn-open-qr-studio" class="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-slate-800">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4"><rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/></svg>
                Buka QR Code Studio
            </button>
        </section>

        <section class="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
            <div>
                <h3 class="text-sm font-bold text-slate-900">Backup & Restore JSON</h3>
                <p class="mt-0.5 text-xs text-slate-500">Unduh seluruh isi microsite sebagai file JSON atau upload file JSON untuk memulihkan isi halaman ini (slug saat ini tetap dipertahankan).</p>
            </div>
            ${importStatus ? `
                <p id="import-msg" class="rounded-xl px-3 py-2 text-xs font-medium ${
                    importStatus.type === 'success'
                        ? 'border border-emerald-200 bg-emerald-50 text-emerald-700'
                        : importStatus.type === 'loading'
                        ? 'border border-slate-200 bg-slate-50 text-slate-600'
                        : 'border border-red-200 bg-red-50 text-red-600'
                }">${escapeHtml(importStatus.text)}</p>
            ` : '<p id="import-msg" class="hidden rounded-xl px-3 py-2 text-xs"></p>'}

            <label id="builder-import-dropzone" class="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/70 px-4 py-4 text-center transition hover:border-slate-900 hover:bg-slate-50">
                <span class="text-xs font-semibold text-slate-700">Klik atau seret file <code class="font-mono">.json</code> ke sini untuk Import</span>
                <span class="mt-0.5 text-[11px] text-slate-400">Otomatis memvalidasi & menyimpan ke database</span>
                <input type="file" accept=".json,application/json" id="input-import-json" class="hidden">
            </label>

            <div class="flex flex-wrap items-center gap-2">
                <button type="button" id="btn-export-json" class="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-slate-800">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-3.5 w-3.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
                    Export JSON
                </button>
                <label for="input-import-json" class="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-3.5 w-3.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>
                    Upload & Import JSON
                </label>
            </div>
        </section>
    `;
}

// --- Event Delegation: Component List (Visual Drag & Drop + Quick Up/Down) ---
function clearDropIndicators() {
    listEl.querySelectorAll('.drop-before, .drop-after').forEach((el) => {
        el.classList.remove('drop-before', 'drop-after');
    });
}

listEl.addEventListener('pointerdown', (e) => {
    const handle = e.target.closest('[data-drag-handle]');
    if (!handle) return;
    const card = handle.closest('[data-comp-id]');
    if (card) card.setAttribute('draggable', 'true');
});

listEl.addEventListener('pointerup', () => {
    listEl.querySelectorAll('[draggable="true"]').forEach((el) => el.removeAttribute('draggable'));
});

listEl.addEventListener('dragstart', (e) => {
    const card = e.target.closest('[data-comp-id]');
    if (!card || card.getAttribute('draggable') !== 'true') {
        e.preventDefault();
        return;
    }
    draggedIdx = Number(card.dataset.idx);
    dropTargetIdx = draggedIdx;
    card.classList.add('opacity-40', 'ring-2', 'ring-slate-900/20');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', String(draggedIdx));
});

listEl.addEventListener('dragover', (e) => {
    if (draggedIdx === null) return;
    e.preventDefault();
    const card = e.target.closest('[data-comp-id]');
    if (!card) return;
    const idx = Number(card.dataset.idx);
    const rect = card.getBoundingClientRect();
    const pos = e.clientY < rect.top + rect.height / 2 ? 'before' : 'after';

    clearDropIndicators();
    if (idx !== draggedIdx) {
        card.classList.add(pos === 'before' ? 'drop-before' : 'drop-after');
    }
    dropTargetIdx = idx;
    dropPosition = pos;

    // Gentle auto-scroll near viewport top/bottom
    if (e.clientY < 90) window.scrollBy(0, -10);
    else if (e.clientY > window.innerHeight - 90) window.scrollBy(0, 10);
});

listEl.addEventListener('drop', (e) => {
    if (draggedIdx === null) return;
    e.preventDefault();
    clearDropIndicators();
    const from = draggedIdx;
    let to = dropTargetIdx !== null ? dropTargetIdx : from;
    if (dropPosition === 'after') to += 1;
    if (from < to) to -= 1;
    draggedIdx = null;
    dropTargetIdx = null;
    to = Math.max(0, Math.min(payload.components.length - 1, to));
    if (from !== to) reorderComponents(from, to);
});

listEl.addEventListener('dragend', () => {
    draggedIdx = null;
    dropTargetIdx = null;
    clearDropIndicators();
    listEl.querySelectorAll('[data-comp-id]').forEach((el) => {
        el.removeAttribute('draggable');
        el.classList.remove('opacity-40', 'ring-2', 'ring-slate-900/20');
    });
});

listEl.addEventListener('keydown', (e) => {
    const handle = e.target.closest('[data-drag-handle]');
    if (!handle) return;
    const idx = Number(handle.dataset.dragHandle);
    if (e.key === 'ArrowUp' && idx > 0) {
        e.preventDefault();
        reorderComponents(idx, idx - 1);
    } else if (e.key === 'ArrowDown' && idx < payload.components.length - 1) {
        e.preventDefault();
        reorderComponents(idx, idx + 1);
    }
});

listEl.addEventListener('click', (e) => {
    const moveUp = e.target.closest('[data-move-up]');
    if (moveUp) {
        const idx = Number(moveUp.dataset.moveUp);
        if (idx > 0) reorderComponents(idx, idx - 1);
        return;
    }

    const moveDown = e.target.closest('[data-move-down]');
    if (moveDown) {
        const idx = Number(moveDown.dataset.moveDown);
        if (idx < payload.components.length - 1) reorderComponents(idx, idx + 1);
        return;
    }

    const expandBtn = e.target.closest('[data-expand]');
    if (expandBtn) {
        const id = expandBtn.dataset.expand;
        expandedId = expandedId === id ? null : id;
        renderComponentList();
        return;
    }

    const toggleBtn = e.target.closest('[data-toggle-enabled]');
    if (toggleBtn) {
        const comp = payload.components.find((c) => c.id === toggleBtn.dataset.toggleEnabled);
        if (comp) {
            comp.enabled = !comp.enabled;
            renderComponentList();
            updatePreviewOnly();
            scheduleAutosave();
        }
        return;
    }

    const askDel = e.target.closest('[data-ask-delete]');
    if (askDel) {
        confirmDeleteId = askDel.dataset.askDelete;
        renderComponentList();
        return;
    }
    if (e.target.closest('[data-cancel-delete]')) {
        confirmDeleteId = null;
        renderComponentList();
        return;
    }
    const confDel = e.target.closest('[data-confirm-delete]');
    if (confDel) {
        const id = confDel.dataset.confirmDelete;
        payload.components = payload.components.filter((c) => c.id !== id).map((c, i) => ({ ...c, order: i }));
        confirmDeleteId = null;
        if (expandedId === id) expandedId = null;
        renderComponentList();
        updatePreviewOnly();
        scheduleAutosave();
        return;
    }

    // Inside expanded editor buttons
    const body = e.target.closest('[data-editor-body]');
    if (!body) return;
    const comp = payload.components.find((c) => c.id === body.dataset.editorBody);
    if (!comp) return;

    const staticBgBtn = e.target.closest('[data-static-bg]');
    if (staticBgBtn) {
        comp.data.bgType = 'image';
        comp.data.bgImage = staticBgBtn.dataset.staticBg;
        if (staticBgBtn.dataset.staticText) {
            comp.data.textColor = staticBgBtn.dataset.staticText;
        }
        renderComponentList();
        updatePreviewOnly();
        scheduleAutosave();
        return;
    }

    const animPresetBtn = e.target.closest('[data-anim-preset]');
    if (animPresetBtn) {
        const p = ANIMATED_BG_PRESETS.find((x) => x.id === animPresetBtn.dataset.animPreset);
        if (p) {
            comp.data.bgType = 'animated';
            comp.data.animPreset = p.id;
            comp.data.animBase = p.base;
            comp.data.animColor1 = p.c1;
            comp.data.animColor2 = p.c2;
            if (!comp.data.textColor) comp.data.textColor = '#ffffff';
            renderComponentList();
            updatePreviewOnly();
            scheduleAutosave();
        }
        return;
    }

    const bgPreset = e.target.closest('[data-bg-preset]');
    if (bgPreset) {
        try {
            const p = JSON.parse(bgPreset.dataset.bgPreset);
            comp.data.bgType = p.bgType;
            comp.data.bgGradientFrom = p.from;
            comp.data.bgGradientTo = p.to;
            comp.data.textColor = p.text;
            renderComponentList();
            updatePreviewOnly();
            scheduleAutosave();
        } catch {
            // ignore
        }
        return;
    }

    const setBtn = e.target.closest('[data-set-field]');
    if (setBtn) {
        const field = setBtn.dataset.setField;
        const val = setBtn.dataset.setValue;
        comp.data[field] = val;
        if (comp.type === 'link' && field === 'linkType') {
            if (val === 'whatsapp') comp.data.icon = 'whatsapp';
            if (val === 'email') comp.data.icon = 'email';
        }
        renderComponentList();
        updatePreviewOnly();
        scheduleAutosave();
        return;
    }

    const boolBtn = e.target.closest('[data-toggle-bool]');
    if (boolBtn) {
        const f = boolBtn.dataset.toggleBool;
        comp.data[f] = !comp.data[f];
        renderComponentList();
        updatePreviewOnly();
        scheduleAutosave();
        return;
    }

    if (e.target.closest('[data-toggle-shadow]')) {
        comp.data.shadow = comp.data.shadow === false;
        renderComponentList();
        updatePreviewOnly();
        scheduleAutosave();
        return;
    }

    const addArr = e.target.closest('[data-add-array]');
    if (addArr) {
        const arrName = addArr.dataset.addArray;
        comp.data[arrName] = comp.data[arrName] || [];
        if (arrName === 'items') {
            comp.data.items.push({ id: `hl-${Date.now()}`, platform: 'instagram', url: 'https://instagram.com/', label: 'Instagram' });
        } else if (arrName === 'slides') {
            comp.data.slides.push({ id: `slide-${Date.now()}`, image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=900&q=80', caption: '', url: '' });
        }
        renderComponentList();
        updatePreviewOnly();
        scheduleAutosave();
        return;
    }

    const remArr = e.target.closest('[data-remove-array]');
    if (remArr) {
        const arrName = remArr.dataset.removeArray;
        const idx = Number(remArr.dataset.idx);
        comp.data[arrName] = (comp.data[arrName] || []).filter((_, i) => i !== idx);
        renderComponentList();
        updatePreviewOnly();
        scheduleAutosave();
        return;
    }

    const cropExist = e.target.closest('[data-crop-existing]');
    if (cropExist) {
        const field = cropExist.dataset.cropExisting;
        const src = comp.data[field];
        if (!src) return;
        const allowed = cropExist.dataset.allowed ? cropExist.dataset.allowed.split(',') : null;
        cropper.open({
            src,
            isObjectUrl: false,
            fileName: `${field}.jpg`,
            defaultAspect: cropExist.dataset.aspect || '1:1',
            allowedAspects: allowed,
            circular: cropExist.dataset.circular === '1',
            title: cropExist.dataset.title || 'Crop Gambar',
            onConfirm: async (file) => {
                const res = await uploadFile(file);
                comp.data[field] = res.url;
                renderComponentList();
                updatePreviewOnly();
                scheduleAutosave();
            },
        });
        return;
    }

    const cropHlink = e.target.closest('[data-crop-hlink]');
    if (cropHlink) {
        const idx = Number(cropHlink.dataset.cropHlink);
        const src = comp.data.items?.[idx]?.customIcon;
        if (!src) return;
        cropper.open({
            src,
            isObjectUrl: false,
            fileName: `social-icon-${idx + 1}.jpg`,
            defaultAspect: '1:1',
            allowedAspects: ['1:1'],
            title: 'Crop Ikon Sosial',
            onConfirm: async (file) => {
                const res = await uploadFile(file);
                comp.data.items[idx].customIcon = res.url;
                renderComponentList();
                updatePreviewOnly();
                scheduleAutosave();
            },
        });
        return;
    }

    const cropSlide = e.target.closest('[data-crop-slide]');
    if (cropSlide) {
        const idx = Number(cropSlide.dataset.cropSlide);
        const src = comp.data.slides?.[idx]?.image;
        if (!src) return;
        cropper.open({
            src,
            isObjectUrl: false,
            fileName: `slide-${idx + 1}.jpg`,
            defaultAspect: '16:10',
            title: 'Crop Gambar Slider',
            onConfirm: async (file) => {
                const res = await uploadFile(file);
                comp.data.slides[idx].image = res.url;
                renderComponentList();
                updatePreviewOnly();
                scheduleAutosave();
            },
        });
    }
});

// Live input inside expanded editor (NO full re-render so text selection & focus stay intact!)
listEl.addEventListener('input', (e) => {
    const body = e.target.closest('[data-editor-body]');
    if (!body) return;
    const comp = payload.components.find((c) => c.id === body.dataset.editorBody);
    if (!comp) return;

    if (e.target.dataset.field) {
        const field = e.target.dataset.field;
        let val = e.target.value;
        if (field === 'waNumber') {
            val = val.replace(/\D/g, '');
            e.target.value = val;
        }
        if (field === 'bgOverlay' || field === 'animSpeed') {
            val = parseFloat(val);
        }
        comp.data[field] = val;
        if (comp.type === 'link') {
            if (comp.data.linkType === 'whatsapp') comp.data.url = buildWhatsAppUrl(comp.data.waNumber, comp.data.waMessage);
            if (comp.data.linkType === 'email') comp.data.url = buildMailtoUrl(comp.data.emailAddress);
        }
        // Sync paired color/text inputs
        if (['color', 'bgColor', 'iconColor', 'bgGradientFrom', 'bgGradientTo', 'textColor', 'cardBg', 'cardText', 'accentColor', 'digitColor', 'animBase', 'animColor1', 'animColor2'].includes(field)) {
            body.querySelectorAll(`[data-field="${field}"]`).forEach((inp) => {
                if (inp !== e.target) inp.value = e.target.value;
            });
        }
    } else if (e.target.dataset.array) {
        const arr = e.target.dataset.array;
        const idx = Number(e.target.dataset.idx);
        const sub = e.target.dataset.sub;
        if (comp.data[arr]?.[idx]) {
            comp.data[arr][idx][sub] = e.target.value;
            if (sub === 'platform') {
                const p = SOCIAL_PLATFORMS.find((x) => x.id === e.target.value);
                if (p) comp.data[arr][idx].label = p.label;
            }
        }
    }

    // Update row title summary live
    const meta = COMPONENT_TYPES[comp.type];
    const sumEl = listEl.querySelector(`[data-row-summary="${comp.id}"]`);
    if (sumEl && meta) {
        sumEl.innerHTML = `${escapeHtml(meta.label)} : <span class="font-normal text-slate-600">${escapeHtml(meta.getSummary(comp.data))}</span>`;
    }

    updatePreviewOnly();
    scheduleAutosave();
});

listEl.addEventListener('change', async (e) => {
    const body = e.target.closest('[data-editor-body]');
    if (!body) return;
    const comp = payload.components.find((c) => c.id === body.dataset.editorBody);
    if (!comp) return;

    if (e.target.dataset.rerender === '1') {
        if (e.target.dataset.array) {
            const arr = e.target.dataset.array;
            const idx = Number(e.target.dataset.idx);
            const sub = e.target.dataset.sub;
            if (comp.data[arr]?.[idx]) {
                comp.data[arr][idx][sub] = e.target.value;
                if (sub === 'platform') {
                    const p = SOCIAL_PLATFORMS.find((x) => x.id === e.target.value);
                    if (p) {
                        comp.data[arr][idx].label = p.label;
                        comp.data[arr][idx].color = p.color;
                    }
                }
            }
        } else {
            const field = e.target.dataset.field;
            comp.data[field] = e.target.value;
            if (field === 'icon' && e.target.value !== 'custom') {
                const p = SOCIAL_PLATFORMS.find((x) => x.id === e.target.value);
                if (p) comp.data.color = p.color;
            }
        }
        renderComponentList();
        updatePreviewOnly();
        scheduleAutosave();
        return;
    }

    if (e.target.dataset.uploadHlink !== undefined) {
        const file = e.target.files?.[0];
        if (!file) return;
        const idx = Number(e.target.dataset.uploadHlink);
        e.target.value = '';
        cropper.open({
            src: URL.createObjectURL(file),
            isObjectUrl: true,
            fileName: file.name,
            defaultAspect: '1:1',
            allowedAspects: ['1:1'],
            title: 'Crop Ikon Sosial',
            onConfirm: async (croppedFile) => {
                const res = await uploadFile(croppedFile);
                comp.data.items[idx].customIcon = res.url;
                renderComponentList();
                updatePreviewOnly();
                scheduleAutosave();
            },
        });
        return;
    }

    if (e.target.dataset.uploadCrop) {
        const file = e.target.files?.[0];
        if (!file) return;
        const field = e.target.dataset.uploadCrop;
        const aspect = e.target.dataset.aspect || '1:1';
        const allowed = e.target.dataset.allowed ? e.target.dataset.allowed.split(',') : null;
        const circular = e.target.dataset.circular === '1';
        const title = e.target.dataset.title || 'Crop Gambar';
        e.target.value = '';
        cropper.open({
            src: URL.createObjectURL(file),
            isObjectUrl: true,
            fileName: file.name,
            defaultAspect: aspect,
            allowedAspects: allowed,
            circular,
            title,
            onConfirm: async (croppedFile) => {
                const res = await uploadFile(croppedFile);
                comp.data[field] = res.url;
                renderComponentList();
                updatePreviewOnly();
                scheduleAutosave();
            },
        });
        return;
    }

    if (e.target.dataset.uploadSlide !== undefined) {
        const file = e.target.files?.[0];
        if (!file) return;
        const idx = Number(e.target.dataset.uploadSlide);
        e.target.value = '';
        cropper.open({
            src: URL.createObjectURL(file),
            isObjectUrl: true,
            fileName: file.name,
            defaultAspect: '16:10',
            title: 'Crop Gambar Slider',
            onConfirm: async (croppedFile) => {
                const res = await uploadFile(croppedFile);
                comp.data.slides[idx].image = res.url;
                renderComponentList();
                updatePreviewOnly();
                scheduleAutosave();
            },
        });
        return;
    }

    if (e.target.dataset.uploadDoc) {
        const file = e.target.files?.[0];
        if (!file) return;
        e.target.value = '';
        try {
            const res = await uploadFile(file);
            comp.data.url = res.url;
            comp.data.fileName = res.name;
            renderComponentList();
            updatePreviewOnly();
            scheduleAutosave();
        } catch (err) {
            alert(err.message);
        }
    }
});

// --- Event Delegation: Settings Panel ---
settingsEl.addEventListener('click', (e) => {
    if (e.target.closest('[data-toggle-share]')) {
        payload.settings.showShareButton = payload.settings.showShareButton === false;
        renderSettingsPanel();
        updatePreviewOnly();
        scheduleAutosave();
        return;
    }

    if (e.target.closest('[data-toggle-footer]')) {
        payload.settings.showFooter = payload.settings.showFooter === false;
        renderSettingsPanel();
        updatePreviewOnly();
        scheduleAutosave();
        return;
    }

    const themeSet = e.target.closest('[data-theme-set]');
    if (themeSet) {
        payload.settings.theme = payload.settings.theme || {};
        payload.settings.theme[themeSet.dataset.themeSet] = themeSet.dataset.val;
        renderSettingsPanel();
        updatePreviewOnly();
        scheduleAutosave();
        return;
    }

    const cropExist = e.target.closest('[data-setting-crop-existing]');
    if (cropExist) {
        const target = cropExist.dataset.settingCropExisting;
        const src = target === 'bgImage' ? payload.settings.theme?.bgImage : payload.settings.seo?.[target];
        if (!src) return;
        const isFavicon = target === 'favicon';
        const aspect = target === 'bgImage' ? '9:16' : target === 'ogImage' ? '16:9' : '1:1';
        cropper.open({
            src,
            isObjectUrl: false,
            fileName: isFavicon ? 'favicon.png' : `${target}.jpg`,
            defaultAspect: aspect,
            allowedAspects: isFavicon ? ['1:1'] : null,
            preserveTransparency: isFavicon,
            outputSize: isFavicon ? 512 : 1200,
            title: isFavicon ? 'Crop Favicon (PNG Transparan)' : `Crop ${target}`,
            onConfirm: async (file) => {
                const res = await uploadFile(file);
                if (target === 'bgImage') {
                    payload.settings.theme = payload.settings.theme || {};
                    payload.settings.theme.bgImage = res.url;
                } else {
                    payload.settings.seo = payload.settings.seo || {};
                    payload.settings.seo[target] = res.url;
                }
                renderSettingsPanel();
                updatePreviewOnly();
                scheduleAutosave();
            },
        });
        return;
    }

    if (e.target.closest('#btn-open-qr-studio')) {
        openCurrentQrStudio();
        return;
    }

    if (e.target.closest('#btn-export-json')) {
        const exportObj = {
            megalink_version: '1.0',
            exported_at: new Date().toISOString(),
            settings: payload.settings || {},
            components: payload.components || [],
        };
        const filename = `eo-tokabe-${payload.settings?.slug || savedSlug || 'backup'}.json`;
        const blob = new Blob([JSON.stringify(exportObj, null, 2)], { type: 'application/json;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1500);
        importStatus = { type: 'success', text: `File ${filename} berhasil diunduh.` };
        renderSettingsPanel();
    }
});

async function uploadImportJsonFile(file) {
    if (!file) return;
    importStatus = { type: 'loading', text: `Mengupload & memvalidasi ${file.name}...` };
    renderSettingsPanel();
    setSaveBadge('saving', 'Importing...');

    try {
        const csrf = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';
        const fd = new FormData();
        fd.append('json_file', file);

        const res = await fetch(importUrl, {
            method: 'POST',
            headers: { 'X-CSRF-TOKEN': csrf, Accept: 'application/json' },
            body: fd,
        });
        const data = await res.json();
        if (!res.ok) {
            const firstErr = data?.errors ? Object.values(data.errors).flat()[0] : data?.message;
            throw new Error(firstErr || 'Gagal mengimpor file JSON.');
        }

        clearTimeout(saveTimer);
        payload = structuredClone(data.payload);
        savedSlug = data.slug || savedSlug;
        expandedId = null;
        confirmDeleteId = null;
        importStatus = { type: 'success', text: data.message || 'JSON berhasil diimpor & disimpan!' };

        renderComponentList();
        renderSettingsPanel();
        updatePreviewUrl();
        updatePreviewOnly();
        setSaveBadge('saved', 'Saved');
    } catch (err) {
        importStatus = { type: 'error', text: err.message || 'Gagal mengimpor file JSON.' };
        renderSettingsPanel();
        setSaveBadge('error', 'Gagal impor');
    }
}

settingsEl.addEventListener('dragover', (e) => {
    const dz = e.target.closest('#builder-import-dropzone');
    if (!dz) return;
    e.preventDefault();
    dz.classList.add('border-slate-900', 'bg-slate-100');
});
settingsEl.addEventListener('dragleave', (e) => {
    const dz = e.target.closest('#builder-import-dropzone');
    if (!dz) return;
    dz.classList.remove('border-slate-900', 'bg-slate-100');
});
settingsEl.addEventListener('drop', (e) => {
    const dz = e.target.closest('#builder-import-dropzone');
    if (!dz) return;
    e.preventDefault();
    dz.classList.remove('border-slate-900', 'bg-slate-100');
    const file = e.dataTransfer?.files?.[0];
    if (file) uploadImportJsonFile(file);
});

settingsEl.addEventListener('input', (e) => {
    if (e.target.dataset.setting === 'slug') {
        const clean = e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '');
        e.target.value = clean;
        payload.settings.slug = clean;
        scheduleAutosave();
        return;
    }
    if (e.target.dataset.setting === 'footerText' || e.target.dataset.setting === 'footerUrl') {
        payload.settings[e.target.dataset.setting] = e.target.value;
        updatePreviewOnly();
        scheduleAutosave();
        return;
    }
    if (e.target.dataset.theme) {
        const key = e.target.dataset.theme;
        payload.settings.theme = payload.settings.theme || {};
        payload.settings.theme[key] = key === 'bgOverlay' ? parseFloat(e.target.value) : e.target.value;
        settingsEl.querySelectorAll(`[data-theme="${key}"]`).forEach((inp) => {
            if (inp !== e.target) inp.value = e.target.value;
        });
        updatePreviewOnly();
        scheduleAutosave();
        return;
    }
    if (e.target.dataset.seo) {
        payload.settings.seo = payload.settings.seo || {};
        payload.settings.seo[e.target.dataset.seo] = e.target.value;
        scheduleAutosave();
    }
});

settingsEl.addEventListener('change', async (e) => {
    if (e.target.dataset.settingUpload) {
        const file = e.target.files?.[0];
        if (!file) return;
        const target = e.target.dataset.settingUpload;
        const isFavicon = target === 'favicon';
        const aspect = target === 'bgImage' ? '9:16' : target === 'ogImage' ? '16:9' : '1:1';
        e.target.value = '';

        // Direct upload for SVG favicon so vector transparency stays crisp
        if (isFavicon && (file.type === 'image/svg+xml' || /\.svg$/i.test(file.name))) {
            try {
                const res = await uploadFile(file);
                payload.settings.seo = payload.settings.seo || {};
                payload.settings.seo.favicon = res.url;
                renderSettingsPanel();
                scheduleAutosave();
            } catch (err) {
                alert(err.message);
            }
            return;
        }

        cropper.open({
            src: URL.createObjectURL(file),
            isObjectUrl: true,
            fileName: file.name,
            defaultAspect: aspect,
            allowedAspects: isFavicon ? ['1:1'] : null,
            preserveTransparency: isFavicon,
            outputSize: isFavicon ? 512 : 1200,
            title: isFavicon ? 'Crop Favicon (PNG Transparan)' : `Crop ${target}`,
            onConfirm: async (croppedFile) => {
                const res = await uploadFile(croppedFile);
                if (target === 'bgImage') {
                    payload.settings.theme = payload.settings.theme || {};
                    payload.settings.theme.bgImage = res.url;
                } else {
                    payload.settings.seo = payload.settings.seo || {};
                    payload.settings.seo[target] = res.url;
                }
                renderSettingsPanel();
                updatePreviewOnly();
                scheduleAutosave();
            },
        });
        return;
    }

    if (e.target.id === 'input-import-json') {
        const file = e.target.files?.[0];
        e.target.value = '';
        if (!file) return;
        uploadImportJsonFile(file);
    }
});

settingsEl.addEventListener('submit', async (e) => {
    if (e.target.id !== 'pw-form') return;
    e.preventDefault();
    const form = e.target;
    const msgEl = document.getElementById('pw-msg');
    const csrf = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';
    const body = Object.fromEntries(new FormData(form).entries());

    try {
        const res = await fetch('/admin/api/password', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': csrf, Accept: 'application/json' },
            body: JSON.stringify(body),
        });
        const data = await res.json();
        if (!res.ok) {
            const firstErr = data?.errors ? Object.values(data.errors).flat()[0] : data?.message;
            msgEl.textContent = firstErr || 'Gagal mengganti password.';
            msgEl.className = 'rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600';
        } else {
            msgEl.textContent = data.message;
            msgEl.className = 'rounded-lg bg-emerald-50 px-3 py-2 text-xs text-emerald-700';
            form.reset();
        }
    } catch {
        msgEl.textContent = 'Terjadi kesalahan jaringan.';
        msgEl.className = 'rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600';
    }
});

// --- Tabs & Mobile Switcher ---
document.querySelectorAll('[data-editor-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
        const tab = btn.dataset.editorTab;
        document.querySelectorAll('[data-editor-tab]').forEach((b) => {
            const active = b.dataset.editorTab === tab;
            b.setAttribute('aria-selected', String(active));
            b.className = `flex cursor-pointer items-center gap-2 border-b-2 py-3.5 text-sm font-semibold transition ${
                active ? 'border-slate-900 text-slate-900' : 'border-transparent text-slate-500 hover:text-slate-800'
            }`;
        });
        document.getElementById('tab-components').classList.toggle('hidden', tab !== 'components');
        document.getElementById('tab-settings').classList.toggle('hidden', tab !== 'settings');
        if (tab === 'settings') renderSettingsPanel();
    });
});

document.querySelectorAll('[data-mobile-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
        const view = btn.dataset.mobileTab;
        document.querySelectorAll('[data-mobile-tab]').forEach((b) => {
            const active = b.dataset.mobileTab === view;
            b.className = `flex cursor-pointer items-center justify-center gap-1.5 border-b-2 py-2.5 text-xs font-semibold ${
                active ? 'border-slate-900 bg-white text-slate-900' : 'border-transparent text-slate-500'
            }`;
        });
        document.getElementById('pane-editor').classList.toggle('hidden', view !== 'editor');
        document.getElementById('pane-preview').classList.toggle('hidden', view !== 'preview');
    });
});

// --- Add Component Modal ---
addModalGrid.innerHTML = Object.values(COMPONENT_TYPES)
    .filter((c) => c.addable)
    .map(
        (item) => `
        <button type="button" data-pick-type="${item.type}" class="group flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 text-left transition hover:border-slate-900 hover:bg-slate-50">
            <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700 group-hover:bg-slate-900 group-hover:text-white">${uiIconSvg(item.type, 'h-5 w-5')}</span>
            <div class="min-w-0">
                <div class="text-sm font-semibold text-slate-900">${escapeHtml(item.label)}</div>
                <p class="mt-0.5 text-xs leading-snug text-slate-500">${escapeHtml(item.description)}</p>
            </div>
        </button>`
    )
    .join('');

const closeAddModal = () => {
    addModal.classList.add('hidden');
    addModal.classList.remove('flex');
};

btnAdd.addEventListener('click', () => {
    if (payload.components.length >= maxComponents) return;
    addModal.classList.remove('hidden');
    addModal.classList.add('flex');
});
addModal.querySelectorAll('[data-add-close]').forEach((el) => el.addEventListener('click', closeAddModal));
addModal.addEventListener('click', (e) => {
    if (e.target === addModal) closeAddModal();
    const pick = e.target.closest('[data-pick-type]');
    if (!pick) return;
    const comp = createComponent(pick.dataset.pickType, payload.components.length);
    payload.components.push(comp);
    expandedId = comp.id;
    closeAddModal();
    renderComponentList();
    updatePreviewOnly();
    scheduleAutosave();
});

// Preview QR & Share buttons
document.getElementById('preview-qr-btn')?.addEventListener('click', openCurrentQrStudio);

previewShareBtn.addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText(previewUrlLink.href);
        previewShareText.textContent = 'Copied';
        setTimeout(() => { previewShareText.textContent = 'Share'; }, 2000);
    } catch {
        // ignore
    }
});

// Initial render
initModernColorPicker();
renderComponentList();
updatePreviewUrl();
updatePreviewOnly();
