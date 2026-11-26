const CURATED_SWATCHES = [
    '#ffffff', '#f8fafc', '#e2e8f0', '#94a3b8', '#334155', '#0f172a',
    '#000000', '#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16',
    '#10b981', '#14b8a6', '#06b6d4', '#0ea5e9', '#3b82f6', '#2563eb',
    '#4f46e5', '#7c3aed', '#a855f7', '#d946ef', '#ec4899', '#e11d48',
];

function clamp(v, min, max) {
    return Math.min(max, Math.max(min, v));
}

function hexToRgb(hex) {
    const clean = String(hex || '#0f172a').replace('#', '').trim();
    const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
    if (!/^[0-9a-fA-F]{6}$/.test(full)) return { r: 15, g: 23, b: 42 };
    return {
        r: parseInt(full.slice(0, 2), 16),
        g: parseInt(full.slice(2, 4), 16),
        b: parseInt(full.slice(4, 6), 16),
    };
}

function rgbToHex(r, g, b) {
    const h = (n) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, '0');
    return `#${h(r)}${h(g)}${h(b)}`;
}

function rgbToHsv(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const d = max - min;
    let h = 0;
    if (d !== 0) {
        if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
        else if (max === g) h = ((b - r) / d + 2) * 60;
        else h = ((r - g) / d + 4) * 60;
    }
    const s = max === 0 ? 0 : d / max;
    return { h, s, v: max };
}

function hsvToRgb(h, s, v) {
    const c = v * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = v - c;
    let r = 0, g = 0, b = 0;
    if (h < 60) [r, g, b] = [c, x, 0];
    else if (h < 120) [r, g, b] = [x, c, 0];
    else if (h < 180) [r, g, b] = [0, c, x];
    else if (h < 240) [r, g, b] = [0, x, c];
    else if (h < 300) [r, g, b] = [x, 0, c];
    else [r, g, b] = [c, 0, x];
    return { r: (r + m) * 255, g: (g + m) * 255, b: (b + m) * 255 };
}

