export const ANIMATED_BG_PRESETS = [
    {
        id: 'aurora',
        name: 'Aurora',
        desc: 'Cahaya utara mengalir lembut',
        base: '#050816',
        c1: '#00f5d4',
        c2: '#7c3aed',
    },
    {
        id: 'silk',
        name: 'Silk',
        desc: 'Lipatan kain satin berkilau',
        base: '#120824',
        c1: '#8b5cf6',
        c2: '#ec4899',
    },
    {
        id: 'particles',
        name: 'Particles',
        desc: 'Partikel bintang & konstelasi',
        base: '#070b18',
        c1: '#38bdf8',
        c2: '#a855f7',
    },
    {
        id: 'waves',
        name: 'Line Waves',
        desc: 'Gelombang garis neon ritmis',
        base: '#060a14',
        c1: '#06b6d4',
        c2: '#3b82f6',
    },
    {
        id: 'squares',
        name: 'Moving Grid',
        desc: 'Grid kotak futuristik bergerak',
        base: '#09090f',
        c1: '#22d3ee',
        c2: '#6366f1',
    },
    {
        id: 'beams',
        name: 'Light Beams',
        desc: 'Sorotan sinar cahaya menyapu',
        base: '#06070d',
        c1: '#38bdf8',
        c2: '#f472b6',
    },
    {
        id: 'lightning',
        name: 'Lightning',
        desc: 'Kilatan petir plasma dinamis',
        base: '#05060f',
        c1: '#60a5fa',
        c2: '#c084fc',
    },
    {
        id: 'hyperspeed',
        name: 'Hyperspeed',
        desc: 'Lintasan cahaya warp 3D',
        base: '#04050c',
        c1: '#06b6d4',
        c2: '#f43f5e',
    },
    {
        id: 'orb',
        name: 'Glowing Orbs',
        desc: 'Bola cahaya mesh melayang',
        base: '#0b0a1a',
        c1: '#f59e0b',
        c2: '#ec4899',
    },
    {
        id: 'matrix',
        name: 'Cyber Rain',
        desc: 'Hujan kode digital cyberpunk',
        base: '#030a06',
        c1: '#10b981',
        c2: '#06b6d4',
    },
];

function hexToRgba(hex, alpha = 1) {
    const clean = String(hex || '#06b6d4').replace('#', '').trim();
    const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
    if (!/^[0-9a-fA-F]{6}$/.test(full)) return `rgba(6,182,212,${alpha})`;
    const r = parseInt(full.slice(0, 2), 16);
    const g = parseInt(full.slice(2, 4), 16);
    const b = parseInt(full.slice(4, 6), 16);
    return `rgba(${r},${g},${b},${alpha})`;
}

const activeControllers = new WeakMap();

export function stopAnimatedBackground(container) {
    if (!container) return;
    const prev = activeControllers.get(container);
    if (prev) {
        prev.stop();
        activeControllers.delete(container);
    }
    const oldCanvas = container.querySelector('canvas[data-anim-bg]');
    if (oldCanvas) oldCanvas.remove();
}

