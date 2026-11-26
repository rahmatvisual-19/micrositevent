import QRCode from 'qrcode';
import { escapeHtml } from './icons';

const FG_SWATCHES = [
    { label: 'Hitam', hex: '#0f172a' },
    { label: 'Putih', hex: '#ffffff' },
    { label: 'Biru', hex: '#1d4ed8' },
    { label: 'Emerald', hex: '#059669' },
    { label: 'Merah', hex: '#dc2626' },
    { label: 'Ungu', hex: '#7c3aed' },
    { label: 'Emas', hex: '#b45309' },
];

const BG_SWATCHES = [
    { label: 'Putih', hex: '#ffffff' },
    { label: 'Krem', hex: '#fefce8' },
    { label: 'Abu', hex: '#f1f5f9' },
    { label: 'Navy', hex: '#0f172a' },
    { label: 'Hitam', hex: '#000000' },
    { label: 'Emerald', hex: '#022c22' },
];

function isFinderModule(r, c, count) {
    const inTopLeft = r < 7 && c < 7;
    const inTopRight = r < 7 && c >= count - 7;
    const inBottomLeft = r >= count - 7 && c < 7;
    return inTopLeft || inTopRight || inBottomLeft;
}

function drawRoundedRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
    ctx.fill();
}

export function renderQrToCanvas(canvas, url, opts = {}) {
    const size = Number(opts.size) || 1024;
    const fgColor = opts.fgColor || '#0f172a';
    const bgColor = opts.bgColor || '#ffffff';
    const transparent = Boolean(opts.transparent);
    const dotStyle = opts.dotStyle || 'square'; // square | rounded | dots
    const quietZone = transparent ? 2 : 3;

    const qr = QRCode.create(url || 'https://example.com', { errorCorrectionLevel: 'H' });
    const count = qr.modules.size;
    const totalModules = count + quietZone * 2;
    const cell = size / totalModules;

    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, size, size);

    if (!transparent) {
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, size, size);
    }

    ctx.fillStyle = fgColor;

    // Draw finder patterns cleanly for maximum scan accuracy
    const drawFinder = (startRow, startCol) => {
        const x = (startCol + quietZone) * cell;
        const y = (startRow + quietZone) * cell;
        const outer = 7 * cell;
        const innerCut = 5 * cell;
        const center = 3 * cell;

        if (dotStyle === 'square') {
            ctx.fillStyle = fgColor;
            ctx.fillRect(x, y, outer, outer);
            if (transparent) {
                ctx.clearRect(x + cell, y + cell, innerCut, innerCut);
            } else {
                ctx.fillStyle = bgColor;
                ctx.fillRect(x + cell, y + cell, innerCut, innerCut);
            }
            ctx.fillStyle = fgColor;
            ctx.fillRect(x + 2 * cell, y + 2 * cell, center, center);
        } else {
            const outerR = dotStyle === 'dots' ? cell * 2.1 : cell * 1.4;
            const innerR = dotStyle === 'dots' ? cell * 1.4 : cell * 0.9;
            const centerR = dotStyle === 'dots' ? cell * 1.1 : cell * 0.65;

            ctx.fillStyle = fgColor;
            drawRoundedRect(ctx, x, y, outer, outer, outerR);

            if (transparent) {
                ctx.save();
                ctx.globalCompositeOperation = 'destination-out';
                drawRoundedRect(ctx, x + cell, y + cell, innerCut, innerCut, innerR);
                ctx.restore();
            } else {
                ctx.fillStyle = bgColor;
                drawRoundedRect(ctx, x + cell, y + cell, innerCut, innerCut, innerR);
            }

            ctx.fillStyle = fgColor;
            drawRoundedRect(ctx, x + 2 * cell, y + 2 * cell, center, center, centerR);
        }
    };

    drawFinder(0, 0);
    drawFinder(0, count - 7);
    drawFinder(count - 7, 0);

    // Draw data modules
    ctx.fillStyle = fgColor;
    for (let r = 0; r < count; r++) {
        for (let c = 0; c < count; c++) {
            if (isFinderModule(r, c, count)) continue;
            if (!qr.modules.get(r, c)) continue;

            const x = (c + quietZone) * cell;
            const y = (r + quietZone) * cell;

            if (dotStyle === 'dots') {
                ctx.beginPath();
                ctx.arc(x + cell / 2, y + cell / 2, cell * 0.43, 0, Math.PI * 2);
                ctx.fill();
            } else if (dotStyle === 'rounded') {
                const pad = cell * 0.06;
                drawRoundedRect(ctx, x + pad, y + pad, cell - pad * 2, cell - pad * 2, cell * 0.34);
            } else {
                // Slight 0.4px overlap eliminates hairline subpixel gaps
                ctx.fillRect(x, y, cell + 0.4, cell + 0.4);
            }
        }
    }
}

