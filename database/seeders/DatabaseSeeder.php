<?php

namespace Database\Seeders;

use App\Models\Microsite;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::updateOrCreate(
            ['email' => 'admin@megalink.test'],
            [
                'name' => 'Admin EO TOKABE',
                'password' => Hash::make('password123'),
            ]
        );

        Microsite::firstOrCreate(
            ['user_id' => $admin->id],
            [
                'slug' => 'namakamu',
                'payload' => Microsite::defaultPayload('namakamu'),
                'clicks' => [
                    'cmp-link-wa' => 14,
                    'cmp-link-email' => 5,
                    'cmp-doc-cv' => 9,
                    'cmp-contact-1' => 7,
                ],
            ]
        );
    }
}
