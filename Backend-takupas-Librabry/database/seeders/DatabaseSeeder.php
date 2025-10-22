<?php

namespace Database\Seeders;

// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\User;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
    User::create([
        'name' => 'Admin',
        'email' => 'admin@email.com',
        'password' => bcrypt('123456'),
        'role' => 'admin'
    ]);

    User::create([
        'name' => 'User',
        'email' => 'user@email.com',
        'password' => bcrypt('12e356'),
        'role' => 'user'
    ]);
}
}
