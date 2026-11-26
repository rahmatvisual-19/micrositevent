import { createQrStudio } from './lib/qrStudio';

const qrStudio = createQrStudio();

document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-open-qr]');
    if (!btn) return;
    qrStudio.open({
        url: btn.dataset.qrUrl,
        slug: btn.dataset.qrSlug,
        name: btn.dataset.qrName,
    });
});
