import { downloadVCard } from './lib/vcard';
import { mountAnimatedBackground } from './lib/animatedBg';

export function initPublicInteractions(root = document, { isPreview = false } = {}) {
    const container = root.querySelector?.('#microsite-root') || root;
    const slug = container?.dataset?.slug || '';
    const publicUrl = container?.dataset?.publicUrl || window.location.href;

    // 1. Share button
    const shareBtn = root.querySelector?.('#public-share-btn');
    if (shareBtn && !shareBtn.dataset.bound) {
        shareBtn.dataset.bound = '1';
        shareBtn.addEventListener('click', async () => {
            const labelEl = shareBtn.querySelector('[data-share-label]');
            if (!isPreview && navigator.share) {
                try {
                    await navigator.share({ title: document.title, url: publicUrl });
                    return;
                } catch {
                    // fallback to copy
                }
            }
            try {
                await navigator.clipboard.writeText(publicUrl);
                if (labelEl) {
                    const prev = labelEl.textContent;
                    labelEl.textContent = 'Tersalin!';
                    setTimeout(() => {
                        labelEl.textContent = prev;
                    }, 2000);
                }
            } catch {
                // ignore
            }
        });
    }

    // 2. Image Sliders (smooth horizontal slide + smooth adaptive height + autoplay)
    root.querySelectorAll?.('[data-slider]').forEach((slider) => {
        if (slider.dataset.bound) return;
        slider.dataset.bound = '1';

        const viewport = slider.querySelector('[data-slider-viewport]');
        const track = slider.querySelector('[data-slider-track]');
        const slides = Array.from(slider.querySelectorAll('[data-slide]'));
        const dots = Array.from(slider.querySelectorAll('[data-slider-dot]'));
        const counter = slider.querySelector('[data-slider-counter]');
        if (!slides.length) return;

        let current = 0;
        const autoplayMs = Number(slider.dataset.autoplay || 3500);
        let timer = null;

        const syncHeight = () => {
            const activeSlide = slides[current];
            if (viewport && activeSlide) {
                const h = activeSlide.offsetHeight;
                if (h > 0) viewport.style.height = `${h}px`;
            }
        };

        // Re-sync height when any slide image finishes loading
        slides.forEach((slide, i) => {
            const img = slide.querySelector('img');
            if (img && !img.complete) {
                img.addEventListener('load', () => {
                    if (i === current) syncHeight();
                });
            }
        });

        const show = (nextIdx) => {
            current = (nextIdx + slides.length) % slides.length;
            if (track) {
                track.style.transform = `translateX(-${current * 100}%)`;
            }
            syncHeight();
            dots.forEach((dot, i) => {
                dot.classList.toggle('w-6', i === current);
                dot.classList.toggle('opacity-95', i === current);
                dot.classList.toggle('w-1.5', i !== current);
                dot.classList.toggle('opacity-45', i !== current);
            });
            if (counter) counter.textContent = `${current + 1} / ${slides.length}`;
        };

        // Initial height measurement
        requestAnimationFrame(syncHeight);
        window.addEventListener('resize', syncHeight);

        if (slides.length <= 1) return;

        const stopAuto = () => {
            if (timer) {
                clearInterval(timer);
                timer = null;
            }
        };

        const startAuto = () => {
            stopAuto();
            if (autoplayMs > 0) {
                timer = setInterval(() => {
                    if (!document.body.contains(slider)) {
                        stopAuto();
                        window.removeEventListener('resize', syncHeight);
                        return;
                    }
                    show(current + 1);
                }, autoplayMs);
            }
        };

        slider.querySelector('[data-slider-prev]')?.addEventListener('click', () => {
            show(current - 1);
            startAuto();
        });
        slider.querySelector('[data-slider-next]')?.addEventListener('click', () => {
            show(current + 1);
            startAuto();
        });
        dots.forEach((dot) => {
            dot.addEventListener('click', () => {
                show(Number(dot.dataset.sliderDot || 0));
                startAuto();
            });
        });

        slider.addEventListener('mouseenter', stopAuto);
        slider.addEventListener('mouseleave', startAuto);

        let startX = null;
        slider.addEventListener('touchstart', (e) => {
            stopAuto();
            startX = e.touches[0].clientX;
        }, { passive: true });
        slider.addEventListener('touchend', (e) => {
            if (startX !== null) {
                const delta = e.changedTouches[0].clientX - startX;
                if (Math.abs(delta) > 40) show(delta < 0 ? current + 1 : current - 1);
            }
            startX = null;
            startAuto();
        }, { passive: true });

        startAuto();
    });

    // 3. Countdowns
    const countdownEls = Array.from(root.querySelectorAll?.('[data-countdown]') || []);
    const updateCountdowns = () => {
        const now = Date.now();
        countdownEls.forEach((el) => {
            const target = new Date(el.dataset.countdown || '').getTime();
            const grid = el.querySelector('[data-countdown-grid]');
            const expiredEl = el.querySelector('[data-countdown-expired]');
            if (Number.isNaN(target)) return;

            const diff = target - now;
            if (diff <= 0) {
                grid?.classList.add('hidden');
                expiredEl?.classList.remove('hidden');
                return;
            }
            grid?.classList.remove('hidden');
            expiredEl?.classList.add('hidden');

            const pad = (n) => String(n).padStart(2, '0');
            const vals = {
                days: String(Math.floor(diff / 86400000)),
                hours: pad(Math.floor((diff / 3600000) % 24)),
                minutes: pad(Math.floor((diff / 60000) % 60)),
                seconds: pad(Math.floor((diff / 1000) % 60)),
            };
            Object.entries(vals).forEach(([k, v]) => {
                const targetNode = el.querySelector(`[data-cd="${k}"]`);
                if (targetNode && targetNode.textContent !== v) {
                    targetNode.textContent = v;
                    targetNode.classList.remove('cd-digit-bump');
                    void targetNode.offsetWidth;
                    targetNode.classList.add('cd-digit-bump');
                }
            });
        });
    };
    if (countdownEls.length > 0) {
        updateCountdowns();
        const cdTimer = setInterval(() => {
            const alive = countdownEls.some((el) => document.body.contains(el));
            if (!alive) {
                clearInterval(cdTimer);
                return;
            }
            updateCountdowns();
        }, 1000);
    }

    // 4. vCard Download
    root.querySelectorAll?.('[data-vcard]').forEach((btn) => {
        if (btn.dataset.bound) return;
        btn.dataset.bound = '1';
        btn.addEventListener('click', () => {
            try {
                const contact = JSON.parse(btn.dataset.vcard || '{}');
                downloadVCard(contact);
            } catch {
                // ignore
            }
        });
    });

    // 5. Click Tracking (only on real public page)
    if (!isPreview && slug) {
        const csrf = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';
        root.querySelectorAll?.('[data-track-id]').forEach((el) => {
            if (el.dataset.trackBound) return;
            el.dataset.trackBound = '1';
            el.addEventListener('click', () => {
                const id = el.dataset.trackId;
                if (!id) return;
                fetch(`/api/microsite/${encodeURIComponent(slug)}/click/${encodeURIComponent(id)}`, {
                    method: 'POST',
                    headers: { 'X-CSRF-TOKEN': csrf, Accept: 'application/json' },
                    keepalive: true,
                }).catch(() => {});
            });
        });
    }
}

// Auto-init when loaded on public Blade page
if (document.getElementById('microsite-root')) {
    const bootPublic = () => {
        initPublicInteractions(document);
        const bgLayer = document.getElementById('public-bg-layer');
        if (bgLayer?.dataset?.animBgConfig) {
            try {
                mountAnimatedBackground(bgLayer, JSON.parse(bgLayer.dataset.animBgConfig));
            } catch {
                // ignore invalid JSON
            }
        }
    };
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bootPublic);
    } else {
        bootPublic();
    }
}
