<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Microsite extends Model
{
    public const MAX_COMPONENTS = 50;

    protected $fillable = [
        'user_id',
        'slug',
        'payload',
        'clicks',
    ];

    protected $casts = [
        'payload' => 'array',
        'clicks' => 'array',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Curated starter style models for the "Buat Microsite Baru" modal.
     */
    public static function templates(): array
    {
        return [
            [
                'id' => 'modern_minimal',
                'name' => 'Clean Minimal',
                'tag' => 'Personal & Portofolio',
                'category' => 'light',
                'description' => 'Bersih, rapi, dan profesional untuk personal branding.',
                'preview' => [
                    'bg' => 'url(/images/backgrounds/abstract-nordic-frost.svg) center/cover, linear-gradient(135deg, #f8fafc, #e2e8f0)',
                    'card' => 'rgba(255,255,255,0.94)',
                    'cardBorder' => '#e2e8f0',
                    'text' => '#0f172a',
                    'btn1' => '#0f172a',
                    'btn2' => '#16a34a',
                    'btn3' => '#2563eb',
                    'radius' => '8px',
                    'dark' => false,
                ],
            ],
            [
                'id' => 'cyber_neon',
                'name' => 'Cyberpunk HUD',
                'tag' => 'Tech & Gaming',
                'category' => 'dark',
                'description' => 'Dark HUD futuristik dengan sudut miring & aksen neon cyan.',
                'preview' => [
                    'bg' => 'radial-gradient(circle at 20% 20%, rgba(0,245,255,0.35), transparent 55%), radial-gradient(circle at 80% 80%, rgba(255,0,200,0.3), transparent 55%), #050814',
                    'card' => 'rgba(11,16,33,0.9)',
                    'cardBorder' => '#00f5ff',
                    'text' => '#ffffff',
                    'btn1' => '#00f5ff',
                    'btn2' => '#ff00c8',
                    'btn3' => '#6366f1',
                    'radius' => '2px',
                    'dark' => true,
                ],
            ],
            [
                'id' => 'glass_aurora',
                'name' => 'Aurora Glass',
                'tag' => 'Agency & Startup',
                'category' => 'dark',
                'description' => 'Efek frosted glass elegan di atas animasi Aurora Borealis.',
                'preview' => [
                    'bg' => 'radial-gradient(circle at 15% 25%, rgba(6,182,212,0.55), transparent 55%), radial-gradient(circle at 85% 75%, rgba(168,85,247,0.5), transparent 55%), #050b18',
                    'card' => 'rgba(255,255,255,0.14)',
                    'cardBorder' => 'rgba(255,255,255,0.35)',
                    'text' => '#ffffff',
                    'btn1' => 'rgba(255,255,255,0.22)',
                    'btn2' => 'rgba(56,189,248,0.35)',
                    'btn3' => 'rgba(168,85,247,0.35)',
                    'radius' => '999px',
                    'dark' => true,
                ],
            ],
            [
                'id' => 'noir_luxury',
                'name' => 'Noir & Gold',
                'tag' => 'Luxury & Eksekutif',
                'category' => 'business',
                'description' => 'Elegan bernuansa hitam-emas dengan tipografi serif klasik.',
                'preview' => [
                    'bg' => 'url(/images/backgrounds/abstract-noir-gold.svg) center/cover, #0c0a09',
                    'card' => 'rgba(15,15,18,0.85)',
                    'cardBorder' => '#d97706',
                    'text' => '#fef3c7',
                    'btn1' => '#d97706',
                    'btn2' => '#b45309',
                    'btn3' => '#78350f',
                    'radius' => '4px',
                    'dark' => true,
                ],
            ],
            [
                'id' => 'neo_brutal',
                'name' => 'Neo-Brutalist',
                'tag' => 'UMKM & Promo',
                'category' => 'business',
                'description' => 'Tegas, cerah, dan eye-catching dengan bayangan brutalist.',
                'preview' => [
                    'bg' => 'url(/images/backgrounds/abstract-sunset-dunes.svg) center/cover, #fef3c7',
                    'card' => '#fefce8',
                    'cardBorder' => '#0f172a',
                    'text' => '#0f172a',
                    'btn1' => '#f59e0b',
                    'btn2' => '#ec4899',
                    'btn3' => '#0f172a',
                    'radius' => '4px',
                    'dark' => false,
                ],
            ],
            [
                'id' => 'emerald_nature',
                'name' => 'Emerald Organic',
                'tag' => 'Organisasi & F&B',
                'category' => 'business',
                'description' => 'Nuansa hijau zamrud tenang dengan bentuk tombol organik.',
                'preview' => [
                    'bg' => 'url(/images/backgrounds/abstract-emerald-flow.svg) center/cover, #022c22',
                    'card' => 'rgba(6,78,59,0.75)',
                    'cardBorder' => 'rgba(52,211,153,0.45)',
                    'text' => '#ffffff',
                    'btn1' => '#10b981',
                    'btn2' => '#059669',
                    'btn3' => '#0f766e',
                    'radius' => '14px 4px 14px 4px',
                    'dark' => true,
                ],
            ],
            [
                'id' => 'pastel_dream',
                'name' => 'Pastel Cloud',
                'tag' => 'Lifestyle & Butik',
                'category' => 'light',
                'description' => 'Lembut dan estetik dengan palet pastel serta tombol pill.',
                'preview' => [
                    'bg' => 'url(/images/backgrounds/abstract-pastel-cloud.svg) center/cover, #fdf2f8',
                    'card' => 'rgba(255,255,255,0.82)',
                    'cardBorder' => 'rgba(236,72,153,0.28)',
                    'text' => '#1e1b4b',
                    'btn1' => '#f472b6',
                    'btn2' => '#a78bfa',
                    'btn3' => '#38bdf8',
                    'radius' => '999px',
                    'dark' => false,
                ],
            ],
            [
                'id' => 'cosmic_holo',
                'name' => 'Cosmic Hologram',
                'tag' => 'Event & Kreator',
                'category' => 'dark',
                'description' => 'Animasi kosmik vibran lengkap dengan countdown & efek holo.',
                'preview' => [
                    'bg' => 'radial-gradient(circle at 25% 20%, rgba(236,72,153,0.5), transparent 55%), radial-gradient(circle at 80% 80%, rgba(99,102,241,0.55), transparent 55%), #0b0618',
                    'card' => 'rgba(19,11,36,0.82)',
                    'cardBorder' => '#c084fc',
                    'text' => '#ffffff',
                    'btn1' => '#ec4899',
                    'btn2' => '#8b5cf6',
                    'btn3' => '#06b6d4',
                    'radius' => '14px',
                    'dark' => true,
                ],
            ],
        ];
    }

    /**
     * Build a complete, ready-to-edit microsite payload for a chosen style model.
     */
    public static function payloadFromTemplate(string $templateId, string $slug, string $name): array
    {
        $targetDate = now()->addDays(7)->format('Y-m-d\TH:i');
        $cleanName = trim($name) !== '' ? trim($name) : $slug;

        if ($templateId === 'cyber_neon') {
            return [
                'settings' => [
                    'slug' => $slug,
                    'theme' => [
                        'bgType' => 'animated',
                        'bgColor' => '#050814',
                        'bgGradientFrom' => '#050814',
                        'bgGradientTo' => '#0f172a',
                        'bgGradientDir' => 'to bottom right',
                        'bgImage' => '',
                        'bgOverlay' => 0.25,
                        'textColor' => '#ffffff',
                        'font' => 'Space Grotesk',
                        'buttonShape' => 'cyber',
                        'buttonStyle' => 'cyberpunk',
                    ],
                    'seo' => [
                        'title' => $cleanName.' — EO TOKABE',
                        'description' => 'Hub resmi '.$cleanName.' — semua tautan, jadwal, dan komunitas.',
                        'ogImage' => '',
                        'favicon' => '',
                    ],
                    'showShareButton' => true,
                    'showFooter' => true,
                    'footerText' => 'Dibuat dengan EO TOKABE',
                    'footerUrl' => '',
                ],
                'components' => [
                    [
                        'id' => 'cmp-profile',
                        'type' => 'profile',
                        'enabled' => true,
                        'order' => 0,
                        'data' => [
                            'name' => $cleanName,
                            'bio' => 'Digital Creator • Tech & Gaming Hub',
                            'avatar' => 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
                            'banner' => '/images/backgrounds/abstract-cyber-neon.svg',
                            'layout' => 'card',
                            'avatarShape' => 'hex',
                            'cardStyle' => 'cyberpunk',
                            'cardBg' => '#0b1021',
                            'cardText' => '#ffffff',
                            'accentColor' => '#00f5ff',
                        ],
                    ],
                    [
                        'id' => 'cmp-countdown-1',
                        'type' => 'countdown',
                        'enabled' => true,
                        'order' => 1,
                        'data' => [
                            'title' => 'NEXT LIVE DROP IN',
                            'targetDate' => $targetDate,
                            'expiredText' => 'Event sudah dimulai!',
                            'cardStyle' => 'cyberpunk',
                            'cardBg' => '#0b1021',
                            'cardText' => '#ffffff',
                            'digitColor' => '#00f5ff',
                            'accentColor' => '#00f5ff',
                        ],
                    ],
                    [
                        'id' => 'cmp-link-main',
                        'type' => 'link',
                        'enabled' => true,
                        'order' => 2,
                        'data' => [
                            'label' => 'Join Discord Community',
                            'linkType' => 'url',
                            'url' => 'https://discord.com',
                            'waNumber' => '',
                            'waMessage' => '',
                            'emailAddress' => '',
                            'icon' => 'discord',
                            'customIcon' => '',
                            'color' => '#00f5ff',
                            'animation' => 'shine',
                        ],
                    ],
                    [
                        'id' => 'cmp-link-wa',
                        'type' => 'link',
                        'enabled' => true,
                        'order' => 3,
                        'data' => [
                            'label' => 'Collab & Business Inquiry',
                            'linkType' => 'whatsapp',
                            'url' => 'https://wa.me/6281234567890?text=Halo!',
                            'waNumber' => '6281234567890',
                            'waMessage' => 'Halo, saya tertarik berkolaborasi!',
                            'emailAddress' => '',
                            'icon' => 'whatsapp',
                            'customIcon' => '',
                            'color' => '#ff00c8',
                            'animation' => 'none',
                        ],
                    ],
                    [
                        'id' => 'cmp-hlink-1',
                        'type' => 'horizontal_link',
                        'enabled' => true,
                        'order' => 4,
                        'data' => [
                            'title' => 'CONNECT',
                            'animation' => 'pulse',
                            'items' => [
                                ['id' => 'hl-1', 'platform' => 'youtube', 'url' => 'https://youtube.com', 'label' => 'YouTube'],
                                ['id' => 'hl-2', 'platform' => 'tiktok', 'url' => 'https://tiktok.com', 'label' => 'TikTok'],
                                ['id' => 'hl-3', 'platform' => 'instagram', 'url' => 'https://instagram.com', 'label' => 'Instagram'],
                                ['id' => 'hl-4', 'platform' => 'github', 'url' => 'https://github.com', 'label' => 'GitHub'],
                            ],
                        ],
                    ],
                    [
                        'id' => 'cmp-bg-1',
                        'type' => 'background',
                        'enabled' => true,
                        'order' => 5,
                        'data' => [
                            'bgType' => 'animated',
                            'animPreset' => 'grid',
                            'animBase' => '#050814',
                            'animColor1' => '#00f5ff',
                            'animColor2' => '#ff00c8',
                            'animSpeed' => 1,
                            'textColor' => '#ffffff',
                        ],
                    ],
                ],
            ];
        }

        if ($templateId === 'glass_aurora') {
            return [
                'settings' => [
                    'slug' => $slug,
                    'theme' => [
                        'bgType' => 'animated',
                        'bgColor' => '#050b18',
                        'bgGradientFrom' => '#050b18',
                        'bgGradientTo' => '#1e1b4b',
                        'bgGradientDir' => 'to bottom right',
                        'bgImage' => '',
                        'bgOverlay' => 0.25,
                        'textColor' => '#ffffff',
                        'font' => 'Outfit',
                        'buttonShape' => 'pill',
                        'buttonStyle' => 'glass',
                    ],
                    'seo' => [
                        'title' => $cleanName.' — EO TOKABE',
                        'description' => 'Halaman resmi '.$cleanName.' — solusi kreatif & digital.',
                        'ogImage' => '',
                        'favicon' => '',
                    ],
                    'showShareButton' => true,
                    'showFooter' => true,
                    'footerText' => 'Dibuat dengan EO TOKABE',
                    'footerUrl' => '',
                ],
                'components' => [
                    [
                        'id' => 'cmp-profile',
                        'type' => 'profile',
                        'enabled' => true,
                        'order' => 0,
                        'data' => [
                            'name' => $cleanName,
                            'bio' => 'Creative Studio & Digital Product Partner',
                            'avatar' => 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
                            'banner' => '/images/backgrounds/abstract-mesh-ocean.svg',
                            'layout' => 'hero',
                            'avatarShape' => 'squircle',
                            'cardStyle' => 'glass',
                            'cardBg' => '#0f172a',
                            'cardText' => '#ffffff',
                            'accentColor' => '#38bdf8',
                        ],
                    ],
                    [
                        'id' => 'cmp-text-1',
                        'type' => 'text',
                        'enabled' => true,
                        'order' => 1,
                        'data' => [
                            'content' => 'Kami membantu brand & startup membangun produk digital yang berkesan.',
                            'align' => 'center',
                            'bold' => false,
                            'italic' => false,
                        ],
                    ],
                    [
                        'id' => 'cmp-slider-1',
                        'type' => 'image_slider',
                        'enabled' => true,
                        'order' => 2,
                        'data' => [
                            'title' => 'Selected Works',
                            'slides' => [
                                ['id' => 'slide-1', 'image' => 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=900&q=80', 'caption' => 'Brand Identity System', 'url' => 'https://example.com'],
                                ['id' => 'slide-2', 'image' => 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80', 'caption' => 'Web App Engineering', 'url' => 'https://example.com'],
                            ],
                        ],
                    ],
                    [
                        'id' => 'cmp-link-wa',
                        'type' => 'link',
                        'enabled' => true,
                        'order' => 3,
                        'data' => [
                            'label' => 'Konsultasi Proyek via WhatsApp',
                            'linkType' => 'whatsapp',
                            'url' => 'https://wa.me/6281234567890?text=Halo!',
                            'waNumber' => '6281234567890',
                            'waMessage' => 'Halo, saya ingin diskusi proyek!',
                            'emailAddress' => '',
                            'icon' => 'whatsapp',
                            'customIcon' => '',
                            'color' => '#38bdf8',
                            'animation' => 'float',
                        ],
                    ],
                    [
                        'id' => 'cmp-doc-1',
                        'type' => 'document',
                        'enabled' => true,
                        'order' => 4,
                        'data' => [
                            'label' => 'Unduh Company Profile',
                            'url' => 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
                            'fileName' => 'Company-Profile.pdf',
                            'color' => '#6366f1',
                        ],
                    ],
                    [
                        'id' => 'cmp-hlink-1',
                        'type' => 'horizontal_link',
                        'enabled' => true,
                        'order' => 5,
                        'data' => [
                            'title' => 'Follow Us',
                            'animation' => 'wave',
                            'items' => [
                                ['id' => 'hl-1', 'platform' => 'instagram', 'url' => 'https://instagram.com', 'label' => 'Instagram'],
                                ['id' => 'hl-2', 'platform' => 'linkedin', 'url' => 'https://linkedin.com', 'label' => 'LinkedIn'],
                                ['id' => 'hl-3', 'platform' => 'website', 'url' => 'https://example.com', 'label' => 'Website'],
                            ],
                        ],
                    ],
                    [
                        'id' => 'cmp-bg-1',
                        'type' => 'background',
                        'enabled' => true,
                        'order' => 6,
                        'data' => [
                            'bgType' => 'animated',
                            'animPreset' => 'aurora',
                            'animBase' => '#050b18',
                            'animColor1' => '#06b6d4',
                            'animColor2' => '#a855f7',
                            'animSpeed' => 1,
                            'textColor' => '#ffffff',
                        ],
                    ],
                ],
            ];
        }

        if ($templateId === 'noir_luxury') {
            return [
                'settings' => [
                    'slug' => $slug,
                    'theme' => [
                        'bgType' => 'image',
                        'bgColor' => '#0c0a09',
                        'bgGradientFrom' => '#0c0a09',
                        'bgGradientTo' => '#1c1917',
                        'bgGradientDir' => 'to bottom',
                        'bgImage' => '/images/backgrounds/abstract-noir-gold.svg',
                        'bgOverlay' => 0.2,
                        'textColor' => '#fef3c7',
                        'font' => 'Playfair Display',
                        'buttonShape' => 'bevel',
                        'buttonStyle' => 'outline',
                    ],
                    'seo' => [
                        'title' => $cleanName.' — EO TOKABE',
                        'description' => 'Halaman eksklusif '.$cleanName.'.',
                        'ogImage' => '',
                        'favicon' => '',
                    ],
                    'showShareButton' => true,
                    'showFooter' => true,
                    'footerText' => 'Dibuat dengan EO TOKABE',
                    'footerUrl' => '',
                ],
                'components' => [
                    [
                        'id' => 'cmp-profile',
                        'type' => 'profile',
                        'enabled' => true,
                        'order' => 0,
                        'data' => [
                            'name' => $cleanName,
                            'bio' => 'Exclusive Services • Crafted with Precision',
                            'avatar' => 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
                            'banner' => '/images/backgrounds/abstract-noir-gold.svg',
                            'layout' => 'card',
                            'avatarShape' => 'circle',
                            'cardStyle' => 'outline',
                            'cardBg' => '#0f0f12',
                            'cardText' => '#fef3c7',
                            'accentColor' => '#d97706',
                        ],
                    ],
                    [
                        'id' => 'cmp-divider-1',
                        'type' => 'divider',
                        'enabled' => true,
                        'order' => 1,
                        'data' => ['style' => 'dots'],
                    ],
                    [
                        'id' => 'cmp-text-1',
                        'type' => 'text',
                        'enabled' => true,
                        'order' => 2,
                        'data' => [
                            'content' => '“Kualitas terbaik lahir dari perhatian pada setiap detail.”',
                            'align' => 'center',
                            'bold' => false,
                            'italic' => true,
                        ],
                    ],
                    [
                        'id' => 'cmp-contact-1',
                        'type' => 'contact',
                        'enabled' => true,
                        'order' => 3,
                        'data' => [
                            'label' => 'Simpan Kartu Nama Digital',
                            'name' => $cleanName,
                            'phone' => '+6281234567890',
                            'email' => 'concierge@example.com',
                            'company' => $cleanName,
                            'color' => '#d97706',
                        ],
                    ],
                    [
                        'id' => 'cmp-link-wa',
                        'type' => 'link',
                        'enabled' => true,
                        'order' => 4,
                        'data' => [
                            'label' => 'Reservasi & Janji Temu',
                            'linkType' => 'whatsapp',
                            'url' => 'https://wa.me/6281234567890?text=Halo!',
                            'waNumber' => '6281234567890',
                            'waMessage' => 'Halo, saya ingin membuat reservasi.',
                            'emailAddress' => '',
                            'icon' => 'whatsapp',
                            'customIcon' => '',
                            'color' => '#d97706',
                        ],
                    ],
                    [
                        'id' => 'cmp-link-web',
                        'type' => 'link',
                        'enabled' => true,
                        'order' => 5,
                        'data' => [
                            'label' => 'Lihat Koleksi & Katalog',
                            'linkType' => 'url',
                            'url' => 'https://example.com',
                            'waNumber' => '',
                            'waMessage' => '',
                            'emailAddress' => '',
                            'icon' => 'website',
                            'customIcon' => '',
                            'color' => '#b45309',
                        ],
                    ],
                    [
                        'id' => 'cmp-hlink-1',
                        'type' => 'horizontal_link',
                        'enabled' => true,
                        'order' => 6,
                        'data' => [
                            'title' => 'Official Channels',
                            'items' => [
                                ['id' => 'hl-1', 'platform' => 'instagram', 'url' => 'https://instagram.com', 'label' => 'Instagram'],
                                ['id' => 'hl-2', 'platform' => 'linkedin', 'url' => 'https://linkedin.com', 'label' => 'LinkedIn'],
                                ['id' => 'hl-3', 'platform' => 'email', 'url' => 'mailto:concierge@example.com', 'label' => 'Email'],
                            ],
                        ],
                    ],
                    [
                        'id' => 'cmp-bg-1',
                        'type' => 'background',
                        'enabled' => true,
                        'order' => 7,
                        'data' => [
                            'bgType' => 'image',
                            'bgImage' => '/images/backgrounds/abstract-noir-gold.svg',
                            'bgOverlay' => 0.2,
                            'textColor' => '#fef3c7',
                        ],
                    ],
                ],
            ];
        }

        if ($templateId === 'neo_brutal') {
            return [
                'settings' => [
                    'slug' => $slug,
                    'theme' => [
                        'bgType' => 'image',
                        'bgColor' => '#fef3c7',
                        'bgGradientFrom' => '#fef3c7',
                        'bgGradientTo' => '#fde68a',
                        'bgGradientDir' => 'to bottom right',
                        'bgImage' => '/images/backgrounds/abstract-sunset-dunes.svg',
                        'bgOverlay' => 0.08,
                        'textColor' => '#0f172a',
                        'font' => 'Syne',
                        'buttonShape' => 'square',
                        'buttonStyle' => 'shadow',
                    ],
                    'seo' => [
                        'title' => $cleanName.' — EO TOKABE',
                        'description' => 'Promo spesial & link pemesanan resmi '.$cleanName.'.',
                        'ogImage' => '',
                        'favicon' => '',
                    ],
                    'showShareButton' => true,
                    'showFooter' => true,
                    'footerText' => 'Dibuat dengan EO TOKABE',
                    'footerUrl' => '',
                ],
                'components' => [
                    [
                        'id' => 'cmp-profile',
                        'type' => 'profile',
                        'enabled' => true,
                        'order' => 0,
                        'data' => [
                            'name' => $cleanName,
                            'bio' => 'Fresh Daily • Order Cepat Tanpa Ribet!',
                            'avatar' => 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
                            'banner' => '/images/backgrounds/abstract-sunset-dunes.svg',
                            'layout' => 'card',
                            'avatarShape' => 'rounded',
                            'cardStyle' => 'shadow',
                            'cardBg' => '#fefce8',
                            'cardText' => '#0f172a',
                            'accentColor' => '#f59e0b',
                        ],
                    ],
                    [
                        'id' => 'cmp-countdown-1',
                        'type' => 'countdown',
                        'enabled' => true,
                        'order' => 1,
                        'data' => [
                            'title' => 'FLASH SALE BERAKHIR DALAM',
                            'targetDate' => $targetDate,
                            'expiredText' => 'Promo telah berakhir!',
                            'cardStyle' => 'solid',
                            'cardBg' => '#0f172a',
                            'cardText' => '#fefce8',
                            'digitColor' => '#fbbf24',
                            'accentColor' => '#f59e0b',
                        ],
                    ],
                    [
                        'id' => 'cmp-link-wa',
                        'type' => 'link',
                        'enabled' => true,
                        'order' => 2,
                        'data' => [
                            'label' => 'Order Langsung via WhatsApp',
                            'linkType' => 'whatsapp',
                            'url' => 'https://wa.me/6281234567890?text=Halo%20mau%20order!',
                            'waNumber' => '6281234567890',
                            'waMessage' => 'Halo, saya mau order!',
                            'emailAddress' => '',
                            'icon' => 'whatsapp',
                            'customIcon' => '',
                            'color' => '#16a34a',
                            'animation' => 'bounce',
                        ],
                    ],
                    [
                        'id' => 'cmp-link-shop',
                        'type' => 'link',
                        'enabled' => true,
                        'order' => 3,
                        'data' => [
                            'label' => 'Katalog Produk & Harga',
                            'linkType' => 'url',
                            'url' => 'https://example.com/katalog',
                            'waNumber' => '',
                            'waMessage' => '',
                            'emailAddress' => '',
                            'icon' => 'website',
                            'customIcon' => '',
                            'color' => '#f59e0b',
                        ],
                    ],
                    [
                        'id' => 'cmp-hlink-1',
                        'type' => 'horizontal_link',
                        'enabled' => true,
                        'order' => 4,
                        'data' => [
                            'title' => 'SOSIAL MEDIA',
                            'items' => [
                                ['id' => 'hl-1', 'platform' => 'instagram', 'url' => 'https://instagram.com', 'label' => 'Instagram'],
                                ['id' => 'hl-2', 'platform' => 'tiktok', 'url' => 'https://tiktok.com', 'label' => 'TikTok'],
                                ['id' => 'hl-3', 'platform' => 'youtube', 'url' => 'https://youtube.com', 'label' => 'YouTube'],
                            ],
                        ],
                    ],
                    [
                        'id' => 'cmp-bg-1',
                        'type' => 'background',
                        'enabled' => true,
                        'order' => 5,
                        'data' => [
                            'bgType' => 'image',
                            'bgImage' => '/images/backgrounds/abstract-sunset-dunes.svg',
                            'bgOverlay' => 0.08,
                            'textColor' => '#0f172a',
                        ],
                    ],
                ],
            ];
        }

        if ($templateId === 'emerald_nature') {
            return [
                'settings' => [
                    'slug' => $slug,
                    'theme' => [
                        'bgType' => 'image',
                        'bgColor' => '#022c22',
                        'bgGradientFrom' => '#064e3b',
                        'bgGradientTo' => '#022c22',
                        'bgGradientDir' => 'to bottom right',
                        'bgImage' => '/images/backgrounds/abstract-emerald-flow.svg',
                        'bgOverlay' => 0.2,
                        'textColor' => '#ffffff',
                        'font' => 'DM Sans',
                        'buttonShape' => 'leaf',
                        'buttonStyle' => 'gradient',
                    ],
                    'seo' => [
                        'title' => $cleanName.' — EO TOKABE',
                        'description' => 'Portal informasi & layanan resmi '.$cleanName.'.',
                        'ogImage' => '',
                        'favicon' => '',
                    ],
                    'showShareButton' => true,
                    'showFooter' => true,
                    'footerText' => 'Dibuat dengan EO TOKABE',
                    'footerUrl' => '',
                ],
                'components' => [
                    [
                        'id' => 'cmp-profile',
                        'type' => 'profile',
                        'enabled' => true,
                        'order' => 0,
                        'data' => [
                            'name' => $cleanName,
                            'bio' => 'Portal Informasi, Program & Layanan Resmi',
                            'avatar' => 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
                            'banner' => '/images/backgrounds/abstract-emerald-flow.svg',
                            'layout' => 'card',
                            'avatarShape' => 'circle',
                            'cardStyle' => 'glass',
                            'cardBg' => '#064e3b',
                            'cardText' => '#ffffff',
                            'accentColor' => '#34d399',
                        ],
                    ],
                    [
                        'id' => 'cmp-text-1',
                        'type' => 'text',
                        'enabled' => true,
                        'order' => 1,
                        'data' => [
                            'content' => 'Selamat datang di pusat tautan resmi '.$cleanName.'. Temukan informasi terbaru di bawah ini.',
                            'align' => 'center',
                            'bold' => false,
                            'italic' => false,
                        ],
                    ],
                    [
                        'id' => 'cmp-link-wa',
                        'type' => 'link',
                        'enabled' => true,
                        'order' => 2,
                        'data' => [
                            'label' => 'Hubungi Admin via WhatsApp',
                            'linkType' => 'whatsapp',
                            'url' => 'https://wa.me/6281234567890?text=Halo!',
                            'waNumber' => '6281234567890',
                            'waMessage' => 'Halo admin, saya ingin bertanya.',
                            'emailAddress' => '',
                            'icon' => 'whatsapp',
                            'customIcon' => '',
                            'color' => '#10b981',
                        ],
                    ],
                    [
                        'id' => 'cmp-link-web',
                        'type' => 'link',
                        'enabled' => true,
                        'order' => 3,
                        'data' => [
                            'label' => 'Website & Formulir Pendaftaran',
                            'linkType' => 'url',
                            'url' => 'https://example.com',
                            'waNumber' => '',
                            'waMessage' => '',
                            'emailAddress' => '',
                            'icon' => 'website',
                            'customIcon' => '',
                            'color' => '#0f766e',
                        ],
                    ],
                    [
                        'id' => 'cmp-doc-1',
                        'type' => 'document',
                        'enabled' => true,
                        'order' => 4,
                        'data' => [
                            'label' => 'Unduh Panduan & Brosur',
                            'url' => 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
                            'fileName' => 'Brosur-Informasi.pdf',
                            'color' => '#065f46',
                        ],
                    ],
                    [
                        'id' => 'cmp-hlink-1',
                        'type' => 'horizontal_link',
                        'enabled' => true,
                        'order' => 5,
                        'data' => [
                            'title' => 'Media Sosial',
                            'items' => [
                                ['id' => 'hl-1', 'platform' => 'instagram', 'url' => 'https://instagram.com', 'label' => 'Instagram'],
                                ['id' => 'hl-2', 'platform' => 'youtube', 'url' => 'https://youtube.com', 'label' => 'YouTube'],
                                ['id' => 'hl-3', 'platform' => 'facebook', 'url' => 'https://facebook.com', 'label' => 'Facebook'],
                            ],
                        ],
                    ],
                    [
                        'id' => 'cmp-bg-1',
                        'type' => 'background',
                        'enabled' => true,
                        'order' => 6,
                        'data' => [
                            'bgType' => 'image',
                            'bgImage' => '/images/backgrounds/abstract-emerald-flow.svg',
                            'bgOverlay' => 0.2,
                            'textColor' => '#ffffff',
                        ],
                    ],
                ],
            ];
        }

        if ($templateId === 'pastel_dream') {
            return [
                'settings' => [
                    'slug' => $slug,
                    'theme' => [
                        'bgType' => 'image',
                        'bgColor' => '#fdf2f8',
                        'bgGradientFrom' => '#fdf2f8',
                        'bgGradientTo' => '#ede9fe',
                        'bgGradientDir' => 'to bottom right',
                        'bgImage' => '/images/backgrounds/abstract-pastel-cloud.svg',
                        'bgOverlay' => 0.05,
                        'textColor' => '#1e1b4b',
                        'font' => 'Poppins',
                        'buttonShape' => 'pill',
                        'buttonStyle' => 'soft',
                    ],
                    'seo' => [
                        'title' => $cleanName.' — EO TOKABE',
                        'description' => 'Koleksi & tautan pilihan dari '.$cleanName.'.',
                        'ogImage' => '',
                        'favicon' => '',
                    ],
                    'showShareButton' => true,
                    'showFooter' => true,
                    'footerText' => 'Dibuat dengan EO TOKABE',
                    'footerUrl' => '',
                ],
                'components' => [
                    [
                        'id' => 'cmp-profile',
                        'type' => 'profile',
                        'enabled' => true,
                        'order' => 0,
                        'data' => [
                            'name' => $cleanName,
                            'bio' => 'Curated Lifestyle • Aesthetic & Thoughtful',
                            'avatar' => 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
                            'banner' => '/images/backgrounds/abstract-pastel-cloud.svg',
                            'layout' => 'minimal',
                            'avatarShape' => 'circle',
                            'cardStyle' => 'glass',
                            'cardBg' => '#ffffff',
                            'cardText' => '#1e1b4b',
                            'accentColor' => '#ec4899',
                        ],
                    ],
                    [
                        'id' => 'cmp-text-1',
                        'type' => 'text',
                        'enabled' => true,
                        'order' => 1,
                        'data' => [
                            'content' => 'Temukan koleksi terbaru & promo spesial minggu ini ✨',
                            'align' => 'center',
                            'bold' => false,
                            'italic' => false,
                        ],
                    ],
                    [
                        'id' => 'cmp-link-catalog',
                        'type' => 'link',
                        'enabled' => true,
                        'order' => 2,
                        'data' => [
                            'label' => 'Koleksi Terbaru',
                            'linkType' => 'url',
                            'url' => 'https://example.com',
                            'waNumber' => '',
                            'waMessage' => '',
                            'emailAddress' => '',
                            'icon' => 'website',
                            'customIcon' => '',
                            'color' => '#ec4899',
                        ],
                    ],
                    [
                        'id' => 'cmp-link-wa',
                        'type' => 'link',
                        'enabled' => true,
                        'order' => 3,
                        'data' => [
                            'label' => 'Chat & Konsultasi WhatsApp',
                            'linkType' => 'whatsapp',
                            'url' => 'https://wa.me/6281234567890?text=Halo!',
                            'waNumber' => '6281234567890',
                            'waMessage' => 'Halo, saya ingin tanya koleksi terbaru!',
                            'emailAddress' => '',
                            'icon' => 'whatsapp',
                            'customIcon' => '',
                            'color' => '#8b5cf6',
                        ],
                    ],
                    [
                        'id' => 'cmp-hlink-1',
                        'type' => 'horizontal_link',
                        'enabled' => true,
                        'order' => 4,
                        'data' => [
                            'title' => 'Find Me On',
                            'animation' => 'float',
                            'items' => [
                                ['id' => 'hl-1', 'platform' => 'instagram', 'url' => 'https://instagram.com', 'label' => 'Instagram'],
                                ['id' => 'hl-2', 'platform' => 'tiktok', 'url' => 'https://tiktok.com', 'label' => 'TikTok'],
                                ['id' => 'hl-3', 'platform' => 'youtube', 'url' => 'https://youtube.com', 'label' => 'YouTube'],
                            ],
                        ],
                    ],
                    [
                        'id' => 'cmp-bg-1',
                        'type' => 'background',
                        'enabled' => true,
                        'order' => 5,
                        'data' => [
                            'bgType' => 'image',
                            'bgImage' => '/images/backgrounds/abstract-pastel-cloud.svg',
                            'bgOverlay' => 0.05,
                            'textColor' => '#1e1b4b',
                        ],
                    ],
                ],
            ];
        }

        if ($templateId === 'cosmic_holo') {
            return [
                'settings' => [
                    'slug' => $slug,
                    'theme' => [
                        'bgType' => 'animated',
                        'bgColor' => '#0b0618',
                        'bgGradientFrom' => '#0b0618',
                        'bgGradientTo' => '#1e1b4b',
                        'bgGradientDir' => 'to bottom right',
                        'bgImage' => '',
                        'bgOverlay' => 0.2,
                        'textColor' => '#ffffff',
                        'font' => 'Bricolage Grotesque',
                        'buttonShape' => 'soft',
                        'buttonStyle' => 'holo',
                    ],
                    'seo' => [
                        'title' => $cleanName.' — EO TOKABE',
                        'description' => 'Event, rilisan terbaru & tautan resmi '.$cleanName.'.',
                        'ogImage' => '',
                        'favicon' => '',
                    ],
                    'showShareButton' => true,
                    'showFooter' => true,
                    'footerText' => 'Dibuat dengan EO TOKABE',
                    'footerUrl' => '',
                ],
                'components' => [
                    [
                        'id' => 'cmp-profile',
                        'type' => 'profile',
                        'enabled' => true,
                        'order' => 0,
                        'data' => [
                            'name' => $cleanName,
                            'bio' => 'Live Event • Music & Digital Experience',
                            'avatar' => 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
                            'banner' => '/images/backgrounds/abstract-cosmic-nebula.svg',
                            'layout' => 'hero',
                            'avatarShape' => 'squircle',
                            'cardStyle' => 'neon',
                            'cardBg' => '#130b24',
                            'cardText' => '#ffffff',
                            'accentColor' => '#c084fc',
                        ],
                    ],
                    [
                        'id' => 'cmp-countdown-1',
                        'type' => 'countdown',
                        'enabled' => true,
                        'order' => 1,
                        'data' => [
                            'title' => 'LAUNCHING SOON',
                            'targetDate' => $targetDate,
                            'expiredText' => 'Sudah resmi dirilis!',
                            'cardStyle' => 'neon',
                            'cardBg' => '#130b24',
                            'cardText' => '#ffffff',
                            'digitColor' => '#f472b6',
                            'accentColor' => '#c084fc',
                        ],
                    ],
                    [
                        'id' => 'cmp-link-ticket',
                        'type' => 'link',
                        'enabled' => true,
                        'order' => 2,
                        'data' => [
                            'label' => 'Dapatkan Tiket / Pre-Order',
                            'linkType' => 'url',
                            'url' => 'https://example.com',
                            'waNumber' => '',
                            'waMessage' => '',
                            'emailAddress' => '',
                            'icon' => 'website',
                            'customIcon' => '',
                            'color' => '#ec4899',
                            'animation' => 'glow',
                        ],
                    ],
                    [
                        'id' => 'cmp-link-wa',
                        'type' => 'link',
                        'enabled' => true,
                        'order' => 3,
                        'data' => [
                            'label' => 'Booking & Sponsorship',
                            'linkType' => 'whatsapp',
                            'url' => 'https://wa.me/6281234567890?text=Halo!',
                            'waNumber' => '6281234567890',
                            'waMessage' => 'Halo, saya tertarik untuk sponsorship/booking!',
                            'emailAddress' => '',
                            'icon' => 'whatsapp',
                            'customIcon' => '',
                            'color' => '#8b5cf6',
                        ],
                    ],
                    [
                        'id' => 'cmp-hlink-1',
                        'type' => 'horizontal_link',
                        'enabled' => true,
                        'order' => 4,
                        'data' => [
                            'title' => 'STREAM & FOLLOW',
                            'animation' => 'wave',
                            'items' => [
                                ['id' => 'hl-1', 'platform' => 'spotify', 'url' => 'https://spotify.com', 'label' => 'Spotify'],
                                ['id' => 'hl-2', 'platform' => 'youtube', 'url' => 'https://youtube.com', 'label' => 'YouTube'],
                                ['id' => 'hl-3', 'platform' => 'instagram', 'url' => 'https://instagram.com', 'label' => 'Instagram'],
                                ['id' => 'hl-4', 'platform' => 'tiktok', 'url' => 'https://tiktok.com', 'label' => 'TikTok'],
                            ],
                        ],
                    ],
                    [
                        'id' => 'cmp-bg-1',
                        'type' => 'background',
                        'enabled' => true,
                        'order' => 5,
                        'data' => [
                            'bgType' => 'animated',
                            'animPreset' => 'silk',
                            'animBase' => '#0b0618',
                            'animColor1' => '#ec4899',
                            'animColor2' => '#6366f1',
                            'animSpeed' => 1,
                            'textColor' => '#ffffff',
                        ],
                    ],
                ],
            ];
        }

        // Default: modern_minimal
        $payload = self::defaultPayload($slug);
        $payload['settings']['seo']['title'] = $cleanName.' — EO TOKABE';
        $payload['settings']['showFooter'] = true;
        $payload['settings']['footerText'] = 'Dibuat dengan EO TOKABE';
        $payload['settings']['footerUrl'] = '';
        $payload['settings']['theme']['bgType'] = 'image';
        $payload['settings']['theme']['bgImage'] = '/images/backgrounds/abstract-nordic-frost.svg';
        $payload['settings']['theme']['bgOverlay'] = 0.05;
        $payload['settings']['theme']['textColor'] = '#0f172a';
        foreach ($payload['components'] as &$comp) {
            if (($comp['type'] ?? '') === 'profile') {
                $comp['data']['name'] = $cleanName;
                $comp['data']['bio'] = 'Selamat datang di halaman resmi '.$cleanName;
            } elseif (($comp['type'] ?? '') === 'contact') {
                $comp['data']['name'] = $cleanName;
                $comp['data']['company'] = $cleanName;
            }
        }
        unset($comp);

        $payload['components'][] = [
            'id' => 'cmp-bg-1',
            'type' => 'background',
            'enabled' => true,
            'order' => count($payload['components']),
            'data' => [
                'bgType' => 'image',
                'bgImage' => '/images/backgrounds/abstract-nordic-frost.svg',
                'bgOverlay' => 0.05,
                'textColor' => '#0f172a',
            ],
        ];

        return $payload;
    }

    /**
     * Default seed payload matching the required structure:
     * { settings: {...}, components: [ {id, type, enabled, order, data:{...}} ] }
     */
    public static function defaultPayload(string $slug = 'namakamu'): array
    {
        return [
            'settings' => [
                'slug' => $slug,
                'theme' => [
                    'bgType' => 'gradient', // solid | gradient | image
                    'bgColor' => '#f8fafc',
                    'bgGradientFrom' => '#f8fafc',
                    'bgGradientTo' => '#e2e8f0',
                    'bgGradientDir' => 'to bottom right',
                    'bgImage' => '',
                    'bgOverlay' => 0.35,
                    'textColor' => '', // empty = auto light/dark via prefers-color-scheme
                    'font' => 'Plus Jakarta Sans',
                    'buttonShape' => 'rounded', // square | rounded | pill
                    'buttonStyle' => 'solid',   // solid | outline
                ],
                'seo' => [
                    'title' => '[nama kamu] — Link in Bio',
                    'description' => '[tagline] — Temukan semua tautan, kontak, dan portofolio saya di satu tempat.',
                    'ogImage' => 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
                    'favicon' => '',
                ],
                'showShareButton' => true,
            ],
            'components' => [
                [
                    'id' => 'cmp-profile',
                    'type' => 'profile',
                    'enabled' => true,
                    'order' => 0,
                    'data' => [
                        'name' => '[nama kamu]',
                        'bio' => '[tagline]',
                        'avatar' => 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
                        'banner' => 'https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=1000&q=80',
                    ],
                ],
                [
                    'id' => 'cmp-slider-1',
                    'type' => 'image_slider',
                    'enabled' => true,
                    'order' => 1,
                    'data' => [
                        'title' => 'Featured Works',
                        'slides' => [
                            [
                                'id' => 'slide-1',
                                'image' => 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
                                'caption' => 'Web Development & UI Systems',
                                'url' => 'https://example.com/project-1',
                            ],
                            [
                                'id' => 'slide-2',
                                'image' => 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=900&q=80',
                                'caption' => 'Brand Identity & Design',
                                'url' => 'https://example.com/project-2',
                            ],
                            [
                                'id' => 'slide-3',
                                'image' => 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
                                'caption' => 'Analytics & Growth Strategy',
                                'url' => 'https://example.com/project-3',
                            ],
                        ],
                    ],
                ],
                [
                    'id' => 'cmp-divider-1',
                    'type' => 'divider',
                    'enabled' => true,
                    'order' => 2,
                    'data' => [
                        'style' => 'line', // line | dots | space
                    ],
                ],
                [
                    'id' => 'cmp-text-1',
                    'type' => 'text',
                    'enabled' => true,
                    'order' => 3,
                    'data' => [
                        'content' => '[kalimat ajakan / promosi] — Yuk kolaborasi atau ngobrol santai lewat tombol di bawah!',
                        'align' => 'center', // left | center | right
                        'bold' => false,
                        'italic' => false,
                    ],
                ],
                [
                    'id' => 'cmp-divider-2',
                    'type' => 'divider',
                    'enabled' => true,
                    'order' => 4,
                    'data' => [
                        'style' => 'dots',
                    ],
                ],
                [
                    'id' => 'cmp-contact-1',
                    'type' => 'contact',
                    'enabled' => true,
                    'order' => 5,
                    'data' => [
                        'label' => 'Save kontak kuy!',
                        'name' => '[nama kamu]',
                        'phone' => '+6281234567890',
                        'email' => 'halo@namakamu.com',
                        'company' => 'EO TOKABE',
                        'color' => '#0f172a',
                    ],
                ],
                [
                    'id' => 'cmp-link-wa',
                    'type' => 'link',
                    'enabled' => true,
                    'order' => 6,
                    'data' => [
                        'label' => 'Langsung chat aja kuy!',
                        'linkType' => 'whatsapp', // url | whatsapp | email
                        'url' => 'https://wa.me/6281234567890?text=Halo%2C%20saya%20tertarik%20untuk%20berkolaborasi!',
                        'waNumber' => '6281234567890',
                        'waMessage' => 'Halo, saya tertarik untuk berkolaborasi!',
                        'emailAddress' => '',
                        'icon' => 'whatsapp',
                        'customIcon' => '',
                        'color' => '#16a34a',
                    ],
                ],
                [
                    'id' => 'cmp-link-email',
                    'type' => 'link',
                    'enabled' => true,
                    'order' => 7,
                    'data' => [
                        'label' => 'Email juga boleh kuy!',
                        'linkType' => 'email',
                        'url' => 'mailto:halo@namakamu.com',
                        'waNumber' => '',
                        'waMessage' => '',
                        'emailAddress' => 'halo@namakamu.com',
                        'icon' => 'email',
                        'customIcon' => '',
                        'color' => '#2563eb',
                    ],
                ],
                [
                    'id' => 'cmp-doc-cv',
                    'type' => 'document',
                    'enabled' => true,
                    'order' => 8,
                    'data' => [
                        'label' => 'See My CV Profile',
                        'url' => 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
                        'fileName' => 'CV-Profile.pdf',
                        'color' => '#1e293b',
                    ],
                ],
                [
                    'id' => 'cmp-hlink-1',
                    'type' => 'horizontal_link',
                    'enabled' => true,
                    'order' => 9,
                    'data' => [
                        'title' => 'Social Media',
                        'items' => [
                            ['id' => 'hl-1', 'platform' => 'instagram', 'url' => 'https://instagram.com/namakamu', 'label' => 'Instagram'],
                            ['id' => 'hl-2', 'platform' => 'tiktok', 'url' => 'https://tiktok.com/@namakamu', 'label' => 'TikTok'],
                            ['id' => 'hl-3', 'platform' => 'youtube', 'url' => 'https://youtube.com/@namakamu', 'label' => 'YouTube'],
                        ],
                    ],
                ],
            ],
        ];
    }
}
