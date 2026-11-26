@php $style = $data['style'] ?? 'line'; @endphp

@if ($style === 'space')
    <div class="h-5 w-full" aria-hidden="true"></div>
@elseif ($style === 'dots')
    <div class="flex items-center justify-center gap-2 py-2" aria-hidden="true">
        <span class="h-1.5 w-1.5 rounded-full bg-current opacity-30"></span>
        <span class="h-1.5 w-1.5 rounded-full bg-current opacity-50"></span>
        <span class="h-1.5 w-1.5 rounded-full bg-current opacity-30"></span>
    </div>
@else
    <div class="py-2" aria-hidden="true">
        <hr class="border-t border-[var(--ms-divider)]">
    </div>
@endif
