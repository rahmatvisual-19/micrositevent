<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">

    @php
        $settings = $payload['settings'] ?? [];
        $activeComponents = collect($payload['components'] ?? [])
            ->filter(fn ($c) => !empty($c['enabled']))
            ->sortBy(fn ($c) => $c['order'] ?? 0)
            ->values();
        $activeBgComp = $activeComponents->last(fn ($c) => ($c['type'] ?? '') === 'background');
        $profileComp = $activeComponents->firstWhere('type', 'profile')['data'] ?? [];
        $theme = array_merge($settings['theme'] ?? [], $activeBgComp['data'] ?? []);

        $rawTitle = trim((string) ($seo['title'] ?? ''));
        $rawDesc = trim((string) ($seo['description'] ?? ''));
        $metaTitle = $rawTitle !== ''
            ? $rawTitle
            : (!empty(trim((string) ($profileComp['name'] ?? '')))
                ? trim((string) $profileComp['name']) . ' — EO TOKABE'
                : $microsite->slug . ' — EO TOKABE');
        $metaDesc = $rawDesc !== ''
            ? $rawDesc
            : (!empty(trim((string) ($profileComp['bio'] ?? '')))
                ? trim((string) $profileComp['bio'])
                : 'Kumpulan tautan, kontak, dan profil dalam satu halaman.');

        $toAbsoluteUrl = function (?string $path): string {
            $path = trim((string) $path);
            if ($path === '') {
                return '';
            }
            if (preg_match('#^https?://#i', $path)) {
                return $path;
            }
            return url($path);
        };

        $ogImage = $toAbsoluteUrl($seo['ogImage'] ?? '');
        $faviconRaw = trim((string) ($seo['favicon'] ?? ''));
        $favicon = $toAbsoluteUrl($faviconRaw);
        $cacheBust = $microsite->updated_at?->timestamp;
        $faviconUrl = $favicon !== '' && $cacheBust
            ? $favicon . (str_contains($favicon, '?') ? '&' : '?') . 'v=' . $cacheBust
            : $favicon;
        $faviconExt = strtolower(pathinfo(parse_url($faviconRaw, PHP_URL_PATH) ?: '', PATHINFO_EXTENSION));
        $faviconMime = match ($faviconExt) {
            'svg' => 'image/svg+xml',
            'ico' => 'image/x-icon',
            'webp' => 'image/webp',
            'jpg', 'jpeg' => 'image/jpeg',
            default => 'image/png',
        };
        $publicUrl = url('/' . $microsite->slug);
        $fontName = $theme['font'] ?? 'Plus Jakarta Sans';
        $googleFontParam = urlencode($fontName);

        $shape = $theme['buttonShape'] ?? 'rounded';
        $shapeMap = [
            'sharp' => 'rounded-none',
            'square' => 'rounded-md',
            'rounded' => 'rounded-xl',
            'soft' => 'rounded-2xl',
            'pill' => 'rounded-full',
            'leaf' => 'rounded-tl-2xl rounded-br-2xl rounded-tr-sm rounded-bl-sm',
            'cyber' => 'btn-shape-cyber',
            'bevel' => 'btn-shape-bevel',
        ];
        $buttonShapeClass = $shapeMap[$shape] ?? 'rounded-xl';
        $buttonStyle = $theme['buttonStyle'] ?? 'solid';

        $getButtonAppearance = function (string $style, string $color): array {
            return match ($style) {
                'outline' => [
                    'style' => "--shape-border: {$color}; border-color: {$color}; color: {$color}; background-color: rgba(255,255,255,0.92);",
                    'class' => 'border-2 shadow-sm',
                ],
                'soft' => [
                    'style' => "--shape-border: color-mix(in srgb, {$color} 45%, transparent); background-color: color-mix(in srgb, {$color} 18%, #ffffff); color: {$color}; border-color: color-mix(in srgb, {$color} 35%, transparent);",
                    'class' => 'border shadow-sm',
                ],
                'glass' => [
                    'style' => "--shape-border: rgba(255,255,255,0.45); background-color: color-mix(in srgb, {$color} 42%, transparent); color: #ffffff; border-color: rgba(255,255,255,0.35);",
                    'class' => 'border backdrop-blur-md shadow-md',
                ],
                'shadow' => [
                    'style' => "--shape-border: #0f172a; background-color: {$color}; color: #ffffff; border-color: #0f172a; box-shadow: 4px 4px 0px #0f172a;",
                    'class' => 'border-2',
                ],
                'offset' => [
                    'style' => "--shape-border: {$color}; background-color: #ffffff; color: {$color}; border-color: {$color}; box-shadow: 4px 4px 0px {$color};",
                    'class' => 'border-2',
                ],
                'gradient' => [
                    'style' => "--shape-border: rgba(255,255,255,0.28); background-image: linear-gradient(135deg, {$color}, color-mix(in srgb, {$color} 65%, #000000)); color: #ffffff; border-color: rgba(255,255,255,0.18);",
                    'class' => 'border shadow-md',
                ],
                '3d' => [
                    'style' => "--shape-border: color-mix(in srgb, {$color} 55%, #000000); background-color: {$color}; color: #ffffff; border-color: color-mix(in srgb, {$color} 55%, #000000);",
                    'class' => 'border-2 border-b-[5px] shadow-sm active:border-b-2 active:translate-y-0.5',
                ],
                'neon' => [
                    'style' => "--btn-c: {$color};",
                    'class' => 'btn-fx-neon',
                ],
                'neon_pulse' => [
                    'style' => "--btn-c: {$color};",
                    'class' => 'btn-fx-neon-pulse',
                ],
                'cyberpunk' => [
                    'style' => "--btn-c: {$color};",
                    'class' => 'btn-fx-cyberpunk',
                ],
                'holo' => [
                    'style' => "--btn-c: {$color};",
                    'class' => 'btn-fx-holo',
                ],
                default => [
                    'style' => "background-color: {$color}; color: #ffffff; border-color: transparent;",
                    'class' => 'border-2 shadow-sm',
                ],
            };
        };
        $showShareButton = ($settings['showShareButton'] ?? true) !== false;

        $bgType = $theme['bgType'] ?? 'gradient';
        $hasCustomText = !empty(trim($theme['textColor'] ?? ''));
        $isAutoTheme = $bgType === 'gradient'
            && ($theme['bgGradientFrom'] ?? '#f8fafc') === '#f8fafc'
            && ($theme['bgGradientTo'] ?? '#e2e8f0') === '#e2e8f0'
            && !$hasCustomText;

        $textStyles = ["font-family: '{$fontName}', ui-sans-serif, system-ui, sans-serif"];
        $textStyles[] = $hasCustomText ? "color: {$theme['textColor']}" : 'color: var(--ms-text)';

        $bgStyles = [];
        $animBgConfig = null;
        if ($bgType === 'animated') {
            $bgStyles[] = 'background-color: ' . ($theme['animBase'] ?? '#050816');
            if (!$hasCustomText) {
                $textStyles[] = 'color: #ffffff';
            }
            $animBgConfig = [
                'animPreset' => $theme['animPreset'] ?? 'aurora',
                'animBase' => $theme['animBase'] ?? '#050816',
                'animColor1' => $theme['animColor1'] ?? '#00f5d4',
                'animColor2' => $theme['animColor2'] ?? '#7c3aed',
                'animSpeed' => $theme['animSpeed'] ?? 1,
            ];
        } elseif ($bgType === 'solid' && !empty($theme['bgColor'])) {
            $bgStyles[] = "background-color: {$theme['bgColor']}";
        } elseif ($bgType === 'gradient' && !$isAutoTheme) {
            $dir = $theme['bgGradientDir'] ?? 'to bottom right';
            $from = $theme['bgGradientFrom'] ?? '#f8fafc';
            $to = $theme['bgGradientTo'] ?? '#e2e8f0';
            $bgStyles[] = "background-image: linear-gradient({$dir}, {$from}, {$to})";
        } elseif ($bgType === 'image' && !empty($theme['bgImage'])) {
            $overlay = $theme['bgOverlay'] ?? 0.35;
            $bgStyles[] = "background-image: linear-gradient(rgba(0,0,0,{$overlay}), rgba(0,0,0,{$overlay})), url('{$theme['bgImage']}')";
            $bgStyles[] = 'background-size: cover';
            $bgStyles[] = 'background-position: center';
            if (!$hasCustomText) {
                $textStyles[] = 'color: #ffffff';
            }
        } else {
            $bgStyles[] = 'background-color: var(--ms-bg)';
        }
    @endphp

    <title>{{ $metaTitle }}</title>
    <meta name="description" content="{{ $metaDesc }}">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="{{ config('app.name', 'EO TOKABE') }}">
    <meta property="og:url" content="{{ $publicUrl }}">
    <meta property="og:title" content="{{ $metaTitle }}">
    <meta property="og:description" content="{{ $metaDesc }}">
    @if ($ogImage)
        <meta property="og:image" content="{{ $ogImage }}">
        <meta property="og:image:secure_url" content="{{ $ogImage }}">
        <meta property="og:image:alt" content="{{ $metaTitle }}">
        <meta name="twitter:image" content="{{ $ogImage }}">
    @endif
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="{{ $metaTitle }}">
    <meta name="twitter:description" content="{{ $metaDesc }}">
    @if ($faviconUrl)
        <link rel="icon" type="{{ $faviconMime }}" href="{{ $faviconUrl }}">
        <link rel="shortcut icon" type="{{ $faviconMime }}" href="{{ $faviconUrl }}">
        <link rel="apple-touch-icon" href="{{ $faviconUrl }}">
    @endif

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css?family={{ $googleFontParam }}:400,500,600,700&display=swap" rel="stylesheet">

    @vite(['resources/css/app.css', 'resources/js/public.js'])
