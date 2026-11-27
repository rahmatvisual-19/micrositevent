<?php

namespace Tests\Feature;

use App\Models\Microsite;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class MicrositeTest extends TestCase
{
    use RefreshDatabase;

    public function test_public_microsite_is_accessible_without_login(): void
    {
        $this->seed();

        $this->get('/')->assertRedirect('/login');

        $this->get('/namakamu')
            ->assertOk()
            ->assertSee('og:title')
            ->assertSee('id="microsite-root"', false)
            ->assertSee('namakamu');
    }

    public function test_admin_panel_requires_authentication(): void
    {
        $this->get('/admin')->assertRedirect('/login');
    }

    public function test_admin_can_manage_multiple_microsites_and_edit_json(): void
    {
        $this->seed();
        $user = User::where('email', 'admin@megalink.test')->firstOrFail();
        $first = Microsite::firstOrFail();

        $this->post('/login', [
            'email' => 'admin@megalink.test',
            'password' => 'password123',
        ])->assertRedirect('/admin');

        // Dashboard shows existing microsite
        $this->actingAs($user)->get('/admin')->assertOk()->assertSee('/namakamu');

        // Create second microsite
        $this->actingAs($user)
            ->post('/admin/microsites', [
                'name' => 'Toko Kopi',
                'slug' => 'toko-kopi',
            ])
            ->assertRedirect();

        $second = Microsite::where('slug', 'toko-kopi')->firstOrFail();
        $this->get('/toko-kopi')->assertOk()->assertSee('Toko Kopi');

        // Open Page Builder for second microsite & update payload
        $this->actingAs($user)
            ->get("/admin/microsites/{$second->id}/edit")
            ->assertOk()
            ->assertSee('window.__ADMIN_DATA__');

        $payload = Microsite::defaultPayload('brandbaru');
        $this->actingAs($user)
            ->putJson("/admin/api/microsites/{$second->id}", ['payload' => $payload])
            ->assertOk()
            ->assertJson(['status' => 'saved', 'slug' => 'brandbaru']);

        $this->get('/brandbaru')->assertOk();

        // Duplicate & delete
        $this->actingAs($user)->post("/admin/microsites/{$first->id}/duplicate")->assertRedirect('/admin');
        $this->assertEquals(3, Microsite::count());

        $this->actingAs($user)->delete("/admin/microsites/{$second->id}")->assertRedirect('/admin');
        $this->assertEquals(2, Microsite::count());
    }

    public function test_component_limit_50_and_profile_protection_are_enforced(): void
    {
        $this->seed();
        $user = User::where('email', 'admin@megalink.test')->firstOrFail();
        $site = Microsite::firstOrFail();

        $payload = Microsite::defaultPayload('namakamu');
        $payloadNoProfile = $payload;
        $payloadNoProfile['components'] = array_values(
            array_filter($payload['components'], fn ($c) => $c['type'] !== 'profile')
        );

        $this->actingAs($user)
            ->putJson("/admin/api/microsites/{$site->id}", ['payload' => $payloadNoProfile])
            ->assertStatus(422);

        $tooMany = $payload;
        for ($i = count($tooMany['components']); $i <= 50; $i++) {
            $tooMany['components'][] = [
                'id' => "cmp-extra-$i",
                'type' => 'divider',
                'enabled' => true,
                'order' => $i,
                'data' => ['style' => 'line'],
            ];
        }

        $this->actingAs($user)
            ->putJson("/admin/api/microsites/{$site->id}", ['payload' => $tooMany])
            ->assertStatus(422);
    }

    public function test_click_tracking_and_password_change(): void
    {
        $this->seed();
        $user = User::where('email', 'admin@megalink.test')->firstOrFail();

        $this->postJson('/api/microsite/namakamu/click/cmp-link-wa')
            ->assertOk()
            ->assertJson(['componentId' => 'cmp-link-wa', 'count' => 15]);

        $this->actingAs($user)
            ->postJson('/admin/api/password', [
                'current_password' => 'password123',
                'new_password' => 'newpassword99',
                'new_password_confirmation' => 'newpassword99',
            ])
            ->assertOk();

        $this->assertTrue(Hash::check('newpassword99', $user->fresh()->password));
    }

    public function test_admin_account_panel_can_update_email_and_password(): void
    {
        $this->seed();
        $user = User::where('email', 'admin@megalink.test')->firstOrFail();

        $this->actingAs($user)
            ->get('/admin/account')
            ->assertOk()
            ->assertSee('Ubah Email');

        $this->actingAs($user)
            ->put('/admin/account/profile', [
                'name' => 'Admin Baru',
                'email' => 'owner@megalink.test',
                'profile_current_password' => 'password123',
            ])
            ->assertRedirect('/admin/account');

        $this->assertEquals('owner@megalink.test', $user->fresh()->email);
        $this->assertEquals('Admin Baru', $user->fresh()->name);

        $this->actingAs($user->fresh())
            ->put('/admin/account/password', [
                'current_password' => 'password123',
                'new_password' => 'supersecret99',
                'new_password_confirmation' => 'supersecret99',
            ])
            ->assertRedirect('/admin/account');

        $this->assertTrue(Hash::check('supersecret99', $user->fresh()->password));
    }

    public function test_admin_can_export_and_import_microsite_json_from_dashboard_and_builder(): void
    {
        $this->seed();
        $user = User::where('email', 'admin@megalink.test')->firstOrFail();
        $site = Microsite::firstOrFail();

        // 1. Export JSON from dashboard endpoint
        $exportRes = $this->actingAs($user)
            ->get("/admin/microsites/{$site->id}/export")
            ->assertOk()
            ->assertHeader('content-disposition', 'attachment; filename="eo-tokabe-namakamu.json"');

        $exportedContent = $exportRes->getContent();
        $exportedDecoded = json_decode($exportedContent, true);
        $this->assertIsArray($exportedDecoded);
        $this->assertArrayHasKey('settings', $exportedDecoded);
        $this->assertArrayHasKey('components', $exportedDecoded);

        // 2. Import JSON from Admin Dashboard (same slug -> auto-suffixed unique slug)
        $jsonFile = UploadedFile::fake()->createWithContent('megalink-namakamu.json', $exportedContent);
        $this->actingAs($user)
            ->post('/admin/microsites/import', [
                'json_file' => $jsonFile,
            ])
            ->assertRedirect();

        $imported = Microsite::where('slug', 'namakamu-import')->first();
        $this->assertNotNull($imported);

        // 3. Import JSON directly into an existing microsite via Builder API (preserves existing slug)
        $modified = $exportedDecoded;
        $modified['settings']['slug'] = 'slug-berbeda-dari-file';
        foreach ($modified['components'] as &$comp) {
            if ($comp['type'] === 'profile') {
                $comp['data']['name'] = 'Imported Brand Name';
                break;
            }
        }
        unset($comp);

        $restoreFile = UploadedFile::fake()->createWithContent('restore.json', json_encode($modified));
        $this->actingAs($user)
            ->post("/admin/api/microsites/{$imported->id}/import", [
                'json_file' => $restoreFile,
            ], ['Accept' => 'application/json'])
            ->assertOk()
            ->assertJson([
                'status' => 'imported',
                'slug' => 'namakamu-import',
            ]);

        $freshProfile = collect($imported->fresh()->payload['components'])->firstWhere('type', 'profile');
        $this->assertEquals('Imported Brand Name', $freshProfile['data']['name']);

        // 4. Reject invalid JSON
        $badFile = UploadedFile::fake()->createWithContent('broken.json', '{not-valid-json');
        $this->actingAs($user)
            ->post("/admin/api/microsites/{$imported->id}/import", [
                'json_file' => $badFile,
            ], ['Accept' => 'application/json'])
            ->assertStatus(422);
    }

    public function test_admin_can_create_microsite_using_style_model_template(): void
    {
        $this->seed();
        $user = User::where('email', 'admin@megalink.test')->firstOrFail();

        $this->actingAs($user)
            ->post('/admin/microsites', [
                'name' => 'Cyber Arena',
                'slug' => 'cyber-arena',
                'template' => 'cyber_neon',
            ])
            ->assertRedirect();

        $site = Microsite::where('slug', 'cyber-arena')->firstOrFail();
        $this->assertEquals('cyberpunk', $site->payload['settings']['theme']['buttonStyle']);
        $this->assertEquals('cyber', $site->payload['settings']['theme']['buttonShape']);
        $this->assertEquals('Space Grotesk', $site->payload['settings']['theme']['font']);

        $profile = collect($site->payload['components'])->firstWhere('type', 'profile');
        $this->assertEquals('Cyber Arena', $profile['data']['name']);
        $this->assertEquals('cyberpunk', $profile['data']['cardStyle']);

        $this->get('/cyber-arena')->assertOk()->assertSee('Cyber Arena');
    }

    public function test_seo_open_graph_and_favicon_persist_and_render_with_absolute_urls(): void
    {
        $this->seed();
        $user = User::where('email', 'admin@megalink.test')->firstOrFail();
        $site = Microsite::firstOrFail();

        $payload = $site->payload;
        $payload['settings']['seo'] = [
            'title' => 'IAEI (Ikatan Ahli Ekonomi Islam Indonesia)',
            'description' => 'Islamic Economics and Finance as Catalysts for Inclusive Growth.',
            'ogImage' => '/storage/uploads/event-og.jpg',
            'favicon' => '/storage/uploads/event-icon.png',
        ];

        $this->actingAs($user)
            ->putJson("/admin/api/microsites/{$site->id}", ['payload' => $payload])
            ->assertOk();

        $fresh = $site->fresh();
        $this->assertEquals('IAEI (Ikatan Ahli Ekonomi Islam Indonesia)', $fresh->payload['settings']['seo']['title']);
        $this->assertEquals('/storage/uploads/event-icon.png', $fresh->payload['settings']['seo']['favicon']);

        $this->get('/namakamu')
            ->assertOk()
            ->assertSee('<title>IAEI (Ikatan Ahli Ekonomi Islam Indonesia)</title>', false)
            ->assertSee('property="og:title" content="IAEI (Ikatan Ahli Ekonomi Islam Indonesia)"', false)
            ->assertSee('property="og:description" content="Islamic Economics and Finance as Catalysts for Inclusive Growth."', false)
            ->assertSee('property="og:image" content="'.url('/storage/uploads/event-og.jpg').'"', false)
            ->assertSee('<link rel="icon" type="image/png" href="'.url('/storage/uploads/event-icon.png'), false);
    }
}
