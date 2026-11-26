<?php

namespace App\Http\Controllers;

use App\Models\Microsite;
use Illuminate\Http\JsonResponse;
use Illuminate\View\View;

class PublicMicrositeController extends Controller
{
    public function home(): View
    {
        $microsite = Microsite::orderBy('id')->first();

        if (! $microsite) {
            abort(404, 'Microsite belum tersedia. Jalankan php artisan db:seed terlebih dahulu.');
        }

        return $this->renderMicrosite($microsite);
    }

    public function show(string $slug): View
    {
        $microsite = Microsite::where('slug', $slug)->firstOrFail();

        return $this->renderMicrosite($microsite);
    }

    public function trackClick(string $slug, string $componentId): JsonResponse
    {
        $microsite = Microsite::where('slug', $slug)->firstOrFail();

        $clicks = $microsite->clicks ?? [];
        $clicks[$componentId] = (int) ($clicks[$componentId] ?? 0) + 1;

        $microsite->update(['clicks' => $clicks]);

        return response()->json([
            'componentId' => $componentId,
            'count' => $clicks[$componentId],
        ]);
    }

    private function renderMicrosite(Microsite $microsite): View
    {
        $payload = $microsite->payload;
        $seo = $payload['settings']['seo'] ?? [];
        $theme = $payload['settings']['theme'] ?? [];

        return view('public.microsite', [
            'microsite' => $microsite,
            'payload' => $payload,
            'seo' => $seo,
            'font' => $theme['font'] ?? 'Plus Jakarta Sans',
        ]);
    }
}