</head>
<body class="antialiased">
    <div
        id="microsite-root"
        data-slug="{{ $microsite->slug }}"
        data-public-url="{{ $publicUrl }}"
        data-auto-theme="{{ $isAutoTheme ? 'true' : 'false' }}"
        style="{{ implode('; ', $textStyles) }}"
        class="microsite-surface relative min-h-screen w-full px-4 py-6 transition-colors duration-300 sm:py-10"
    >
        <!-- Stationary Viewport-Locked Background Layer -->
        <div
            id="public-bg-layer"
            aria-hidden="true"
            @if ($animBgConfig) data-anim-bg-config='@json($animBgConfig)' @endif
            style="{{ implode('; ', $bgStyles) }}"
            class="pointer-events-none fixed inset-0 -z-10"
        ></div>

        <main class="relative mx-auto w-full max-w-[480px]">
            <div class="flex flex-col gap-3.5">
                @foreach ($activeComponents as $idx => $component)
                    @php $viewName = 'public.blocks.' . ($component['type'] ?? ''); @endphp
                    @if (view()->exists($viewName))
                        <div class="microsite-animate" style="animation-delay: {{ min($idx * 45, 360) }}ms">
                            @include($viewName, [
                                'component' => $component,
                                'data' => $component['data'] ?? [],
                                'buttonShapeClass' => $buttonShapeClass,
                                'buttonStyle' => $buttonStyle,
                                'getButtonAppearance' => $getButtonAppearance,
                            ])
                        </div>
                    @endif
                @endforeach
            </div>

            @if ($showShareButton)
                <div class="mt-6 flex justify-center">
                    <button
                        type="button"
                        id="public-share-btn"
                        aria-label="Bagikan halaman ini"
                        class="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-slate-900/80 px-5 py-2 text-xs font-semibold text-white shadow-md backdrop-blur-md transition hover:scale-[1.02] hover:bg-slate-900 active:scale-95"
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-3.5 w-3.5" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/></svg>
                        <span data-share-label>Share</span>
                    </button>
                </div>
            @endif

            @php
                $showFooter = ($settings['showFooter'] ?? true) !== false;
                $footerText = trim($settings['footerText'] ?? 'Dibuat dengan EO TOKABE');
                $footerUrl = trim($settings['footerUrl'] ?? '');
            @endphp
            @if ($showFooter && $footerText !== '')
                <footer class="mt-6 pb-4 text-center text-xs opacity-65" style="text-shadow: 0 1px 3px rgba(0,0,0,0.45);">
                    @if ($footerUrl !== '')
                        <a href="{{ $footerUrl }}" target="_blank" rel="noopener noreferrer" class="hover:underline">{{ $footerText }}</a>
                    @else
                        <span>{{ $footerText }}</span>
                    @endif
                </footer>
            @endif
        </main>
    </div>
</body>
</html>
