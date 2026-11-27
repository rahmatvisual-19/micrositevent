<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>Pengaturan Akun Admin — EO TOKABE</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    @vite(['resources/css/app.css'])
</head>
<body class="min-h-screen bg-slate-100 text-slate-900 antialiased">
    <!-- Top Navbar -->
    <header class="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div class="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 sm:px-6">
            <div class="flex items-center gap-3">
                <a
                    href="{{ route('admin.index') }}"
                    class="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-slate-900"
                >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-3.5 w-3.5"><path d="m15 18-6-6 6-6"/></svg>
                    <span>Dashboard</span>
                </a>
                <div>
                    <div class="text-sm font-extrabold leading-none tracking-tight text-slate-900">Pengaturan Akun Admin</div>
                    <div class="mt-0.5 text-[11px] text-slate-500">{{ $user->email }}</div>
                </div>
            </div>

            <form method="POST" action="{{ route('logout') }}">
                @csrf
                <button type="submit" class="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-slate-900">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-3.5 w-3.5"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>
                    <span>Keluar</span>
                </button>
            </form>
        </div>
    </header>

    <main class="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <div class="mb-6">
            <h1 class="text-xl font-extrabold tracking-tight text-slate-900">Akun & Keamanan</h1>
            <p class="mt-0.5 text-xs text-slate-500">Perbarui email login dan password panel admin kamu di sini.</p>
        </div>

        <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
            <!-- Card 1: Ganti Nama & Email -->
            <section class="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                <div class="mb-4 flex items-center gap-2.5">
                    <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-800">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                    </span>
                    <div>
                        <h2 class="text-sm font-bold text-slate-900">Ubah Email & Nama</h2>
                        <p class="text-[11px] text-slate-500">Email ini digunakan untuk login ke panel admin.</p>
                    </div>
                </div>

                @if (session('status_profile'))
                    <div class="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800">
                        {{ session('status_profile') }}
                    </div>
                @endif

                @if ($errors->profile->any() || $errors->has('name') || $errors->has('email'))
                    <div class="mb-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
                        {{ $errors->profile->first() ?: $errors->first() }}
                    </div>
                @endif

                <form method="POST" action="{{ route('admin.account.profile') }}" class="space-y-4">
                    @csrf
                    @method('PUT')

                    <div>
                        <label for="name" class="mb-1 block text-xs font-semibold text-slate-700">Nama Admin</label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            required
                            value="{{ old('name', $user->name) }}"
                            class="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
                        >
                    </div>

                    <div>
                        <label for="email" class="mb-1 block text-xs font-semibold text-slate-700">Email Login</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            value="{{ old('email', $user->email) }}"
                            class="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
                        >
                    </div>

                    <div>
                        <label for="profile_current_password" class="mb-1 block text-xs font-semibold text-slate-700">Password Saat Ini (Konfirmasi)</label>
                        <input
                            id="profile_current_password"
                            name="profile_current_password"
                            type="password"
                            required
                            placeholder="Masukkan password saat ini"
                            class="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
                        >
                    </div>

                    <button
                        type="submit"
                        class="flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800 active:scale-[0.99]"
                    >
                        Simpan Perubahan Email
                    </button>
                </form>
            </section>

            <!-- Card 2: Ganti Password -->
            <section class="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                <div class="mb-4 flex items-center gap-2.5">
                    <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-800">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                    </span>
                    <div>
                        <h2 class="text-sm font-bold text-slate-900">Ganti Password</h2>
                        <p class="text-[11px] text-slate-500">Gunakan minimal 8 karakter agar akun tetap aman.</p>
                    </div>
                </div>

                @if (session('status_password'))
                    <div class="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800">
                        {{ session('status_password') }}
                    </div>
                @endif

                @if ($errors->password->any())
                    <div class="mb-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
                        {{ $errors->password->first() }}
                    </div>
                @endif

                <form method="POST" action="{{ route('admin.account.password') }}" class="space-y-4">
                    @csrf
                    @method('PUT')

                    <div>
                        <label for="current_password" class="mb-1 block text-xs font-semibold text-slate-700">Password Saat Ini</label>
                        <input
                            id="current_password"
                            name="current_password"
                            type="password"
                            required
                            placeholder="••••••••"
                            class="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
                        >
                    </div>

                    <div>
                        <label for="new_password" class="mb-1 block text-xs font-semibold text-slate-700">Password Baru</label>
                        <input
                            id="new_password"
                            name="new_password"
                            type="password"
                            required
                            minlength="8"
                            placeholder="Minimal 8 karakter"
                            class="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
                        >
                    </div>

                    <div>
                        <label for="new_password_confirmation" class="mb-1 block text-xs font-semibold text-slate-700">Konfirmasi Password Baru</label>
                        <input
                            id="new_password_confirmation"
                            name="new_password_confirmation"
                            type="password"
                            required
                            minlength="8"
                            placeholder="Ulangi password baru"
                            class="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
                        >
                    </div>

                    <button
                        type="submit"
                        class="flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800 active:scale-[0.99]"
                    >
                        Perbarui Password
                    </button>
                </form>
            </section>
        </div>
    </main>
</body>
</html>
