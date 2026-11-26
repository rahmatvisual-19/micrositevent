@php
    $name = $data['name'] ?? '[nama kamu]';
    $bio = $data['bio'] ?? '';
    $avatar = $data['avatar'] ?? '';
    $banner = $data['banner'] ?? '';

    $layout = $data['layout'] ?? 'card';
    $cardStyle = $data['cardStyle'] ?? 'solid';
    $cardShape = $data['cardShape'] ?? 'rounded';
    $avatarShape = $data['avatarShape'] ?? 'circle';
    $cardBg = trim($data['cardBg'] ?? '') ?: '#ffffff';
    $accent = trim($data['accentColor'] ?? '') ?: '#06b6d4';

    $isLightHex = function (string $hex): bool {
        $clean = ltrim($hex, '#');
        if (strlen($clean) === 3) {
            $clean = $clean[0].$clean[0].$clean[1].$clean[1].$clean[2].$clean[2];
        }
        if (!preg_match('/^[0-9a-fA-F]{6}$/', $clean)) {
            return true;
        }
        $r = hexdec(substr($clean, 0, 2));
        $g = hexdec(substr($clean, 2, 2));
        $b = hexdec(substr($clean, 4, 2));
        return ((0.299 * $r + 0.587 * $g + 0.114 * $b) / 255) > 0.58;
    };

    $isLightCard = $isLightHex($cardBg);
    $autoText = $cardStyle === 'cyberpunk'
        ? '#f8fafc'
        : ($cardStyle === 'gradient'
            ? ($isLightHex($accent) ? '#0f172a' : '#ffffff')
            : ($isLightCard ? '#0f172a' : '#ffffff'));
    $cardText = trim($data['cardText'] ?? '') ?: $autoText;
    $borderCol = $isLightCard ? 'rgba(15,23,42,0.1)' : 'rgba(255,255,255,0.16)';

    $cardShapeMap = [
        'sharp' => 'rounded-none',
        'rounded' => 'rounded-2xl',
        'soft' => 'rounded-3xl',
        'cyber' => 'btn-shape-cyber',
        'bevel' => 'btn-shape-bevel',
    ];
    $cardShapeCls = $cardShapeMap[$cardShape] ?? 'rounded-2xl';

    $avatarShapeMap = [
        'circle' => 'rounded-full',
        'rounded' => 'rounded-2xl',
        'square' => 'rounded-md',
        'cyber' => 'btn-shape-cyber',
    ];
    $avatarShapeCls = $avatarShapeMap[$avatarShape] ?? 'rounded-full';

    $styleClsMap = [
        'glass' => 'cd-style-glass',
        'gradient' => 'cd-style-gradient',
        'neon' => 'cd-style-neon',
        'cyberpunk' => 'cd-style-cyberpunk',
        'brutal' => 'cd-style-brutal',
    ];
    $styleCls = $styleClsMap[$cardStyle] ?? 'border shadow-sm';

    $shapeBorderVar = $cardStyle === 'brutal'
        ? '#0f172a'
        : (in_array($cardStyle, ['glass', 'gradient'], true)
            ? 'rgba(255,255,255,0.55)'
            : (in_array($cardStyle, ['neon', 'cyberpunk'], true) ? $accent : $borderCol));

    $headerStyle = in_array($cardStyle, ['solid', 'brutal'], true)
        ? "--cd-bg: {$cardBg}; --cd-a: {$accent}; --shape-border: {$shapeBorderVar}; background-color: {$cardBg}; color: {$cardText};" . ($cardStyle === 'solid' ? " border-color: {$borderCol};" : '')
        : "--cd-bg: {$cardBg}; --cd-a: {$accent}; --shape-border: {$shapeBorderVar}; color: {$cardText};";

    $avatarRing = $cardStyle === 'brutal'
        ? '#0f172a'
        : (in_array($cardStyle, ['neon', 'cyberpunk'], true)
            ? $accent
            : ($cardStyle === 'glass' ? 'rgba(255,255,255,0.65)' : $cardBg));
@endphp

@if ($layout === 'minimal')
    @php
        $minGlow = in_array($cardStyle, ['neon', 'cyberpunk'], true)
            ? "filter: drop-shadow(0 0 12px {$accent});"
            : ($cardStyle === 'brutal' ? 'filter: drop-shadow(4px 4px 0px #0f172a);' : '');
    @endphp
    <header style="color: {{ trim($data['cardText'] ?? '') ?: 'inherit' }}; text-shadow: 0 1px 4px rgba(0,0,0,0.65);" class="w-full py-3 text-center">
        <div class="mb-3 flex justify-center">
            <div style="border-color: {{ $avatarRing }}; --shape-border: {{ $avatarRing }}; {{ $minGlow }}" class="flex h-24 w-24 items-center justify-center overflow-hidden border-4 bg-slate-900 shadow-lg {{ $avatarShapeCls }}">
                @if ($avatar)
                    <img src="{{ $avatar }}" alt="Foto profil {{ $name }}" class="h-full w-full object-cover">
                @else
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-10 w-10 text-slate-400" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                @endif
            </div>
        </div>
        <h1 class="text-2xl font-extrabold leading-snug tracking-tight">{{ $name }}</h1>
        @if ($bio)
            <p class="mt-1.5 whitespace-pre-line text-sm leading-relaxed opacity-90">{{ $bio }}</p>
        @endif
    </header>
