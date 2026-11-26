@php
    $label = $data['label'] ?? 'Lihat Dokumen';
    $url = $data['url'] ?? '';
    $fileName = $data['fileName'] ?? '';
    $color = $data['color'] ?? '#1e293b';
    $btn = $getButtonAppearance($buttonStyle ?? 'solid', $color);
@endphp

<a
    href="{{ $url ?: '#' }}"
    target="_blank"
    rel="noopener noreferrer"
    data-track-id="{{ $component['id'] }}"
    style="{{ $btn['style'] }}"
    class="group flex min-h-[52px] w-full items-center justify-between gap-3 px-4 py-3 font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] {{ $btn['class'] }} {{ $buttonShapeClass }}"
>
    <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-black/10">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-5 w-5" aria-hidden="true"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>
    </span>
    <span class="flex-1 text-center">
        <span class="block break-words text-[15px] leading-snug">{{ $label }}</span>
        @if ($fileName)
            <span class="mt-0.5 block text-[11px] font-normal opacity-75">{{ $fileName }}</span>
        @endif
    </span>
    <span class="flex h-8 w-8 shrink-0 items-center justify-center opacity-75 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>
    </span>
</a>
