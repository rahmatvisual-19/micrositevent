import { escapeHtml, renderPlatformOptions, SOCIAL_PLATFORMS, uiIconSvg } from './icons';
import { buildMailtoUrl, buildWhatsAppUrl } from './validators';
import { ANIMATED_BG_PRESETS } from './animatedBg';

export function renderEditorForm(comp, errors = {}) {
    const d = comp.data || {};
    const err = (k) => (errors[k] ? `<p class="mt-1 text-xs text-red-600">${escapeHtml(errors[k])}</p>` : '');

    switch (comp.type) {
        case 'profile':
            return `
            <div class="space-y-4">
                <div>
                    <label class="mb-1 block text-xs font-semibold text-slate-700">Nama Tampilan <span class="text-red-500">*</span></label>
                    <input type="text" data-field="name" value="${escapeHtml(d.name || '')}" placeholder="Contoh: Budi Santoso" class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
                    ${err('name')}
                </div>
                <div>
                    <label class="mb-1 block text-xs font-semibold text-slate-700">Bio / Tagline</label>
                    <textarea rows="2" data-field="bio" placeholder="Ceritakan singkat tentang diri atau brand kamu..." class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">${escapeHtml(d.bio || '')}</textarea>
                </div>
                <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    ${[
                        { f: 'avatar', label: 'Foto / Avatar', aspect: '1:1', allowed: '1:1', circ: '1' },
                        { f: 'banner', label: 'Banner / Cover Image', aspect: '16:9', allowed: '16:9,16:10,3:1', circ: '0' },
                    ].map(({ f, label, aspect, allowed, circ }) => `
                        <div>
                            <label class="mb-1 block text-xs font-semibold text-slate-700">${label}</label>
                            <div class="flex gap-1.5">
                                <input type="text" data-field="${f}" value="${escapeHtml(d[f] || '')}" placeholder="https://... atau upload" class="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-900">
                                ${d[f] ? `<button type="button" data-crop-existing="${f}" data-aspect="${aspect}" data-allowed="${allowed}" data-circular="${circ}" data-title="Crop ${label}" title="Crop gambar ini" class="inline-flex cursor-pointer items-center rounded-lg border border-slate-300 bg-white px-2 text-slate-700 hover:bg-slate-100">${uiIconSvg('crop', 'h-3.5 w-3.5')}</button>` : ''}
                                <label title="Upload & crop gambar" class="inline-flex cursor-pointer items-center rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-2 text-slate-700 hover:bg-slate-100">
                                    ${uiIconSvg('upload', 'h-3.5 w-3.5')}
                                    <input type="file" accept="image/*" class="hidden" data-upload-crop="${f}" data-aspect="${aspect}" data-allowed="${allowed}" data-circular="${circ}" data-title="Crop ${label}">
                                </label>
                            </div>
                        </div>
                    `).join('')}
                </div>
                <div class="rounded-xl border border-slate-200 bg-white p-3 space-y-3.5">
                    <div>
                        <label class="mb-1.5 block text-xs font-semibold text-slate-700">Model Tampilan Profil</label>
                        <div class="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                            ${[
                                ['card', 'Kartu Banner'],
                                ['hero', 'Hero Overlay'],
                                ['compact', 'Horizontal'],
                                ['minimal', 'Minimal'],
                            ].map(([id, lbl]) => `
                                <button type="button" data-set-field="layout" data-set-value="${id}" class="cursor-pointer rounded-lg border py-1.5 text-xs font-semibold transition ${(d.layout || 'card') === id ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'}">${lbl}</button>
                            `).join('')}
                        </div>
                    </div>

                    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                            <label class="mb-1.5 block text-xs font-semibold text-slate-700">Bentuk Avatar</label>
                            <div class="grid grid-cols-4 gap-1">
                                ${[
                                    ['circle', 'Bulat'],
                                    ['rounded', 'Squircle'],
                                    ['square', 'Kotak'],
                                    ['cyber', 'Cyber'],
                                ].map(([id, lbl]) => `
                                    <button type="button" data-set-field="avatarShape" data-set-value="${id}" class="cursor-pointer rounded-lg border py-1.5 text-[11px] font-semibold transition ${(d.avatarShape || 'circle') === id ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'}">${lbl}</button>
                                `).join('')}
                            </div>
                        </div>
                        <div>
                            <label class="mb-1.5 block text-xs font-semibold text-slate-700">Bentuk Kartu</label>
                            <div class="grid grid-cols-5 gap-1">
                                ${[
                                    ['sharp', 'Tajam'],
                                    ['rounded', 'Bulat'],
                                    ['soft', 'Soft'],
                                    ['cyber', 'Cyber'],
                                    ['bevel', 'Bevel'],
                                ].map(([id, lbl]) => `
                                    <button type="button" data-set-field="cardShape" data-set-value="${id}" class="cursor-pointer rounded-lg border py-1.5 text-[11px] font-semibold transition ${(d.cardShape || 'rounded') === id ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'}">${lbl}</button>
                                `).join('')}
                            </div>
                        </div>
                    </div>

                    <div>
                        <label class="mb-1.5 block text-xs font-semibold text-slate-700">Gaya & Efek Kartu</label>
                        <div class="grid grid-cols-3 gap-1.5 sm:grid-cols-6">
                            ${[
                                ['solid', 'Solid'],
                                ['glass', 'Glass'],
                                ['gradient', 'Gradient'],
                                ['brutal', 'Brutal'],
                                ['neon', 'Neon'],
                                ['cyberpunk', 'Cyber'],
                            ].map(([id, lbl]) => `
                                <button type="button" data-set-field="cardStyle" data-set-value="${id}" class="cursor-pointer rounded-lg border py-1.5 text-[11px] font-semibold transition ${(d.cardStyle || 'solid') === id ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'}">${lbl}</button>
                            `).join('')}
                        </div>
                    </div>

                    <div class="border-t border-slate-100 pt-3 space-y-2.5">
                        <div class="flex items-center justify-between">
                            <label class="text-xs font-semibold text-slate-700">Warna Kartu, Teks & Aksen</label>
                            ${d.cardBg ? `<button type="button" data-set-field="cardBg" data-set-value="" class="cursor-pointer text-[11px] font-medium text-blue-600 hover:underline">Reset Default</button>` : ''}
                        </div>
                        <div class="flex flex-wrap items-center gap-1.5">
                            ${[
                                ['#ffffff', 'Putih'],
                                ['#0f172a', 'Gelap'],
                                ['#1e3a8a', 'Navy'],
                                ['#064e3b', 'Emerald'],
                                ['#fefce8', 'Krem'],
                                ['#18181b', 'Charcoal'],
                            ].map(([hex, lbl]) => `
                                <button type="button" data-set-field="cardBg" data-set-value="${hex}" class="inline-flex cursor-pointer items-center gap-1.5 rounded-full border ${(d.cardBg || '#ffffff').toLowerCase() === hex ? 'border-slate-900 bg-slate-100' : 'border-slate-200 bg-white'} px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:border-slate-500">
                                    <span class="h-3 w-3 rounded-full border border-slate-300" style="background:${hex}"></span>${lbl}
                                </button>
                            `).join('')}
                        </div>
                        <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                            <div>
                                <label class="mb-1 block text-[11px] font-medium text-slate-600">Warna Kartu</label>
                                <div class="flex items-center gap-1.5">
                                    <input type="color" data-field="cardBg" value="${escapeHtml(d.cardBg || '#ffffff')}" class="h-8 w-9 cursor-pointer rounded-lg border border-slate-300 bg-white p-0.5">
                                    <input type="text" data-field="cardBg" value="${escapeHtml(d.cardBg || '#ffffff')}" class="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-2 py-1.5 font-mono text-[11px] text-slate-900">
                                </div>
                            </div>
                            <div>
                                <div class="mb-1 flex items-center justify-between">
                                    <label class="text-[11px] font-medium text-slate-600">Warna Teks</label>
                                    ${d.cardText ? `<button type="button" data-set-field="cardText" data-set-value="" class="cursor-pointer text-[10px] font-medium text-blue-600 hover:underline">Auto</button>` : ''}
                                </div>
                                <div class="flex items-center gap-1.5">
                                    <input type="color" data-field="cardText" value="${escapeHtml(d.cardText || '#0f172a')}" class="h-8 w-9 cursor-pointer rounded-lg border border-slate-300 bg-white p-0.5">
                                    <input type="text" data-field="cardText" value="${escapeHtml(d.cardText || '')}" placeholder="Auto" class="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-[11px] text-slate-900">
                                </div>
                            </div>
                            <div>
                                <label class="mb-1 block text-[11px] font-medium text-slate-600">Aksen / Neon</label>
                                <div class="flex items-center gap-1.5">
                                    <input type="color" data-field="accentColor" value="${escapeHtml(d.accentColor || '#06b6d4')}" class="h-8 w-9 cursor-pointer rounded-lg border border-slate-300 bg-white p-0.5">
                                    <input type="text" data-field="accentColor" value="${escapeHtml(d.accentColor || '#06b6d4')}" class="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-2 py-1.5 font-mono text-[11px] text-slate-900">
                                </div>
                            </div>
                        </div>
                        <p class="text-[11px] text-slate-500">Kosongkan warna teks agar otomatis kontras mengikuti warna kartu.</p>
                    </div>
                </div>
            </div>`;

        case 'link': {
            const lt = d.linkType || 'url';
            return `
            <div class="space-y-4">
                <div>
                    <label class="mb-1.5 block text-xs font-semibold text-slate-700">Jenis Tautan</label>
                    <div class="grid grid-cols-3 gap-1.5 rounded-lg bg-slate-100 p-1">
                        ${[['url', 'URL / Web'], ['whatsapp', 'WhatsApp'], ['email', 'Email']].map(([id, lbl]) => `
                            <button type="button" data-set-field="linkType" data-set-value="${id}" class="cursor-pointer rounded-md px-2.5 py-1.5 text-xs font-semibold transition ${lt === id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}">${lbl}</button>
                        `).join('')}
                    </div>
                </div>
                <div>
                    <label class="mb-1 block text-xs font-semibold text-slate-700">Label Tombol <span class="text-red-500">*</span></label>
                    <input type="text" data-field="label" value="${escapeHtml(d.label || '')}" placeholder="Contoh: Langsung chat aja kuy!" class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
                    ${err('label')}
                </div>
                ${lt === 'whatsapp' ? `
                    <div class="space-y-3 rounded-xl border border-emerald-200 bg-emerald-50/60 p-3">
                        <div>
                            <label class="mb-1 block text-xs font-semibold text-slate-700">Nomor WhatsApp (angka saja) <span class="text-red-500">*</span></label>
                            <input type="text" inputmode="numeric" data-field="waNumber" value="${escapeHtml(d.waNumber || '')}" placeholder="6281234567890" class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
                            ${err('waNumber')}
                        </div>
                        <div>
                            <label class="mb-1 block text-xs font-semibold text-slate-700">Pesan Pembuka Otomatis (opsional)</label>
                            <textarea rows="2" data-field="waMessage" placeholder="Halo, saya ingin bertanya..." class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900">${escapeHtml(d.waMessage || '')}</textarea>
                        </div>
                        ${d.waNumber ? `<p class="truncate text-[11px] text-emerald-800">Hasil: <code class="font-mono">${escapeHtml(buildWhatsAppUrl(d.waNumber, d.waMessage))}</code></p>` : ''}
                    </div>
                ` : lt === 'email' ? `
                    <div class="rounded-xl border border-blue-200 bg-blue-50/60 p-3">
                        <label class="mb-1 block text-xs font-semibold text-slate-700">Alamat Email <span class="text-red-500">*</span></label>
                        <input type="email" data-field="emailAddress" value="${escapeHtml(d.emailAddress || '')}" placeholder="halo@namakamu.com" class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
                        ${err('emailAddress')}
                        ${d.emailAddress ? `<p class="mt-1.5 text-[11px] text-blue-800">Hasil: <code class="font-mono">${escapeHtml(buildMailtoUrl(d.emailAddress))}</code></p>` : ''}
                    </div>
                ` : `
                    <div>
                        <label class="mb-1 block text-xs font-semibold text-slate-700">URL Tujuan <span class="text-red-500">*</span></label>
                        <input type="url" data-field="url" value="${escapeHtml(d.url || '')}" placeholder="https://example.com" class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
                        ${err('url')}
                    </div>
                `}
                <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                        <label class="mb-1 block text-xs font-semibold text-slate-700">Ikon Tombol</label>
                        <select data-field="icon" data-rerender="1" class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
                            ${renderPlatformOptions(d.icon || 'website')}
                        </select>
                    </div>
                    <div>
                        <label class="mb-1 block text-xs font-semibold text-slate-700">Warna Tombol</label>
                        <div class="flex items-center gap-2">
                            <input type="color" data-field="color" value="${escapeHtml(d.color || '#0f172a')}" class="h-9 w-11 cursor-pointer rounded-lg border border-slate-300 bg-white p-0.5">
                            <input type="text" data-field="color" value="${escapeHtml(d.color || '#0f172a')}" class="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-mono text-xs text-slate-900">
                        </div>
                    </div>
                </div>
                ${d.icon === 'custom' ? `
                    <div>
                        <label class="mb-1 block text-xs font-semibold text-slate-700">Upload / URL Ikon Kustom</label>
                        <div class="flex gap-1.5">
                            <input type="text" data-field="customIcon" value="${escapeHtml(d.customIcon || '')}" placeholder="https://... atau upload ikon" class="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-900">
                            ${d.customIcon ? `<button type="button" data-crop-existing="customIcon" data-aspect="1:1" data-circular="0" data-title="Crop Ikon Tombol" class="inline-flex cursor-pointer items-center rounded-lg border border-slate-300 bg-white px-2 text-slate-700 hover:bg-slate-100">${uiIconSvg('crop', 'h-3.5 w-3.5')}</button>` : ''}
                            <label class="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100">
                                ${uiIconSvg('upload', 'h-3.5 w-3.5')}
                                <span>Upload</span>
                                <input type="file" accept="image/*" class="hidden" data-upload-crop="customIcon" data-aspect="1:1" data-circular="0" data-title="Crop Ikon Tombol">
                            </label>
                        </div>
                    </div>
                ` : ''}

                <div>
                    <label class="mb-1.5 block text-xs font-semibold text-slate-700">Animasi Tombol (Looping)</label>
                    <div class="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                        ${[
                            ['none', 'Diam'],
                            ['bounce', 'Bounce'],
                            ['shake', 'Goyang'],
                            ['wobble', 'Wobble'],
                            ['pulse', 'Pulse'],
                            ['float', 'Melayang'],
                            ['tada', 'Tada'],
                            ['shine', 'Kilau'],
                            ['heartbeat', 'Heartbeat'],
                            ['jello', 'Kenyal'],
                            ['swing', 'Ayun'],
                            ['rubber', 'Karet'],
                            ['glitch', 'Glitch'],
                            ['glow', 'Pendar'],
                            ['tilt', '3D Tilt'],
                            ['pop', 'Pop Ring'],
                        ].map(([id, lbl]) => `
                            <button type="button" data-set-field="animation" data-set-value="${id}" class="cursor-pointer rounded-lg border py-1.5 text-xs font-semibold transition ${(d.animation || 'none') === id ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'}">${lbl}</button>
                        `).join('')}
                    </div>
                </div>
            </div>`;
        }

        case 'horizontal_link': {
            const items = d.items || [];
            const shape = d.shape || 'circle';
            const styleMode = d.styleMode || 'brand';
            const size = d.size || 'md';
            const bgColor = d.bgColor || '#0f172a';
            const iconColor = d.iconColor || '#ffffff';
            return `
            <div class="space-y-4">
                <div>
                    <label class="mb-1 block text-xs font-semibold text-slate-700">Judul Grup (opsional)</label>
                    <input type="text" data-field="title" value="${escapeHtml(d.title || '')}" placeholder="Contoh: Social Media" class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
                </div>

                <!-- Custom Button Appearance -->
                <div class="rounded-xl border border-slate-200 bg-white p-3 space-y-3">
                    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                            <label class="mb-1 block text-[11px] font-semibold text-slate-700">Gaya Warna</label>
                            <div class="grid grid-cols-3 gap-1 rounded-lg bg-slate-100 p-1">
                                ${[['brand', 'Brand'], ['custom', 'Custom'], ['outline', 'Outline']].map(([id, lbl]) => `
                                    <button type="button" data-set-field="styleMode" data-set-value="${id}" class="cursor-pointer rounded-md py-1 text-[11px] font-semibold transition ${styleMode === id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}">${lbl}</button>
                                `).join('')}
                            </div>
                        </div>
                        <div>
                            <label class="mb-1 block text-[11px] font-semibold text-slate-700">Bentuk Tombol</label>
                            <div class="grid grid-cols-3 gap-1 rounded-lg bg-slate-100 p-1">
                                ${[['circle', 'Bulat'], ['rounded', 'Membulat'], ['square', 'Kotak']].map(([id, lbl]) => `
                                    <button type="button" data-set-field="shape" data-set-value="${id}" class="cursor-pointer rounded-md py-1 text-[11px] font-semibold transition ${shape === id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}">${lbl}</button>
                                `).join('')}
                            </div>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <div>
                            <label class="mb-1 block text-[11px] font-semibold text-slate-700">Ukuran</label>
                            <div class="grid grid-cols-3 gap-1 rounded-lg bg-slate-100 p-1">
                                ${[['sm', 'S'], ['md', 'M'], ['lg', 'L']].map(([id, lbl]) => `
                                    <button type="button" data-set-field="size" data-set-value="${id}" class="cursor-pointer rounded-md py-1 text-[11px] font-semibold transition ${size === id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}">${lbl}</button>
                                `).join('')}
                            </div>
                        </div>
                        ${styleMode !== 'brand' ? `
                            <div>
                                <label class="mb-1 block text-[11px] font-semibold text-slate-700">${styleMode === 'outline' ? 'Warna Border' : 'Warna Tombol'}</label>
                                <div class="flex items-center gap-1.5">
                                    <input type="color" data-field="bgColor" value="${escapeHtml(bgColor)}" class="h-8 w-9 cursor-pointer rounded border border-slate-300 p-0.5">
                                    <input type="text" data-field="bgColor" value="${escapeHtml(bgColor)}" class="min-w-0 flex-1 rounded-lg border border-slate-300 px-2 py-1 font-mono text-[11px]">
                                </div>
                            </div>
                            <div>
                                <label class="mb-1 block text-[11px] font-semibold text-slate-700">Warna Ikon</label>
                                <div class="flex items-center gap-1.5">
                                    <input type="color" data-field="iconColor" value="${escapeHtml(iconColor)}" class="h-8 w-9 cursor-pointer rounded border border-slate-300 p-0.5">
                                    <input type="text" data-field="iconColor" value="${escapeHtml(iconColor)}" class="min-w-0 flex-1 rounded-lg border border-slate-300 px-2 py-1 font-mono text-[11px]">
                                </div>
                            </div>
                        ` : `<div class="sm:col-span-2 flex items-end"><p class="text-[11px] text-slate-500">Mode <strong>Brand</strong> otomatis memakai warna asli tiap platform (IG, TikTok, YouTube, dll).</p></div>`}
                    </div>
                </div>

                <div>
                    <label class="mb-1.5 block text-xs font-semibold text-slate-700">Animasi Ikon (Looping)</label>
                    <div class="grid grid-cols-3 gap-1.5 sm:grid-cols-4">
                        ${[
                            ['none', 'Diam'],
                            ['float', 'Ombak'],
                            ['bounce', 'Bounce'],
                            ['pulse', 'Pulse'],
                            ['wobble', 'Wobble'],
                            ['shake', 'Goyang'],
                            ['heartbeat', 'Heartbeat'],
                            ['jello', 'Kenyal'],
                            ['swing', 'Ayun'],
                            ['glitch', 'Glitch'],
                            ['glow', 'Pendar'],
                            ['pop', 'Pop Ring'],
                        ].map(([id, lbl]) => `
                            <button type="button" data-set-field="animation" data-set-value="${id}" class="cursor-pointer rounded-lg border py-1.5 text-[11px] font-semibold transition ${(d.animation || 'none') === id ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'}">${lbl}</button>
                        `).join('')}
                    </div>
                </div>

                ${err('items')}
                <div class="space-y-2.5">
                    ${items.map((item, i) => `
                        <div class="rounded-xl border border-slate-200 bg-slate-50 p-2.5 space-y-2">
                            <div class="flex items-center gap-2">
                                <select data-array="items" data-idx="${i}" data-sub="platform" data-rerender="1" class="w-40 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-900">
                                    ${renderPlatformOptions(item.platform || 'instagram')}
                                </select>
                                <input type="url" data-array="items" data-idx="${i}" data-sub="url" value="${escapeHtml(item.url || '')}" placeholder="https://..." class="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900">
                                <input type="color" data-array="items" data-idx="${i}" data-sub="color" value="${escapeHtml(item.color || SOCIAL_PLATFORMS.find((p) => p.id === item.platform)?.color || '#0f172a')}" title="Warna kustom tombol ini" class="h-8 w-8 shrink-0 cursor-pointer rounded border border-slate-300 bg-white p-0.5">
                                <button type="button" data-remove-array="items" data-idx="${i}" class="cursor-pointer rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600">${uiIconSvg('trash', 'h-4 w-4')}</button>
                            </div>
                            ${item.platform === 'custom' ? `
                                <div class="flex gap-1.5">
                                    <input type="text" data-array="items" data-idx="${i}" data-sub="customIcon" value="${escapeHtml(item.customIcon || '')}" placeholder="URL ikon kustom atau upload..." class="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900">
                                    ${item.customIcon ? `<button type="button" data-crop-hlink="${i}" title="Crop ikon" class="inline-flex cursor-pointer items-center rounded-lg border border-slate-300 bg-white px-2 text-slate-700 hover:bg-slate-100">${uiIconSvg('crop', 'h-3.5 w-3.5')}</button>` : ''}
                                    <label title="Upload & crop ikon 1:1" class="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100">
                                        ${uiIconSvg('upload', 'h-3.5 w-3.5')}
                                        <input type="file" accept="image/*" class="hidden" data-upload-hlink="${i}">
                                    </label>
                                </div>
                            ` : ''}
                            ${err(`item_${i}`)}
                        </div>
                    `).join('')}
                </div>
                <button type="button" data-add-array="items" class="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-dashed border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:border-slate-500 hover:bg-slate-50">
                    ${uiIconSvg('plus', 'h-3.5 w-3.5')} Tambah Ikon Sosial
                </button>
            </div>`;
        }

        case 'image_slider': {
            const slides = d.slides || [];
            return `
            <div class="space-y-3">
                <div>
                    <label class="mb-1 block text-xs font-semibold text-slate-700">Judul Slider (opsional)</label>
                    <input type="text" data-field="title" value="${escapeHtml(d.title || '')}" placeholder="Contoh: Featured Works" class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
                </div>
                ${err('slides')}
                <div class="space-y-3">
                    ${slides.map((s, i) => `
                        <div class="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2.5">
                            <div class="flex items-center justify-between">
                                <span class="text-xs font-semibold text-slate-600">Slide #${i + 1}</span>
                                <button type="button" data-remove-array="slides" data-idx="${i}" class="cursor-pointer rounded-md p-1 text-slate-400 hover:bg-red-50 hover:text-red-600">${uiIconSvg('trash', 'h-3.5 w-3.5')}</button>
                            </div>
                            <div class="flex gap-1.5">
                                <input type="text" data-array="slides" data-idx="${i}" data-sub="image" value="${escapeHtml(s.image || '')}" placeholder="URL gambar atau upload" class="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900">
                                ${s.image ? `<button type="button" data-crop-slide="${i}" title="Crop slide ini" class="inline-flex cursor-pointer items-center rounded-lg border border-slate-300 bg-white px-2 text-slate-700 hover:bg-slate-100">${uiIconSvg('crop', 'h-3.5 w-3.5')}</button>` : ''}
                                <label title="Upload & crop gambar" class="inline-flex cursor-pointer items-center rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-slate-700 hover:bg-slate-100">
                                    ${uiIconSvg('upload', 'h-3.5 w-3.5')}
                                    <input type="file" accept="image/*" class="hidden" data-upload-slide="${i}">
                                </label>
                            </div>
                            ${err(`slide_img_${i}`)}
                            <div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
                                <input type="text" data-array="slides" data-idx="${i}" data-sub="caption" value="${escapeHtml(s.caption || '')}" placeholder="Caption (opsional)" class="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900">
                                <input type="url" data-array="slides" data-idx="${i}" data-sub="url" value="${escapeHtml(s.url || '')}" placeholder="Link tujuan opsional (https://...)" class="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900">
                            </div>
                            ${err(`slide_url_${i}`)}
                        </div>
                    `).join('')}
                </div>
                <button type="button" data-add-array="slides" class="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-dashed border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:border-slate-500 hover:bg-slate-50">
                    ${uiIconSvg('plus', 'h-3.5 w-3.5')} Tambah Slide Gambar
                </button>
            </div>`;
        }

        case 'text': {
            const align = d.align || 'center';
            return `
            <div class="space-y-3">
                <div>
                    <label class="mb-1 block text-xs font-semibold text-slate-700">Isi Teks <span class="text-red-500">*</span></label>
                    <textarea rows="3" data-field="content" placeholder="Tulis kalimat ajakan, promo, atau deskripsi..." class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">${escapeHtml(d.content || '')}</textarea>
                    ${err('content')}
                </div>
                <div class="flex flex-wrap items-center gap-2">
                    <div class="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
                        ${[['left', 'Kiri'], ['center', 'Tengah'], ['right', 'Kanan']].map(([id, lbl]) => `
                            <button type="button" data-set-field="align" data-set-value="${id}" class="cursor-pointer rounded-md px-2.5 py-1.5 text-xs font-semibold transition ${align === id ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-200'}">${lbl}</button>
                        `).join('')}
                    </div>
                    <div class="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
                        <button type="button" data-toggle-bool="bold" class="cursor-pointer rounded-md px-3 py-1.5 text-xs font-bold transition ${d.bold ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-200'}">B</button>
                        <button type="button" data-toggle-bool="italic" class="cursor-pointer rounded-md px-3 py-1.5 text-xs italic font-semibold transition ${d.italic ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-200'}">I</button>
                        <button type="button" data-toggle-shadow="1" class="cursor-pointer rounded-md px-2.5 py-1.5 text-xs font-semibold transition ${d.shadow !== false ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-200'}">Shadow</button>
                    </div>
                </div>
            </div>`;
        }

        case 'divider': {
            const st = d.style || 'line';
            return `
            <div>
                <label class="mb-1.5 block text-xs font-semibold text-slate-700">Gaya Pemisah</label>
                <div class="grid grid-cols-3 gap-2">
                    ${[['line', 'Garis', '───────'], ['dots', 'Titik', '•  •  •'], ['space', 'Spasi Kosong', '[ spasi ]']].map(([id, lbl, pv]) => `
                        <button type="button" data-set-field="style" data-set-value="${id}" class="cursor-pointer rounded-xl border px-3 py-2.5 text-center transition ${st === id ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'}">
                            <div class="text-xs font-semibold">${lbl}</div>
                            <div class="mt-1 text-[11px] opacity-70">${pv}</div>
                        </button>
                    `).join('')}
                </div>
            </div>`;
        }

        case 'countdown': {
            const model = d.model || 'boxes';
            const style = d.style || 'solid';
            const shape = d.shape || 'rounded';
            const anim = d.animation || 'tick';
            return `
            <div class="space-y-4">
                <div>
                    <label class="mb-1 block text-xs font-semibold text-slate-700">Judul Hitung Mundur <span class="text-red-500">*</span></label>
                    <input type="text" data-field="title" value="${escapeHtml(d.title || '')}" class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
                    ${err('title')}
                </div>
                <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                        <label class="mb-1 block text-xs font-semibold text-slate-700">Tanggal & Waktu Target <span class="text-red-500">*</span></label>
                        <input type="datetime-local" data-field="targetDate" value="${escapeHtml(d.targetDate || '')}" class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
                        ${err('targetDate')}
                    </div>
                    <div>
                        <label class="mb-1 block text-xs font-semibold text-slate-700">Pesan Saat Waktu Habis</label>
                        <input type="text" data-field="expiredText" value="${escapeHtml(d.expiredText || '')}" class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
                    </div>
                </div>

                <!-- Model / Layout -->
                <div>
                    <label class="mb-1.5 block text-xs font-semibold text-slate-700">Model Tampilan</label>
                    <div class="grid grid-cols-2 gap-1.5 sm:grid-cols-5">
                        ${[
                            ['boxes', '4 Kotak'],
                            ['flip', 'Flip Clock'],
                            ['inline', 'Digital :'],
                            ['rings', 'Lingkaran'],
                            ['minimal', 'Minimal'],
                        ].map(([id, lbl]) => `
                            <button type="button" data-set-field="model" data-set-value="${id}" class="cursor-pointer rounded-lg border py-1.5 text-xs font-semibold transition ${model === id ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'}">${lbl}</button>
                        `).join('')}
                    </div>
                </div>

                <!-- Style & Efek -->
                <div>
                    <label class="mb-1.5 block text-xs font-semibold text-slate-700">Gaya & Efek Visual</label>
                    <div class="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                        ${[
                            ['solid', 'Solid'],
                            ['glass', 'Glass'],
                            ['gradient', 'Gradient'],
                            ['brutal', 'Neo-Brutal'],
                            ['neon', 'Neon Glow'],
                            ['cyberpunk', 'Cyberpunk'],
                            ['holo', 'Hologram'],
                            ['retro', 'Retro LED'],
                        ].map(([id, lbl]) => `
                            <button type="button" data-set-field="style" data-set-value="${id}" class="cursor-pointer rounded-lg border py-1.5 text-xs font-semibold transition ${style === id ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'}">${lbl}</button>
                        `).join('')}
                    </div>
                </div>

                <!-- Bentuk -->
                <div>
                    <label class="mb-1.5 block text-xs font-semibold text-slate-700">Bentuk Frame</label>
                    <div class="grid grid-cols-3 gap-1.5 sm:grid-cols-6">
                        ${[
                            ['sharp', 'Tajam'],
                            ['rounded', 'Bulat'],
                            ['pill', 'Pill'],
                            ['leaf', 'Asimetris'],
                            ['cyber', 'Cyber'],
                            ['bevel', 'Bevel'],
                        ].map(([id, lbl]) => `
                            <button type="button" data-set-field="shape" data-set-value="${id}" class="cursor-pointer rounded-lg border py-1.5 text-[11px] font-semibold transition ${shape === id ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'}">${lbl}</button>
                        `).join('')}
                    </div>
                </div>

                <!-- Animasi -->
                <div>
                    <label class="mb-1.5 block text-xs font-semibold text-slate-700">Animasi Hitung Mundur</label>
                    <div class="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                        ${[
                            ['none', 'Diam'],
                            ['tick', 'Detik Pop'],
                            ['flip_tick', 'Flip 3D'],
                            ['pulse', 'Pulse'],
                            ['float', 'Melayang'],
                            ['glow', 'Pendar'],
                            ['shine', 'Kilau'],
                        ].map(([id, lbl]) => `
                            <button type="button" data-set-field="animation" data-set-value="${id}" class="cursor-pointer rounded-lg border py-1.5 text-xs font-semibold transition ${anim === id ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'}">${lbl}</button>
                        `).join('')}
                    </div>
                </div>

                <!-- Warna Kartu, Angka & Aksen -->
                <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    <div>
                        <label class="mb-1 block text-xs font-semibold text-slate-700">Warna Kartu</label>
                        <div class="flex items-center gap-1.5">
                            <input type="color" data-field="cardBg" value="${escapeHtml(d.cardBg || '#ffffff')}" class="h-8 w-9 cursor-pointer rounded-lg border border-slate-300 bg-white p-0.5">
                            <input type="text" data-field="cardBg" value="${escapeHtml(d.cardBg || '#ffffff')}" class="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-2 py-1.5 font-mono text-[11px] text-slate-900">
                        </div>
                    </div>
                    <div>
                        <div class="mb-1 flex items-center justify-between">
                            <label class="text-xs font-semibold text-slate-700">Warna Angka</label>
                            ${d.digitColor ? `<button type="button" data-set-field="digitColor" data-set-value="" class="cursor-pointer text-[10px] font-medium text-blue-600 hover:underline">Auto</button>` : ''}
                        </div>
                        <div class="flex items-center gap-1.5">
                            <input type="color" data-field="digitColor" value="${escapeHtml(d.digitColor || '#ffffff')}" class="h-8 w-9 cursor-pointer rounded-lg border border-slate-300 bg-white p-0.5">
                            <input type="text" data-field="digitColor" value="${escapeHtml(d.digitColor || '')}" placeholder="Auto" class="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-2 py-1.5 font-mono text-[11px] text-slate-900">
                        </div>
                    </div>
                    <div>
                        <label class="mb-1 block text-xs font-semibold text-slate-700">Aksen / Neon</label>
                        <div class="flex items-center gap-1.5">
                            <input type="color" data-field="accentColor" value="${escapeHtml(d.accentColor || '#06b6d4')}" class="h-8 w-9 cursor-pointer rounded-lg border border-slate-300 bg-white p-0.5">
                            <input type="text" data-field="accentColor" value="${escapeHtml(d.accentColor || '#06b6d4')}" class="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-2 py-1.5 font-mono text-[11px] text-slate-900">
                        </div>
                    </div>
                </div>
            </div>`;
        }

        case 'contact':
            return `
            <div class="space-y-3">
                <div>
                    <label class="mb-1 block text-xs font-semibold text-slate-700">Label Tombol <span class="text-red-500">*</span></label>
                    <input type="text" data-field="label" value="${escapeHtml(d.label || '')}" class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
                    ${err('label')}
                </div>
                <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                        <label class="mb-1 block text-xs font-semibold text-slate-700">Nama Lengkap (vCard) <span class="text-red-500">*</span></label>
                        <input type="text" data-field="name" value="${escapeHtml(d.name || '')}" class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
                        ${err('name')}
                    </div>
                    <div>
                        <label class="mb-1 block text-xs font-semibold text-slate-700">Nomor Telepon</label>
                        <input type="tel" data-field="phone" value="${escapeHtml(d.phone || '')}" class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
                    </div>
                    <div>
                        <label class="mb-1 block text-xs font-semibold text-slate-700">Email</label>
                        <input type="email" data-field="email" value="${escapeHtml(d.email || '')}" class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
                        ${err('email')}
                    </div>
                    <div>
                        <label class="mb-1 block text-xs font-semibold text-slate-700">Perusahaan / Organisasi</label>
                        <input type="text" data-field="company" value="${escapeHtml(d.company || '')}" class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
                    </div>
                </div>
                <div>
                    <label class="mb-1 block text-xs font-semibold text-slate-700">Warna Tombol</label>
                    <div class="flex items-center gap-2">
                        <input type="color" data-field="color" value="${escapeHtml(d.color || '#0f172a')}" class="h-9 w-11 cursor-pointer rounded-lg border border-slate-300 bg-white p-0.5">
                        <input type="text" data-field="color" value="${escapeHtml(d.color || '#0f172a')}" class="w-32 rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-mono text-xs text-slate-900">
                    </div>
                </div>
            </div>`;

        case 'document':
            return `
            <div class="space-y-3">
                <div>
                    <label class="mb-1 block text-xs font-semibold text-slate-700">Label Tombol <span class="text-red-500">*</span></label>
                    <input type="text" data-field="label" value="${escapeHtml(d.label || '')}" class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
                    ${err('label')}
                </div>
                <div>
                    <label class="mb-1 block text-xs font-semibold text-slate-700">URL File / PDF atau Upload Langsung <span class="text-red-500">*</span></label>
                    <div class="flex gap-2">
                        <input type="text" data-field="url" value="${escapeHtml(d.url || '')}" placeholder="https://.../cv.pdf" class="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900">
                        <label class="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100">
                            ${uiIconSvg('upload', 'h-3.5 w-3.5')}
                            <span>Upload PDF</span>
                            <input type="file" accept=".pdf,.doc,.docx" class="hidden" data-upload-doc="1">
                        </label>
                    </div>
                    ${err('url')}
                </div>
                <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                        <label class="mb-1 block text-xs font-semibold text-slate-700">Nama File (opsional)</label>
                        <input type="text" data-field="fileName" value="${escapeHtml(d.fileName || '')}" class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900">
                    </div>
                    <div>
                        <label class="mb-1 block text-xs font-semibold text-slate-700">Warna Tombol</label>
                        <div class="flex items-center gap-2">
                            <input type="color" data-field="color" value="${escapeHtml(d.color || '#1e293b')}" class="h-9 w-11 cursor-pointer rounded-lg border border-slate-300 bg-white p-0.5">
                            <input type="text" data-field="color" value="${escapeHtml(d.color || '#1e293b')}" class="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-mono text-xs text-slate-900">
                        </div>
                    </div>
                </div>
            </div>`;

        case 'background': {
            const bgType = d.bgType || 'gradient';
            const presets = [
                { name: 'Midnight', bgType: 'gradient', from: '#0f172a', to: '#1e3a8a', text: '#ffffff' },
                { name: 'Emerald', bgType: 'gradient', from: '#064e3b', to: '#0f766e', text: '#ffffff' },
                { name: 'Sunset', bgType: 'gradient', from: '#7c2d12', to: '#be123c', text: '#ffffff' },
                { name: 'Soft Slate', bgType: 'gradient', from: '#f8fafc', to: '#e2e8f0', text: '#0f172a' },
                { name: 'Warm Sand', bgType: 'gradient', from: '#fefce8', to: '#fed7aa', text: '#1c1917' },
            ];
            return `
            <div class="space-y-4">
                <div>
                    <label class="mb-1.5 block text-xs font-semibold text-slate-700">Jenis Background</label>
                    <div class="grid grid-cols-4 gap-1 rounded-lg bg-slate-100 p-1">
                        ${[['solid', 'Solid'], ['gradient', 'Gradient'], ['image', 'Gambar'], ['animated', 'Animasi']].map(([id, lbl]) => `
                            <button type="button" data-set-field="bgType" data-set-value="${id}" class="cursor-pointer rounded-md py-1.5 text-xs font-semibold transition ${bgType === id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}">${lbl}</button>
                        `).join('')}
                    </div>
                </div>

                ${bgType === 'solid' ? `
                    <div>
                        <label class="mb-1 block text-xs font-semibold text-slate-700">Warna Latar</label>
                        <div class="flex items-center gap-2">
                            <input type="color" data-field="bgColor" value="${escapeHtml(d.bgColor || '#0f172a')}" class="h-9 w-11 cursor-pointer rounded-lg border border-slate-300 bg-white p-0.5">
                            <input type="text" data-field="bgColor" value="${escapeHtml(d.bgColor || '#0f172a')}" class="w-32 rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-mono text-xs text-slate-900">
                        </div>
                    </div>
                ` : bgType === 'gradient' ? `
                    <div class="space-y-3">
                        <div class="flex flex-wrap gap-1.5">
                            ${presets.map((p) => `
                                <button type="button" data-bg-preset='${JSON.stringify(p)}' class="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:border-slate-900">
                                    <span class="h-3 w-3 rounded-full" style="background:linear-gradient(135deg,${p.from},${p.to})"></span>
                                    ${p.name}
                                </button>
                            `).join('')}
                        </div>
                        <div class="grid grid-cols-2 gap-3">
                            <div>
                                <label class="mb-1 block text-[11px] font-medium text-slate-600">Warna Awal</label>
                                <div class="flex items-center gap-2">
                                    <input type="color" data-field="bgGradientFrom" value="${escapeHtml(d.bgGradientFrom || '#0f172a')}" class="h-8 w-10 cursor-pointer rounded border border-slate-300 bg-white p-0.5">
                                    <input type="text" data-field="bgGradientFrom" value="${escapeHtml(d.bgGradientFrom || '#0f172a')}" class="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-2 py-1.5 font-mono text-xs">
                                </div>
                            </div>
                            <div>
                                <label class="mb-1 block text-[11px] font-medium text-slate-600">Warna Akhir</label>
                                <div class="flex items-center gap-2">
                                    <input type="color" data-field="bgGradientTo" value="${escapeHtml(d.bgGradientTo || '#1e3a8a')}" class="h-8 w-10 cursor-pointer rounded border border-slate-300 bg-white p-0.5">
                                    <input type="text" data-field="bgGradientTo" value="${escapeHtml(d.bgGradientTo || '#1e3a8a')}" class="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-2 py-1.5 font-mono text-xs">
                                </div>
                            </div>
                        </div>
                        <div>
                            <label class="mb-1 block text-[11px] font-medium text-slate-600">Arah Gradient</label>
                            <select data-field="bgGradientDir" class="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900">
                                ${[
                                    ['to bottom right', 'Diagonal (Kiri Atas → Kanan Bawah)'],
                                    ['to bottom', 'Vertikal (Atas → Bawah)'],
                                    ['to right', 'Horizontal (Kiri → Kanan)'],
                                    ['to top right', 'Diagonal (Kiri Bawah → Kanan Atas)'],
                                ].map(([val, lbl]) => `<option value="${val}" ${(d.bgGradientDir || 'to bottom right') === val ? 'selected' : ''}>${lbl}</option>`).join('')}
                            </select>
                        </div>
                    </div>
                ` : bgType === 'image' ? `
                    <div class="space-y-3">
                        <div>
                            <label class="mb-1.5 block text-xs font-semibold text-slate-700">Stok Gambar Abstrak</label>
                            <div class="grid grid-cols-3 gap-2 sm:grid-cols-4">
                                ${[
                                    ['Ocean Mesh', '/images/backgrounds/abstract-mesh-ocean.svg', '#ffffff'],
                                    ['Violet Silk', '/images/backgrounds/abstract-violet-silk.svg', '#ffffff'],
                                    ['Cyber Neon', '/images/backgrounds/abstract-cyber-neon.svg', '#ffffff'],
                                    ['Emerald Flow', '/images/backgrounds/abstract-emerald-flow.svg', '#ffffff'],
                                    ['Sunset Dunes', '/images/backgrounds/abstract-sunset-dunes.svg', '#ffffff'],
                                    ['Dark Topo', '/images/backgrounds/abstract-dark-topo.svg', '#ffffff'],
                                    ['Noir Gold', '/images/backgrounds/abstract-noir-gold.svg', '#ffffff'],
                                    ['Pastel Cloud', '/images/backgrounds/abstract-pastel-cloud.svg', '#0f172a'],
                                    ['Geo Prism', '/images/backgrounds/abstract-geo-prism.svg', '#ffffff'],
                                    ['Crimson Velvet', '/images/backgrounds/abstract-crimson-velvet.svg', '#ffffff'],
                                    ['Nordic Frost', '/images/backgrounds/abstract-nordic-frost.svg', '#0f172a'],
                                    ['Cosmic Nebula', '/images/backgrounds/abstract-cosmic-nebula.svg', '#ffffff'],
                                ].map(([lbl, url, txt]) => {
                                    const active = d.bgImage === url;
                                    return `
                                    <button type="button" data-static-bg="${url}" data-static-text="${txt}" class="group relative overflow-hidden rounded-xl border-2 text-left transition cursor-pointer ${active ? 'border-slate-900 ring-2 ring-slate-900/20' : 'border-slate-200 hover:border-slate-400'}">
                                        <div class="aspect-[4/3] w-full bg-slate-900 bg-cover bg-center" style="background-image:url('${url}')"></div>
                                        <div class="truncate bg-white px-1.5 py-1 text-center text-[10px] font-semibold text-slate-700">${lbl}</div>
                                    </button>`;
                                }).join('')}
                            </div>
                        </div>
                        <div>
                            <label class="mb-1 block text-xs font-semibold text-slate-700">Atau URL / Upload Gambar Sendiri</label>
                            <div class="flex gap-1.5">
                                <input type="text" data-field="bgImage" value="${escapeHtml(d.bgImage || '')}" placeholder="https://... atau upload gambar" class="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-900">
                                ${d.bgImage ? `<button type="button" data-crop-existing="bgImage" data-aspect="9:16" data-allowed="9:16,16:9,4:3,1:1" data-circular="0" data-title="Crop Background" title="Crop gambar ini" class="inline-flex cursor-pointer items-center rounded-lg border border-slate-300 bg-white px-2 text-slate-700 hover:bg-slate-100">${uiIconSvg('crop', 'h-3.5 w-3.5')}</button>` : ''}
                                <label title="Upload & crop gambar" class="inline-flex cursor-pointer items-center rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-2 text-slate-700 hover:bg-slate-100">
                                    ${uiIconSvg('upload', 'h-3.5 w-3.5')}
                                    <input type="file" accept="image/*" class="hidden" data-upload-crop="bgImage" data-aspect="9:16" data-allowed="9:16,16:9,4:3,1:1" data-circular="0" data-title="Crop Background">
                                </label>
                            </div>
                        </div>
                        <div class="flex items-center gap-3">
                            <span class="text-[11px] font-medium text-slate-600">Overlay Gelap:</span>
                            <input type="range" min="0" max="0.8" step="0.05" data-field="bgOverlay" value="${d.bgOverlay ?? 0.35}" class="flex-1 accent-slate-900">
                            <span class="w-8 text-right font-mono text-[11px] text-slate-600">${Math.round((d.bgOverlay ?? 0.35) * 100)}%</span>
                        </div>
                    </div>
                ` : bgType === 'animated' ? `
                    <div class="space-y-3">
                        <div class="grid grid-cols-2 gap-2">
                            ${ANIMATED_BG_PRESETS.map((p) => {
                                const active = (d.animPreset || 'aurora') === p.id;
                                return `
                                <button type="button" data-anim-preset="${p.id}" class="flex cursor-pointer items-center gap-2.5 rounded-xl border p-2.5 text-left transition ${active ? 'border-slate-900 bg-slate-900 text-white shadow-sm' : 'border-slate-200 bg-white text-slate-800 hover:border-slate-400'}">
                                    <span class="h-8 w-8 shrink-0 rounded-lg border border-white/20 shadow-inner" style="background:radial-gradient(circle at 30% 30%, ${p.c1}, ${p.c2} 55%, ${p.base})"></span>
                                    <div class="min-w-0">
                                        <div class="truncate text-xs font-bold">${p.name}</div>
                                        <div class="truncate text-[10px] ${active ? 'text-slate-300' : 'text-slate-500'}">${p.desc}</div>
                                    </div>
                                </button>`;
                            }).join('')}
                        </div>
                        <div class="grid grid-cols-3 gap-2">
                            <div>
                                <label class="mb-1 block text-[11px] font-medium text-slate-600">Warna Dasar</label>
                                <div class="flex items-center gap-1">
                                    <input type="color" data-field="animBase" value="${escapeHtml(d.animBase || '#050816')}" class="h-8 w-8 cursor-pointer rounded border border-slate-300 bg-white p-0.5">
                                    <input type="text" data-field="animBase" value="${escapeHtml(d.animBase || '#050816')}" class="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-1.5 py-1 font-mono text-[10px]">
                                </div>
                            </div>
                            <div>
                                <label class="mb-1 block text-[11px] font-medium text-slate-600">Warna 1</label>
                                <div class="flex items-center gap-1">
                                    <input type="color" data-field="animColor1" value="${escapeHtml(d.animColor1 || '#00f5d4')}" class="h-8 w-8 cursor-pointer rounded border border-slate-300 bg-white p-0.5">
                                    <input type="text" data-field="animColor1" value="${escapeHtml(d.animColor1 || '#00f5d4')}" class="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-1.5 py-1 font-mono text-[10px]">
                                </div>
                            </div>
                            <div>
                                <label class="mb-1 block text-[11px] font-medium text-slate-600">Warna 2</label>
                                <div class="flex items-center gap-1">
                                    <input type="color" data-field="animColor2" value="${escapeHtml(d.animColor2 || '#7c3aed')}" class="h-8 w-8 cursor-pointer rounded border border-slate-300 bg-white p-0.5">
                                    <input type="text" data-field="animColor2" value="${escapeHtml(d.animColor2 || '#7c3aed')}" class="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-1.5 py-1 font-mono text-[10px]">
                                </div>
                            </div>
                        </div>
                        <div class="flex items-center gap-3">
                            <span class="text-[11px] font-medium text-slate-600">Kecepatan:</span>
                            <input type="range" min="0.4" max="2.5" step="0.1" data-field="animSpeed" value="${d.animSpeed ?? 1}" class="flex-1 accent-slate-900">
                            <span class="w-9 text-right font-mono text-[11px] text-slate-600">${Number(d.animSpeed ?? 1).toFixed(1)}x</span>
                        </div>
                    </div>
                ` : ''}

                <div>
                    <div class="mb-1 flex items-center justify-between">
                        <label class="text-xs font-semibold text-slate-700">Warna Teks Halaman</label>
                        ${d.textColor ? `<button type="button" data-set-field="textColor" data-set-value="" class="cursor-pointer text-[11px] font-medium text-blue-600 hover:underline">Reset Auto</button>` : ''}
                    </div>
                    <div class="flex items-center gap-2">
                        <input type="color" data-field="textColor" value="${escapeHtml(d.textColor || '#0f172a')}" class="h-9 w-11 cursor-pointer rounded-lg border border-slate-300 bg-white p-0.5">
                        <input type="text" data-field="textColor" value="${escapeHtml(d.textColor || '')}" placeholder="Auto (Light/Dark)" class="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-900">
                    </div>
                </div>
            </div>`;
        }

        default:
            return '';
    }
}
