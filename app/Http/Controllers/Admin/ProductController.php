<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreProductRequest;
use App\Models\Brand;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function index(Request $request): Response
    {
        $products = Product::query()
            ->with(['brand', 'category', 'images', 'inventory'])
            ->latest()
            ->paginate(10);

        return Inertia::render('Admin/Products/Index', [
            'products' => [
                'data' => $products->getCollection()->map(fn (Product $product) => $this->transformProduct($product)),
                'meta' => [
                    'current_page' => $products->currentPage(),
                    'last_page' => $products->lastPage(),
                    'links' => $products->linkCollection(),
                ],
            ],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Products/Form', [
            'product' => null,
            'brands' => Brand::query()->orderBy('name')->get(['id', 'name']),
            'categories' => Category::query()->orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function store(StoreProductRequest $request)
    {
        $validated = $request->validated();
        $productData = collect($validated)->only([
            'name',
            'slug',
            'sku',
            'category_id',
            'brand_id',
            'short_description',
            'description',
            'price',
            'compare_at_price',
            'compatibility',
            'material',
            'protection',
            'warranty',
            'rating',
            'review_count',
            'status',
        ])->all();

        $product = Product::create([
            ...$productData,
            'keywords' => collect(explode(',', $validated['keywords'] ?? ''))->map(fn ($value) => trim($value))->filter()->values()->all(),
            'featured' => $request->boolean('featured'),
            'is_customizable' => $request->boolean('is_customizable'),
        ]);

        $product->inventory()->create([
            'quantity' => $validated['quantity'],
            'low_stock_threshold' => $validated['low_stock_threshold'],
            'is_available' => $validated['quantity'] > 0,
        ]);

        $this->storeImages($request, $product);

        return redirect()->route('admin.products.index')->with('success', 'Product created.');
    }

    public function edit(Product $product): Response
    {
        $product->load(['inventory', 'images']);

        return Inertia::render('Admin/Products/Form', [
            'product' => $this->transformProduct($product),
            'brands' => Brand::query()->orderBy('name')->get(['id', 'name']),
            'categories' => Category::query()->orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function update(StoreProductRequest $request, Product $product)
    {
        $validated = $request->validated();
        $productData = collect($validated)->only([
            'name',
            'slug',
            'sku',
            'category_id',
            'brand_id',
            'short_description',
            'description',
            'price',
            'compare_at_price',
            'compatibility',
            'material',
            'protection',
            'warranty',
            'rating',
            'review_count',
            'status',
        ])->all();

        $product->update([
            ...$productData,
            'keywords' => collect(explode(',', $validated['keywords'] ?? ''))->map(fn ($value) => trim($value))->filter()->values()->all(),
            'featured' => $request->boolean('featured'),
            'is_customizable' => $request->boolean('is_customizable'),
        ]);

        $product->inventory()->updateOrCreate(
            ['product_id' => $product->id],
            [
                'quantity' => $validated['quantity'],
                'low_stock_threshold' => $validated['low_stock_threshold'],
                'is_available' => $validated['quantity'] > 0,
            ]
        );

        if (! empty($validated['remove_image_ids'])) {
            $imagesToRemove = $product->images()->whereIn('id', $validated['remove_image_ids'])->get();
            foreach ($imagesToRemove as $image) {
                if (str_starts_with($image->path, 'storage/')) {
                    Storage::disk('public')->delete(str_replace('storage/', '', $image->path));
                }
                $image->delete();
            }
        }

        $this->storeImages($request, $product);

        return redirect()->route('admin.products.index')->with('success', 'Product updated.');
    }

    public function destroy(Product $product)
    {
        foreach ($product->images as $image) {
            if (str_starts_with($image->path, 'storage/')) {
                Storage::disk('public')->delete(str_replace('storage/', '', $image->path));
            }
        }

        $product->delete();

        return redirect()->route('admin.products.index')->with('success', 'Product deleted.');
    }

    private function storeImages(Request $request, Product $product): void
    {
        if (! $request->hasFile('images')) {
            return;
        }

        $sortOrder = (int) $product->images()->max('sort_order');
        $hasPrimary = $product->images()->where('is_primary', true)->exists();

        foreach ($request->file('images') as $index => $image) {
            $path = Storage::disk('public')->put('products', $image);
            $product->images()->create([
                'path' => 'storage/'.$path,
                'alt_text' => $product->name.' image '.($index + 1),
                'sort_order' => ++$sortOrder,
                'is_primary' => ! $hasPrimary && $index === 0,
            ]);
        }
    }

    private function transformProduct(Product $product): array
    {
        return [
            'id' => $product->id,
            'name' => $product->name,
            'slug' => $product->slug,
            'sku' => $product->sku,
            'brand_id' => $product->brand_id,
            'category_id' => $product->category_id,
            'short_description' => $product->short_description,
            'description' => $product->description,
            'price' => (float) $product->price,
            'compare_at_price' => $product->compare_at_price ? (float) $product->compare_at_price : null,
            'compatibility' => $product->compatibility,
            'material' => $product->material,
            'protection' => $product->protection,
            'warranty' => $product->warranty,
            'rating' => (float) $product->rating,
            'review_count' => $product->review_count,
            'status' => $product->status,
            'featured' => $product->featured,
            'is_customizable' => $product->is_customizable,
            'quantity' => $product->inventory?->quantity ?? 0,
            'low_stock_threshold' => $product->inventory?->low_stock_threshold ?? 5,
            'keywords' => implode(', ', $product->keywords ?? []),
            'images' => $product->images->map(fn ($image) => [
                'id' => $image->id,
                'path' => asset($image->path),
            ]),
            'brand' => $product->brand?->name,
            'category' => $product->category?->name,
        ];
    }
}
