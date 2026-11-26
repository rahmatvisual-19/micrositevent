<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>Admin Dashboard — Megalink</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    @vite(['resources/css/app.css', 'resources/js/dashboard.js'])
</head>
<body class="min-h-screen bg-slate-100 text-slate-900 antialiased">
    <!-- Top Navbar -->
    <header class="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
            <div class="flex items-center gap-3">
                <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white shadow-sm">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4"><path d="M13.828 10.172a4 4 0 0 0-5.656 0l-4 4a4 4 0 1 0 5.656 5.656l1.102-1.101m-.758-4.899a4 4 0 0 0 5.656 0l4-4a4 4 0 0 0-5.656-5.656l-1.1 1.1"/></svg>
                </span>
                <div>
                    <div class="text-sm font-extrabold leading-none tracking-tight text-slate-900">Megalink Admin</div>
                    <div class="mt-0.5 text-[11px] text-slate-500">{{ $user->email }}</div>
                </div>
            </div>

            <div class="flex items-center gap-2.5">
                <button
                    type="button"
                    id="open-import-modal"
                    class="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 active:scale-[0.98]"
                >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-3.5 w-3.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>
                    <span class="hidden sm:inline">Import JSON</span>
                </button>

                <button
                    type="button"
                    id="open-create-modal"
                    class="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-slate-800 active:scale-[0.98]"
                >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="h-3.5 w-3.5"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                    <span>Buat Microsite</span>
                </button>

                <a
                    href="{{ route('admin.account') }}"
                    class="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-slate-900"
                >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-3.5 w-3.5"><circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 0 0-16 0"/></svg>
                    <span class="hidden sm:inline">Akun</span>
                </a>

                <form method="POST" action="{{ route('logout') }}">
                    @csrf
                    <button type="submit" class="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-slate-900">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-3.5 w-3.5"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>
                        <span class="hidden sm:inline">Keluar</span>
                    </button>
                </form>
            </div>
        </div>
    </header>

    <main class="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <!-- Flash / Validation Alerts -->
        @if (session('status'))
            <div class="mb-6 flex items-center justify-between rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
                <span>{{ session('status') }}</span>
            </div>
        @endif

        @if ($errors->any())
            <div class="mb-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {{ $errors->first() }}
            </div>
        @endif

        @if ($errors->import->any())
            <div class="mb-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {{ $errors->import->first() }}
            </div>
        @endif

        <!-- Overview Stats -->
        <div class="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                <div class="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Microsite</div>
                <div class="mt-1.5 text-3xl font-extrabold text-slate-900">{{ $stats['sites'] }}</div>
            </div>
            <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                <div class="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Klik Pengunjung</div>
                <div class="mt-1.5 text-3xl font-extrabold text-slate-900">{{ number_format($stats['clicks']) }}</div>
            </div>
            <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                <div class="text-xs font-semibold uppercase tracking-wider text-slate-400">Komponen Aktif</div>
                <div class="mt-1.5 text-3xl font-extrabold text-slate-900">{{ $stats['activeComponents'] }}</div>
            </div>
        </div>

        <!-- Header & Search -->
        <div class="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
                <h1 class="text-xl font-extrabold tracking-tight text-slate-900">Daftar Microsite</h1>
                <p class="text-xs text-slate-500">Kelola semua halaman link-in-bio kamu dari satu panel.</p>
            </div>
            <div class="relative w-full sm:w-64">
                <input
                    id="site-search"
                    type="search"
                    placeholder="Cari nama atau slug..."
                    class="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-900 focus:border-slate-900 focus:outline-none"
                >
            </div>
        </div>

        <!-- Microsite Cards Grid -->
        @if ($microsites->isEmpty())
            <div class="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
                <h2 class="text-base font-bold text-slate-900">Belum ada microsite</h2>
                <p class="mt-1 text-xs text-slate-500">Buat microsite pertamamu sekarang dan mulai tambahkan tautan.</p>
                <div class="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                    <button
                        type="button"
                        data-open-create
                        class="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-slate-800"
                    >
                        + Buat Microsite Pertama
                    </button>
                    <button
                        type="button"
                        data-open-import
                        class="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                        Import dari JSON
                    </button>
                </div>
            </div>
        @else
            <div id="sites-grid" class="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                @foreach ($microsites as $site)
                    @php
                        $comps = collect($site->payload['components'] ?? []);
                        $profile = $comps->firstWhere('type', 'profile')['data'] ?? [];
                        $siteName = $profile['name'] ?? $site->slug;
                        $siteBio = $profile['bio'] ?? '';
                        $siteAvatar = $profile['avatar'] ?? '';
                        $siteBanner = $profile['banner'] ?? '';
                        $activeCount = $comps->where('enabled', true)->count();
                        $siteClicks = array_sum($site->clicks ?? []);
                        $publicUrl = url('/' . $site->slug);
                    @endphp
                    <article
                        data-site-card
                        data-search="{{ strtolower($siteName . ' ' . $site->slug . ' ' . $siteBio) }}"
                        class="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:border-slate-300 hover:shadow-md"
                    >
                        <!-- Banner Preview -->
                        <div class="relative h-28 w-full overflow-hidden bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900">
                            @if ($siteBanner)
                                <img src="{{ $siteBanner }}" alt="" class="h-full w-full object-cover">
                            @endif
                            <div class="absolute right-2.5 top-2.5 rounded-full bg-slate-950/70 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm">
                                {{ $siteClicks }} klik
                            </div>
                        </div>

                        <!-- Avatar + Info -->
                        <div class="relative z-10 flex flex-1 flex-col px-4 pb-4">
                            <div class="-mt-8 mb-2.5 flex items-end justify-between">
                                <div class="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-slate-200 shadow-sm">
                                    @if ($siteAvatar)
                                        <img src="{{ $siteAvatar }}" alt="{{ $siteName }}" class="h-full w-full object-cover">
                                    @else
                                        <span class="text-lg font-extrabold text-slate-500">{{ strtoupper(substr($siteName, 0, 1)) }}</span>
                                    @endif
                                </div>
                                <span class="rounded-lg bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-600">
                                    {{ $activeCount }} komponen
                                </span>
                            </div>

                            <h2 class="truncate text-base font-bold text-slate-900">{{ $siteName }}</h2>
                            <div class="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                                <a href="{{ $publicUrl }}" target="_blank" rel="noopener noreferrer" class="truncate font-mono text-[11px] text-blue-600 hover:underline">
                                    /{{ $site->slug }}
                                </a>
                                <button
                                    type="button"
                                    data-copy-url="{{ $publicUrl }}"
                                    class="cursor-pointer rounded px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                                >
                                    Salin
                                </button>
                            </div>
                            @if ($siteBio)
                                <p class="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-500">{{ $siteBio }}</p>
                            @endif

                            <!-- Card Footer Actions -->
                            <div class="mt-auto flex items-center gap-1.5 border-t border-slate-100 pt-3.5 mt-4">
                                <a
                                    href="{{ route('admin.microsites.edit', $site) }}"
                                    class="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
                                >
                                    Edit Builder
                                </a>

                                <a
                                    href="{{ $publicUrl }}"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    title="Buka halaman publik"
                                    class="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                                >
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>
                                </a>

                                <button
                                    type="button"
                                    data-open-qr
                                    data-qr-url="{{ $publicUrl }}"
                                    data-qr-slug="{{ $site->slug }}"
                                    data-qr-name="{{ $siteName }}"
                                    title="QR Code PNG"
                                    class="cursor-pointer rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                                >
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4"><rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/></svg>
                                </button>

                                <a
                                    href="{{ route('admin.microsites.export', $site) }}"
                                    download="megalink-{{ $site->slug }}.json"
                                    title="Export JSON"
                                    class="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                                >
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
                                </a>

                                <form method="POST" action="{{ route('admin.microsites.duplicate', $site) }}">
                                    @csrf
                                    <button
                                        type="submit"
                                        title="Duplikat microsite"
                                        class="cursor-pointer rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                                    >
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                                    </button>
                                </form>

                                <form
                                    method="POST"
                                    action="{{ route('admin.microsites.destroy', $site) }}"
                                    onsubmit="return confirm('Hapus microsite /{{ $site->slug }} secara permanen?');"
                                >
                                    @csrf
                                    @method('DELETE')
                                    <button
                                        type="submit"
                                        title="Hapus microsite"
                                        class="cursor-pointer rounded-xl border border-slate-200 p-2 text-slate-500 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                                    >
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                                    </button>
                                </form>
                            </div>
                        </div>
                    </article>
                @endforeach
            </div>
        @endif
    </main>

    <!-- Modal: Create New Microsite -->
    <div id="create-modal" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/55 p-3 sm:p-5 backdrop-blur-xs" role="dialog" aria-modal="true">
        <div class="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">
            <div class="flex shrink-0 items-center justify-between border-b border-slate-200 px-6 py-4">
                <div>
                    <h2 class="text-base font-extrabold tracking-tight text-slate-900">Buat Microsite Baru</h2>
                    <p class="text-xs text-slate-500">Isi identitas brand dan pilih style model siap pakai — semua tetap bisa dikustomisasi nanti.</p>
                </div>
                <button type="button" data-close-create class="cursor-pointer rounded-xl p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-5 w-5"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                </button>
            </div>

            <form method="POST" action="{{ route('admin.microsites.store') }}" class="flex min-h-0 flex-1 flex-col">
                @csrf
                <input type="hidden" name="template" id="selected-template" value="{{ old('template', 'modern_minimal') }}">

                <div class="flex-1 space-y-5 overflow-y-auto px-6 py-5">
                    <!-- Brand & Slug Row -->
                    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <label for="new-name" class="mb-1.5 block text-xs font-bold text-slate-700">Nama Microsite / Brand</label>
                            <input
                                id="new-name"
                                name="name"
                                type="text"
                                required
                                value="{{ old('name') }}"
                                placeholder="Contoh: Toko Kopi Nusantara"
                                class="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 transition focus:border-slate-900 focus:outline-none"
                            >
                        </div>

                        <div>
                            <label for="new-slug" class="mb-1.5 block text-xs font-bold text-slate-700">Slug URL</label>
                            <div class="flex items-center overflow-hidden rounded-xl border border-slate-300 bg-slate-50 transition focus-within:border-slate-900">
                                <span class="px-3 text-xs font-medium text-slate-500 select-none">{{ preg_replace('#^https?://#', '', $appUrl) }}/</span>
                                <input
                                    id="new-slug"
                                    name="slug"
                                    type="text"
                                    required
                                    value="{{ old('slug') }}"
                                    placeholder="toko-kopi"
                                    class="min-w-0 flex-1 bg-white px-2.5 py-2.5 text-sm font-semibold text-slate-900 focus:outline-none"
                                >
                            </div>
                            <p class="mt-1 text-[11px] text-slate-400">Hanya huruf kecil, angka, dan tanda hubung (-).</p>
                        </div>
                    </div>

                    <!-- Style Model Picker -->
                    <div>
                        <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
                            <div>
                                <div class="text-xs font-bold text-slate-800">Pilih Style Model</div>
                                <p class="text-[11px] text-slate-500">Langsung dapat tema, font, background, layout profil & komponen siap pakai.</p>
                            </div>
                            <div class="flex flex-wrap gap-1">
                                @foreach ([
                                    'all' => 'Semua',
                                    'dark' => 'Dark & Neon',
                                    'light' => 'Light & Clean',
                                    'business' => 'Bisnis & Event',
                                ] as $catKey => $catLabel)
                                    <button
                                        type="button"
                                        data-tpl-filter="{{ $catKey }}"
                                        class="cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold transition {{ $catKey === 'all' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200' }}"
                                    >
                                        {{ $catLabel }}
                                    </button>
                                @endforeach
                            </div>
                        </div>

                        @php $activeTpl = old('template', 'modern_minimal'); @endphp
                        <div id="template-grid" class="grid grid-cols-2 gap-3 sm:grid-cols-4">
                            @foreach ($templates as $tpl)
                                @php
                                    $p = $tpl['preview'];
                                    $isSelected = $activeTpl === $tpl['id'];
                                @endphp
                                <button
                                    type="button"
                                    data-tpl-card="{{ $tpl['id'] }}"
                                    data-tpl-name="{{ $tpl['name'] }}"
                                    data-tpl-cat="{{ $tpl['category'] }}"
                                    class="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border-2 text-left transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md {{ $isSelected ? 'border-slate-900 ring-2 ring-slate-900/15 bg-slate-50/70' : 'border-slate-200 bg-white hover:border-slate-300' }}"
                                >
                                    <!-- Check badge -->
                                    <span
                                        data-tpl-check
                                        class="absolute right-2 top-2 z-20 flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-white shadow-sm transition {{ $isSelected ? 'scale-100 opacity-100' : 'scale-75 opacity-0' }}"
                                    >
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" class="h-3 w-3"><polyline points="20 6 9 17 4 12"/></svg>
                                    </span>

                                    <!-- Mini Phone Mockup Preview -->
                                    <div class="relative h-36 w-full overflow-hidden p-2.5" style="background: {{ $p['bg'] }};">
                                        <div class="mx-auto flex h-full w-full flex-col justify-between rounded-xl border p-2 shadow-xs backdrop-blur-xs" style="background: {{ $p['card'] }}; border-color: {{ $p['cardBorder'] }};">
                                            <!-- Mini Profile Header -->
                                            <div class="flex flex-col items-center pt-0.5">
                                                <div class="h-6 w-6 rounded-full border-2 shadow-xs" style="background: linear-gradient(135deg, {{ $p['btn1'] }}, {{ $p['btn2'] }}); border-color: {{ $p['cardBorder'] }};"></div>
                                                <div class="mt-1.5 h-1.5 w-12 rounded-full opacity-85" style="background: {{ $p['text'] }};"></div>
                                                <div class="mt-1 h-1 w-16 rounded-full opacity-40" style="background: {{ $p['text'] }};"></div>
                                            </div>
                                            <!-- Mini Link Buttons -->
                                            <div class="space-y-1.5">
                                                <div class="h-3.5 w-full shadow-2xs" style="background: {{ $p['btn1'] }}; border-radius: {{ $p['radius'] }};"></div>
                                                <div class="h-3.5 w-full opacity-90 shadow-2xs" style="background: {{ $p['btn2'] }}; border-radius: {{ $p['radius'] }};"></div>
                                                <div class="h-3 w-full opacity-80" style="background: {{ $p['btn3'] }}; border-radius: {{ $p['radius'] }};"></div>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- Label & Tag -->
                                    <div class="flex flex-1 flex-col p-2.5">
                                        <div class="text-xs font-bold text-slate-900 leading-tight">{{ $tpl['name'] }}</div>
                                        <div class="mt-0.5 text-[10px] font-semibold text-slate-400">{{ $tpl['tag'] }}</div>
                                        <p class="mt-1 line-clamp-2 text-[10px] leading-snug text-slate-500">{{ $tpl['description'] }}</p>
                                    </div>
                                </button>
                            @endforeach
                        </div>
                    </div>
                </div>

                <!-- Sticky Footer -->
                <div class="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50/80 px-6 py-3.5">
                    <div class="text-xs text-slate-500">
                        Style terpilih: <span id="selected-template-label" class="font-bold text-slate-900">{{ collect($templates)->firstWhere('id', $activeTpl)['name'] ?? 'Clean Minimal' }}</span>
                    </div>
                    <div class="flex items-center gap-2">
                        <button type="button" data-close-create class="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-100">
                            Batal
                        </button>
                        <button type="submit" class="cursor-pointer rounded-xl bg-slate-900 px-5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-slate-800 active:scale-[0.98]">
                            Buat & Edit →
                        </button>
                    </div>
                </div>
            </form>
        </div>
    </div>

    <!-- Modal: Import Microsite from JSON -->
    <div id="import-modal" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs" role="dialog" aria-modal="true">
        <div class="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
            <div class="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                <div>
                    <h2 class="text-base font-bold text-slate-900">Import Microsite dari JSON</h2>
                    <p class="text-xs text-slate-500">Upload file backup <code class="font-mono">.json</code> untuk langsung membuat microsite baru.</p>
                </div>
                <button type="button" data-close-import class="cursor-pointer rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-5 w-5"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                </button>
            </div>

            <form method="POST" action="{{ route('admin.microsites.import') }}" enctype="multipart/form-data" class="space-y-4 p-5">
                @csrf
                @if ($errors->import->any())
                    <div class="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                        {{ $errors->import->first() }}
                    </div>
                @endif

                <div>
                    <label class="mb-1.5 block text-xs font-semibold text-slate-700">File Backup JSON</label>
                    <label
                        id="import-dropzone"
                        class="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/70 px-4 py-6 text-center transition hover:border-slate-900 hover:bg-slate-50"
                    >
                        <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-slate-700 shadow-2xs ring-1 ring-slate-200">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-5 w-5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>
                        </span>
                        <span id="import-file-label" class="mt-2.5 text-xs font-semibold text-slate-800">Klik untuk pilih file JSON atau seret ke sini</span>
                        <span id="import-file-meta" class="mt-1 text-[11px] text-slate-500">Format .json (maks. 2MB) hasil Export Megalink</span>
                        <input id="import-json-input" name="json_file" type="file" accept=".json,application/json" required class="hidden">
                    </label>
                    <div id="import-preview-box" class="mt-2.5 hidden rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs text-emerald-800"></div>
                </div>

                <div>
                    <label for="import-slug" class="mb-1 block text-xs font-semibold text-slate-700">
                        Slug URL <span class="font-normal text-slate-400">(opsional — otomatis jika dikosongkan)</span>
                    </label>
                    <div class="flex items-center overflow-hidden rounded-xl border border-slate-300 bg-slate-50 focus-within:border-slate-900">
                        <span class="px-3 text-xs font-medium text-slate-500 select-none">{{ preg_replace('#^https?://#', '', $appUrl) }}/</span>
                        <input
                            id="import-slug"
                            name="slug"
                            type="text"
                            value="{{ old('slug') }}"
                            placeholder="otomatis-dari-json"
                            class="min-w-0 flex-1 bg-white px-2.5 py-2.5 text-sm font-semibold text-slate-900 focus:outline-none"
                        >
                    </div>
                    <p class="mt-1 text-[11px] text-slate-400">Jika slug dari file sudah dipakai, sistem otomatis menambahkan akhiran unik.</p>
                </div>

                <div class="flex items-center justify-end gap-2 pt-2">
                    <button type="button" data-close-import class="cursor-pointer rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50">
                        Batal
                    </button>
                    <button type="submit" class="cursor-pointer rounded-xl bg-slate-900 px-5 py-2 text-xs font-semibold text-white hover:bg-slate-800">
                        Upload & Import →
                    </button>
                </div>
            </form>
        </div>
    </div>

    <script>
        (function () {
            const modal = document.getElementById('create-modal');
            const nameInput = document.getElementById('new-name');
            const slugInput = document.getElementById('new-slug');
            let slugEditedManually = false;

            const openModal = () => {
                modal.classList.remove('hidden');
                modal.classList.add('flex');
                setTimeout(() => nameInput?.focus(), 50);
            };
            const closeModal = () => {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
            };

            document.getElementById('open-create-modal')?.addEventListener('click', openModal);
            document.querySelectorAll('[data-open-create]').forEach((b) => b.addEventListener('click', openModal));
            document.querySelectorAll('[data-close-create]').forEach((b) => b.addEventListener('click', closeModal));
            modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

            // Import JSON Modal
            const importModal = document.getElementById('import-modal');
            const importDropzone = document.getElementById('import-dropzone');
            const importInput = document.getElementById('import-json-input');
            const importFileLabel = document.getElementById('import-file-label');
            const importFileMeta = document.getElementById('import-file-meta');
            const importPreviewBox = document.getElementById('import-preview-box');
            const importSlugInput = document.getElementById('import-slug');

            const openImportModal = () => {
                importModal.classList.remove('hidden');
                importModal.classList.add('flex');
            };
            const closeImportModal = () => {
                importModal.classList.add('hidden');
                importModal.classList.remove('flex');
            };

            document.getElementById('open-import-modal')?.addEventListener('click', openImportModal);
            document.querySelectorAll('[data-open-import]').forEach((b) => b.addEventListener('click', openImportModal));
            document.querySelectorAll('[data-close-import]').forEach((b) => b.addEventListener('click', closeImportModal));
            importModal?.addEventListener('click', (e) => { if (e.target === importModal) closeImportModal(); });

            const inspectJsonFile = (file) => {
                if (!file) return;
                importFileLabel.textContent = file.name;
                importFileMeta.textContent = `${(file.size / 1024).toFixed(1)} KB`;
                const reader = new FileReader();
                reader.onload = () => {
                    try {
                        const raw = String(reader.result || '').replace(/^\uFEFF/, '');
                        const parsed = JSON.parse(raw);
                        const data = parsed?.payload && typeof parsed.payload === 'object' ? parsed.payload : parsed;
                        const comps = Array.isArray(data?.components) ? data.components : null;
                        if (!data?.settings || !comps) {
                            throw new Error('Struktur JSON tidak sesuai format Megalink.');
                        }
                        const profile = comps.find((c) => c.type === 'profile')?.data || {};
                        const brandName = profile.name || data.settings.slug || 'Microsite';
                        importPreviewBox.className = 'mt-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs text-emerald-800';
                        importPreviewBox.textContent = `Siap diimpor: "${brandName}" (${comps.length} komponen, slug asal: /${data.settings.slug || 'microsite'})`;
                        if (importSlugInput && !importSlugInput.value && data.settings.slug) {
                            importSlugInput.placeholder = `${data.settings.slug} (otomatis)`;
                        }
                    } catch (err) {
                        importPreviewBox.className = 'mt-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700';
                        importPreviewBox.textContent = err.message || 'File JSON tidak valid.';
                    }
                };
                reader.readAsText(file);
            };

            importInput?.addEventListener('change', () => {
                inspectJsonFile(importInput.files?.[0]);
            });

            importDropzone?.addEventListener('dragover', (e) => {
                e.preventDefault();
                importDropzone.classList.add('border-slate-900', 'bg-slate-100');
            });
            importDropzone?.addEventListener('dragleave', () => {
                importDropzone.classList.remove('border-slate-900', 'bg-slate-100');
            });
            importDropzone?.addEventListener('drop', (e) => {
                e.preventDefault();
                importDropzone.classList.remove('border-slate-900', 'bg-slate-100');
                const file = e.dataTransfer?.files?.[0];
                if (!file || !importInput) return;
                const dt = new DataTransfer();
                dt.items.add(file);
                importInput.files = dt.files;
                inspectJsonFile(file);
            });

            importSlugInput?.addEventListener('input', () => {
                importSlugInput.value = importSlugInput.value.toLowerCase().replace(/[^a-z0-9-]/g, '');
            });

            nameInput?.addEventListener('input', () => {
                if (slugEditedManually) return;
                slugInput.value = nameInput.value
                    .toLowerCase()
                    .trim()
                    .replace(/[^a-z0-9\s-]/g, '')
                    .replace(/\s+/g, '-')
                    .replace(/-+/g, '-');
            });

            slugInput?.addEventListener('input', () => {
                slugEditedManually = true;
                slugInput.value = slugInput.value.toLowerCase().replace(/[^a-z0-9-]/g, '');
            });

            // Style Model picker & category filter
            const tplInput = document.getElementById('selected-template');
            const tplLabel = document.getElementById('selected-template-label');
            const tplCards = document.querySelectorAll('[data-tpl-card]');
            const tplFilters = document.querySelectorAll('[data-tpl-filter]');

            tplCards.forEach((card) => {
                card.addEventListener('click', () => {
                    const id = card.dataset.tplCard;
                    if (tplInput) tplInput.value = id;
                    if (tplLabel) tplLabel.textContent = card.dataset.tplName || id;
                    tplCards.forEach((c) => {
                        const active = c === card;
                        c.classList.toggle('border-slate-900', active);
                        c.classList.toggle('ring-2', active);
                        c.classList.toggle('ring-slate-900/15', active);
                        c.classList.toggle('bg-slate-50/70', active);
                        c.classList.toggle('border-slate-200', !active);
                        c.classList.toggle('bg-white', !active);
                        const chk = c.querySelector('[data-tpl-check]');
                        if (chk) {
                            chk.classList.toggle('scale-100', active);
                            chk.classList.toggle('opacity-100', active);
                            chk.classList.toggle('scale-75', !active);
                            chk.classList.toggle('opacity-0', !active);
                        }
                    });
                });
            });

            tplFilters.forEach((btn) => {
                btn.addEventListener('click', () => {
                    const cat = btn.dataset.tplFilter;
                    tplFilters.forEach((b) => {
                        const active = b === btn;
                        b.className = `cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                            active ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`;
                    });
                    tplCards.forEach((c) => {
                        c.classList.toggle('hidden', cat !== 'all' && c.dataset.tplCat !== cat);
                    });
                });
            });

            document.getElementById('site-search')?.addEventListener('input', (e) => {
                const q = e.target.value.toLowerCase().trim();
                document.querySelectorAll('[data-site-card]').forEach((card) => {
                    card.classList.toggle('hidden', q !== '' && !card.dataset.search.includes(q));
                });
            });

            document.querySelectorAll('[data-copy-url]').forEach((btn) => {
                btn.addEventListener('click', async () => {
                    try {
                        await navigator.clipboard.writeText(btn.dataset.copyUrl);
                        const prev = btn.textContent;
                        btn.textContent = 'Tersalin!';
                        setTimeout(() => { btn.textContent = prev; }, 1800);
                    } catch {}
                });
            });

            @if ($errors->import->any())
                openImportModal();
            @elseif ($errors->any())
                openModal();
            @endif
        })();
    </script>
</body>
</html>
