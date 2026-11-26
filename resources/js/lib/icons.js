export const SOCIAL_PLATFORMS = [
    // Sosial Media & Umum
    { id: 'whatsapp', label: 'WhatsApp', color: '#16a34a', group: 'Sosial Media & Umum' },
    { id: 'instagram', label: 'Instagram', color: '#e1306c', group: 'Sosial Media & Umum' },
    { id: 'tiktok', label: 'TikTok', color: '#0f172a', group: 'Sosial Media & Umum' },
    { id: 'youtube', label: 'YouTube', color: '#dc2626', group: 'Sosial Media & Umum' },
    { id: 'email', label: 'Email', color: '#2563eb', group: 'Sosial Media & Umum' },
    { id: 'website', label: 'Website', color: '#0f172a', group: 'Sosial Media & Umum' },
    { id: 'linkedin', label: 'LinkedIn', color: '#0a66c2', group: 'Sosial Media & Umum' },
    { id: 'twitter', label: 'X / Twitter', color: '#0f172a', group: 'Sosial Media & Umum' },
    { id: 'github', label: 'GitHub', color: '#18181b', group: 'Sosial Media & Umum' },
    { id: 'telegram', label: 'Telegram', color: '#0284c7', group: 'Sosial Media & Umum' },
    { id: 'shop', label: 'Toko / Shop', color: '#ea580c', group: 'Sosial Media & Umum' },
    { id: 'phone', label: 'Telepon', color: '#0d9488', group: 'Sosial Media & Umum' },

    // Aplikasi Google
    { id: 'google', label: 'Google', color: '#4285f4', group: 'Google' },
    { id: 'gmail', label: 'Gmail', color: '#ea4335', group: 'Google' },
    { id: 'google_drive', label: 'Google Drive', color: '#0f9d58', group: 'Google' },
    { id: 'google_docs', label: 'Google Docs', color: '#4285f4', group: 'Google' },
    { id: 'google_sheets', label: 'Google Sheets', color: '#0f9d58', group: 'Google' },
    { id: 'google_slides', label: 'Google Slides', color: '#f4b400', group: 'Google' },
    { id: 'google_forms', label: 'Google Forms', color: '#7248b9', group: 'Google' },
    { id: 'google_meet', label: 'Google Meet', color: '#00897b', group: 'Google' },
    { id: 'google_calendar', label: 'Google Calendar', color: '#1a73e8', group: 'Google' },
    { id: 'maps', label: 'Google Maps', color: '#059669', group: 'Google' },
    { id: 'google_classroom', label: 'Google Classroom', color: '#1e8e3e', group: 'Google' },
    { id: 'google_photos', label: 'Google Photos', color: '#ea4335', group: 'Google' },
    { id: 'google_play', label: 'Google Play', color: '#01875f', group: 'Google' },
    { id: 'google_keep', label: 'Google Keep', color: '#fbbc04', group: 'Google' },
    { id: 'google_sites', label: 'Google Sites', color: '#4285f4', group: 'Google' },

    // Aplikasi Microsoft
    { id: 'microsoft', label: 'Microsoft', color: '#00a4ef', group: 'Microsoft' },
    { id: 'outlook', label: 'Microsoft Outlook', color: '#0078d4', group: 'Microsoft' },
    { id: 'ms_teams', label: 'Microsoft Teams', color: '#6264a7', group: 'Microsoft' },
    { id: 'ms_word', label: 'Microsoft Word', color: '#2b579a', group: 'Microsoft' },
    { id: 'ms_excel', label: 'Microsoft Excel', color: '#217346', group: 'Microsoft' },
    { id: 'ms_powerpoint', label: 'Microsoft PowerPoint', color: '#d24726', group: 'Microsoft' },
    { id: 'onedrive', label: 'Microsoft OneDrive', color: '#0078d4', group: 'Microsoft' },
    { id: 'onenote', label: 'Microsoft OneNote', color: '#7719aa', group: 'Microsoft' },
    { id: 'sharepoint', label: 'Microsoft SharePoint', color: '#038387', group: 'Microsoft' },
    { id: 'ms_forms', label: 'Microsoft Forms', color: '#038387', group: 'Microsoft' },
    { id: 'power_bi', label: 'Microsoft Power BI', color: '#d97706', group: 'Microsoft' },
    { id: 'ms_store', label: 'Microsoft Store', color: '#0078d4', group: 'Microsoft' },

    // Kustom
    { id: 'custom', label: 'Upload Ikon Sendiri', color: '#475569', group: 'Lainnya' },
];

