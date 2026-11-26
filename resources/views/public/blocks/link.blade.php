@php
    $label = $data['label'] ?? 'Link';
    $linkType = $data['linkType'] ?? 'url';
    $href = $data['url'] ?? '';
    if ($linkType === 'whatsapp') {
        $num = preg_replace('/\D+/', '', $data['waNumber'] ?? '');
        $msg = trim($data['waMessage'] ?? '');
        $href = $num ? ('https://wa.me/' . $num . ($msg !== '' ? '?text=' . rawurlencode($msg) : '')) : '';
    } elseif ($linkType === 'email') {
        $email = trim($data['emailAddress'] ?? '');
        $href = $email !== '' ? 'mailto:' . $email : '';
    }
    $isExternal = $href && !str_starts_with($href, 'mailto:') && !str_starts_with($href, 'tel:');
    $color = $data['color'] ?? '#0f172a';
    $btn = $getButtonAppearance($buttonStyle ?? 'solid', $color);
    $anim = $data['animation'] ?? 'none';
    $allowedAnims = ['bounce', 'shake', 'wobble', 'pulse', 'float', 'tada', 'shine', 'heartbeat', 'jello', 'swing', 'rubber', 'glitch', 'glow', 'tilt', 'pop'];
    $animClass = in_array($anim, $allowedAnims, true) ? 'btn-anim-' . $anim : '';
@endphp

<a
    href="{{ $href ?: '#' }}"
    @if ($isExternal) target="_blank" rel="noopener noreferrer" @endif
    data-track-id="{{ $component['id'] }}"
    style="{{ $btn['style'] }}"
    class="group flex min-h-[52px] w-full items-center justify-between gap-3 px-4 py-3 font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] {{ $btn['class'] }} {{ $buttonShapeClass }} {{ $animClass }}"
>
    <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-black/10">
        <x-brand-icon :icon="$data['icon'] ?? 'website'" :custom-icon="$data['customIcon'] ?? ''" class="h-5 w-5" />
    </span>
    <span class="flex-1 break-words text-center text-[15px] leading-snug">{{ $label }}</span>
    <span class="flex h-8 w-8 shrink-0 items-center justify-center opacity-70 transition-transform duration-200 group-hover:translate-x-0.5">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>
    </span>
</a>