@elseif ($layout === 'hero')
    @php
        $heroOverlay = $cardStyle === 'gradient'
            ? "background: linear-gradient(to top, {$cardBg} 0%, color-mix(in srgb, {$accent} 58%, transparent) 55%, rgba(0,0,0,0.12) 100%);"
            : ($cardStyle === 'cyberpunk'
                ? "background: repeating-linear-gradient(0deg,rgba(255,255,255,0.04) 0px,rgba(255,255,255,0.04) 1px,transparent 1px,transparent 3px),linear-gradient(to top, color-mix(in srgb, {$cardBg} 90%, #05070e) 0%, color-mix(in srgb, {$cardBg} 45%, transparent) 55%, transparent 100%);"
                : ($cardStyle === 'glass'
                    ? 'background: linear-gradient(to top, rgba(0,0,0,0.45), rgba(0,0,0,0.1));'
                    : "background: linear-gradient(to top, {$cardBg} 0%, color-mix(in srgb, {$cardBg} 72%, transparent) 48%, transparent 100%);"));
        $heroInnerPanel = $cardStyle === 'glass'
            ? 'rounded-2xl border border-white/35 px-5 py-4 backdrop-blur-md shadow-lg'
            : 'px-5 pb-5 pt-10';
        $heroInnerStyle = $cardStyle === 'glass'
            ? "background-color: color-mix(in srgb, {$cardBg} 55%, transparent); color: {$cardText};"
            : "color: {$cardText};";
    @endphp
    <header style="{{ $headerStyle }}" class="relative w-full overflow-hidden {{ $cardShapeCls }} {{ $styleCls }}">
        <div class="relative flex min-h-[235px] w-full flex-col justify-end overflow-hidden bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900 {{ $cardStyle === 'glass' ? 'p-4' : '' }}">
            @if ($banner)
                <img src="{{ $banner }}" alt="Banner {{ $name }}" class="absolute inset-0 h-full w-full object-cover">
            @endif
            <div class="absolute inset-0" style="{{ $heroOverlay }}"></div>
            <div class="relative z-10 flex flex-col items-center text-center {{ $heroInnerPanel }}" style="{{ $heroInnerStyle }}">
                <div style="border-color: {{ $avatarRing }}; --shape-border: {{ $avatarRing }};" class="mb-2.5 flex h-20 w-20 items-center justify-center overflow-hidden border-[3px] bg-slate-900 shadow-lg {{ $avatarShapeCls }}">
                    @if ($avatar)
                        <img src="{{ $avatar }}" alt="Foto profil {{ $name }}" class="h-full w-full object-cover">
                    @else
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-9 w-9 text-slate-400" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                    @endif
                </div>
                <h1 class="text-xl font-extrabold leading-snug tracking-tight">{{ $name }}</h1>
                @if ($bio)
                    <p class="mt-1 whitespace-pre-line text-xs leading-relaxed opacity-90">{{ $bio }}</p>
                @endif
            </div>
        </div>
    </header>
@elseif ($layout === 'compact')
    <header style="{{ $headerStyle }}" class="w-full overflow-hidden {{ $cardShapeCls }} {{ $styleCls }}">
        <div class="flex items-center gap-4 p-4 text-left">
            <div style="border-color: {{ $avatarRing }}; --shape-border: {{ $avatarRing }};" class="flex h-18 w-18 shrink-0 items-center justify-center overflow-hidden border-[3px] bg-slate-900 shadow-md {{ $avatarShapeCls }}">
                @if ($avatar)
                    <img src="{{ $avatar }}" alt="Foto profil {{ $name }}" class="h-full w-full object-cover">
                @else
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-8 w-8 text-slate-400" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                @endif
            </div>
            <div class="min-w-0 flex-1">
                <h1 class="truncate text-lg font-extrabold leading-snug tracking-tight">{{ $name }}</h1>
                @if ($bio)
                    <p class="mt-1 whitespace-pre-line text-xs leading-relaxed opacity-85">{{ $bio }}</p>
                @endif
            </div>
        </div>
    </header>
@else
    <header style="{{ $headerStyle }}" class="w-full overflow-hidden {{ $cardShapeCls }} {{ $styleCls }}">
        <div class="relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900">
            @if ($banner)
                <img src="{{ $banner }}" alt="Banner {{ $name }}" class="h-full w-full object-cover">
            @endif
        </div>

        <div class="relative z-10 px-5 pb-6 text-center">
            <div class="-mt-12 mb-3 flex justify-center">
                <div style="border-color: {{ $avatarRing }}; --shape-border: {{ $avatarRing }};" class="flex h-24 w-24 items-center justify-center overflow-hidden border-4 bg-slate-900 shadow-md {{ $avatarShapeCls }}">
                    @if ($avatar)
                        <img src="{{ $avatar }}" alt="Foto profil {{ $name }}" class="h-full w-full object-cover">
                    @else
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-10 w-10 text-slate-400" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                    @endif
                </div>
            </div>

            <h1 class="text-xl font-bold leading-snug tracking-tight">{{ $name }}</h1>
            @if ($bio)
                <p class="mt-1.5 whitespace-pre-line text-sm leading-relaxed opacity-85">{{ $bio }}</p>
            @endif
        </div>
    </header>
@endif
