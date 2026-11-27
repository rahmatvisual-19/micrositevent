<?php

namespace App\Http\Controllers;

use App\Models\Microsite;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Illuminate\View\View;

class AdminMicrositeController extends Controller
{
    private const RESERVED_SLUGS = ['admin', 'login', 'logout', 'api', 'up', 'storage'];

    private const ALLOWED_COMPONENT_TYPES = [
        'profile',
        'link',
        'horizontal_link',
        'image_slider',
        'text',
        'divider',
        'countdown',
        'contact',
        'document',
        'background',
    ];

    public function dashboard(Request $request): View
    {
        $user = $request->user();

        $microsites = Microsite::where('user_id', $user->id)
            ->orderByDesc('updated_at')
            ->get();

        $totalClicks = $microsites->sum(function (Microsite $m) {
            return array_sum($m->clicks ?? []);
        });

        $totalComponents = $microsites->sum(function (Microsite $m) {
            return collect($m->payload['components'] ?? [])->where('enabled', true)->count();
        });

        return view('admin.dashboard', [
            'user' => $user,
            'microsites' => $microsites,
            'templates' => Microsite::templates(),
            'stats' => [
                'sites' => $microsites->count(),
                'clicks' => $totalClicks,
                'activeComponents' => $totalComponents,
            ],
            'appUrl' => rtrim(config('app.url'), '/'),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $user = $request->user();
        $templateIds = array_column(Microsite::templates(), 'id');

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:80'],
            'slug' => [
                'required',
                'string',
                'min:2',
                'max:60',
                'regex:/^[a-z0-9]+(?:-[a-z0-9]+)*$/',
                Rule::notIn(self::RESERVED_SLUGS),
                Rule::unique('microsites', 'slug'),
            ],
            'template' => ['nullable', 'string', Rule::in($templateIds)],
        ], [
            'name.required' => 'Nama microsite wajib diisi.',
            'slug.required' => 'Slug URL wajib diisi.',
            'slug.regex' => 'Slug hanya boleh huruf kecil, angka, dan tanda hubung (-).',
            'slug.not_in' => 'Slug tersebut adalah rute sistem.',
            'slug.unique' => 'Slug sudah digunakan, pilih slug lain.',
            'template.in' => 'Style model tidak valid.',
        ]);

        $slug = Str::lower(trim($validated['slug']));
        $templateId = ($validated['template'] ?? null) ?: 'modern_minimal';
        $payload = Microsite::payloadFromTemplate($templateId, $slug, $validated['name']);

        $microsite = Microsite::create([
            'user_id' => $user->id,
            'slug' => $slug,
            'payload' => $payload,
            'clicks' => [],
        ]);

        return redirect()
            ->route('admin.microsites.edit', $microsite)
            ->with('status', 'Microsite baru berhasil dibuat!');
    }

    public function edit(Request $request, Microsite $microsite): View
    {
        $this->authorizeOwner($request, $microsite);

        return view('admin.builder', [
            'microsite' => $microsite,
            'initialData' => [
                'id' => $microsite->id,
                'slug' => $microsite->slug,
                'updateUrl' => route('admin.microsite.update', $microsite),
                'exportUrl' => route('admin.microsites.export', $microsite),
                'importUrl' => route('admin.microsite.import', $microsite),
                'payload' => $microsite->payload,
                'clicks' => $microsite->clicks ?? [],
                'updatedAt' => $microsite->updated_at?->toIso8601String(),
                'appUrl' => rtrim(config('app.url'), '/'),
                'maxComponents' => Microsite::MAX_COMPONENTS,
                'user' => [
                    'name' => $request->user()->name,
                    'email' => $request->user()->email,
                ],
            ],
        ]);
    }

