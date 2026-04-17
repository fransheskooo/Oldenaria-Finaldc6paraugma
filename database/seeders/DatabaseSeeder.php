<?php

namespace Database\Seeders;

use App\Models\Brand;
use App\Models\Category;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\ProductImage;
use App\Models\ShippingAddress;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::updateOrCreate(
            ['email' => 'admin@casecraft.test'],
            [
                'name' => 'CaseCraft Admin',
                'phone' => '0917-100-0001',
                'role' => 'admin',
                'password' => Hash::make('password'),
            ]
        );

        $customer = User::updateOrCreate(
            ['email' => 'customer@casecraft.test'],
            [
                'name' => 'Francis O.',
                'phone' => '0917-200-0002',
                'role' => 'customer',
                'password' => Hash::make('password'),
            ]
        );

        $brands = collect([
            ['name' => 'iPhone', 'slug' => 'iphone', 'description' => 'Designed for Apple devices.'],
            ['name' => 'Samsung', 'slug' => 'samsung', 'description' => 'Built for Galaxy protection.'],
            ['name' => 'Xiaomi', 'slug' => 'xiaomi', 'description' => 'Cases for Xiaomi devices.'],
            ['name' => 'Custom', 'slug' => 'custom', 'description' => 'Fully customizable phone cases.'],
        ])->map(fn (array $brand) => Brand::updateOrCreate(['slug' => $brand['slug']], $brand))->keyBy('slug');

        $categories = collect([
            [
                'name' => 'Clear Cases',
                'slug' => 'clear-cases',
                'description' => 'Minimal transparency with premium finish.',
                'accent_from' => '#1D4ED8',
                'accent_to' => '#1E3A8A',
                'is_featured' => true,
            ],
            [
                'name' => 'Rugged Cases',
                'slug' => 'rugged-cases',
                'description' => 'Maximum defense with impact corners.',
                'accent_from' => '#334155',
                'accent_to' => '#0F172A',
                'is_featured' => true,
            ],
            [
                'name' => 'Designer Cases',
                'slug' => 'designer-cases',
                'description' => 'Bold patterns and premium textures.',
                'accent_from' => '#6D28D9',
                'accent_to' => '#9333EA',
                'is_featured' => true,
            ],
            [
                'name' => 'Custom Cases',
                'slug' => 'custom-cases',
                'description' => 'Made for your own photo, art, or initials.',
                'accent_from' => '#0F766E',
                'accent_to' => '#0891B2',
                'is_featured' => true,
            ],
        ])->map(fn (array $category) => Category::updateOrCreate(['slug' => $category['slug']], $category))->keyBy('slug');

        $products = [
            [
                'name' => 'Frost Air Case',
                'slug' => 'frost-air-case',
                'sku' => 'CC-FA-001',
                'brand' => 'iphone',
                'category' => 'designer-cases',
                'price' => 899,
                'compatibility' => 'iPhone 15 Pro',
                'featured' => true,
                'is_customizable' => true,
                'short_description' => 'Slim matte phone case with reinforced corners.',
                'description' => 'Slim matte phone case with reinforced shockproof corners, anti-yellowing frame, precise camera cutout, and raised bezel protection for screen and lens edges.',
                'material' => 'TPU + Polycarbonate',
                'protection' => 'Drop-tested 6ft',
                'warranty' => '6 months',
                'rating' => 4.9,
                'review_count' => 89,
                'quantity' => 18,
                'low_stock_threshold' => 5,
                'images' => ['images/products/frost-air-1.svg', 'images/products/frost-air-2.svg', 'images/products/glow-edge-1.svg', 'images/products/titan-grip-1.svg'],
            ],
            [
                'name' => 'Crystal Shield',
                'slug' => 'crystal-shield',
                'sku' => 'CC-CS-002',
                'brand' => 'samsung',
                'category' => 'clear-cases',
                'price' => 699,
                'compatibility' => 'Samsung S24',
                'featured' => true,
                'is_customizable' => false,
                'short_description' => 'Clear protective shell with anti-yellow finish.',
                'description' => 'Crystal clear shell with rigid backplate, lifted edges, and a smooth anti-slip finish for everyday impact protection.',
                'material' => 'Clear TPU',
                'protection' => 'Scratch resistant',
                'warranty' => '6 months',
                'rating' => 4.7,
                'review_count' => 42,
                'quantity' => 14,
                'low_stock_threshold' => 4,
                'images' => ['images/products/crystal-shield-1.svg', 'images/products/crystal-shield-2.svg'],
            ],
            [
                'name' => 'Titan Grip',
                'slug' => 'titan-grip',
                'sku' => 'CC-TG-003',
                'brand' => 'samsung',
                'category' => 'rugged-cases',
                'price' => 1099,
                'compatibility' => 'Samsung S24 Ultra',
                'featured' => true,
                'is_customizable' => false,
                'short_description' => 'Rugged grip case with textured edges.',
                'description' => 'A dark rugged case with impact corners, matte frame, and extra grip texture for secure handling.',
                'material' => 'Hybrid TPU',
                'protection' => 'Military grade',
                'warranty' => '12 months',
                'rating' => 4.8,
                'review_count' => 63,
                'quantity' => 7,
                'low_stock_threshold' => 5,
                'images' => ['images/products/titan-grip-1.svg'],
            ],
            [
                'name' => 'Aura Pattern',
                'slug' => 'aura-pattern',
                'sku' => 'CC-AP-004',
                'brand' => 'xiaomi',
                'category' => 'designer-cases',
                'price' => 949,
                'compatibility' => 'Xiaomi 14',
                'featured' => true,
                'is_customizable' => false,
                'short_description' => 'Gradient designer case with layered light effects.',
                'description' => 'Designer shell with vivid gradient tones and a layered gloss finish inspired by modern digital art.',
                'material' => 'Gloss Polycarbonate',
                'protection' => 'Raised lip protection',
                'warranty' => '6 months',
                'rating' => 4.8,
                'review_count' => 54,
                'quantity' => 11,
                'low_stock_threshold' => 4,
                'images' => ['images/products/glow-edge-1.svg'],
            ],
            [
                'name' => 'Print Your Style',
                'slug' => 'print-your-style',
                'sku' => 'CC-PS-005',
                'brand' => 'custom',
                'category' => 'custom-cases',
                'price' => 1249,
                'compatibility' => 'Any Major Model',
                'featured' => true,
                'is_customizable' => true,
                'short_description' => 'Upload your own photo or art for a custom case.',
                'description' => 'Create a personalized phone case with artwork, initials, or a favorite photo with a full-preview workflow.',
                'material' => 'TPU + Print Laminate',
                'protection' => 'Shockproof frame',
                'warranty' => '6 months',
                'rating' => 4.9,
                'review_count' => 118,
                'quantity' => 24,
                'low_stock_threshold' => 6,
                'images' => ['images/products/crystal-shield-1.svg', 'images/products/frost-air-2.svg'],
            ],
            [
                'name' => 'Carbon Shield',
                'slug' => 'carbon-shield',
                'sku' => 'CC-CB-006',
                'brand' => 'samsung',
                'category' => 'rugged-cases',
                'price' => 799,
                'compatibility' => 'Samsung S24',
                'featured' => false,
                'is_customizable' => false,
                'short_description' => 'Dark carbon-style case with slim protection.',
                'description' => 'Slimline protection with a carbon-inspired texture and reinforced edges for daily carry.',
                'material' => 'Textured TPU',
                'protection' => 'Drop-tested 5ft',
                'warranty' => '6 months',
                'rating' => 4.6,
                'review_count' => 29,
                'quantity' => 8,
                'low_stock_threshold' => 4,
                'images' => ['images/products/titan-grip-1.svg'],
            ],
            [
                'name' => 'DropGuard Max',
                'slug' => 'dropguard-max',
                'sku' => 'CC-DM-007',
                'brand' => 'samsung',
                'category' => 'rugged-cases',
                'price' => 999,
                'compatibility' => 'Samsung S24',
                'featured' => false,
                'is_customizable' => false,
                'short_description' => 'Heavy-duty protection for daily drops.',
                'description' => 'Extra-cushioned frame with tested corner protection and a tactile matte body.',
                'material' => 'TPU + Hard PC',
                'protection' => 'Drop-tested 8ft',
                'warranty' => '12 months',
                'rating' => 4.8,
                'review_count' => 71,
                'quantity' => 3,
                'low_stock_threshold' => 4,
                'images' => ['images/products/titan-grip-1.svg'],
            ],
            [
                'name' => 'Crystal Flex',
                'slug' => 'crystal-flex',
                'sku' => 'CC-CF-008',
                'brand' => 'iphone',
                'category' => 'clear-cases',
                'price' => 589,
                'compatibility' => 'iPhone 15',
                'featured' => false,
                'is_customizable' => false,
                'short_description' => 'Flexible clear case with soft-touch edge.',
                'description' => 'Flexible transparent case with lightweight form, anti-slip feel, and reliable camera bump coverage.',
                'material' => 'Flexible TPU',
                'protection' => 'Scratch resistant',
                'warranty' => '6 months',
                'rating' => 4.5,
                'review_count' => 33,
                'quantity' => 16,
                'low_stock_threshold' => 5,
                'images' => ['images/products/frost-air-2.svg'],
            ],
            [
                'name' => 'Neo Grid',
                'slug' => 'neo-grid',
                'sku' => 'CC-NG-009',
                'brand' => 'xiaomi',
                'category' => 'designer-cases',
                'price' => 929,
                'compatibility' => 'Xiaomi 14',
                'featured' => false,
                'is_customizable' => false,
                'short_description' => 'Vibrant designer shell with grid accents.',
                'description' => 'A layered designer shell with neon grid styling and glossy highlights.',
                'material' => 'Gloss Polycarbonate',
                'protection' => 'Raised lip protection',
                'warranty' => '6 months',
                'rating' => 4.7,
                'review_count' => 41,
                'quantity' => 10,
                'low_stock_threshold' => 4,
                'images' => ['images/products/glow-edge-1.svg'],
            ],
            [
                'name' => 'Mag Ring Case',
                'slug' => 'mag-ring-case',
                'sku' => 'CC-MR-010',
                'brand' => 'iphone',
                'category' => 'clear-cases',
                'price' => 1049,
                'compatibility' => 'iPhone 15 Pro Max',
                'featured' => false,
                'is_customizable' => false,
                'short_description' => 'Mag-safe compatible clear case with ring support.',
                'description' => 'Premium clear shell with Mag-safe support, crisp fit, and improved corner padding for daily use.',
                'material' => 'TPU + Magnetic Ring',
                'protection' => 'Drop-tested 6ft',
                'warranty' => '12 months',
                'rating' => 4.8,
                'review_count' => 57,
                'quantity' => 5,
                'low_stock_threshold' => 5,
                'images' => ['images/products/frost-air-1.svg'],
            ],
            [
                'name' => 'Air Matte Case',
                'slug' => 'air-matte-case',
                'sku' => 'CC-AM-011',
                'brand' => 'iphone',
                'category' => 'clear-cases',
                'price' => 649,
                'compatibility' => 'iPhone 15',
                'featured' => false,
                'is_customizable' => false,
                'short_description' => 'Feather-light matte case with refined finish.',
                'description' => 'Minimal matte shell with soft-touch coating and precise side-button cutouts.',
                'material' => 'Soft-touch TPU',
                'protection' => 'Drop-tested 4ft',
                'warranty' => '6 months',
                'rating' => 4.6,
                'review_count' => 22,
                'quantity' => 9,
                'low_stock_threshold' => 3,
                'images' => ['images/products/frost-air-1.svg'],
            ],
            [
                'name' => 'Photo Print Case',
                'slug' => 'photo-print-case',
                'sku' => 'CC-PP-012',
                'brand' => 'custom',
                'category' => 'custom-cases',
                'price' => 1199,
                'compatibility' => 'Any Major Model',
                'featured' => false,
                'is_customizable' => true,
                'short_description' => 'Personal photo print with polished finish.',
                'description' => 'Custom case built for full-bleed personal artwork and polished edge protection.',
                'material' => 'Print Laminate',
                'protection' => 'Shockproof frame',
                'warranty' => '6 months',
                'rating' => 4.9,
                'review_count' => 67,
                'quantity' => 13,
                'low_stock_threshold' => 4,
                'images' => ['images/products/crystal-shield-2.svg'],
            ],
        ];

        foreach ($products as $productData) {
            $product = Product::updateOrCreate(
                ['slug' => $productData['slug']],
                [
                    'category_id' => $categories[$productData['category']]->id,
                    'brand_id' => $brands[$productData['brand']]->id,
                    'name' => $productData['name'],
                    'sku' => $productData['sku'],
                    'short_description' => $productData['short_description'],
                    'description' => $productData['description'],
                    'price' => $productData['price'],
                    'compare_at_price' => null,
                    'compatibility' => $productData['compatibility'],
                    'material' => $productData['material'],
                    'protection' => $productData['protection'],
                    'warranty' => $productData['warranty'],
                    'rating' => $productData['rating'],
                    'review_count' => $productData['review_count'],
                    'status' => 'active',
                    'featured' => $productData['featured'],
                    'is_customizable' => $productData['is_customizable'],
                    'keywords' => collect(explode(' ', Str::lower($productData['name'])))->values()->all(),
                ]
            );

            $product->inventory()->updateOrCreate(
                ['product_id' => $product->id],
                [
                    'quantity' => $productData['quantity'],
                    'low_stock_threshold' => $productData['low_stock_threshold'],
                    'is_available' => $productData['quantity'] > 0,
                ]
            );

            $product->images()->delete();
            foreach ($productData['images'] as $index => $imagePath) {
                ProductImage::create([
                    'product_id' => $product->id,
                    'path' => $imagePath,
                    'alt_text' => $product->name.' image '.($index + 1),
                    'sort_order' => $index + 1,
                    'is_primary' => $index === 0,
                ]);
            }
        }

        $address = ShippingAddress::updateOrCreate(
            [
                'user_id' => $customer->id,
                'address_line' => 'Blk 21 Lot 8 Horizon Avenue',
            ],
            [
                'full_name' => $customer->name,
                'phone_number' => $customer->phone,
                'city' => 'Quezon City',
                'province' => 'Metro Manila',
                'postal_code' => '1100',
                'delivery_notes' => 'Leave at the concierge if unavailable.',
            ]
        );

        $seedOrderData = [
            [
                'order_number' => 'PCS-20260415-00101',
                'status' => 'pending',
                'payment_method' => 'cash_on_delivery',
                'items' => [
                    ['slug' => 'frost-air-case', 'quantity' => 1],
                    ['slug' => 'crystal-shield', 'quantity' => 2],
                ],
            ],
            [
                'order_number' => 'PCS-20260415-00102',
                'status' => 'paid',
                'payment_method' => 'bank_transfer',
                'items' => [
                    ['slug' => 'titan-grip', 'quantity' => 1],
                ],
            ],
            [
                'order_number' => 'PCS-20260415-00103',
                'status' => 'shipped',
                'payment_method' => 'cash_on_delivery',
                'items' => [
                    ['slug' => 'print-your-style', 'quantity' => 1],
                ],
            ],
            [
                'order_number' => 'PCS-20260415-00104',
                'status' => 'completed',
                'payment_method' => 'bank_transfer',
                'items' => [
                    ['slug' => 'mag-ring-case', 'quantity' => 1],
                ],
            ],
        ];

        foreach ($seedOrderData as $index => $seedOrder) {
            $subtotal = 0;
            $order = Order::updateOrCreate(
                ['order_number' => $seedOrder['order_number']],
                [
                    'user_id' => $customer->id,
                    'shipping_address_id' => $address->id,
                    'payment_method' => $seedOrder['payment_method'],
                    'status' => $seedOrder['status'],
                    'subtotal' => 0,
                    'shipping_amount' => 120,
                    'discount_amount' => 0,
                    'total_amount' => 0,
                    'created_at' => now()->subDays(4 - $index),
                    'updated_at' => now()->subDays(4 - $index),
                ]
            );

            $order->items()->delete();
            foreach ($seedOrder['items'] as $seedItem) {
                $product = Product::query()->where('slug', $seedItem['slug'])->firstOrFail();
                $lineTotal = $product->price * $seedItem['quantity'];
                $subtotal += $lineTotal;

                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $product->id,
                    'product_name' => $product->name,
                    'brand_name' => $product->brand->name,
                    'compatibility' => $product->compatibility,
                    'quantity' => $seedItem['quantity'],
                    'unit_price' => $product->price,
                    'line_total' => $lineTotal,
                ]);
            }

            $discount = $subtotal >= 2000 ? 150 : 0;
            $order->update([
                'subtotal' => $subtotal,
                'discount_amount' => $discount,
                'total_amount' => $subtotal + 120 - $discount,
            ]);
        }

        User::factory(6)->create();
    }
}
