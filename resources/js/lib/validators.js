export function isValidUrl(value) {
    if (!value || !value.trim()) return false;
    const trimmed = value.trim();
    if (trimmed.startsWith('/storage/') || trimmed.startsWith('mailto:') || trimmed.startsWith('tel:')) {
        return true;
    }
    try {
        const parsed = new URL(trimmed);
        return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch {
        return false;
    }
}

export function isValidEmail(value) {
    if (!value || !value.trim()) return false;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function isValidWhatsAppNumber(value) {
    if (!value || !value.trim()) return false;
    return /^[0-9]{8,15}$/.test(value.trim());
}

export function isValidSlug(value) {
    if (!value || !value.trim()) return false;
    return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value.trim()) && value.trim().length >= 2 && value.trim().length <= 60;
}

export function buildWhatsAppUrl(number, message = '') {
    const clean = (number || '').replace(/\D/g, '');
    if (!clean) return '';
    const base = `https://wa.me/${clean}`;
    return message && message.trim() ? `${base}?text=${encodeURIComponent(message.trim())}` : base;
}

export function buildMailtoUrl(email) {
    const clean = (email || '').trim();
    return clean ? `mailto:${clean}` : '';
}

/**
 * Validate a single component and return an object of field errors (empty if valid).
 */
export function validateComponent(component) {
    const errors = {};
    const d = component.data || {};

    switch (component.type) {
        case 'profile':
            if (!d.name?.trim()) errors.name = 'Nama wajib diisi.';
            break;

        case 'link':
            if (!d.label?.trim()) errors.label = 'Label tombol wajib diisi.';
            if (d.linkType === 'whatsapp') {
                if (!isValidWhatsAppNumber(d.waNumber)) {
                    errors.waNumber = 'Nomor WhatsApp harus berupa angka saja (8–15 digit, mis. 6281234567890).';
                }
            } else if (d.linkType === 'email') {
                if (!isValidEmail(d.emailAddress)) {
                    errors.emailAddress = 'Alamat email tidak valid.';
                }
            } else {
                if (!isValidUrl(d.url)) {
                    errors.url = 'URL harus valid (diawali https:// atau http://).';
                }
            }
            break;

        case 'horizontal_link':
            if (!Array.isArray(d.items) || d.items.length === 0) {
                errors.items = 'Minimal tambahkan 1 tautan sosial media.';
            } else {
                d.items.forEach((item, i) => {
                    if (!isValidUrl(item.url)) {
                        errors[`item_${i}`] = `URL ikon #${i + 1} tidak valid.`;
                    }
                });
            }
            break;

        case 'image_slider':
            if (!Array.isArray(d.slides) || d.slides.length === 0) {
                errors.slides = 'Minimal tambahkan 1 gambar.';
            } else {
                d.slides.forEach((slide, i) => {
                    if (!slide.image?.trim()) {
                        errors[`slide_img_${i}`] = `Gambar slide #${i + 1} wajib diisi.`;
                    }
                    if (slide.url?.trim() && !isValidUrl(slide.url)) {
                        errors[`slide_url_${i}`] = `URL tujuan slide #${i + 1} tidak valid.`;
                    }
                });
            }
            break;

        case 'text':
            if (!d.content?.trim()) errors.content = 'Teks tidak boleh kosong.';
            break;

        case 'countdown':
            if (!d.title?.trim()) errors.title = 'Judul hitung mundur wajib diisi.';
            if (!d.targetDate) errors.targetDate = 'Tanggal & waktu target wajib dipilih.';
            break;

        case 'contact':
            if (!d.label?.trim()) errors.label = 'Label tombol wajib diisi.';
            if (!d.name?.trim()) errors.name = 'Nama kontak wajib diisi.';
            if (d.email?.trim() && !isValidEmail(d.email)) {
                errors.email = 'Format email kontak tidak valid.';
            }
            break;

        case 'document':
            if (!d.label?.trim()) errors.label = 'Label dokumen wajib diisi.';
            if (!isValidUrl(d.url)) {
                errors.url = 'URL dokumen/PDF harus valid atau unggah file.';
            }
            break;

        default:
            break;
    }

    return errors;
}