    public function update(Request $request, Microsite $microsite): JsonResponse
    {
        $this->authorizeOwner($request, $microsite);

        $validated = $request->validate([
            'payload' => ['required', 'array'],
            'payload.settings' => ['required', 'array'],
            'payload.settings.slug' => [
                'required',
                'string',
                'min:2',
                'max:60',
                'regex:/^[a-z0-9]+(?:-[a-z0-9]+)*$/',
                Rule::notIn(self::RESERVED_SLUGS),
                Rule::unique('microsites', 'slug')->ignore($microsite->id),
            ],
            'payload.components' => ['required', 'array', 'min:1', 'max:'.Microsite::MAX_COMPONENTS],
            'payload.components.*.id' => ['required', 'string', 'max:100'],
            'payload.components.*.type' => [
                'required',
                'string',
                Rule::in([
                    'profile',
                    'link',
                    'horizontal_link',
                    'image_slider',
                    'text',
                    'divider',
                    'countdown',
                    'contact',
                    'document',
                    'background',
                ]),
            ],
            'payload.components.*.enabled' => ['required', 'boolean'],
            'payload.components.*.order' => ['required', 'integer', 'min:0'],
            'payload.components.*.data' => ['required', 'array'],
        ], [
            'payload.settings.slug.regex' => 'Slug hanya boleh huruf kecil, angka, dan tanda hubung (-).',
            'payload.settings.slug.not_in' => 'Slug tersebut adalah rute sistem dan tidak dapat digunakan.',
            'payload.settings.slug.unique' => 'Slug sudah digunakan.',
            'payload.components.max' => 'Maksimal '.Microsite::MAX_COMPONENTS.' komponen per halaman.',
        ]);

        $payload = $validated['payload'];
        $rawSettings = $request->input('payload.settings', []);
        if (is_array($rawSettings)) {
            $payload['settings'] = array_merge($rawSettings, $payload['settings']);
        }
        $hasProfile = collect($payload['components'])->contains(fn ($c) => ($c['type'] ?? '') === 'profile');

        if (! $hasProfile) {
            return response()->json([
                'message' => 'Komponen Profile wajib selalu ada.',
            ], 422);
        }

        $payload['components'] = collect($payload['components'])
            ->values()
            ->map(function ($component, $index) {
                $component['order'] = $index;

                return $component;
            })
            ->all();

        $newSlug = Str::lower(trim($payload['settings']['slug']));
        $payload['settings']['slug'] = $newSlug;

        $microsite->update([
            'slug' => $newSlug,
            'payload' => $payload,
        ]);

        return response()->json([
            'status' => 'saved',
            'slug' => $microsite->slug,
            'updatedAt' => $microsite->updated_at?->toIso8601String(),
        ]);
    }

    public function duplicate(Request $request, Microsite $microsite): RedirectResponse
    {
        $this->authorizeOwner($request, $microsite);

        $baseSlug = Str::limit($microsite->slug, 48, '').'-copy';
        $newSlug = $baseSlug;
        $counter = 2;
        while (Microsite::where('slug', $newSlug)->exists()) {
            $newSlug = $baseSlug.'-'.$counter++;
        }

        $payload = $microsite->payload;
        $payload['settings']['slug'] = $newSlug;
        foreach ($payload['components'] as &$comp) {
            if (($comp['type'] ?? '') === 'profile') {
                $comp['data']['name'] = ($comp['data']['name'] ?? 'Microsite').' (Copy)';
                break;
            }
        }
        unset($comp);

        Microsite::create([
            'user_id' => $request->user()->id,
            'slug' => $newSlug,
            'payload' => $payload,
            'clicks' => [],
        ]);

        return redirect()
            ->route('admin.index')
            ->with('status', "Microsite berhasil diduplikasi ke /{$newSlug}.");
    }

    public function destroy(Request $request, Microsite $microsite): RedirectResponse
    {
        $this->authorizeOwner($request, $microsite);

        $slug = $microsite->slug;
        $microsite->delete();

        return redirect()
            ->route('admin.index')
            ->with('status', "Microsite /{$slug} berhasil dihapus.");
    }

