@php
    $title = $data['title'] ?? '';
    $slides = $data['slides'] ?? [];
    $multi = count($slides) > 1;
@endphp

@if (count($slides) > 0)
<section
    data-slider
    data-autoplay="3500"
    aria-label="{{ $title ?: 'Image slider' }}"
    class="w-full overflow-hidden rounded-2xl shadow-md"
>
    @if ($title)
        <div class="flex items-center justify-between border-b border-slate-200/70 bg-white/95 px-4 py-2.5 text-slate-900 backdrop-blur-md dark:border-white/10 dark:bg-zinc-900/90 dark:text-white">
            <h2 class="text-xs font-semibold uppercase tracking-wider opacity-80">{{ $title }}</h2>
            <span data-slider-counter class="text-xs opacity-65">1 / {{ count($slides) }}</span>
        </div>
    @endif

    <div class="relative bg-black/10">
        <div data-slider-viewport class="overflow-hidden transition-[height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
            <div data-slider-track class="flex items-start transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform">
                @foreach ($slides as $i => $slide)
                    @php $hasUrl = !empty($slide['url']); @endphp
                    <div data-slide class="w-full shrink-0">
                        @if ($hasUrl)
                            <a href="{{ $slide['url'] }}" target="_blank" rel="noopener noreferrer" class="block">
                        @endif
                        <div class="relative w-full overflow-hidden">
                            <img
                                src="{{ $slide['image'] ?? '' }}"
                                alt="{{ $slide['caption'] ?? $title ?: 'Slide ' . ($i + 1) }}"
                                class="block h-auto w-full"
                                draggable="false"
                            >
                            @if (!empty($slide['caption']))
                                <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-4 {{ $multi ? 'pb-7' : 'pb-3' }} pt-8 text-left text-white">
                                    <p class="line-clamp-2 text-sm font-medium leading-snug">{{ $slide['caption'] }}</p>
                                </div>
                            @endif
                        </div>
                        @if ($hasUrl)
                            </a>
                        @endif
                    </div>
                @endforeach
            </div>
        </div>

        @if ($multi)
            <button type="button" data-slider-prev aria-label="Slide sebelumnya" class="absolute left-2.5 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition hover:bg-black/70 active:scale-95">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="h-5 w-5"><polyline points="15 18 9 12 15 6"/></svg>
            </button>
            <button type="button" data-slider-next aria-label="Slide berikutnya" class="absolute right-2.5 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition hover:bg-black/70 active:scale-95">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="h-5 w-5"><polyline points="9 18 15 12 9 6"/></svg>
            </button>

            <div class="pointer-events-auto absolute inset-x-0 bottom-2.5 z-10 flex items-center justify-center gap-1.5">
                @foreach ($slides as $i => $slide)
                    <button
                        type="button"
                        data-slider-dot="{{ $i }}"
                        aria-label="Pilih slide {{ $i + 1 }}"
                        class="h-1.5 cursor-pointer rounded-full bg-white shadow transition-all {{ $i === 0 ? 'w-6 opacity-95' : 'w-1.5 opacity-45 hover:opacity-80' }}"
                    ></button>
                @endforeach
            </div>
        @endif
    </div>
</section>
@endif
