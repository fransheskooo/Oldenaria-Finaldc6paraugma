<?php

namespace Database\Factories;

use App\Models\Brand;
use App\Models\Category;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

class ProductFactory extends Factory
{
    public function definition(): array
    {
        $name = fake()->unique()->words(2, true).' Case';

        return [
            'category_id' => Category::factory(),
            'brand_id' => Brand::factory(),
            'name' => Str::title($name),
            'slug' => Str::slug($name),
            'sku' => strtoupper(Str::random(10)),
            'short_description' => fake()->sentence(),
            'description' => fake()->paragraph(),
            'price' => fake()->randomFloat(2, 499, 1499),
            'compare_at_price' => null,
            'compatibility' => fake()->randomElement(['iPhone 15 Pro', 'Samsung S24', 'Xiaomi 14']),
            'material' => 'TPU + Polycarbonate',
            'protection' => 'Drop-tested 6ft',
            'warranty' => '6 months',
            'rating' => 4.8,
            'review_count' => fake()->numberBetween(10, 150),
            'status' => 'active',
            'featured' => fake()->boolean(),
            'is_customizable' => fake()->boolean(),
            'keywords' => ['shockproof', 'slim', 'premium'],
        ];
    }
}