export function escapeHtml(str = '') {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

export function renderPlatformOptions(selectedId = 'website') {
    const groups = [];
    const byGroup = {};
    for (const p of SOCIAL_PLATFORMS) {
        if (!byGroup[p.group]) {
            byGroup[p.group] = [];
            groups.push(p.group);
        }
        byGroup[p.group].push(p);
    }

    return groups
        .map(
            (g) =>
                `<optgroup label="${escapeHtml(g)}">${byGroup[g]
                    .map(
                        (p) =>
                            `<option value="${p.id}" ${selectedId === p.id ? 'selected' : ''}>${escapeHtml(p.label)}</option>`
                    )
                    .join('')}</optgroup>`
        )
        .join('');
}

function letterBadgeSvg(letter, cls) {
    return `<svg viewBox="0 0 24 24" fill="none" class="${cls}" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="4" stroke="currentColor" stroke-width="2"/><text x="12" y="16" text-anchor="middle" fill="currentColor" font-size="11" font-weight="800" font-family="system-ui,sans-serif">${letter}</text></svg>`;
}

export function brandIconSvg(icon = 'website', customIcon = '', cls = 'h-5 w-5') {
    if (icon === 'custom' && customIcon) {
        return `<img src="${escapeHtml(customIcon)}" alt="" class="${cls} rounded object-cover shrink-0">`;
    }
    const svgs = {
        whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor" class="${cls}" aria-hidden="true"><path d="M12.03 2C6.5 2 2 6.48 2 12c0 1.97.57 3.81 1.56 5.36L2 22l4.78-1.52A9.96 9.96 0 0 0 12.03 22C17.56 22 22 17.52 22 12S17.56 2 12.03 2Zm5.82 14.12c-.25.7-1.45 1.34-2 1.42-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.38-5.15-4.58-.15-.2-1.23-1.63-1.23-3.11 0-1.48.77-2.2 1.05-2.5.27-.3.6-.38.8-.38h.58c.19 0 .44-.07.69.52.25.6.85 2.08.93 2.23.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.17-.32.39-.45.52-.15.15-.31.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.45 1.51.3.15.48.13.66-.07.18-.2.75-.88.95-1.18.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.08.13.08.73-.17 1.43Z"/></svg>`,
        instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>`,
        tiktok: `<svg viewBox="0 0 24 24" fill="currentColor" class="${cls}" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V8.94a6.33 6.33 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52V6.84a4.84 4.84 0 0 1-1-.15Z"/></svg>`,
        youtube: `<svg viewBox="0 0 24 24" fill="currentColor" class="${cls}" aria-hidden="true"><path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 0 0 .5 6.19 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.88.55 9.38.55 9.38.55s7.5 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.81ZM9.6 15.57V8.43L15.82 12 9.6 15.57Z"/></svg>`,
        linkedin: `<svg viewBox="0 0 24 24" fill="currentColor" class="${cls}" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>`,
        twitter: `<svg viewBox="0 0 24 24" fill="currentColor" class="${cls}" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
        github: `<svg viewBox="0 0 24 24" fill="currentColor" class="${cls}" aria-hidden="true"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z"/></svg>`,
        email: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
        telegram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>`,
        maps: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
        shop: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
        phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,

        // Google Apps
        google: `<svg viewBox="0 0 24 24" fill="currentColor" class="${cls}" aria-hidden="true"><path d="M21.35 11.1H12v2.92h5.35c-.24 1.44-1.64 4.22-5.35 4.22-3.22 0-5.85-2.67-5.85-5.96s2.63-5.96 5.85-5.96c1.84 0 3.07.78 3.77 1.46l2.57-2.48C16.7 3.77 14.56 2.8 12 2.8 6.92 2.8 2.8 6.92 2.8 12s4.12 9.2 9.2 9.2c5.31 0 8.83-3.73 8.83-8.98 0-.6-.06-1.06-.15-1.12Z"/></svg>`,
        gmail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="M2 6l10 7 10-7"/><path d="M6 20V10"/><path d="M18 20V10"/></svg>`,
        google_drive: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" class="${cls}" aria-hidden="true"><path d="M8.5 3.5h7l6 10.5-3.5 6h-12l-3.5-6 6-10.5Z"/><path d="M8.5 3.5 15 14"/><path d="M2.5 14h19"/><path d="M12 14 6 20"/></svg>`,
        google_docs: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h6"/></svg>`,
        google_sheets: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/><path d="M9 3v18"/></svg>`,
        google_slides: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true"><rect width="20" height="14" x="2" y="4" rx="2"/><rect width="10" height="6" x="7" y="8" rx="1"/><path d="M12 18v3"/><path d="M8 21h8"/></svg>`,
        google_forms: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true"><rect width="16" height="20" x="4" y="2" rx="2"/><circle cx="8.5" cy="8" r="1" fill="currentColor"/><path d="M12 8h4"/><circle cx="8.5" cy="12" r="1" fill="currentColor"/><path d="M12 12h4"/><circle cx="8.5" cy="16" r="1" fill="currentColor"/><path d="M12 16h4"/></svg>`,
        google_meet: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true"><rect width="14" height="12" x="2" y="6" rx="2"/><path d="m16 10 6-3v10l-6-3Z"/></svg>`,
        google_calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true"><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/><text x="12" y="18" text-anchor="middle" fill="currentColor" stroke="none" font-size="7.5" font-weight="700" font-family="system-ui,sans-serif">31</text></svg>`,
        google_classroom: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true"><rect width="20" height="15" x="2" y="4" rx="2"/><circle cx="12" cy="10" r="2.2"/><path d="M8 16c.8-1.8 2.2-2.5 4-2.5s3.2.7 4 2.5"/></svg>`,
        google_photos: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true"><path d="M12 12V4a4 4 0 0 1 4 4v4Z"/><path d="M12 12h8a4 4 0 0 1-4 4h-4Z"/><path d="M12 12v8a4 4 0 0 1-4-4v-4Z"/><path d="M12 12H4a4 4 0 0 1 4-4h4Z"/></svg>`,
        google_play: `<svg viewBox="0 0 24 24" fill="currentColor" class="${cls}" aria-hidden="true"><path d="M4.2 2.4c-.3.3-.5.8-.5 1.4v16.4c0 .6.2 1.1.5 1.4l.1.1 9.2-9.2v-.2L4.3 2.3l-.1.1Zm12.3 12.4-3-3v-.2l3-3 .1.1 3.6 2c1 .6 1 1.5 0 2.1l-3.6 2-.1 0Z"/></svg>`,
        google_keep: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2Z"/></svg>`,
        google_sites: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 9v12"/></svg>`,

        // Microsoft Apps
        microsoft: `<svg viewBox="0 0 24 24" fill="currentColor" class="${cls}" aria-hidden="true"><rect x="3" y="3" width="8.5" height="8.5" rx="1"/><rect x="12.5" y="3" width="8.5" height="8.5" rx="1"/><rect x="3" y="12.5" width="8.5" height="8.5" rx="1"/><rect x="12.5" y="12.5" width="8.5" height="8.5" rx="1"/></svg>`,
        outlook: letterBadgeSvg('O', cls),
        ms_teams: letterBadgeSvg('T', cls),
        ms_word: letterBadgeSvg('W', cls),
        ms_excel: letterBadgeSvg('X', cls),
        ms_powerpoint: letterBadgeSvg('P', cls),
        onedrive: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true"><path d="M17.5 19H9a5 5 0 0 1-.5-9.97A6 6 0 0 1 19.5 11a4 4 0 0 1-2 8Z"/></svg>`,
        onenote: letterBadgeSvg('N', cls),
        sharepoint: letterBadgeSvg('S', cls),
        ms_forms: letterBadgeSvg('F', cls),
        power_bi: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" class="${cls}" aria-hidden="true"><path d="M6 20v-6"/><path d="M12 20V10"/><path d="M18 20V4"/></svg>`,
        ms_store: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true"><path d="M6 7h12l1 13H5L6 7Z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/><rect x="9" y="11" width="2.5" height="2.5" fill="currentColor" stroke="none"/><rect x="12.5" y="11" width="2.5" height="2.5" fill="currentColor" stroke="none"/><rect x="9" y="14.5" width="2.5" height="2.5" fill="currentColor" stroke="none"/><rect x="12.5" y="14.5" width="2.5" height="2.5" fill="currentColor" stroke="none"/></svg>`,
    };
    return (
        svgs[icon] ||
        `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>`
    );
}

export function uiIconSvg(name, cls = 'h-4 w-4') {
    const map = {
        profile: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="${cls}"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="10" r="3"/><path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662"/></svg>`,
        link: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="${cls}"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
        horizontal_link: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="${cls}"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/></svg>`,
        image_slider: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="${cls}"><rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>`,
        text: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="${cls}"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" x2="15" y1="20" y2="20"/><line x1="12" x2="12" y1="4" y2="20"/></svg>`,
        divider: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="${cls}"><line x1="5" x2="19" y1="12" y2="12"/></svg>`,
        countdown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="${cls}"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
        contact: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="${cls}"><path d="M17 18a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2"/><rect width="18" height="18" x="3" y="4" rx="2"/><circle cx="12" cy="10" r="2"/><line x1="8" x2="8" y1="2" y2="4"/><line x1="16" x2="16" y1="2" y2="4"/></svg>`,
        document: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="${cls}"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>`,
        background: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="${cls}"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>`,
        grip: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="${cls}"><circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/></svg>`,
        trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="${cls}"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`,
        chevronDown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="${cls}"><path d="m6 9 6 6 6-6"/></svg>`,
        chevronUp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="${cls}"><path d="m18 15-6-6-6 6"/></svg>`,
        crop: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="${cls}"><path d="M6 2v14a2 2 0 0 0 2 2h14"/><path d="M18 22V8a2 2 0 0 0-2-2H2"/></svg>`,
        upload: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="${cls}"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>`,
        plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="${cls}"><path d="M5 12h14"/><path d="M12 5v14"/></svg>`,
        alert: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="${cls}"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>`,
        click: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="${cls}"><path d="m9 9 5 12 1.8-5.2L21 14Z"/><path d="M7.2 2.2 8 5.1"/><path d="m5.1 8-2.9-.8"/><path d="M14 4.1 12 6"/><path d="m6 12-1.9 2"/></svg>`,
    };
    return map[name] || '';
}