export function mountAnimatedBackground(container, config = {}) {
    if (!container) return;
    stopAnimatedBackground(container);

    const presetMeta = ANIMATED_BG_PRESETS.find((p) => p.id === config.animPreset) || ANIMATED_BG_PRESETS[0];
    const preset = presetMeta.id;
    const base = config.animBase || presetMeta.base;
    const c1 = config.animColor1 || presetMeta.c1;
    const c2 = config.animColor2 || presetMeta.c2;
    const speed = Math.max(0.2, Math.min(3, Number(config.animSpeed || 1)));

    const canvas = document.createElement('canvas');
    canvas.dataset.animBg = preset;
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;';
    container.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 1;
    let h = 1;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = null;
    let running = true;
    let t = 0;
    let lastTs = performance.now();

    const resize = () => {
        const rect = container.getBoundingClientRect();
        w = Math.max(1, Math.round(rect.width));
        h = Math.max(1, Math.round(rect.height));
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(container);
    resize();

    // Per-preset persistent state
    const particles = Array.from({ length: 55 }, () => ({
        x: Math.random(),
        y: Math.random(),
        vx: (Math.random() - 0.5) * 0.00035,
        vy: (Math.random() - 0.5) * 0.00035,
        r: 1.2 + Math.random() * 2.4,
        phase: Math.random() * Math.PI * 2,
        alt: Math.random() > 0.5,
    }));

    const stars = Array.from({ length: 85 }, () => ({
        x: (Math.random() - 0.5) * 2,
        y: (Math.random() - 0.5) * 2,
        z: Math.random(),
        alt: Math.random() > 0.5,
    }));

    const matrixCols = Array.from({ length: 36 }, () => Math.random() * 30);
    const matrixChars = '01アイウエオカキクケコABCDEF#$%';

    let boltCooldown = 0;
    let boltSegments = [];
    let boltAlpha = 0;

    const generateBolt = () => {
        const segs = [];
        let x = w * (0.2 + Math.random() * 0.6);
        let y = 0;
        const steps = 14;
        for (let i = 0; i < steps; i++) {
            const nx = x + (Math.random() - 0.5) * (w * 0.18);
            const ny = y + h / steps;
            segs.push([x, y, nx, ny, 2.2]);
            if (Math.random() > 0.62) {
                const bx = nx + (Math.random() - 0.5) * (w * 0.24);
                const by = ny + (h / steps) * 1.4;
                segs.push([nx, ny, bx, by, 1]);
            }
            x = nx;
            y = ny;
        }
        return segs;
    };

    const drawFrame = (now) => {
        if (!running || !document.body.contains(canvas)) {
            stop();
            return;
        }
        const dt = Math.min(0.05, (now - lastTs) / 1000);
        lastTs = now;
        t += dt * speed;

        if (preset === 'aurora') {
            ctx.fillStyle = base;
            ctx.fillRect(0, 0, w, h);
            ctx.globalCompositeOperation = 'screen';
            for (let i = 0; i < 3; i++) {
                const col = i % 2 === 0 ? c1 : c2;
                const yBase = h * (0.18 + i * 0.22);
                const grad = ctx.createLinearGradient(0, yBase - 120, 0, yBase + 160);
                grad.addColorStop(0, hexToRgba(col, 0));
                grad.addColorStop(0.45, hexToRgba(col, 0.36));
                grad.addColorStop(1, hexToRgba(col, 0));
                ctx.fillStyle = grad;
                ctx.beginPath();
                ctx.moveTo(0, h);
                for (let x = 0; x <= w; x += 18) {
                    const wave =
                        Math.sin(x * 0.008 + t * (0.7 + i * 0.25) + i * 2) * 46 +
                        Math.cos(x * 0.014 - t * 0.5 + i) * 24;
                    ctx.lineTo(x, yBase + wave);
                }
                ctx.lineTo(w, h);
                ctx.closePath();
                ctx.fill();
            }
            ctx.globalCompositeOperation = 'source-over';
        } else if (preset === 'silk') {
            ctx.fillStyle = base;
            ctx.fillRect(0, 0, w, h);
            for (let i = 0; i < 8; i++) {
                const ratio = i / 7;
                const grad = ctx.createLinearGradient(0, 0, w, h);
                grad.addColorStop(0, hexToRgba(c1, 0.16 + ratio * 0.12));
                grad.addColorStop(0.5, hexToRgba(c2, 0.22));
                grad.addColorStop(1, hexToRgba(c1, 0.08));
                ctx.fillStyle = grad;
                ctx.beginPath();
                ctx.moveTo(0, h);
                for (let x = 0; x <= w; x += 20) {
                    const y =
                        h * (0.12 + ratio * 0.85) +
                        Math.sin(x * 0.011 + t * 0.8 + i * 0.9) * 34 +
                        Math.cos(x * 0.006 - t * 0.5 + i) * 22;
                    ctx.lineTo(x, y);
                }
                ctx.lineTo(w, h);
                ctx.closePath();
                ctx.fill();
            }
        } else if (preset === 'particles') {
            ctx.fillStyle = base;
            ctx.fillRect(0, 0, w, h);
            const pts = particles.map((p) => {
                p.x = (p.x + p.vx * speed * 16 + 1) % 1;
                p.y = (p.y + p.vy * speed * 16 + 1) % 1;
                return { x: p.x * w, y: p.y * h, r: p.r, phase: p.phase, alt: p.alt };
            });
            for (let i = 0; i < pts.length; i++) {
                for (let j = i + 1; j < pts.length; j++) {
                    const dx = pts[i].x - pts[j].x;
                    const dy = pts[i].y - pts[j].y;
                    const dist = Math.hypot(dx, dy);
                    if (dist < 105) {
                        ctx.strokeStyle = hexToRgba(pts[i].alt ? c1 : c2, (1 - dist / 105) * 0.28);
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(pts[i].x, pts[i].y);
                        ctx.lineTo(pts[j].x, pts[j].y);
                        ctx.stroke();
                    }
                }
            }
            pts.forEach((p) => {
                const alpha = 0.45 + 0.55 * Math.sin(t * 2.2 + p.phase);
                ctx.fillStyle = hexToRgba(p.alt ? c1 : c2, alpha);
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fill();
            });
        } else if (preset === 'waves') {
            ctx.fillStyle = base;
            ctx.fillRect(0, 0, w, h);
            const lines = 11;
            for (let i = 0; i < lines; i++) {
                const y0 = (h / (lines + 1)) * (i + 1);
                ctx.strokeStyle = hexToRgba(i % 2 === 0 ? c1 : c2, 0.24 + (i / lines) * 0.35);
                ctx.lineWidth = 1.6;
                ctx.beginPath();
                for (let x = 0; x <= w; x += 12) {
                    const y =
                        y0 +
                        Math.sin(x * 0.015 + t * 1.4 + i * 0.55) * 22 +
                        Math.cos(x * 0.008 - t * 0.9 + i) * 12;
                    if (x === 0) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                }
                ctx.stroke();
            }
        } else if (preset === 'squares') {
            ctx.fillStyle = base;
            ctx.fillRect(0, 0, w, h);
            const size = 38;
            const ox = (t * 24) % size;
            const oy = (t * 24) % size;
            for (let x = -size; x < w + size; x += size) {
                for (let y = -size; y < h + size; y += size) {
                    const gx = Math.floor((x + ox) / size);
                    const gy = Math.floor((y + oy) / size);
                    const pulse = Math.sin(gx * 0.7 + gy * 0.9 + t * 1.8);
                    if (pulse > 0.65) {
                        ctx.fillStyle = hexToRgba((gx + gy) % 2 === 0 ? c1 : c2, (pulse - 0.65) * 0.55);
                        ctx.fillRect(x + ox + 1, y + oy + 1, size - 2, size - 2);
                    }
                    ctx.strokeStyle = hexToRgba(c1, 0.14);
                    ctx.lineWidth = 1;
                    ctx.strokeRect(x + ox, y + oy, size, size);
                }
            }
        } else if (preset === 'beams') {
            ctx.fillStyle = base;
            ctx.fillRect(0, 0, w, h);
            ctx.globalCompositeOperation = 'screen';
            for (let i = 0; i < 6; i++) {
                const shift = Math.sin(t * (0.55 + i * 0.12) + i * 1.7) * (w * 0.25);
                const x = (w / 5) * i + shift;
                const beamW = 55 + (i % 3) * 28;
                const grad = ctx.createLinearGradient(x - beamW, 0, x + beamW, h);
                grad.addColorStop(0, hexToRgba(i % 2 === 0 ? c1 : c2, 0));
                grad.addColorStop(0.5, hexToRgba(i % 2 === 0 ? c1 : c2, 0.28));
                grad.addColorStop(1, hexToRgba(i % 2 === 0 ? c1 : c2, 0));
                ctx.fillStyle = grad;
                ctx.beginPath();
                ctx.moveTo(x - beamW, 0);
                ctx.lineTo(x + beamW, 0);
                ctx.lineTo(x + beamW - h * 0.35, h);
                ctx.lineTo(x - beamW - h * 0.35, h);
                ctx.closePath();
                ctx.fill();
            }
            ctx.globalCompositeOperation = 'source-over';
        } else if (preset === 'lightning') {
            ctx.fillStyle = hexToRgba(base, 0.32);
            ctx.fillRect(0, 0, w, h);
            // Ambient storm glow
            const glow = ctx.createRadialGradient(w * 0.5, h * 0.2, 10, w * 0.5, h * 0.3, w * 0.8);
            glow.addColorStop(0, hexToRgba(c2, 0.08 + boltAlpha * 0.2));
            glow.addColorStop(1, 'transparent');
            ctx.fillStyle = glow;
            ctx.fillRect(0, 0, w, h);

            boltCooldown -= dt * speed;
            if (boltCooldown <= 0) {
                boltSegments = generateBolt();
                boltAlpha = 1;
                boltCooldown = 0.7 + Math.random() * 1.3;
            }
            if (boltAlpha > 0.02) {
                boltSegments.forEach(([x1, y1, x2, y2, lw]) => {
                    ctx.strokeStyle = hexToRgba(c1, boltAlpha);
                    ctx.shadowColor = c2;
                    ctx.shadowBlur = 14;
                    ctx.lineWidth = lw;
                    ctx.beginPath();
                    ctx.moveTo(x1, y1);
                    ctx.lineTo(x2, y2);
                    ctx.stroke();
                });
                ctx.shadowBlur = 0;
                boltAlpha *= 0.88;
            }
        } else if (preset === 'hyperspeed') {
            ctx.fillStyle = hexToRgba(base, 0.35);
            ctx.fillRect(0, 0, w, h);
            const cx = w / 2;
            const cy = h / 2;
            stars.forEach((s) => {
                const prevZ = s.z;
                s.z -= dt * 0.55 * speed;
                if (s.z <= 0.02) {
                    s.x = (Math.random() - 0.5) * 2;
                    s.y = (Math.random() - 0.5) * 2;
                    s.z = 1;
                    return;
                }
                const sx = cx + (s.x / s.z) * (w * 0.45);
                const sy = cy + (s.y / s.z) * (h * 0.45);
                const px = cx + (s.x / prevZ) * (w * 0.45);
                const py = cy + (s.y / prevZ) * (h * 0.45);
                ctx.strokeStyle = hexToRgba(s.alt ? c1 : c2, Math.min(1, (1 - s.z) * 1.2));
                ctx.lineWidth = Math.max(1, (1 - s.z) * 2.8);
                ctx.beginPath();
                ctx.moveTo(px, py);
                ctx.lineTo(sx, sy);
                ctx.stroke();
            });
        } else if (preset === 'orb') {
            ctx.fillStyle = base;
            ctx.fillRect(0, 0, w, h);
            ctx.globalCompositeOperation = 'screen';
            const orbs = [
                { cx: 0.3, cy: 0.28, rx: 0.22, ry: 0.16, sp: 0.7, rad: 0.52, col: c1 },
                { cx: 0.72, cy: 0.68, rx: 0.2, ry: 0.22, sp: -0.6, rad: 0.56, col: c2 },
                { cx: 0.55, cy: 0.45, rx: 0.18, ry: 0.2, sp: 0.9, rad: 0.42, col: c1 },
            ];
            orbs.forEach((o, i) => {
                const x = w * (o.cx + Math.cos(t * o.sp + i) * o.rx);
                const y = h * (o.cy + Math.sin(t * o.sp * 1.1 + i * 2) * o.ry);
                const r = Math.max(w, h) * o.rad;
                const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
                grad.addColorStop(0, hexToRgba(o.col, 0.55));
                grad.addColorStop(0.5, hexToRgba(o.col, 0.16));
                grad.addColorStop(1, 'transparent');
                ctx.fillStyle = grad;
                ctx.fillRect(0, 0, w, h);
            });
            ctx.globalCompositeOperation = 'source-over';
        } else if (preset === 'matrix') {
            ctx.fillStyle = hexToRgba(base, 0.18);
            ctx.fillRect(0, 0, w, h);
            const colW = Math.max(14, w / matrixCols.length);
            ctx.font = '600 13px ui-monospace, monospace';
            matrixCols.forEach((row, i) => {
                const ch = matrixChars[Math.floor(Math.random() * matrixChars.length)];
                ctx.fillStyle = hexToRgba(i % 3 === 0 ? c2 : c1, 0.85);
                ctx.fillText(ch, i * colW, row * 16);
                matrixCols[i] += dt * 11 * speed;
                if (matrixCols[i] * 16 > h && Math.random() > 0.96) {
                    matrixCols[i] = 0;
                }
            });
        }

        rafId = requestAnimationFrame(drawFrame);
    };

    const stop = () => {
        running = false;
        if (rafId) cancelAnimationFrame(rafId);
        ro.disconnect();
    };

    activeControllers.set(container, { stop });
    rafId = requestAnimationFrame(drawFrame);
}
