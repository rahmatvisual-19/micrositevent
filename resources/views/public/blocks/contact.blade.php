@php
    $label = $data['label'] ?? 'Save kontak';
    $color = $data['color'] ?? '#0f172a';
    $btn = $getButtonAppearance($buttonStyle ?? 'solid', $color);
    $vcardJson = json_encode([
        'name' => $data['name'] ?? '',
        'phone' => $data['phone'] ?? '',
        'email' => $data['email'] ?? '',
        'company' => $data['company'] ?? '',
    ]);
@endphp

<button
    type="button"
    data-vcard="{{ $vcardJson }}"
    data-track-id="{{ $component['id'] }}"
    style="{{ $btn['style'] }}"
    class="group flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] {{ $btn['class'] }} {{ $buttonShapeClass }}"
>
    <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-black/10">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-5 w-5" aria-hidden="true"><path d="M17 18a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2"/><rect width="18" height="18" x="3" y="4" rx="2"/><circle cx="12" cy="10" r="2"/><line x1="8" x2="8" y1="2" y2="4"/><line x1="16" x2="16" y1="2" y2="4"/></svg>
    </span>
    <span class="flex-1 break-words text-center text-[15px] leading-snug">{{ $label }}</span>
    <span class="flex h-8 w-8 shrink-0 items-center justify-center opacity-75 transition-transform duration-200 group-hover:translate-y-0.5">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
    </span>
</button>