    public function export(Request $request, Microsite $microsite): Response
    {
        $this->authorizeOwner($request, $microsite);

        $payload = $microsite->payload ?? [];
        $exportData = [
            'megalink_version' => '1.0',
            'exported_at' => now()->toIso8601String(),
            'settings' => $payload['settings'] ?? ['slug' => $microsite->slug],
            'components' => $payload['components'] ?? [],
        ];

        $json = json_encode($exportData, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
        $filename = 'eo-tokabe-'.$microsite->slug.'.json';

        return response($json, 200, [
            'Content-Type' => 'application/json; charset=utf-8',
            'Content-Disposition' => 'attachment; filename="'.$filename.'"',
        ]);
    }

    public function import(Request $request): RedirectResponse
    {
        $validated = $request->validateWithBag('import', [
            'json_file' => ['required', 'file', 'max:2048'],
            'slug' => [
                'nullable',
                'string',
                'min:2',
                'max:60',
                'regex:/^[a-z0-9]+(?:-[a-z0-9]+)*$/',
                Rule::notIn(self::RESERVED_SLUGS),
                Rule::unique('microsites', 'slug'),
            ],
        ], [
            'json_file.required' => 'Pilih file JSON terlebih dahulu.',
            'json_file.file' => 'Upload harus berupa file yang valid.',
            'json_file.max' => 'Ukuran file JSON maksimal 2MB.',
            'slug.regex' => 'Slug hanya boleh huruf kecil, angka, dan tanda hubung (-).',
            'slug.not_in' => 'Slug tersebut adalah rute sistem.',
            'slug.unique' => 'Slug sudah digunakan, pilih slug lain atau kosongkan untuk otomatis.',
        ]);

        try {
            $decoded = $this->decodeUploadedJson($request->file('json_file')->getRealPath());
        } catch (ValidationException $e) {
            return redirect()
                ->route('admin.index')
                ->withErrors($e->errors(), 'import')
                ->withInput();
        }

        if (! empty($validated['slug'])) {
            $targetSlug = Str::lower(trim($validated['slug']));
        } else {
            $rawSlug = (string) ($decoded['settings']['slug'] ?? 'microsite');
            $cleanSlug = Str::lower(trim(preg_replace('/[^a-z0-9-]+/', '-', Str::lower($rawSlug)), '-'));
            if (strlen($cleanSlug) < 2 || in_array($cleanSlug, self::RESERVED_SLUGS, true)) {
                $cleanSlug = 'microsite';
            }
            $baseSlug = Str::limit($cleanSlug, 48, '');
            $targetSlug = $baseSlug;
            $counter = 2;
            while (in_array($targetSlug, self::RESERVED_SLUGS, true) || Microsite::where('slug', $targetSlug)->exists()) {
                $targetSlug = $baseSlug.'-import'.($counter > 2 ? '-'.($counter - 1) : '');
                $counter++;
            }
        }

        try {
            $payload = $this->normalizeImportedPayload($decoded, $targetSlug);
        } catch (ValidationException $e) {
            return redirect()
                ->route('admin.index')
                ->withErrors($e->errors(), 'import')
                ->withInput();
        }

        $microsite = Microsite::create([
            'user_id' => $request->user()->id,
            'slug' => $targetSlug,
            'payload' => $payload,
            'clicks' => [],
        ]);

        return redirect()
            ->route('admin.microsites.edit', $microsite)
            ->with('status', "Microsite berhasil diimpor ke /{$targetSlug}!");
    }

    public function importInto(Request $request, Microsite $microsite): JsonResponse
    {
        $this->authorizeOwner($request, $microsite);

        $request->validate([
            'json_file' => ['required', 'file', 'max:2048'],
        ], [
            'json_file.required' => 'Pilih file JSON terlebih dahulu.',
            'json_file.max' => 'Ukuran file JSON maksimal 2MB.',
        ]);

        $decoded = $this->decodeUploadedJson($request->file('json_file')->getRealPath());
        $payload = $this->normalizeImportedPayload($decoded, $microsite->slug);

        $microsite->update([
            'payload' => $payload,
        ]);

        $count = count($payload['components']);

        return response()->json([
            'status' => 'imported',
            'slug' => $microsite->slug,
            'payload' => $microsite->payload,
            'updatedAt' => $microsite->updated_at?->toIso8601String(),
            'message' => "Berhasil mengimpor {$count} komponen dan menyimpan perubahan!",
        ]);
    }

    public function upload(Request $request): JsonResponse
    {
        $request->validate([
            'file' => ['required', 'file', 'max:5120', 'mimes:jpg,jpeg,png,webp,gif,svg,pdf,doc,docx'],
        ], [
            'file.max' => 'Ukuran file maksimal 5MB.',
            'file.mimes' => 'Format file harus gambar (JPG, PNG, WebP, GIF, SVG) atau dokumen (PDF, DOC, DOCX).',
        ]);

        $file = $request->file('file');
        $path = $file->store('uploads', 'public');

        return response()->json([
            'url' => '/storage/'.$path,
            'name' => $file->getClientOriginalName(),
        ]);
    }

    private function decodeUploadedJson(string $path): array
    {
        $raw = file_get_contents($path);
        if ($raw === false || trim($raw) === '') {
            throw ValidationException::withMessages([
                'json_file' => 'File JSON kosong atau tidak dapat dibaca.',
            ]);
        }

        // Strip UTF-8 BOM if present
        $raw = preg_replace('/^\xEF\xBB\xBF/', '', $raw);
        $decoded = json_decode($raw, true);

        if (! is_array($decoded)) {
            throw ValidationException::withMessages([
                'json_file' => 'Format file bukan JSON yang valid.',
            ]);
        }

        // Support wrapped { payload: { settings, components } } format as well
        if (isset($decoded['payload']) && is_array($decoded['payload'])) {
            $decoded = $decoded['payload'];
        }

        return $decoded;
    }

    private function normalizeImportedPayload(array $decoded, string $targetSlug): array
    {
        $settings = $decoded['settings'] ?? null;
        $components = $decoded['components'] ?? null;

        if (! is_array($settings) || ! is_array($components) || count($components) < 1) {
            throw ValidationException::withMessages([
                'json_file' => 'Struktur JSON tidak valid: harus memiliki "settings" dan minimal 1 komponen.',
            ]);
        }

        if (count($components) > Microsite::MAX_COMPONENTS) {
            throw ValidationException::withMessages([
                'json_file' => 'Jumlah komponen melebihi batas maksimal '.Microsite::MAX_COMPONENTS.' komponen.',
            ]);
        }

        $normalizedComponents = [];
        $hasProfile = false;

        foreach (array_values($components) as $idx => $comp) {
            if (! is_array($comp)) {
                throw ValidationException::withMessages([
                    'json_file' => 'Format komponen ke-'.($idx + 1).' tidak valid.',
                ]);
            }

            $type = (string) ($comp['type'] ?? '');
            if (! in_array($type, self::ALLOWED_COMPONENT_TYPES, true)) {
                throw ValidationException::withMessages([
                    'json_file' => "Tipe komponen \"{$type}\" tidak dikenali.",
                ]);
            }

            if ($type === 'profile') {
                $hasProfile = true;
            }

            $id = is_string($comp['id'] ?? null) && trim($comp['id']) !== ''
                ? Str::limit(trim($comp['id']), 100, '')
                : 'cmp-'.$type.'-'.($idx + 1);

            $normalizedComponents[] = [
                'id' => $id,
                'type' => $type,
                'enabled' => (bool) ($comp['enabled'] ?? true),
                'order' => $idx,
                'data' => is_array($comp['data'] ?? null) ? $comp['data'] : [],
            ];
        }

        if (! $hasProfile) {
            throw ValidationException::withMessages([
                'json_file' => 'File JSON harus memiliki minimal 1 komponen Profile.',
            ]);
        }

        $defaults = Microsite::defaultPayload($targetSlug)['settings'];
        $mergedSettings = array_merge($defaults, $settings);
        $mergedSettings['slug'] = $targetSlug;
        $mergedSettings['theme'] = array_merge($defaults['theme'], is_array($settings['theme'] ?? null) ? $settings['theme'] : []);
        $mergedSettings['seo'] = array_merge($defaults['seo'], is_array($settings['seo'] ?? null) ? $settings['seo'] : []);

        return [
            'settings' => $mergedSettings,
            'components' => $normalizedComponents,
        ];
    }

    private function authorizeOwner(Request $request, Microsite $microsite): void
    {
        abort_if($microsite->user_id !== $request->user()->id, 403);
    }
}
