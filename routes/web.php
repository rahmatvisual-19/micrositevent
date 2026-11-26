<?php

use App\Http\Controllers\AdminMicrositeController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\PublicMicrositeController;
use Illuminate\Support\Facades\Route;

// Authentication routes
Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
Route::post('/login', [AuthController::class, 'login'])->name('login.attempt');
Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth')->name('logout');

// Protected Admin Dashboard & Page Builder
Route::middleware('auth')->prefix('admin')->group(function () {
    Route::get('/', [AdminMicrositeController::class, 'dashboard'])->name('admin.index');
    Route::get('/account', [AuthController::class, 'showAccount'])->name('admin.account');
    Route::put('/account/profile', [AuthController::class, 'updateProfile'])->name('admin.account.profile');
    Route::put('/account/password', [AuthController::class, 'updatePasswordForm'])->name('admin.account.password');

    Route::post('/microsites', [AdminMicrositeController::class, 'store'])->name('admin.microsites.store');
    Route::post('/microsites/import', [AdminMicrositeController::class, 'import'])->name('admin.microsites.import');
    Route::get('/microsites/{microsite}/export', [AdminMicrositeController::class, 'export'])->name('admin.microsites.export');
    Route::get('/microsites/{microsite}/edit', [AdminMicrositeController::class, 'edit'])->name('admin.microsites.edit');
    Route::post('/microsites/{microsite}/duplicate', [AdminMicrositeController::class, 'duplicate'])->name('admin.microsites.duplicate');
    Route::delete('/microsites/{microsite}', [AdminMicrositeController::class, 'destroy'])->name('admin.microsites.destroy');

    Route::put('/api/microsites/{microsite}', [AdminMicrositeController::class, 'update'])->name('admin.microsite.update');
    Route::post('/api/microsites/{microsite}/import', [AdminMicrositeController::class, 'importInto'])->name('admin.microsite.import');
    Route::post('/api/upload', [AdminMicrositeController::class, 'upload'])->name('admin.upload');
    Route::post('/api/password', [AuthController::class, 'updatePassword'])->name('admin.password.update');
});

// Public click tracking API
Route::post('/api/microsite/{slug}/click/{componentId}', [PublicMicrositeController::class, 'trackClick'])
    ->name('microsite.click');

// Root URL opens Admin Panel (redirects to Login if guest)
Route::get('/', function () {
    return auth()->check()
        ? redirect()->route('admin.index')
        : redirect()->route('login');
})->name('microsite.home');

// Public Microsite pages
Route::get('/{slug}', [PublicMicrositeController::class, 'show'])
    ->where('slug', '[a-z0-9]+(?:-[a-z0-9]+)*')
    ->name('microsite.show');
