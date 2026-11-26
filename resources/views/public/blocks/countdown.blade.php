@php
    $title = $data['title'] ?? 'Hitung Mundur';
    $targetDate = $data['targetDate'] ?? '';
    $expiredText = $data['expiredText'] ?? 'Waktu telah berakhir!';
    $model = $data['model'] ?? 'boxes';
    $style = $data['style'] ?? 'solid';
    $shape = $data['shape'] ?? 'rounded';
    $anim = $data['animation'] ?? 'tick';
    $cardBg = trim($data['cardBg'] ?? '') ?: '#ffffff';
    $accent = trim($data['accentColor'] ?? '') ?: '#06b6d4';
    $digitColor = trim($data['digitColor'] ?? '');
    $digitStyle = $digitColor !== '' ? "color: {$digitColor};" : '';

    $cleanHex = ltrim($cardBg, '#');
    if (strlen($cleanHex) === 3) {
        $cleanHex = $cleanHex[0].$cleanHex[0].$cleanHex[1].$cleanHex[1].$cleanHex[2].$cleanHex[2];
    }
    $isLight = true;
    if (preg_match('/^[0-9a-fA-F]{6}$/', $cleanHex)) {
        $r = hexdec(substr($cleanHex, 0, 2));
        $g = hexdec(substr($cleanHex, 2, 2));
        $b = hexdec(substr($cleanHex, 4, 2));
        $isLight = ((0.299 * $r + 0.587 * $g + 0.114 * $b) / 255) > 0.58;
    }
    $textCol = $isLight ? '#0f172a' : '#ffffff';
    $boxBg = $style === 'retro'
        ? 'rgba(255,255,255,0.04)'
        : (in_array($style, ['neon', 'cyberpunk', 'holo', 'gradient', 'glass'], true)
            ? 'rgba(0,0,0,0.28)'
            : ($isLight ? 'rgba(15,23,42,0.06)' : 'rgba(255,255,255,0.12)'));
    $borderCol = in_array($style, ['neon', 'cyberpunk', 'retro'], true)
        ? "color-mix(in srgb, {$accent} 55%, transparent)"
        : ($isLight && $style === 'solid' ? 'rgba(15,23,42,0.1)' : 'rgba(255,255,255,0.18)');

    $shapeMap = [
        'sharp' => 'rounded-none',
        'rounded' => 'rounded-2xl',
        'pill' => 'rounded-3xl',
        'leaf' => 'rounded-tl-3xl rounded-br-3xl rounded-tr-md rounded-bl-md',
        'cyber' => 'btn-shape-cyber',
        'bevel' => 'btn-shape-bevel',
    ];
    $shapeCls = $shapeMap[$shape] ?? 'rounded-2xl';

    $animMap = [
        'tick' => 'cd-anim-tick',
        'flip_tick' => 'cd-anim-flip_tick',
        'pulse' => 'btn-anim-pulse',
        'float' => 'btn-anim-float',
        'glow' => 'btn-anim-glow',
        'shine' => 'btn-anim-shine',
    ];
    $animCls = $animMap[$anim] ?? '';

    $styleClassMap = [
        'neon' => 'cd-style-neon',
        'cyberpunk' => 'cd-style-cyberpunk',
        'holo' => 'cd-style-holo',
        'retro' => 'cd-style-retro',
        'brutal' => 'cd-style-brutal',
        'glass' => 'cd-style-glass',
        'gradient' => 'cd-style-gradient',
    ];
    $styleCls = $styleClassMap[$style] ?? 'border shadow-sm';

    $inlineStyle = in_array($style, ['solid', 'brutal'], true)
        ? "--cd-bg: {$cardBg}; --cd-a: {$accent}; background-color: {$cardBg}; color: {$textCol};" . ($style === 'solid' ? " border-color: {$borderCol};" : '')
        : "--cd-bg: {$cardBg}; --cd-a: {$accent};" . ($style === 'glass' ? ' color: #ffffff;' : '');

    $units = ['days' => 'Hari', 'hours' => 'Jam', 'minutes' => 'Menit', 'seconds' => 'Detik'];
