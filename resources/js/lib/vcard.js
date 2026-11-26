function escapeVCard(str = '') {
    return String(str)
        .replace(/\\/g, '\\\\')
        .replace(/\n/g, '\\n')
        .replace(/;/g, '\\;')
        .replace(/,/g, '\\,');
}

export function generateVCard({ name = '', phone = '', email = '', company = '' }) {
    const lines = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `FN:${escapeVCard(name)}`,
        `N:${escapeVCard(name)};;;;`,
    ];

    if (company?.trim()) {
        lines.push(`ORG:${escapeVCard(company.trim())}`);
    }
    if (phone?.trim()) {
        lines.push(`TEL;TYPE=CELL:${phone.trim()}`);
    }
    if (email?.trim()) {
        lines.push(`EMAIL;TYPE=INTERNET:${email.trim()}`);
    }

    lines.push('END:VCARD');
    return lines.join('\r\n');
}

export function downloadVCard(contact) {
    const vcf = generateVCard(contact);
    const blob = new Blob([vcf], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const safeName = (contact.name || 'contact')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') || 'contact';

    link.href = url;
    link.download = `${safeName}.vcf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}
