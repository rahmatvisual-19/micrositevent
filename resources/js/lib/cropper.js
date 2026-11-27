const ASPECT_PRESETS = [
    { id: '1:1', label: '1:1', ratio: 1 },
    { id: '16:10', label: '16:10', ratio: 16 / 10 },
    { id: '16:9', label: '16:9', ratio: 16 / 9 },
    { id: '3:1', label: '3:1', ratio: 3 },
    { id: '4:3', label: '4:3', ratio: 4 / 3 },
    { id: '9:16', label: '9:16', ratio: 9 / 16 },
];

function getCropBoxSize(ratio) {
    let w = 360;
    let h = w / ratio;
    if (h > 300) {
        h = 300;
        w = h * ratio;
    }
    return { width: Math.round(w), height: Math.round(h) };
}

export function createImageCropper() {
    const modal = document.getElementById('crop-modal');
    const titleEl = document.getElementById('crop-modal-title');
    const boxEl = document.getElementById('crop-box');
    const imgEl = document.getElementById('crop-img');
    const errorEl = document.getElementById('crop-error');
    const aspectsEl = document.getElementById('crop-aspects');
    const zoomInput = document.getElementById('crop-zoom');
    const zoomLabel = document.getElementById('crop-zoom-label');
    const rotateBtn = document.getElementById('crop-rotate');
    const resetBtn = document.getElementById('crop-reset');
    const confirmBtn = document.getElementById('crop-confirm');

    let state = {
        src: '',
        isObjectUrl: false,
        fileName: 'image.jpg',
        aspectId: '1:1',
        allowedAspects: null,
        circular: false,
        preserveTransparency: false,
        outputSize: 1200,
        zoom: 1,
        rotation: 0,
        offset: { x: 0, y: 0 },
        imgMeta: null,
        onConfirm: null,
    };

    let drag = null;

    const getPreset = () => ASPECT_PRESETS.find((p) => p.id === state.aspectId) || ASPECT_PRESETS[0];

    const calcMetrics = () => {
        const preset = getPreset();
        const box = getCropBoxSize(preset.ratio);
        const effW = state.imgMeta ? (state.rotation % 180 !== 0 ? state.imgMeta.natH : state.imgMeta.natW) : 1;
        const effH = state.imgMeta ? (state.rotation % 180 !== 0 ? state.imgMeta.natW : state.imgMeta.natH) : 1;
        const baseScale = state.imgMeta ? Math.max(box.width / effW, box.height / effH) : 1;
        const scale = baseScale * state.zoom;
        return { preset, box, effW, effH, scale };
    };

    const clampOffset = (x, y) => {
        const { box, effW, effH, scale } = calcMetrics();
        const maxX = Math.max(0, (effW * scale - box.width) / 2);
        const maxY = Math.max(0, (effH * scale - box.height) / 2);
        return {
            x: Math.min(maxX, Math.max(-maxX, x)),
            y: Math.min(maxY, Math.max(-maxY, y)),
        };
    };

    const render = () => {
        const { box, scale } = calcMetrics();
        state.offset = clampOffset(state.offset.x, state.offset.y);

        boxEl.style.width = `${box.width}px`;
        boxEl.style.height = `${box.height}px`;
        boxEl.classList.toggle('rounded-full', state.circular && state.aspectId === '1:1');
        boxEl.classList.toggle('rounded-xl', !(state.circular && state.aspectId === '1:1'));
        boxEl.classList.toggle('qr-checkerboard', Boolean(state.preserveTransparency));
        boxEl.classList.toggle('bg-slate-900', !state.preserveTransparency);

        if (state.imgMeta) {
            imgEl.style.width = `${state.imgMeta.natW}px`;
            imgEl.style.height = `${state.imgMeta.natH}px`;
            imgEl.style.transform = `translate(-50%, -50%) translate(${state.offset.x}px, ${state.offset.y}px) rotate(${state.rotation}deg) scale(${scale})`;
        }

        zoomInput.value = String(state.zoom);
        zoomLabel.textContent = `${Math.round(state.zoom * 100)}%`;

        const visiblePresets = state.allowedAspects?.length
            ? ASPECT_PRESETS.filter((p) => state.allowedAspects.includes(p.id))
            : ASPECT_PRESETS;

        if (visiblePresets.length <= 1) {
            const only = visiblePresets[0] || ASPECT_PRESETS[0];
            aspectsEl.innerHTML = `<span class="text-[11px] font-semibold text-slate-500">Rasio Frame:</span><span class="rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-white">${only.label}</span>`;
        } else {
            aspectsEl.innerHTML =
                `<span class="mr-1 text-[11px] font-semibold text-slate-500">Rasio:</span>` +
                visiblePresets
                    .map((p) => {
                        const active = p.id === state.aspectId;
                        return `<button type="button" data-aspect="${p.id}" class="cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                            active ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }">${p.label}</button>`;
                    })
                    .join('');
        }
    };

    const showError = (msg) => {
        errorEl.textContent = msg || '';
        errorEl.classList.toggle('hidden', !msg);
    };

    const close = () => {
        if (state.isObjectUrl && state.src) URL.revokeObjectURL(state.src);
        state.src = '';
        state.imgMeta = null;
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    };

    // Build aspect buttons once
    aspectsEl.innerHTML =
        `<span class="mr-1 text-[11px] font-semibold text-slate-500">Rasio:</span>` +
        ASPECT_PRESETS.map(
            (p) => `<button type="button" data-aspect="${p.id}">${p.label}</button>`
        ).join('');

    aspectsEl.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-aspect]');
        if (!btn) return;
        state.aspectId = btn.dataset.aspect;
        render();
    });

    imgEl.addEventListener('load', () => {
        state.imgMeta = { natW: imgEl.naturalWidth, natH: imgEl.naturalHeight };
        state.offset = { x: 0, y: 0 };
        state.zoom = 1;
        confirmBtn.disabled = false;
        render();
    });

    imgEl.addEventListener('error', () => {
        showError('Gagal memuat gambar untuk di-crop.');
        confirmBtn.disabled = true;
    });

    boxEl.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        boxEl.setPointerCapture(e.pointerId);
        drag = { sx: e.clientX, sy: e.clientY, ox: state.offset.x, oy: state.offset.y };
    });
    boxEl.addEventListener('pointermove', (e) => {
        if (!drag) return;
        state.offset = clampOffset(drag.ox + (e.clientX - drag.sx), drag.oy + (e.clientY - drag.sy));
        render();
    });
    boxEl.addEventListener('pointerup', () => { drag = null; });
    boxEl.addEventListener('pointercancel', () => { drag = null; });
    boxEl.addEventListener('wheel', (e) => {
        e.preventDefault();
        const delta = e.deltaY < 0 ? 0.1 : -0.1;
        state.zoom = Math.min(3.5, Math.max(1, +(state.zoom + delta).toFixed(2)));
        render();
    }, { passive: false });

    zoomInput.addEventListener('input', () => {
        state.zoom = parseFloat(zoomInput.value);
        render();
    });
    rotateBtn.addEventListener('click', () => {
        state.rotation = (state.rotation + 90) % 360;
        render();
    });
    resetBtn.addEventListener('click', () => {
        state.zoom = 1;
        state.rotation = 0;
        state.offset = { x: 0, y: 0 };
        render();
    });

    modal.querySelectorAll('[data-crop-close]').forEach((el) => el.addEventListener('click', close));
    modal.addEventListener('click', (e) => {
        if (e.target === modal) close();
    });

    confirmBtn.addEventListener('click', async () => {
        if (!state.imgMeta || !state.onConfirm) return;
        confirmBtn.disabled = true;
        const origText = confirmBtn.textContent;
        confirmBtn.textContent = 'Memproses...';
        showError('');

        try {
            const { preset, box, scale } = calcMetrics();
            const maxDim = Number(state.outputSize) || 1200;
            let outW = maxDim;
            let outH = Math.round(outW / preset.ratio);
            if (outH > maxDim) {
                outH = maxDim;
                outW = Math.round(outH * preset.ratio);
            }

            const canvas = document.createElement('canvas');
            canvas.width = outW;
            canvas.height = outH;
            const ctx = canvas.getContext('2d');
            const pixelRatio = outW / box.width;
            const drawScale = scale * pixelRatio;

            if (state.preserveTransparency) {
                ctx.clearRect(0, 0, outW, outH);
            } else {
                ctx.fillStyle = '#ffffff';
                ctx.fillRect(0, 0, outW, outH);
            }
            ctx.save();
            ctx.translate(outW / 2 + state.offset.x * pixelRatio, outH / 2 + state.offset.y * pixelRatio);
            ctx.rotate((state.rotation * Math.PI) / 180);
            ctx.drawImage(
                imgEl,
                (-state.imgMeta.natW * drawScale) / 2,
                (-state.imgMeta.natH * drawScale) / 2,
                state.imgMeta.natW * drawScale,
                state.imgMeta.natH * drawScale
            );
            ctx.restore();

            const mimeType = state.preserveTransparency ? 'image/png' : 'image/jpeg';
            const ext = state.preserveTransparency ? 'png' : 'jpg';
            const blob = await new Promise((resolve, reject) => {
                canvas.toBlob(
                    (b) => (b ? resolve(b) : reject(new Error('Gagal memproses hasil crop.'))),
                    mimeType,
                    state.preserveTransparency ? undefined : 0.92
                );
            });

            const base = (state.fileName || 'image').replace(/\.[^.]+$/, '');
            const file = new File([blob], `${base}-cropped.${ext}`, { type: mimeType });
            await state.onConfirm(file);
            close();
        } catch (err) {
            showError(
                err?.name === 'SecurityError'
                    ? 'Gambar dari URL eksternal ini tidak mengizinkan crop (CORS). Silakan upload file langsung.'
                    : err.message || 'Gagal memotong gambar.'
            );
        } finally {
            confirmBtn.disabled = false;
            confirmBtn.textContent = origText;
        }
    });

    return {
        open({ src, isObjectUrl = false, fileName = 'image.jpg', defaultAspect = '1:1', allowedAspects = null, circular = false, preserveTransparency = false, outputSize = 1200, title = 'Crop Gambar', onConfirm }) {
            state = {
                src,
                isObjectUrl,
                fileName,
                aspectId: defaultAspect,
                allowedAspects,
                circular,
                preserveTransparency,
                outputSize,
                zoom: 1,
                rotation: 0,
                offset: { x: 0, y: 0 },
                imgMeta: null,
                onConfirm,
            };
            titleEl.textContent = title;
            showError('');
            confirmBtn.disabled = true;
            if (src.startsWith('http')) imgEl.crossOrigin = 'anonymous';
            else imgEl.removeAttribute('crossOrigin');
            imgEl.src = src;
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            render();
        },
    };
}