@endphp

<section
    data-countdown="{{ $targetDate }}"
    data-expired-text="{{ $expiredText }}"
    style="{{ $inlineStyle }}"
    class="w-full p-4 text-center {{ $shapeCls }} {{ $styleCls }} {{ $animCls }}"
>
    <div class="mb-3 flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-wider opacity-85">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-3.5 w-3.5" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
        <span>{{ $title }}</span>
    </div>

    @if ($model === 'flip')
        <div data-countdown-grid class="grid grid-cols-4 gap-2">
            @foreach ($units as $key => $lbl)
                <div class="flex flex-col items-center">
                    <div style="background-color: {{ $boxBg }}; border-color: {{ $borderCol }};" class="cd-flip-unit flex h-14 w-full items-center justify-center rounded-xl border">
                        <div data-cd="{{ $key }}" @if($digitStyle) style="{{ $digitStyle }}" @endif class="text-2xl font-black tabular-nums leading-none">00</div>
                    </div>
                    <div class="mt-1.5 text-[10px] font-semibold uppercase tracking-wider opacity-75">{{ $lbl }}</div>
                </div>
            @endforeach
        </div>
    @elseif ($model === 'inline')
        <div data-countdown-grid class="flex items-center justify-center gap-1.5 py-1">
            @foreach ($units as $key => $lbl)
                <div class="flex flex-col items-center px-1.5">
                    <div data-cd="{{ $key }}" @if($digitStyle) style="{{ $digitStyle }}" @endif class="text-2xl font-black tabular-nums leading-none">00</div>
                    <div class="mt-1 text-[10px] uppercase tracking-wider opacity-70">{{ $lbl }}</div>
                </div>
                @if (!$loop->last)
                    <span @if($digitStyle) style="{{ $digitStyle }}" @endif class="cd-colon -mt-4 text-xl font-black opacity-70">:</span>
                @endif
            @endforeach
        </div>
    @elseif ($model === 'rings')
        <div data-countdown-grid class="grid grid-cols-4 gap-2">
            @foreach ($units as $key => $lbl)
                <div class="flex flex-col items-center">
                    <div style="background-color: {{ $boxBg }}; border-color: {{ $accent }};" class="flex h-16 w-16 flex-col items-center justify-center rounded-full border-2 shadow-inner">
                        <div data-cd="{{ $key }}" @if($digitStyle) style="{{ $digitStyle }}" @endif class="text-lg font-extrabold tabular-nums leading-none">00</div>
                        <div class="mt-0.5 text-[9px] font-semibold uppercase opacity-75">{{ $lbl }}</div>
                    </div>
                </div>
            @endforeach
        </div>
    @elseif ($model === 'minimal')
        <div data-countdown-grid class="grid grid-cols-4 divide-x divide-current/15 py-1">
            @foreach ($units as $key => $lbl)
                <div class="px-1 text-center">
                    <div data-cd="{{ $key }}" @if($digitStyle) style="{{ $digitStyle }}" @endif class="text-xl font-extrabold tabular-nums leading-none">00</div>
                    <div class="mt-1 text-[10px] opacity-70">{{ $lbl }}</div>
                </div>
            @endforeach
        </div>
    @else
        <div data-countdown-grid class="grid grid-cols-4 gap-2">
            @foreach ($units as $key => $lbl)
                <div style="background-color: {{ $boxBg }}; border-color: {{ $borderCol }};" class="rounded-xl border py-2.5">
                    <div data-cd="{{ $key }}" @if($digitStyle) style="{{ $digitStyle }}" @endif class="text-xl font-extrabold tabular-nums leading-none">00</div>
                    <div class="mt-1 text-[11px] font-medium opacity-75">{{ $lbl }}</div>
                </div>
            @endforeach
        </div>
    @endif

    <p data-countdown-expired class="hidden py-2 text-base font-bold">{{ $expiredText }}</p>
</section>