export function createQrStudio() {
    let state = {
        url: '',
        slug: 'microsite',
        name: 'Microsite',
        fgColor: '#0f172a',
        bgColor: '#ffffff',
        transparent: false,
        dotStyle: 'rounded',
        size: 1024,
    };

    let modalEl = document.getElementById('qr-studio-modal');
    if (!modalEl) {
        modalEl = document.createElement('div');
        modalEl.id = 'qr-studio-modal';
        modalEl.className = 'fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/60 p-3 sm:p-5 backdrop-blur-xs';
        modalEl.setAttribute('role', 'dialog');
        modalEl.setAttribute('aria-modal', 'true');
        document.body.appendChild(modalEl);
    }

    const close = () => {
        modalEl.classList.add('hidden');
        modalEl.classList.remove('flex');
    };

    const downloadPng = (transparentOverride) => {
        const isTransparent = typeof transparentOverride === 'boolean' ? transparentOverride : state.transparent;
        const offscreen = document.createElement('canvas');
        renderQrToCanvas(offscreen, state.url, {
            ...state,
            transparent: isTransparent,
        });
        const suffix = isTransparent ? 'transparan' : 'background';
        const filename = `qr-${state.slug || 'microsite'}-${suffix}.png`;
        const a = document.createElement('a');
        a.href = offscreen.toDataURL('image/png');
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();

        const toast = modalEl.querySelector('#qr-download-toast');
        if (toast) {
            toast.textContent = `Berhasil mengunduh ${filename} (${state.size}×${state.size}px)`;
            toast.classList.remove('hidden');
            setTimeout(() => toast.classList.add('hidden'), 3000);
        }
    };

    const drawPreview = () => {
        const canvas = modalEl.querySelector('#qr-preview-canvas');
        const box = modalEl.querySelector('#qr-preview-box');
        if (!canvas) return;
        renderQrToCanvas(canvas, state.url, {
            ...state,
            size: 640,
        });
        if (box) {
            box.classList.toggle('qr-checkerboard', state.transparent);
            box.style.backgroundColor = state.transparent ? '' : '#f8fafc';
        }
    };

    const render = () => {
        modalEl.innerHTML = `
            <div class="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">
                <!-- Header -->
                <div class="flex shrink-0 items-center justify-between border-b border-slate-200 px-6 py-4">
                    <div>
                        <h2 class="text-base font-extrabold tracking-tight text-slate-900">QR Code Studio</h2>
                        <p class="text-xs text-slate-500">Kustomisasi warna & ekspor QR Code PNG untuk poster, banner, atau materi event.</p>
                    </div>
                    <button type="button" data-qr-close class="cursor-pointer rounded-xl p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-5 w-5"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                    </button>
                </div>

                <!-- Body -->
                <div class="grid flex-1 grid-cols-1 gap-6 overflow-y-auto p-6 md:grid-cols-12">
                    <!-- Left: Preview -->
                    <div class="flex flex-col items-center justify-center md:col-span-5">
                        <div id="qr-preview-box" class="flex aspect-square w-full max-w-[240px] items-center justify-center overflow-hidden rounded-2xl border border-slate-200 p-3 shadow-inner ${state.transparent ? 'qr-checkerboard' : 'bg-slate-50'}">
                            <canvas id="qr-preview-canvas" class="h-full w-full rounded-lg"></canvas>
                        </div>
                        <div class="mt-3 w-full max-w-[240px] text-center">
                            <div class="truncate text-xs font-bold text-slate-900">${escapeHtml(state.name)}</div>
                            <div class="mt-0.5 truncate rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-[10px] text-slate-600">${escapeHtml(state.url)}</div>
                        </div>
                        <p id="qr-download-toast" class="mt-2.5 hidden rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-center text-[11px] font-medium text-emerald-700"></p>
                    </div>

                    <!-- Right: Controls -->
                    <div class="space-y-4 md:col-span-7">
                        <!-- Background Mode -->
                        <div>
                            <label class="mb-1.5 block text-xs font-bold text-slate-700">Mode Background</label>
                            <div class="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1">
                                <button type="button" data-qr-transparent="0" class="cursor-pointer rounded-lg py-2 text-xs font-semibold transition ${!state.transparent ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'}">
                                    Dengan Background
                                </button>
                                <button type="button" data-qr-transparent="1" class="cursor-pointer rounded-lg py-2 text-xs font-semibold transition ${state.transparent ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'}">
                                    Tanpa Background
                                </button>
                            </div>
                        </div>

                        <!-- QR Foreground Color -->
                        <div>
                            <label class="mb-1.5 block text-xs font-bold text-slate-700">Warna QR Code</label>
                            <div class="flex items-center gap-2">
                                <input type="color" id="qr-fg-color" value="${escapeHtml(state.fgColor)}" class="h-9 w-11 cursor-pointer rounded-lg border border-slate-300 bg-white p-0.5">
                                <input type="text" id="qr-fg-hex" value="${escapeHtml(state.fgColor)}" maxlength="7" class="w-28 rounded-lg border border-slate-300 px-2.5 py-2 font-mono text-xs font-semibold uppercase text-slate-900 focus:border-slate-900 focus:outline-none">
                                <div class="flex flex-wrap items-center gap-1.5">
                                    ${FG_SWATCHES.map(
                                        (s) => `
                                        <button type="button" title="${s.label}" data-qr-fg="${s.hex}" class="h-6 w-6 cursor-pointer rounded-full border transition hover:scale-110 ${state.fgColor.toLowerCase() === s.hex ? 'ring-2 ring-slate-900 ring-offset-1' : 'border-slate-300'}" style="background:${s.hex}"></button>
                                    `
                                    ).join('')}
                                </div>
                            </div>
                        </div>

                        <!-- Background Color (only when not transparent) -->
                        <div class="${state.transparent ? 'opacity-45 pointer-events-none' : ''}">
                            <label class="mb-1.5 flex items-center justify-between text-xs font-bold text-slate-700">
                                <span>Warna Background</span>
                                ${state.transparent ? '<span class="text-[10px] font-medium text-slate-400">Nonaktif (Mode Transparan)</span>' : ''}
                            </label>
                            <div class="flex items-center gap-2">
                                <input type="color" id="qr-bg-color" value="${escapeHtml(state.bgColor)}" class="h-9 w-11 cursor-pointer rounded-lg border border-slate-300 bg-white p-0.5">
                                <input type="text" id="qr-bg-hex" value="${escapeHtml(state.bgColor)}" maxlength="7" class="w-28 rounded-lg border border-slate-300 px-2.5 py-2 font-mono text-xs font-semibold uppercase text-slate-900 focus:border-slate-900 focus:outline-none">
                                <div class="flex flex-wrap items-center gap-1.5">
                                    ${BG_SWATCHES.map(
                                        (s) => `
                                        <button type="button" title="${s.label}" data-qr-bg="${s.hex}" class="h-6 w-6 cursor-pointer rounded-full border transition hover:scale-110 ${state.bgColor.toLowerCase() === s.hex ? 'ring-2 ring-slate-900 ring-offset-1' : 'border-slate-300'}" style="background:${s.hex}"></button>
                                    `
                                    ).join('')}
                                </div>
                            </div>
                        </div>

                        <!-- Dot Style & Export Size -->
                        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <div>
                                <label class="mb-1.5 block text-xs font-bold text-slate-700">Gaya Modul QR</label>
                                <div class="grid grid-cols-3 gap-1">
                                    ${[
                                        ['square', 'Kotak'],
                                        ['rounded', 'Bulat'],
                                        ['dots', 'Titik'],
                                    ].map(
                                        ([id, lbl]) => `
                                        <button type="button" data-qr-dot="${id}" class="cursor-pointer rounded-lg border py-1.5 text-[11px] font-semibold transition ${state.dotStyle === id ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'}">${lbl}</button>
                                    `
                                    ).join('')}
                                </div>
                            </div>

                            <div>
                                <label class="mb-1.5 block text-xs font-bold text-slate-700">Resolusi PNG</label>
                                <div class="grid grid-cols-3 gap-1">
                                    ${[
                                        [512, '512px'],
                                        [1024, '1024px'],
                                        [2048, '2048px'],
                                    ].map(
                                        ([sz, lbl]) => `
                                        <button type="button" data-qr-size="${sz}" class="cursor-pointer rounded-lg border py-1.5 text-[11px] font-semibold transition ${state.size === sz ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'}">${lbl}</button>
                                    `
                                    ).join('')}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Footer Export Buttons -->
                <div class="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50/80 px-6 py-3.5">
                    <button type="button" data-qr-close class="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-100">
                        Tutup
                    </button>
                    <div class="flex flex-wrap items-center gap-2">
                        <button type="button" id="btn-qr-dl-transparent" class="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-100 active:scale-[0.98]">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-3.5 w-3.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
                            PNG Transparan
                        </button>
                        <button type="button" id="btn-qr-dl-bg" class="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-slate-800 active:scale-[0.98]">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-3.5 w-3.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
                            PNG Dengan Background
                        </button>
                    </div>
                </div>
            </div>
        `;

        drawPreview();
    };

    // Delegate events on modal once
    modalEl.addEventListener('click', (e) => {
        if (e.target === modalEl || e.target.closest('[data-qr-close]')) {
            close();
            return;
        }
        const tBtn = e.target.closest('[data-qr-transparent]');
        if (tBtn) {
            state.transparent = tBtn.dataset.qrTransparent === '1';
            render();
            return;
        }
        const fgBtn = e.target.closest('[data-qr-fg]');
        if (fgBtn) {
            state.fgColor = fgBtn.dataset.qrFg;
            render();
            return;
        }
        const bgBtn = e.target.closest('[data-qr-bg]');
        if (bgBtn) {
            state.bgColor = bgBtn.dataset.qrBg;
            render();
            return;
        }
        const dotBtn = e.target.closest('[data-qr-dot]');
        if (dotBtn) {
            state.dotStyle = dotBtn.dataset.qrDot;
            render();
            return;
        }
        const sizeBtn = e.target.closest('[data-qr-size]');
        if (sizeBtn) {
            state.size = Number(sizeBtn.dataset.qrSize);
            render();
            return;
        }
        if (e.target.closest('#btn-qr-dl-transparent')) {
            downloadPng(true);
            return;
        }
        if (e.target.closest('#btn-qr-dl-bg')) {
            downloadPng(false);
        }
    });

    modalEl.addEventListener('input', (e) => {
        if (e.target.id === 'qr-fg-color') {
            state.fgColor = e.target.value;
            const hex = modalEl.querySelector('#qr-fg-hex');
            if (hex) hex.value = state.fgColor;
            drawPreview();
        } else if (e.target.id === 'qr-fg-hex') {
            const val = e.target.value.trim();
            if (/^#[0-9a-fA-F]{6}$/.test(val)) {
                state.fgColor = val;
                const picker = modalEl.querySelector('#qr-fg-color');
                if (picker) picker.value = val;
                drawPreview();
            }
        } else if (e.target.id === 'qr-bg-color') {
            state.bgColor = e.target.value;
            const hex = modalEl.querySelector('#qr-bg-hex');
            if (hex) hex.value = state.bgColor;
            drawPreview();
        } else if (e.target.id === 'qr-bg-hex') {
            const val = e.target.value.trim();
            if (/^#[0-9a-fA-F]{6}$/.test(val)) {
                state.bgColor = val;
                const picker = modalEl.querySelector('#qr-bg-color');
                if (picker) picker.value = val;
                drawPreview();
            }
        }
    });

    return {
        open({ url, slug, name }) {
            state.url = url || window.location.origin;
            state.slug = slug || 'microsite';
            state.name = name || slug || 'Microsite';
            render();
            modalEl.classList.remove('hidden');
            modalEl.classList.add('flex');
        },
        close,
    };
}
