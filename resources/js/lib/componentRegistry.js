export const GOOGLE_FONT_GROUPS = [
    {
        group: 'Modern Sans-Serif',
        fonts: [
            'Plus Jakarta Sans',
            'Inter',
            'Poppins',
            'Outfit',
            'DM Sans',
            'Manrope',
            'Montserrat',
            'Urbanist',
            'Sora',
            'Space Grotesk',
            'Nunito',
            'Quicksand',
            'Rubik',
            'Work Sans',
            'Raleway',
            'Lato',
            'Open Sans',
            'Figtree',
            'Lexend',
            'Mulish',
        ],
    },
    {
        group: 'Elegan & Serif',
        fonts: [
            'Playfair Display',
            'Lora',
            'Merriweather',
            'Cormorant Garamond',
            'Libre Baskerville',
            'Fraunces',
            'Cinzel',
            'Bitter',
        ],
    },
    {
        group: 'Display & Kreatif',
        fonts: [
            'Oswald',
            'Syne',
            'Fredoka',
            'Caveat',
            'Dancing Script',
            'Comfortaa',
        ],
    },
    {
        group: 'Monospace / Tech',
        fonts: [
            'JetBrains Mono',
            'Space Mono',
            'Fira Code',
            'IBM Plex Mono',
        ],
    },
];

export const GOOGLE_FONTS = GOOGLE_FONT_GROUPS.flatMap((g) => g.fonts);

export const COMPONENT_TYPES = {
    profile: {
        type: 'profile',
        label: 'Profile',
        description: 'Foto avatar, banner cover, nama, dan bio singkat.',
        deletable: false,
        addable: false,
        trackable: false,
        getSummary: (data) => data?.name || 'Profil',
        defaultData: () => ({ name: '[nama kamu]', bio: '[tagline]', avatar: '', banner: '' }),
    },
    link: {
        type: 'link',
        label: 'Link',
        description: 'Tombol tautan, WhatsApp (wa.me), atau Email (mailto:).',
        deletable: true,
        addable: true,
        trackable: true,
        getSummary: (data) => data?.label || 'Tombol Link',
        defaultData: () => ({
            label: 'Kunjungi Website Saya',
            linkType: 'url',
            url: 'https://example.com',
            waNumber: '',
            waMessage: '',
            emailAddress: '',
            icon: 'website',
            customIcon: '',
            color: '#0f172a',
        }),
    },
    horizontal_link: {
        type: 'horizontal_link',
        label: 'Horizontal Link',
        description: 'Deretan ikon sosial media kecil dalam satu baris.',
        deletable: true,
        addable: true,
        trackable: true,
        getSummary: (data) => {
            const count = data?.items?.length || 0;
            return data?.title ? `${data.title} (${count})` : `${count} Ikon Sosial`;
        },
        defaultData: () => ({
            title: 'Social Media',
            items: [
                { id: `hl-${Date.now()}-1`, platform: 'instagram', url: 'https://instagram.com', label: 'Instagram' },
                { id: `hl-${Date.now()}-2`, platform: 'tiktok', url: 'https://tiktok.com', label: 'TikTok' },
            ],
        }),
    },
    image_slider: {
        type: 'image_slider',
        label: 'Image Slider',
        description: 'Galeri gambar geser (swipe) dengan panah & link opsional.',
        deletable: true,
        addable: true,
        trackable: false,
        getSummary: (data) => `${data?.title || 'Slider'} (${data?.slides?.length || 0} gambar)`,
        defaultData: () => ({
            title: 'Galeri Foto',
            slides: [
                {
                    id: `slide-${Date.now()}-1`,
                    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
                    caption: 'Slide pertama',
                    url: '',
                },
            ],
        }),
    },
    text: {
        type: 'text',
        label: 'Text',
        description: 'Paragraf atau kalimat promosi dengan perataan & gaya.',
        deletable: true,
        addable: true,
        trackable: false,
        getSummary: (data) => {
            const txt = (data?.content || '').trim();
            return txt.length > 36 ? `${txt.slice(0, 36)}…` : txt || 'Teks Kosong';
        },
        defaultData: () => ({
            content: 'Tulis kalimat ajakan atau info singkat di sini.',
            align: 'center',
            bold: false,
            italic: false,
        }),
    },
    divider: {
        type: 'divider',
        label: 'Divider',
        description: 'Pemisah antar bagian: garis, titik, atau spasi kosong.',
        deletable: true,
        addable: true,
        trackable: false,
        getSummary: (data) => ({ line: 'Garis', dots: 'Titik', space: 'Spasi Kosong' }[data?.style] || 'Garis'),
        defaultData: () => ({ style: 'line' }),
    },
    countdown: {
        type: 'countdown',
        label: 'Hitung Mundur (Countdown)',
        description: 'Hitung mundur live menuju tanggal & waktu acara/promo.',
        deletable: true,
        addable: true,
        trackable: false,
        getSummary: (data) => data?.title || 'Hitung Mundur',
        defaultData: () => {
            const future = new Date(Date.now() + 7 * 86400000);
            const isoLocal = new Date(future.getTime() - future.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
            return {
                title: 'Promo Berakhir Dalam',
                targetDate: isoLocal,
                expiredText: 'Waktu telah berakhir!',
                cardBg: '#ffffff',
            };
        },
    },
    contact: {
        type: 'contact',
        label: 'Contact',
        description: 'Tombol "Save kontak" untuk mengunduh file vCard (.vcf).',
        deletable: true,
        addable: true,
        trackable: true,
        getSummary: (data) => data?.label || data?.name || 'Simpan Kontak',
        defaultData: () => ({
            label: 'Save kontak kuy!',
            name: '[nama kamu]',
            phone: '+6281234567890',
            email: 'halo@namakamu.com',
            company: 'Perusahaan / Studio',
            color: '#0f172a',
        }),
    },
    document: {
        type: 'document',
        label: 'Document',
        description: 'Tautan ke file CV, portofolio, katalog, atau PDF.',
        deletable: true,
        addable: true,
        trackable: true,
        getSummary: (data) => data?.label || 'Dokumen PDF',
        defaultData: () => ({
            label: 'See My CV Profile',
            url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
            fileName: 'CV-Profile.pdf',
            color: '#1e293b',
        }),
    },
    background: {
        type: 'background',
        label: 'Background',
        description: 'Ubah latar belakang halaman: warna solid, gradient, atau gambar.',
        deletable: true,
        addable: true,
        trackable: false,
        getSummary: (data) => {
            const map = { solid: 'Warna Solid', gradient: 'Gradient', image: 'Gambar', animated: 'Animasi' };
            return map[data?.bgType] || 'Gradient';
        },
        defaultData: () => ({
            bgType: 'gradient',
            bgColor: '#0f172a',
            bgGradientFrom: '#0f172a',
            bgGradientTo: '#1e3a8a',
            bgGradientDir: 'to bottom right',
            bgImage: '',
            bgOverlay: 0.35,
            animPreset: 'aurora',
            animBase: '#050816',
            animColor1: '#00f5d4',
            animColor2: '#7c3aed',
            animSpeed: 1,
            textColor: '#ffffff',
        }),
    },
};

export function createComponent(type, order = 0) {
    const def = COMPONENT_TYPES[type];
    if (!def) throw new Error(`Unknown component type: ${type}`);
    return {
        id: `cmp-${type}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        type,
        enabled: true,
        order,
        data: def.defaultData(),
    };
}
