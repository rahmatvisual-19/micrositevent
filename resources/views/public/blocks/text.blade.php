@php
    $content = trim($data['content'] ?? '');
    $align = $data['align'] ?? 'center';
    $alignClass = $align === 'left' ? 'text-left' : ($align === 'right' ? 'text-right' : 'text-center');
    $hasShadow = ($data['shadow'] ?? true) !== false;
@endphp

@if ($content !== '')
<div
    @if ($hasShadow) style="text-shadow: 0 1px 3px rgba(0,0,0,0.85), 0 2px 10px rgba(0,0,0,0.55);" @endif
    class="w-full whitespace-pre-line px-2 py-1 text-[15px] leading-relaxed {{ $alignClass }} {{ !empty($data['bold']) ? 'font-bold' : 'font-normal' }} {{ !empty($data['italic']) ? 'italic' : '' }}"
>
    {{ $content }}
</div>
@endif
