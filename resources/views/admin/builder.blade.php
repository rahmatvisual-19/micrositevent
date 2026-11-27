<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>Admin Page Builder — EO TOKABE</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    @vite(['resources/css/app.css', 'resources/js/admin.js'])
</head>
<body class="min-h-screen bg-slate-100 text-slate-900 antialiased flex flex-col">
    <!-- Top Admin Navbar -->
    <header class="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div class="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-4 sm:px-6">
            <div class="flex items-center gap-2.5">
                <a
                    href="{{ route('admin.index') }}"
                    class="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-slate-900"
                >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-3.5 w-3.5"><path d="m15 18-6-6 6-6"/></svg>
                    <span class="hidden sm:inline">Dashboard</span>
                </a>
                <span class="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-900 text-white">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4"><path d="M13.828 10.172a4 4 0 0 0-5.656 0l-4 4a4 4 0 1 0 5.656 5.656l1.102-1.101m-.758-4.899a4 4 0 0 0 5.656 0l4-4a4 4 0 0 0-5.656-5.656l-1.1 1.1"/></svg>
                </span>
                <div>
                    <div class="text-sm font-extrabold leading-none tracking-tight text-slate-900">EO TOKABE Studio</div>
                    <div class="mt-0.5 text-[11px] text-slate-500">/{{ $initialData['slug'] ?? '' }}</div>
                </div>
            </div>

            <div class="flex items-center gap-3">
                <div id="autosave-badge" aria-live="polite" class="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    <span id="autosave-text">Saved</span>
                </div>

                <form method="POST" action="{{ route('logout') }}">
                    @csrf
                    <button type="submit" class="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-slate-900">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-3.5 w-3.5"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>
                        <span class="hidden sm:inline">Keluar</span>
                    </button>
                </form>
            </div>
        </div>

        <!-- Mobile Switcher -->
        <div class="grid grid-cols-2 border-t border-slate-200 bg-slate-50 lg:hidden">
            <button type="button" data-mobile-tab="editor" class="flex cursor-pointer items-center justify-center gap-1.5 border-b-2 border-slate-900 bg-white py-2.5 text-xs font-semibold text-slate-900">
                Editor
            </button>
            <button type="button" data-mobile-tab="preview" class="flex cursor-pointer items-center justify-center gap-1.5 border-b-2 border-transparent py-2.5 text-xs font-semibold text-slate-500">
                Live Preview
            </button>
        </div>
    </header>

    <!-- 2-Column Workspace (45% Editor / 55% Preview) -->
    <div class="mx-auto flex w-full max-w-[1440px] flex-1 flex-col lg:flex-row">
        <!-- LEFT COLUMN: Editor -->
        <section id="pane-editor" class="w-full border-r border-slate-200 bg-slate-50/70 lg:block lg:w-[45%]">
            <div class="sticky top-14 z-20 border-b border-slate-200 bg-white px-4 sm:px-6">
                <div class="flex gap-6" role="tablist">
                    <button type="button" role="tab" data-editor-tab="components" aria-selected="true" class="flex cursor-pointer items-center gap-2 border-b-2 border-slate-900 py-3.5 text-sm font-semibold text-slate-900 transition">
                        Components
                    </button>
                    <button type="button" role="tab" data-editor-tab="settings" aria-selected="false" class="flex cursor-pointer items-center gap-2 border-b-2 border-transparent py-3.5 text-sm font-semibold text-slate-500 transition hover:text-slate-800">
                        Settings
                    </button>
                </div>
            </div>

            <div class="p-4 sm:p-6">
                <!-- Tab: Components -->
                <div id="tab-components" class="flex flex-col gap-4">
                    <button type="button" id="btn-add-component" class="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="h-4 w-4"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                        <span>Add new component</span>
                    </button>

                    <div id="component-list" role="list" aria-label="Daftar komponen microsite" class="space-y-2.5"></div>

                    <!-- Quota Indicator -->
                    <div class="mt-1 rounded-xl border border-slate-200 bg-white px-4 py-3">
                        <div class="mb-1.5 flex items-center justify-between text-xs">
                            <span class="font-semibold text-slate-700">Kuota Komponen</span>
                            <span id="quota-text" class="font-medium text-slate-500">0 of {{ $initialData['maxComponents'] ?? 50 }} Components</span>
                        </div>
                        <div class="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                            <div id="quota-bar" class="h-full rounded-full bg-slate-900 transition-all duration-300" style="width: 0%"></div>
                        </div>
                    </div>
                </div>

                <!-- Tab: Settings -->
                <div id="tab-settings" class="hidden space-y-5"></div>
            </div>
        </section>

        <!-- RIGHT COLUMN: Phone Live Preview -->
        <aside id="pane-preview" class="hidden w-full bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] bg-slate-100/90 [background-size:20px_20px] p-4 sm:p-6 lg:sticky lg:top-14 lg:block lg:h-[calc(100vh-3.5rem)] lg:w-[55%]">
            <div class="flex h-full flex-col items-center justify-start gap-4 py-1">
                <!-- URL Bar + Share -->
                <div class="flex w-full max-w-[390px] items-center gap-2 rounded-2xl border border-slate-200/90 bg-white/95 px-3 py-2 shadow-sm backdrop-blur-md">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4 shrink-0 text-slate-400"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>
                    <a id="preview-url-link" href="{{ url('/' . $initialData['slug']) }}" target="_blank" rel="noopener noreferrer" class="min-w-0 flex-1 truncate text-xs font-semibold text-slate-700 hover:text-slate-950 hover:underline">
                        {{ preg_replace('#^https?://#', '', url('/' . $initialData['slug'])) }}
                    </a>
                    <a id="preview-open-link" href="{{ url('/' . $initialData['slug']) }}" target="_blank" rel="noopener noreferrer" title="Buka halaman publik" class="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-3.5 w-3.5"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>
                    </a>
                    <button type="button" id="preview-qr-btn" title="Export QR Code PNG" class="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-slate-900 active:scale-95">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-3.5 w-3.5"><rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/></svg>
                        <span>QR</span>
                    </button>
                    <button type="button" id="preview-share-btn" class="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800 active:scale-95">
                        <span id="preview-share-text">Share</span>
                    </button>
                </div>

                <!-- Realistic Flagship Phone Mockup Frame -->
                <div class="phone-mockup-shell relative flex h-[690px] max-h-[calc(100vh-160px)] w-full max-w-[358px] shrink-0">
                    <!-- Hardware Side Buttons (Left: Action, Vol Up, Vol Down) -->
                    <span aria-hidden="true" class="phone-hw-btn absolute -left-[3.5px] top-[96px] h-7 w-[3.5px] rounded-l-sm"></span>
                    <span aria-hidden="true" class="phone-hw-btn absolute -left-[3.5px] top-[142px] h-12 w-[3.5px] rounded-l-sm"></span>
                    <span aria-hidden="true" class="phone-hw-btn absolute -left-[3.5px] top-[202px] h-12 w-[3.5px] rounded-l-sm"></span>
                    <!-- Hardware Side Button (Right: Power) -->
                    <span aria-hidden="true" class="phone-hw-btn absolute -right-[3.5px] top-[168px] h-16 w-[3.5px] rounded-r-sm"></span>

                    <!-- Outer Metallic Titanium Bezel -->
                    <div class="phone-titanium-frame flex h-full w-full flex-col rounded-[50px] p-[3px]">
                        <!-- Inner Obsidian Glass Bezel -->
                        <div class="relative flex h-full w-full flex-col rounded-[47px] bg-[#090b10] p-[9px] shadow-inner">
                            <!-- Screen Glass Container -->
                            <div class="relative flex-1 overflow-hidden rounded-[38px] bg-white ring-1 ring-white/10">
                                <!-- Viewport-locked Microsite Background -->
                                <div id="phone-preview-bg" aria-hidden="true" class="microsite-surface pointer-events-none absolute inset-0"></div>

                                <!-- Scrollable Microsite Content -->
                                <div id="phone-preview-viewport" class="relative h-full overflow-y-auto pt-8 pb-5 thin-scroll"></div>

                                <!-- iOS Status Bar + Dynamic Island Overlay -->
                                <div aria-hidden="true" class="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 pt-2.5 pb-1.5">
                                    <span class="rounded-full bg-black/25 px-2 py-0.5 text-[10px] font-bold tracking-tight text-white backdrop-blur-xs">9:41</span>
                                    <!-- Dynamic Island Pill -->
                                    <div class="flex h-[22px] w-[92px] items-center justify-end rounded-full bg-[#050608] px-2 shadow-[0_1px_3px_rgba(0,0,0,0.45),inset_0_0_0_0.5px_rgba(255,255,255,0.12)]">
                                        <span class="relative flex h-2.5 w-2.5 items-center justify-center rounded-full bg-[#111827] ring-1 ring-slate-700/80">
                                            <span class="h-1 w-1 rounded-full bg-sky-400/70"></span>
                                        </span>
                                    </div>
                                    <!-- Signal, Wi-Fi, Battery -->
                                    <div class="flex items-center gap-1 rounded-full bg-black/25 px-2 py-0.5 text-white backdrop-blur-xs">
                                        <svg viewBox="0 0 16 12" fill="currentColor" class="h-2.5 w-3">
                                            <rect x="0" y="7" width="2.5" height="5" rx="0.6"/>
                                            <rect x="4" y="5" width="2.5" height="7" rx="0.6"/>
                                            <rect x="8" y="2.5" width="2.5" height="9.5" rx="0.6"/>
                                            <rect x="12" y="0" width="2.5" height="12" rx="0.6"/>
                                        </svg>
                                        <svg viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" class="h-2.5 w-3">
                                            <path d="M1.5 4.2a9.5 9.5 0 0 1 13 0"/>
                                            <path d="M4.2 7a5.6 5.6 0 0 1 7.6 0"/>
                                            <circle cx="8" cy="10" r="1" fill="currentColor" stroke="none"/>
                                        </svg>
                                        <span class="inline-flex h-2.5 w-5 items-center rounded-[3px] border border-white/80 p-[1.5px]">
                                            <span class="h-full w-full rounded-[1px] bg-white"></span>
                                        </span>
                                    </div>
                                </div>

                                <!-- Bottom Home Indicator -->
                                <div aria-hidden="true" class="pointer-events-none absolute inset-x-0 bottom-1.5 z-20 flex justify-center">
                                    <div class="h-[4px] w-28 rounded-full bg-white/75 shadow-[0_1px_4px_rgba(0,0,0,0.45)]"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </aside>
    </div>

    <!-- Modal: Add Component -->
    <div id="add-modal" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs" role="dialog" aria-modal="true" aria-labelledby="add-modal-title">
        <div class="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
            <div class="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                <div>
                    <h2 id="add-modal-title" class="text-base font-bold text-slate-900">Tambah Komponen Baru</h2>
                    <p class="text-xs text-slate-500">Pilih jenis komponen yang ingin ditampilkan di microsite kamu.</p>
                </div>
                <button type="button" data-add-close aria-label="Tutup modal" class="cursor-pointer rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-5 w-5"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                </button>
            </div>
            <div id="add-modal-grid" class="grid max-h-[65vh] grid-cols-1 gap-2.5 overflow-y-auto p-5 sm:grid-cols-2 thin-scroll"></div>
        </div>
    </div>

    <!-- Modal: Custom Image Cropper -->
    <div id="crop-modal" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs" role="dialog" aria-modal="true" aria-labelledby="crop-modal-title">
        <div class="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
            <div class="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
                <div>
                    <h2 id="crop-modal-title" class="text-sm font-bold text-slate-900">Crop Gambar</h2>
                    <p class="text-[11px] text-slate-500">Geser foto untuk mengatur posisi, lalu zoom sesuai kebutuhan.</p>
                </div>
                <button type="button" data-crop-close aria-label="Tutup crop" class="cursor-pointer rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-5 w-5"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                </button>
            </div>

            <div class="flex flex-col items-center bg-slate-950 px-4 py-5 select-none">
                <div id="crop-box" class="relative cursor-grab overflow-hidden rounded-xl bg-slate-900 ring-2 ring-white/90 shadow-lg active:cursor-grabbing touch-none" style="width:300px;height:300px;">
                    <img id="crop-img" alt="Preview crop" draggable="false" style="position:absolute;left:50%;top:50%;max-width:none;transform-origin:center center;">
                    <div class="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3 opacity-35">
                        <div class="border-r border-b border-white/60"></div>
                        <div class="border-r border-b border-white/60"></div>
                        <div class="border-b border-white/60"></div>
                        <div class="border-r border-b border-white/60"></div>
                        <div class="border-r border-b border-white/60"></div>
                        <div class="border-b border-white/60"></div>
                        <div class="border-r border-white/60"></div>
                        <div class="border-r border-white/60"></div>
                        <div></div>
                    </div>
                </div>
            </div>

            <div class="space-y-3.5 px-5 py-4">
                <p id="crop-error" class="hidden rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-600"></p>
                <div id="crop-aspects" class="flex flex-wrap items-center gap-1.5"></div>
                <div class="flex items-center gap-3">
                    <span class="text-xs text-slate-400">-</span>
                    <input id="crop-zoom" type="range" min="1" max="3.5" step="0.02" value="1" aria-label="Zoom gambar" class="flex-1 accent-slate-900">
                    <span class="text-xs text-slate-400">+</span>
                    <span id="crop-zoom-label" class="w-10 text-right font-mono text-[11px] text-slate-600">100%</span>
                    <button type="button" id="crop-rotate" title="Putar 90°" class="cursor-pointer rounded-lg border border-slate-200 px-2 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-100">90°</button>
                    <button type="button" id="crop-reset" title="Reset" class="cursor-pointer rounded-lg border border-slate-200 px-2 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-100">Reset</button>
                </div>
                <div class="flex items-center justify-end gap-2 border-t border-slate-100 pt-3">
                    <button type="button" data-crop-close class="cursor-pointer rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50">Batal</button>
                    <button type="button" id="crop-confirm" class="cursor-pointer rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-50">Terapkan & Upload</button>
                </div>
            </div>
        </div>
    </div>

    <script>
        window.__ADMIN_DATA__ = @json($initialData);
    </script>
</body>
</html>
