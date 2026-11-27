import { brandIconSvg, escapeHtml, SOCIAL_PLATFORMS } from './icons';
import { buildMailtoUrl, buildWhatsAppUrl } from './validators';
import { initPublicInteractions } from '../public';
import { mountAnimatedBackground, stopAnimatedBackground } from './animatedBg';

function loadGoogleFont(font) {
    if (!font) return;
    const id = `gfont-${font.replace(/\s+/g, '-').toLowerCase()}`;
    if (document.getElementById(id)) return;
    const link = document.createElement('link');
    link.id = id;
    link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css?family=${encodeURIComponent(font)}:400,500,600,700&display=swap`;
    document.head.appendChild(link);
}

function getButtonShapeClass(shape = 'rounded') {
    const map = {
        sharp: 'rounded-none',
        square: 'rounded-md',
        rounded: 'rounded-xl',
        soft: 'rounded-2xl',
        pill: 'rounded-full',
        leaf: 'rounded-tl-2xl rounded-br-2xl rounded-tr-sm rounded-bl-sm',
        cyber: 'btn-shape-cyber',
        bevel: 'btn-shape-bevel',
    };
    return map[shape] || 'rounded-xl';
}

function getButtonAppearance(buttonStyle = 'solid', color = '#0f172a') {
    const safe = escapeHtml(color || '#0f172a');
    switch (buttonStyle) {
        case 'outline':
            return {
                style: `--shape-border:${safe};border-color:${safe};color:${safe};background-color:rgba(255,255,255,0.92);`,
                extraClass: 'border-2 shadow-sm',
            };
        case 'soft':
            return {
                style: `--shape-border:color-mix(in srgb, ${safe} 45%, transparent);background-color:color-mix(in srgb, ${safe} 18%, #ffffff);color:${safe};border-color:color-mix(in srgb, ${safe} 35%, transparent);`,
                extraClass: 'border shadow-sm',
            };
        case 'glass':
            return {
                style: `--shape-border:rgba(255,255,255,0.45);background-color:color-mix(in srgb, ${safe} 42%, transparent);color:#ffffff;border-color:rgba(255,255,255,0.35);`,
                extraClass: 'border backdrop-blur-md shadow-md',
            };
        case 'shadow':
            return {
                style: `--shape-border:#0f172a;background-color:${safe};color:#ffffff;border-color:#0f172a;box-shadow:4px 4px 0px #0f172a;`,
                extraClass: 'border-2',
            };
        case 'offset':
            return {
                style: `--shape-border:${safe};background-color:#ffffff;color:${safe};border-color:${safe};box-shadow:4px 4px 0px ${safe};`,
                extraClass: 'border-2',
            };
        case 'gradient':
            return {
                style: `--shape-border:rgba(255,255,255,0.28);background-image:linear-gradient(135deg, ${safe}, color-mix(in srgb, ${safe} 65%, #000000));color:#ffffff;border-color:rgba(255,255,255,0.18);`,
                extraClass: 'border shadow-md',
            };
        case '3d':
            return {
                style: `--shape-border:color-mix(in srgb, ${safe} 55%, #000000);background-color:${safe};color:#ffffff;border-color:color-mix(in srgb, ${safe} 55%, #000000);`,
                extraClass: 'border-2 border-b-[5px] shadow-sm active:border-b-2 active:translate-y-0.5',
            };
        case 'neon':
            return {
                style: `--btn-c:${safe};`,
                extraClass: 'btn-fx-neon',
            };
        case 'neon_pulse':
            return {
                style: `--btn-c:${safe};`,
                extraClass: 'btn-fx-neon-pulse',
            };
        case 'cyberpunk':
            return {
                style: `--btn-c:${safe};`,
                extraClass: 'btn-fx-cyberpunk',
            };
        case 'holo':
            return {
                style: `--btn-c:${safe};`,
                extraClass: 'btn-fx-holo',
            };
        default:
            return {
                style: `background-color:${safe};color:#ffffff;border-color:transparent;`,
                extraClass: 'border-2 shadow-sm',
            };
    }
}

