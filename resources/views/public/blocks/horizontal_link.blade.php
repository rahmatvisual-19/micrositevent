@php
    $title = $data['title'] ?? '';
    $items = $data['items'] ?? [];
    $shape = $data['shape'] ?? 'circle';
    $shapeClass = $shape === 'square' ? 'rounded-md' : ($shape === 'rounded' ? 'rounded-xl' : 'rounded-full');
    $size = $data['size'] ?? 'md';
    $sizeClass = $size === 'sm' ? 'h-10 w-10' : ($size === 'lg' ? 'h-14 w-14' : 'h-12 w-12');
    $iconSize = $size === 'sm' ? 'h-4 w-4' : ($size === 'lg' ? 'h-6 w-6' : 'h-5 w-5');
    $mode = $data['styleMode'] ?? 'brand';
    $groupBg = $data['bgColor'] ?? '#0f172a';
    $groupIcon = $data['iconColor'] ?? '#ffffff';
    $anim = $data['animation'] ?? 'none';
    $allowedAnims = ['float', 'bounce', 'pulse', 'wobble', 'shake', 'heartbeat', 'jello', 'swing', 'glitch', 'glow', 'pop'];
    $animClass = in_array($anim, $allowedAnims, true) ? 'btn-anim-' . $anim : '';

    $brandColors = [
        'whatsapp' => '#16a34a',
        'instagram' => '#e1306c',
        'tiktok' => '#0f172a',
        'youtube' => '#dc2626',
        'email' => '#2563eb',
        'website' => '#0f172a',
        'linkedin' => '#0a66c2',
        'twitter' => '#0f172a',
        'github' => '#18181b',
        'telegram' => '#0284c7',
        'maps' => '#059669',
        'shop' => '#ea580c',
        'phone' => '#0d9488',
        'google' => '#4285f4',
        'gmail' => '#ea4335',
        'google_drive' => '#0f9d58',
        'google_docs' => '#4285f4',
        'google_sheets' => '#0f9d58',
        'google_slides' => '#f4b400',
        'google_forms' => '#7248b9',
        'google_meet' => '#00897b',
        'google_calendar' => '#1a73e8',
        'google_classroom' => '#1e8e3e',
        'google_photos' => '#ea4335',
        'google_play' => '#01875f',
        'google_keep' => '#fbbc04',
        'google_sites' => '#4285f4',
        'microsoft' => '#00a4ef',
        'outlook' => '#0078d4',
        'ms_teams' => '#6264a7',
        'ms_word' => '#2b579a',
        'ms_excel' => '#217346',
        'ms_powerpoint' => '#d24726',
        'onedrive' => '#0078d4',
        'onenote' => '#7719aa',
        'sharepoint' => '#038387',
        'ms_forms' => '#038387',
        'power_bi' => '#d97706',
        'ms_store' => '#0078d4',
        'custom' => '#475569',
    ];
@endphp

@if (count($items) > 0)
<div class="w-full py-1 text-center">
    @if ($title)
        <p class="mb-2.5 text-xs font-semibold uppercase tracking-wider opacity-75">{{ $title }}</p>
    @endif
    <div class="flex flex-wrap items-center justify-center gap-3">
        @foreach ($items as $item)
            @php
                $href = $item['url'] ?? '#';
                $isExternal = str_starts_with($href, 'http');
                $plat = $item['platform'] ?? 'website';
                $brandColor = !empty($item['color']) ? $item['color'] : ($brandColors[$plat] ?? '#0f172a');

                if ($mode === 'brand') {
                    $btnStyle = "background-color: {$brandColor}; color: #ffffff; border-color: transparent;";
                } elseif ($mode === 'outline') {
                    $btnStyle = "background-color: transparent; color: {$groupIcon}; border-color: {$groupBg};";
                } else {
                    $btnStyle = "background-color: {$groupBg}; color: {$groupIcon}; border-color: transparent;";
                }
                if ($animClass !== '') {
                    $btnStyle .= ' animation-delay: ' . ($loop->index * 150) . 'ms;';
                }
            @endphp
            <a
                href="{{ $href }}"
                @if ($isExternal) target="_blank" rel="noopener noreferrer" @endif
                data-track-id="{{ $component['id'] }}"
                aria-label="{{ $item['label'] ?? $plat }}"
                title="{{ $item['label'] ?? $plat }}"
                style="{{ $btnStyle }}"
                class="flex {{ $sizeClass }} {{ $shapeClass }} items-center justify-center border-2 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-95 {{ $animClass }}"
            >
                <x-brand-icon :icon="$plat" :custom-icon="$item['customIcon'] ?? ''" :class="$iconSize" />
            </a>
        @endforeach
    </div>
</div>
@endif