export function initModernColorPicker() {
    let activeInput = null;
    let hsv = { h: 220, s: 0.7, v: 0.8 };
    const recent = [];

    const pop = document.createElement('div');
    pop.id = 'modern-color-picker';
    pop.className = 'fixed z-[100] hidden w-[264px] select-none rounded-2xl border border-slate-200 bg-white p-3.5 shadow-2xl shadow-slate-900/20';
    pop.innerHTML = `
        <div class="mb-2.5 flex items-center justify-between">
            <span class="text-xs font-bold text-slate-800">Pilih Warna</span>
            <button type="button" data-cp-close class="cursor-pointer rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700" aria-label="Tutup">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-3.5 w-3.5"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>
        </div>

        <!-- 2D Saturation / Brightness Board -->
        <div data-cp-sv class="relative h-36 w-full cursor-crosshair overflow-hidden rounded-xl border border-slate-200 touch-none">
            <div data-cp-sv-white class="absolute inset-0" style="background:linear-gradient(to right,#fff,transparent)"></div>
            <div data-cp-sv-black class="absolute inset-0" style="background:linear-gradient(to top,#000,transparent)"></div>
            <div data-cp-sv-thumb class="pointer-events-none absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1.5px_rgba(15,23,42,0.55)]"></div>
        </div>

        <!-- Rainbow Hue Slider -->
        <div class="mt-3 flex items-center gap-2">
            <div data-cp-preview class="h-7 w-7 shrink-0 rounded-full border border-slate-200 shadow-inner"></div>
            <div data-cp-hue class="relative h-3.5 flex-1 cursor-pointer rounded-full touch-none" style="background:linear-gradient(to right,#f00 0%,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,#f00 100%)">
                <div data-cp-hue-thumb class="pointer-events-none absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-slate-900 shadow"></div>
            </div>
        </div>

        <!-- HEX input + Eyedropper -->
        <div class="mt-3 flex items-center gap-1.5">
            <span class="text-[11px] font-bold text-slate-400">HEX</span>
            <input type="text" data-cp-hex maxlength="7" class="min-w-0 flex-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-xs font-semibold text-slate-900 focus:border-slate-900 focus:bg-white focus:outline-none">
            ${window.EyeDropper ? `<button type="button" data-cp-eye title="Ambil warna dari layar" class="cursor-pointer rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-3.5 w-3.5"><path d="m2 22 1-1h3l9-9"/><path d="M3 21v-3l9-9"/><path d="m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z"/></svg></button>` : ''}
        </div>

        <!-- Curated Swatches -->
        <div class="mt-3 border-t border-slate-100 pt-2.5">
            <div class="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">Palet Cepat</div>
            <div data-cp-swatches class="grid grid-cols-8 gap-1.5">
                ${CURATED_SWATCHES.map((hex) => `<button type="button" data-cp-swatch="${hex}" title="${hex}" style="background:${hex}" class="h-6 w-6 cursor-pointer rounded-lg border border-black/10 transition hover:scale-110 active:scale-95"></button>`).join('')}
            </div>
        </div>

        <div data-cp-recent-wrap class="mt-2.5 hidden border-t border-slate-100 pt-2">
            <div class="mb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">Terakhir Dipakai</div>
            <div data-cp-recent class="flex flex-wrap gap-1.5"></div>
        </div>
    `;
    document.body.appendChild(pop);

    const svBox = pop.querySelector('[data-cp-sv]');
    const svThumb = pop.querySelector('[data-cp-sv-thumb]');
    const hueBar = pop.querySelector('[data-cp-hue]');
    const hueThumb = pop.querySelector('[data-cp-hue-thumb]');
    const previewDot = pop.querySelector('[data-cp-preview]');
    const hexInput = pop.querySelector('[data-cp-hex]');
    const recentWrap = pop.querySelector('[data-cp-recent-wrap]');
    const recentBox = pop.querySelector('[data-cp-recent]');

    const renderRecent = () => {
        if (!recent.length) {
            recentWrap.classList.add('hidden');
            return;
        }
        recentWrap.classList.remove('hidden');
        recentBox.innerHTML = recent
            .map((hex) => `<button type="button" data-cp-swatch="${hex}" title="${hex}" style="background:${hex}" class="h-6 w-6 cursor-pointer rounded-lg border border-black/10 transition hover:scale-110"></button>`)
            .join('');
    };

    const pushRecent = (hex) => {
        const lower = hex.toLowerCase();
        const idx = recent.indexOf(lower);
        if (idx !== -1) recent.splice(idx, 1);
        recent.unshift(lower);
        if (recent.length > 8) recent.pop();
        renderRecent();
    };

    const syncUI = (emit = false) => {
        const hueRgb = hsvToRgb(hsv.h, 1, 1);
        svBox.style.backgroundColor = rgbToHex(hueRgb.r, hueRgb.g, hueRgb.b);

        const curRgb = hsvToRgb(hsv.h, hsv.s, hsv.v);
        const curHex = rgbToHex(curRgb.r, curRgb.g, curRgb.b);

        svThumb.style.left = `${hsv.s * 100}%`;
        svThumb.style.top = `${(1 - hsv.v) * 100}%`;
        svThumb.style.backgroundColor = curHex;

        hueThumb.style.left = `${(hsv.h / 360) * 100}%`;
        hueThumb.style.backgroundColor = rgbToHex(hueRgb.r, hueRgb.g, hueRgb.b);

        previewDot.style.backgroundColor = curHex;
        if (document.activeElement !== hexInput) {
            hexInput.value = curHex;
        }

        if (emit && activeInput) {
            activeInput.value = curHex;
            activeInput.dispatchEvent(new Event('input', { bubbles: true }));
        }
    };

    const setFromHex = (hex, emit = true) => {
        const { r, g, b } = hexToRgb(hex);
        hsv = rgbToHsv(r, g, b);
        syncUI(emit);
    };

    const close = () => {
        if (activeInput) {
            pushRecent(activeInput.value);
            activeInput.dispatchEvent(new Event('change', { bubbles: true }));
        }
        activeInput = null;
        pop.classList.add('hidden');
    };

    const positionPopover = (anchor) => {
        const rect = anchor.getBoundingClientRect();
        const popW = 264;
        const popH = 355;
        let left = rect.left;
        let top = rect.bottom + 8;

        if (left + popW > window.innerWidth - 12) left = window.innerWidth - popW - 12;
        if (left < 12) left = 12;
        if (top + popH > window.innerHeight - 12) {
            top = Math.max(12, rect.top - popH - 8);
        }

        pop.style.left = `${Math.round(left)}px`;
        pop.style.top = `${Math.round(top)}px`;
    };

    // Drag SV
    let dragSV = false;
    const updateSV = (e) => {
        const rect = svBox.getBoundingClientRect();
        hsv.s = clamp((e.clientX - rect.left) / rect.width, 0, 1);
        hsv.v = clamp(1 - (e.clientY - rect.top) / rect.height, 0, 1);
        syncUI(true);
    };
    svBox.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        svBox.setPointerCapture(e.pointerId);
        dragSV = true;
        updateSV(e);
    });
    svBox.addEventListener('pointermove', (e) => { if (dragSV) updateSV(e); });
    svBox.addEventListener('pointerup', () => { dragSV = false; });

    // Drag Hue
    let dragHue = false;
    const updateHue = (e) => {
        const rect = hueBar.getBoundingClientRect();
        hsv.h = clamp(((e.clientX - rect.left) / rect.width) * 360, 0, 359.9);
        syncUI(true);
    };
    hueBar.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        hueBar.setPointerCapture(e.pointerId);
        dragHue = true;
        updateHue(e);
    });
    hueBar.addEventListener('pointermove', (e) => { if (dragHue) updateHue(e); });
    hueBar.addEventListener('pointerup', () => { dragHue = false; });

    // HEX direct input
    hexInput.addEventListener('input', () => {
        let val = hexInput.value.trim();
        if (!val.startsWith('#')) val = `#${val}`;
        if (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(val)) {
            setFromHex(val, true);
        }
    });

    // Swatch clicks & Eyedropper & Close
    pop.addEventListener('click', async (e) => {
        if (e.target.closest('[data-cp-close]')) {
            close();
            return;
        }
        const sw = e.target.closest('[data-cp-swatch]');
        if (sw) {
            setFromHex(sw.dataset.cpSwatch, true);
            pushRecent(sw.dataset.cpSwatch);
            return;
        }
        if (e.target.closest('[data-cp-eye]') && window.EyeDropper) {
            try {
                const dropper = new window.EyeDropper();
                const res = await dropper.open();
                if (res?.sRGBHex) {
                    setFromHex(res.sRGBHex, true);
                    pushRecent(res.sRGBHex);
                }
            } catch {
                // user cancelled
            }
        }
    });

    // Global interception of all <input type="color"> in admin
    document.addEventListener('click', (e) => {
        const colorInput = e.target.closest('input[type="color"]');
        if (colorInput) {
            e.preventDefault();
            if (activeInput === colorInput && !pop.classList.contains('hidden')) {
                close();
                return;
            }
            activeInput = colorInput;
            setFromHex(colorInput.value || '#0f172a', false);
            pop.classList.remove('hidden');
            positionPopover(colorInput);
            return;
        }

        if (!pop.classList.contains('hidden') && !pop.contains(e.target)) {
            close();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !pop.classList.contains('hidden')) close();
    });
}