function getContrastColor(hex = '#ffffff') {
    const clean = String(hex || '').replace('#', '').trim();
    const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
    if (!/^[0-9a-fA-F]{6}$/.test(full)) return '#0f172a';
    const r = parseInt(full.slice(0, 2), 16);
    const g = parseInt(full.slice(2, 4), 16);
    const b = parseInt(full.slice(4, 6), 16);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.58 ? '#0f172a' : '#ffffff';
}

function renderBlock(c, buttonShapeClass, buttonStyle) {
    const d = c.data || {};
    const isOutline = buttonStyle === 'outline';

    switch (c.type) {
        case 'profile': {
            const layout = d.layout || 'card';
            const cardStyle = d.cardStyle || 'solid';
            const cardShape = d.cardShape || 'rounded';
            const avatarShape = d.avatarShape || 'circle';
            const cardBg = (d.cardBg || '').trim() || '#ffffff';
            const accent = (d.accentColor || '').trim() || '#06b6d4';
            const autoText = cardStyle === 'cyberpunk'
                ? '#f8fafc'
                : cardStyle === 'gradient'
                ? getContrastColor(accent)
                : getContrastColor(cardBg);
            const cardText = (d.cardText || '').trim() || autoText;
            const isLightCard = getContrastColor(cardBg) === '#0f172a';
            const borderCol = isLightCard ? 'rgba(15,23,42,0.1)' : 'rgba(255,255,255,0.16)';

            const cardShapeMap = {
                sharp: 'rounded-none',
                rounded: 'rounded-2xl',
                soft: 'rounded-3xl',
                cyber: 'btn-shape-cyber',
                bevel: 'btn-shape-bevel',
            };
            const cardShapeCls = cardShapeMap[cardShape] || 'rounded-2xl';

            const avatarShapeMap = {
                circle: 'rounded-full',
                rounded: 'rounded-2xl',
                square: 'rounded-md',
                cyber: 'btn-shape-cyber',
            };
            const avatarShapeCls = avatarShapeMap[avatarShape] || 'rounded-full';

            const styleClsMap = {
                glass: 'cd-style-glass',
                gradient: 'cd-style-gradient',
                neon: 'cd-style-neon',
                cyberpunk: 'cd-style-cyberpunk',
                brutal: 'cd-style-brutal',
            };
            const styleCls = styleClsMap[cardStyle] || 'border shadow-sm';

            const shapeBorderVar =
                cardStyle === 'brutal'
                    ? '#0f172a'
                    : cardStyle === 'glass' || cardStyle === 'gradient'
                    ? 'rgba(255,255,255,0.55)'
                    : ['neon', 'cyberpunk'].includes(cardStyle)
                    ? escapeHtml(accent)
                    : borderCol;

            const headerStyle =
                cardStyle === 'solid' || cardStyle === 'brutal'
                    ? `--cd-bg:${escapeHtml(cardBg)};--cd-a:${escapeHtml(accent)};--shape-border:${shapeBorderVar};background-color:${escapeHtml(cardBg)};color:${escapeHtml(cardText)};${cardStyle === 'solid' ? `border-color:${borderCol};` : ''}`
                    : `--cd-bg:${escapeHtml(cardBg)};--cd-a:${escapeHtml(accent)};--shape-border:${shapeBorderVar};color:${escapeHtml(cardText)};`;

            const avatarRing =
                cardStyle === 'brutal'
                    ? '#0f172a'
                    : ['neon', 'cyberpunk'].includes(cardStyle)
                    ? escapeHtml(accent)
                    : cardStyle === 'glass'
                    ? 'rgba(255,255,255,0.65)'
                    : escapeHtml(cardBg);

            const avatarImg = d.avatar
                ? `<img src="${escapeHtml(d.avatar)}" alt="Avatar" class="h-full w-full object-cover">`
                : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-10 w-10 text-slate-400"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`;

            if (layout === 'minimal') {
                const minGlow = ['neon', 'cyberpunk'].includes(cardStyle)
                    ? `filter:drop-shadow(0 0 12px ${escapeHtml(accent)});`
                    : cardStyle === 'brutal'
                    ? 'filter:drop-shadow(4px 4px 0px #0f172a);'
                    : '';
                return `
                <header style="color:${escapeHtml((d.cardText || '').trim() || 'inherit')};text-shadow:0 1px 4px rgba(0,0,0,0.65);" class="w-full py-3 text-center">
                    <div class="mb-3 flex justify-center">
                        <div style="border-color:${avatarRing};--shape-border:${avatarRing};${minGlow}" class="flex h-24 w-24 items-center justify-center overflow-hidden border-4 bg-slate-900 shadow-lg ${avatarShapeCls}">
                            ${avatarImg}
                        </div>
                    </div>
                    <h1 class="text-2xl font-extrabold leading-snug tracking-tight">${escapeHtml(d.name || '[nama kamu]')}</h1>
                    ${d.bio ? `<p class="mt-1.5 whitespace-pre-line text-sm leading-relaxed opacity-90">${escapeHtml(d.bio)}</p>` : ''}
                </header>`;
            }

            if (layout === 'hero') {
                const heroOverlay =
                    cardStyle === 'gradient'
                        ? `background:linear-gradient(to top, ${escapeHtml(cardBg)} 0%, color-mix(in srgb, ${escapeHtml(accent)} 58%, transparent) 55%, rgba(0,0,0,0.12) 100%);`
                        : cardStyle === 'cyberpunk'
                        ? `background:repeating-linear-gradient(0deg,rgba(255,255,255,0.04) 0px,rgba(255,255,255,0.04) 1px,transparent 1px,transparent 3px),linear-gradient(to top, color-mix(in srgb, ${escapeHtml(cardBg)} 90%, #05070e) 0%, color-mix(in srgb, ${escapeHtml(cardBg)} 45%, transparent) 55%, transparent 100%);`
                        : cardStyle === 'glass'
                        ? `background:linear-gradient(to top, rgba(0,0,0,0.45), rgba(0,0,0,0.1));`
                        : `background:linear-gradient(to top, ${escapeHtml(cardBg)} 0%, color-mix(in srgb, ${escapeHtml(cardBg)} 72%, transparent) 48%, transparent 100%);`;
                const heroInnerPanel =
                    cardStyle === 'glass'
                        ? `rounded-2xl border border-white/35 px-5 py-4 backdrop-blur-md shadow-lg`
                        : 'px-5 pb-5 pt-10';
                const heroInnerStyle =
                    cardStyle === 'glass'
                        ? `background-color:color-mix(in srgb, ${escapeHtml(cardBg)} 55%, transparent);color:${escapeHtml(cardText)};`
                        : `color:${escapeHtml(cardText)};`;
                return `
                <header style="${headerStyle}" class="relative w-full overflow-hidden ${cardShapeCls} ${styleCls}">
                    <div class="relative flex min-h-[235px] w-full flex-col justify-end overflow-hidden bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900 ${cardStyle === 'glass' ? 'p-4' : ''}">
                        ${d.banner ? `<img src="${escapeHtml(d.banner)}" alt="Banner" class="absolute inset-0 h-full w-full object-cover">` : ''}
                        <div class="absolute inset-0" style="${heroOverlay}"></div>
                        <div class="relative z-10 flex flex-col items-center text-center ${heroInnerPanel}" style="${heroInnerStyle}">
                            <div style="border-color:${avatarRing};--shape-border:${avatarRing};" class="mb-2.5 flex h-20 w-20 items-center justify-center overflow-hidden border-[3px] bg-slate-900 shadow-lg ${avatarShapeCls}">
                                ${avatarImg}
                            </div>
                            <h1 class="text-xl font-extrabold leading-snug tracking-tight">${escapeHtml(d.name || '[nama kamu]')}</h1>
                            ${d.bio ? `<p class="mt-1 whitespace-pre-line text-xs leading-relaxed opacity-90">${escapeHtml(d.bio)}</p>` : ''}
                        </div>
                    </div>
                </header>`;
            }

            if (layout === 'compact') {
                return `
                <header style="${headerStyle}" class="w-full overflow-hidden ${cardShapeCls} ${styleCls}">
                    <div class="flex items-center gap-4 p-4 text-left">
                        <div style="border-color:${avatarRing};--shape-border:${avatarRing};" class="flex h-18 w-18 shrink-0 items-center justify-center overflow-hidden border-[3px] bg-slate-900 shadow-md ${avatarShapeCls}">
                            ${avatarImg}
                        </div>
                        <div class="min-w-0 flex-1">
                            <h1 class="truncate text-lg font-extrabold leading-snug tracking-tight">${escapeHtml(d.name || '[nama kamu]')}</h1>
                            ${d.bio ? `<p class="mt-1 whitespace-pre-line text-xs leading-relaxed opacity-85">${escapeHtml(d.bio)}</p>` : ''}
                        </div>
                    </div>
                </header>`;
            }

            return `
            <header style="${headerStyle}" class="w-full overflow-hidden ${cardShapeCls} ${styleCls}">
                <div class="relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900">
                    ${d.banner ? `<img src="${escapeHtml(d.banner)}" alt="Banner" class="h-full w-full object-cover">` : ''}
                </div>
                <div class="relative z-10 px-5 pb-6 text-center">
                    <div class="-mt-12 mb-3 flex justify-center">
                        <div style="border-color:${avatarRing};--shape-border:${avatarRing};" class="flex h-24 w-24 items-center justify-center overflow-hidden border-4 bg-slate-900 shadow-md ${avatarShapeCls}">
                            ${avatarImg}
                        </div>
                    </div>
                    <h1 class="text-xl font-bold leading-snug tracking-tight">${escapeHtml(d.name || '[nama kamu]')}</h1>
                    ${d.bio ? `<p class="mt-1.5 whitespace-pre-line text-sm leading-relaxed opacity-85">${escapeHtml(d.bio)}</p>` : ''}
                </div>
            </header>`;
        }

        case 'link': {
            let href = d.url || '';
            if (d.linkType === 'whatsapp') href = buildWhatsAppUrl(d.waNumber, d.waMessage);
            else if (d.linkType === 'email') href = buildMailtoUrl(d.emailAddress);
            const btn = getButtonAppearance(buttonStyle, d.color || '#0f172a');
            const animClass = d.animation && d.animation !== 'none' ? `btn-anim-${escapeHtml(d.animation)}` : '';
            return `
            <a href="${escapeHtml(href || '#')}" target="_blank" rel="noopener noreferrer" style="${btn.style}" class="group flex min-h-[52px] w-full items-center justify-between gap-3 px-4 py-3 font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${btn.extraClass} ${buttonShapeClass} ${animClass}">
                <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-black/10">${brandIconSvg(d.icon || 'website', d.customIcon || '', 'h-5 w-5')}</span>
                <span class="flex-1 break-words text-center text-[15px] leading-snug">${escapeHtml(d.label || 'Link')}</span>
                <span class="flex h-8 w-8 shrink-0 items-center justify-center opacity-70"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg></span>
            </a>`;
        }

        case 'horizontal_link': {
            const items = d.items || [];
            if (!items.length) return '';
            const shapeClass = d.shape === 'square' ? 'rounded-md' : d.shape === 'rounded' ? 'rounded-xl' : 'rounded-full';
            const sizeClass = d.size === 'sm' ? 'h-10 w-10' : d.size === 'lg' ? 'h-14 w-14' : 'h-12 w-12';
            const iconSize = d.size === 'sm' ? 'h-4 w-4' : d.size === 'lg' ? 'h-6 w-6' : 'h-5 w-5';
            const mode = d.styleMode || 'brand';
            const animClass = d.animation && d.animation !== 'none' ? `btn-anim-${escapeHtml(d.animation)}` : '';

            return `
            <div class="w-full py-1 text-center">
                ${d.title ? `<p class="mb-2.5 text-xs font-semibold uppercase tracking-wider opacity-75">${escapeHtml(d.title)}</p>` : ''}
                <div class="flex flex-wrap items-center justify-center gap-3">
                    ${items.map((it, idx) => {
                        const brandColor = it.color || SOCIAL_PLATFORMS.find((p) => p.id === it.platform)?.color || '#0f172a';
                        let btnStyle = '';
                        if (mode === 'brand') {
                            btnStyle = `background-color:${escapeHtml(brandColor)};color:#ffffff;border-color:transparent;`;
                        } else if (mode === 'outline') {
                            btnStyle = `background-color:transparent;color:${escapeHtml(d.iconColor || '#ffffff')};border-color:${escapeHtml(d.bgColor || '#ffffff')};`;
                        } else {
                            btnStyle = `background-color:${escapeHtml(d.bgColor || '#0f172a')};color:${escapeHtml(d.iconColor || '#ffffff')};border-color:transparent;`;
                        }
                        if (animClass) {
                            btnStyle += `animation-delay:${idx * 150}ms;`;
                        }
                        return `<a href="${escapeHtml(it.url || '#')}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(it.label || it.platform)}" style="${btnStyle}" class="flex ${sizeClass} ${shapeClass} items-center justify-center border-2 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-95 ${animClass}">${brandIconSvg(it.platform, it.customIcon || '', iconSize)}</a>`;
                    }).join('')}
                </div>
            </div>`;
        }

        case 'image_slider': {
            const slides = d.slides || [];
            if (!slides.length) return '';
            const multi = slides.length > 1;
            return `
            <section data-slider data-autoplay="3500" class="w-full overflow-hidden rounded-2xl shadow-md">
                ${d.title ? `<div class="flex items-center justify-between border-b border-slate-200/70 bg-white/95 px-4 py-2.5 text-slate-900 backdrop-blur-md"><h2 class="text-xs font-semibold uppercase tracking-wider opacity-80">${escapeHtml(d.title)}</h2><span data-slider-counter class="text-xs opacity-65">1 / ${slides.length}</span></div>` : ''}
                <div class="relative bg-black/10">
                    <div data-slider-viewport class="overflow-hidden transition-[height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                        <div data-slider-track class="flex items-start transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform">
                            ${slides.map((s) => `
                                <div data-slide class="w-full shrink-0">
                                    <div class="relative w-full overflow-hidden">
                                        <img src="${escapeHtml(s.image || '')}" alt="${escapeHtml(s.caption || '')}" class="block h-auto w-full" draggable="false">
                                        ${s.caption ? `<div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-4 ${multi ? 'pb-7' : 'pb-3'} pt-8 text-left text-white"><p class="line-clamp-2 text-sm font-medium">${escapeHtml(s.caption)}</p></div>` : ''}
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    ${multi ? `
                        <button type="button" data-slider-prev class="absolute left-2.5 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm hover:bg-black/70"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="h-5 w-5"><polyline points="15 18 9 12 15 6"/></svg></button>
                        <button type="button" data-slider-next class="absolute right-2.5 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm hover:bg-black/70"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="h-5 w-5"><polyline points="9 18 15 12 9 6"/></svg></button>
                        <div class="absolute inset-x-0 bottom-2.5 z-10 flex items-center justify-center gap-1.5">${slides.map((_, i) => `<button type="button" data-slider-dot="${i}" class="h-1.5 cursor-pointer rounded-full bg-white shadow transition-all ${i === 0 ? 'w-6 opacity-95' : 'w-1.5 opacity-45'}"></button>`).join('')}</div>
                    ` : ''}
                </div>
            </section>`;
        }

        case 'text': {
            if (!d.content?.trim()) return '';
            const align = d.align === 'left' ? 'text-left' : d.align === 'right' ? 'text-right' : 'text-center';
            const shadowStyle = d.shadow !== false ? 'text-shadow:0 1px 3px rgba(0,0,0,0.85),0 2px 10px rgba(0,0,0,0.55);' : '';
            return `<div style="${shadowStyle}" class="w-full whitespace-pre-line px-2 py-1 text-[15px] leading-relaxed ${align} ${d.bold ? 'font-bold' : 'font-normal'} ${d.italic ? 'italic' : ''}">${escapeHtml(d.content)}</div>`;
        }

        case 'divider':
            if (d.style === 'space') return `<div class="h-5 w-full"></div>`;
            if (d.style === 'dots') return `<div class="flex items-center justify-center gap-2 py-2"><span class="h-1.5 w-1.5 rounded-full bg-current opacity-30"></span><span class="h-1.5 w-1.5 rounded-full bg-current opacity-50"></span><span class="h-1.5 w-1.5 rounded-full bg-current opacity-30"></span></div>`;
            return `<div class="py-2"><hr class="border-t border-[var(--ms-divider)]"></div>`;

        case 'countdown': {
            const model = d.model || 'boxes';
            const style = d.style || 'solid';
            const shape = d.shape || 'rounded';
            const anim = d.animation || 'tick';
            const cardBg = (d.cardBg || '').trim() || '#ffffff';
            const accent = (d.accentColor || '').trim() || '#06b6d4';
            const textCol = getContrastColor(cardBg);
            const isLight = textCol === '#0f172a';
            const boxBg = style === 'retro'
                ? 'rgba(255,255,255,0.04)'
                : ['neon', 'cyberpunk', 'holo', 'gradient', 'glass'].includes(style)
                ? 'rgba(0,0,0,0.28)'
                : isLight
                ? 'rgba(15,23,42,0.06)'
                : 'rgba(255,255,255,0.12)';
            const borderCol = ['neon', 'cyberpunk', 'retro'].includes(style)
                ? `color-mix(in srgb, ${escapeHtml(accent)} 55%, transparent)`
                : isLight && style === 'solid'
                ? 'rgba(15,23,42,0.1)'
                : 'rgba(255,255,255,0.18)';

            const shapeMap = {
                sharp: 'rounded-none',
                rounded: 'rounded-2xl',
                pill: 'rounded-3xl',
                leaf: 'rounded-tl-3xl rounded-br-3xl rounded-tr-md rounded-bl-md',
                cyber: 'btn-shape-cyber',
                bevel: 'btn-shape-bevel',
            };
            const shapeCls = shapeMap[shape] || 'rounded-2xl';
            const animMap = {
                tick: 'cd-anim-tick',
                flip_tick: 'cd-anim-flip_tick',
                pulse: 'btn-anim-pulse',
                float: 'btn-anim-float',
                glow: 'btn-anim-glow',
                shine: 'btn-anim-shine',
            };
            const animCls = animMap[anim] || '';

            const styleClassMap = {
                neon: 'cd-style-neon',
                cyberpunk: 'cd-style-cyberpunk',
                holo: 'cd-style-holo',
                retro: 'cd-style-retro',
                brutal: 'cd-style-brutal',
                glass: 'cd-style-glass',
                gradient: 'cd-style-gradient',
            };
            const styleCls = styleClassMap[style] || 'border shadow-sm';
            const inlineStyle =
                style === 'solid' || style === 'brutal'
                    ? `--cd-bg:${escapeHtml(cardBg)};--cd-a:${escapeHtml(accent)};background-color:${escapeHtml(cardBg)};color:${textCol};${style === 'solid' ? `border-color:${borderCol};` : ''}`
                    : `--cd-bg:${escapeHtml(cardBg)};--cd-a:${escapeHtml(accent)};${style === 'glass' ? `color:#ffffff;` : ''}`;

            const digitColor = (d.digitColor || '').trim();
            const digitStyle = digitColor ? `style="color:${escapeHtml(digitColor)};"` : '';
            const units = [['days', 'Hari'], ['hours', 'Jam'], ['minutes', 'Menit'], ['seconds', 'Detik']];
            let bodyHtml = '';
            if (model === 'flip') {
                bodyHtml = `<div data-countdown-grid class="grid grid-cols-4 gap-2">${units.map(([k, l]) => `<div class="flex flex-col items-center"><div style="background-color:${boxBg};border-color:${borderCol};" class="cd-flip-unit flex h-14 w-full items-center justify-center rounded-xl border"><div data-cd="${k}" ${digitStyle} class="text-2xl font-black tabular-nums leading-none">00</div></div><div class="mt-1.5 text-[10px] font-semibold uppercase tracking-wider opacity-75">${l}</div></div>`).join('')}</div>`;
            } else if (model === 'inline') {
                bodyHtml = `<div data-countdown-grid class="flex items-center justify-center gap-1.5 py-1">${units.map(([k, l], idx) => `<div class="flex flex-col items-center px-1.5"><div data-cd="${k}" ${digitStyle} class="text-2xl font-black tabular-nums leading-none">00</div><div class="mt-1 text-[10px] uppercase tracking-wider opacity-70">${l}</div></div>${idx < 3 ? `<span ${digitStyle} class="cd-colon -mt-4 text-xl font-black opacity-70">:</span>` : ''}`).join('')}</div>`;
            } else if (model === 'rings') {
                bodyHtml = `<div data-countdown-grid class="grid grid-cols-4 gap-2">${units.map(([k, l]) => `<div class="flex flex-col items-center"><div style="background-color:${boxBg};border-color:${escapeHtml(accent)};" class="flex h-16 w-16 flex-col items-center justify-center rounded-full border-2 shadow-inner"><div data-cd="${k}" ${digitStyle} class="text-lg font-extrabold tabular-nums leading-none">00</div><div class="mt-0.5 text-[9px] font-semibold uppercase opacity-75">${l}</div></div></div>`).join('')}</div>`;
            } else if (model === 'minimal') {
                bodyHtml = `<div data-countdown-grid class="grid grid-cols-4 divide-x divide-current/15 py-1">${units.map(([k, l]) => `<div class="px-1 text-center"><div data-cd="${k}" ${digitStyle} class="text-xl font-extrabold tabular-nums leading-none">00</div><div class="mt-1 text-[10px] opacity-70">${l}</div></div>`).join('')}</div>`;
            } else {
                bodyHtml = `<div data-countdown-grid class="grid grid-cols-4 gap-2">${units.map(([k, l]) => `<div style="background-color:${boxBg};border-color:${borderCol};" class="rounded-xl border py-2.5"><div data-cd="${k}" ${digitStyle} class="text-xl font-extrabold tabular-nums leading-none">00</div><div class="mt-1 text-[11px] opacity-75">${l}</div></div>`).join('')}</div>`;
            }

            return `
            <section data-countdown="${escapeHtml(d.targetDate || '')}" data-expired-text="${escapeHtml(d.expiredText || 'Waktu telah berakhir!')}" style="${inlineStyle}" class="w-full p-4 text-center ${shapeCls} ${styleCls} ${animCls}">
                <div class="mb-3 flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-wider opacity-85">${escapeHtml(d.title || 'Hitung Mundur')}</div>
                ${bodyHtml}
                <p data-countdown-expired class="hidden py-2 text-base font-bold">${escapeHtml(d.expiredText || 'Waktu telah berakhir!')}</p>
            </section>`;
        }

        case 'contact': {
            const btn = getButtonAppearance(buttonStyle, d.color || '#0f172a');
            const vcard = escapeHtml(JSON.stringify({ name: d.name || '', phone: d.phone || '', email: d.email || '', company: d.company || '' }));
            return `
            <button type="button" data-vcard="${vcard}" style="${btn.style}" class="flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 font-semibold transition-all duration-200 hover:-translate-y-0.5 ${btn.extraClass} ${buttonShapeClass}">
                <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-black/10"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-5 w-5"><path d="M17 18a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2"/><rect width="18" height="18" x="3" y="4" rx="2"/><circle cx="12" cy="10" r="2"/></svg></span>
                <span class="flex-1 break-words text-center text-[15px] leading-snug">${escapeHtml(d.label || 'Save kontak')}</span>
                <span class="flex h-8 w-8 shrink-0 items-center justify-center opacity-75"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg></span>
            </button>`;
        }

        case 'document': {
            const btn = getButtonAppearance(buttonStyle, d.color || '#1e293b');
            return `
            <a href="${escapeHtml(d.url || '#')}" target="_blank" rel="noopener noreferrer" style="${btn.style}" class="flex min-h-[52px] w-full items-center justify-between gap-3 px-4 py-3 font-semibold transition-all duration-200 hover:-translate-y-0.5 ${btn.extraClass} ${buttonShapeClass}">
                <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-black/10"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-5 w-5"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg></span>
                <span class="flex-1 text-center"><span class="block break-words text-[15px] leading-snug">${escapeHtml(d.label || 'Dokumen')}</span>${d.fileName ? `<span class="mt-0.5 block text-[11px] font-normal opacity-75">${escapeHtml(d.fileName)}</span>` : ''}</span>
                <span class="flex h-8 w-8 shrink-0 items-center justify-center opacity-75"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg></span>
            </a>`;
        }

        default:
            return '';
    }
}

export function renderLivePreview(container, payload, publicUrl) {
    const settings = payload?.settings || {};
    const activeBgComp = [...(payload?.components || [])]
        .filter((c) => c.enabled && c.type === 'background')
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
        .pop();
    const theme = activeBgComp
        ? { ...(settings.theme || {}), ...(activeBgComp.data || {}) }
        : settings.theme || {};
    const font = theme.font || 'Plus Jakarta Sans';
    loadGoogleFont(font);

    const buttonShapeClass = getButtonShapeClass(theme.buttonShape || 'rounded');
    const buttonStyle = theme.buttonStyle || 'solid';
    const showShare = settings.showShareButton !== false;

    const bgType = theme.bgType || 'gradient';
    const hasCustomText = Boolean(theme.textColor?.trim());
    const isAutoTheme =
        bgType === 'gradient' &&
        (theme.bgGradientFrom || '#f8fafc') === '#f8fafc' &&
        (theme.bgGradientTo || '#e2e8f0') === '#e2e8f0' &&
        !hasCustomText;

    const textStyles = [`font-family:'${font}',ui-sans-serif,system-ui,sans-serif`];
    textStyles.push(hasCustomText ? `color:${theme.textColor}` : 'color:var(--ms-text)');

    const bgStyles = [];
    if (bgType === 'animated') {
        bgStyles.push(`background-color:${theme.animBase || '#050816'}`);
        if (!hasCustomText) textStyles.push('color:#ffffff');
    } else if (bgType === 'solid' && theme.bgColor) {
        bgStyles.push(`background-color:${theme.bgColor}`);
    } else if (bgType === 'gradient' && !isAutoTheme) {
        bgStyles.push(`background-image:linear-gradient(${theme.bgGradientDir || 'to bottom right'}, ${theme.bgGradientFrom || '#f8fafc'}, ${theme.bgGradientTo || '#e2e8f0'})`);
    } else if (bgType === 'image' && theme.bgImage) {
        const overlay = typeof theme.bgOverlay === 'number' ? theme.bgOverlay : 0.35;
        bgStyles.push(`background-image:linear-gradient(rgba(0,0,0,${overlay}), rgba(0,0,0,${overlay})), url('${theme.bgImage}')`);
        bgStyles.push('background-size:cover', 'background-position:center');
        if (!hasCustomText) textStyles.push('color:#ffffff');
    } else {
        bgStyles.push('background-color:var(--ms-bg)');
    }

    const bgLayer = document.getElementById('phone-preview-bg');
    if (bgLayer) {
        bgLayer.dataset.autoTheme = isAutoTheme ? 'true' : 'false';
        bgLayer.setAttribute('style', bgStyles.join(';'));
        if (bgType === 'animated') {
            mountAnimatedBackground(bgLayer, theme);
        } else {
            stopAnimatedBackground(bgLayer);
        }
    }

    const active = [...(payload?.components || [])]
        .filter((c) => c.enabled)
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

    const showFooter = settings.showFooter !== false;
    const footerText = (settings.footerText ?? 'Dibuat dengan EO TOKABE').trim();
    const footerUrl = (settings.footerUrl || '').trim();
    const footerHtml =
        showFooter && footerText
            ? `<footer class="mt-5 pb-4 text-center text-xs opacity-65" style="text-shadow:0 1px 3px rgba(0,0,0,0.45);">${
                  footerUrl
                      ? `<a href="${escapeHtml(footerUrl)}" target="_blank" rel="noopener noreferrer" class="hover:underline">${escapeHtml(footerText)}</a>`
                      : `<span>${escapeHtml(footerText)}</span>`
              }</footer>`
            : '';

    container.innerHTML = `
        <div data-auto-theme="${isAutoTheme ? 'true' : 'false'}" data-public-url="${escapeHtml(publicUrl)}" style="${textStyles.join(';')}" class="microsite-surface min-h-full w-full px-4 py-5 transition-colors">
            <main class="mx-auto w-full max-w-[480px]">
                <div class="flex flex-col gap-3.5">
                    ${active.map((c) => renderBlock(c, buttonShapeClass, buttonStyle)).join('')}
                </div>
                ${showShare ? `<div class="mt-6 flex justify-center"><button type="button" id="public-share-btn" class="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-slate-900/80 px-5 py-2 text-xs font-semibold text-white shadow-md backdrop-blur-md transition hover:bg-slate-900"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-3.5 w-3.5"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/></svg><span data-share-label>Share</span></button></div>` : ''}
                ${footerHtml}
            </main>
        </div>
    `;

    initPublicInteractions(container, { isPreview: true });
}
