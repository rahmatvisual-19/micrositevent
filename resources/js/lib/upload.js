export async function uploadFile(file) {
    const csrf = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch('/admin/api/upload', {
        method: 'POST',
        headers: {
            'X-CSRF-TOKEN': csrf,
            Accept: 'application/json',
        },
        body: formData,
    });

    const data = await response.json();
    if (!response.ok) {
        const msg = data?.errors?.file?.[0] || data?.message || 'Gagal mengunggah file.';
        throw new Error(msg);
    }

    return data; // { url, name }
}
