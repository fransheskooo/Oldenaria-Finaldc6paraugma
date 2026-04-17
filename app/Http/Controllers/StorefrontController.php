<?php

namespace App\Http\Controllers;

use App\Models\Brand;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class StorefrontController extends Controller
{
    public function home(): Response
    {
        $featuredProducts = Product::query()
            ->with(['brand', 'category', 'primaryImage', 'inventory'])
            ->where('status', 'active')
            ->where('featured', true)
            ->take(4)
            ->get();

        $heroProduct = Product::query()
            ->with(['brand', 'category', 'primaryImage', 'inventory'])
            ->where('status', 'active')
            ->where('featured', true)
            ->first();

        return Inertia::render('Home', [
            'heroProduct' => $heroProduct ? $this->transformProductCard($heroProduct) : null,
            'featuredProducts' => $featuredProducts->map(fn (Product $product) => $this->transformProductCard($product)),
            'categories' => Category::query()
                ->where('is_featured', true)
                ->get()
                ->map(fn (Category $category) => [
                    'id' => $category->id,
                    'name' => $category->name,
                    'slug' => $category->slug,
                    'description' => $category->description,
                    'accent_from' => $category->accent_from,
                    'accent_to' => $category->accent_to,
                ]),
            'brands' => Brand::query()->get(['id', 'name', 'slug']),
        ]);
    }

    public function products(Request $request): Response
    {
        $query = Product::query()
            ->with(['brand', 'category', 'primaryImage', 'inventory'])
            ->where('status', 'active');

        if ($search = $request->string('search')->toString()) {
            $query->where(function (Builder $builder) use ($search) {
                $builder
                    ->where('products.name', 'like', "%{$search}%")
                    ->orWhere('products.description', 'like', "%{$search}%")
                    ->orWhere('products.compatibility', 'like', "%{$search}%")
                    ->orWhereHas('brand', fn (Builder $brandQuery) => $brandQuery->where('name', 'like', "%{$search}%"));
            });
        }

        if ($brand = $request->string('brand')->toString()) {
            $query->whereHas('brand', fn (Builder $brandQuery) => $brandQuery->where('slug', $brand));
        }

        if ($category = $request->string('category')->toString()) {
            $query->whereHas('category', fn (Builder $categoryQuery) => $categoryQuery->where('slug', $category));
        }

        match ($request->string('sort')->toString()) {
            'price_high' => $query->orderByDesc('price'),
            'latest' => $query->latest(),
            default => $query->orderBy('price'),
        };

        $products = $query->paginate(8)->withQueryString();

        return Inertia::render('Shop/Index', [
            'filters' => [
                'search' => $request->string('search')->toString(),
                'brand' => $request->string('brand')->toString(),
                'category' => $request->string('category')->toString(),
                'sort' => $request->string('sort')->toString() ?: 'price_low',
            ],
            'products' => [
                'data' => $products->getCollection()->map(fn (Product $product) => $this->transformProductCard($product)),
                'meta' => [
                    'current_page' => $products->currentPage(),
                    'last_page' => $products->lastPage(),
                    'links' => $products->linkCollection(),
                ],
            ],
            'brands' => Brand::query()->orderBy('name')->get(['id', 'name', 'slug']),
            'categories' => Category::query()->orderBy('name')->get(['id', 'name', 'slug']),
        ]);
    }

    public function product(Product $product): Response
    {
        $product->load(['brand', 'category', 'images', 'inventory']);
        abort_if($product->status !== 'active', 404);

        $related = Product::query()
            ->with(['brand', 'category', 'primaryImage', 'inventory'])
            ->where('category_id', $product->category_id)
            ->whereKeyNot($product->id)
            ->where('status', 'active')
            ->take(4)
            ->get();

        return Inertia::render('Shop/Show', [
            'product' => $this->transformProductDetail($product),
            'relatedProducts' => $related->map(fn (Product $relatedProduct) => $this->transformProductCard($relatedProduct)),
        ]);
    }

    public function customize(Product $product): Response
    {
        $product->load(['brand', 'category', 'images', 'inventory']);
        abort_if(! $product->is_customizable || $product->status !== 'active', 404);

        return Inertia::render('Shop/Customize', [
            'product' => $this->transformProductDetail($product),
        ]);
    }

    private function transformProductCard(Product $product): array
    {
        $image = $product->primaryImage?->path ?? $product->images->first()?->path ?? null;

        return [
            'id' => $product->id,
            'name' => $product->name,
            'slug' => $product->slug,
            'price' => (float) $product->price,
            'short_description' => $product->short_description,
            'compatibility' => $product->compatibility,
            'brand' => $product->brand?->name,
            'category' => $product->category?->name,
            'tag' => $product->brand?->name ?? $product->category?->name,
            'image' => $image ? asset($image) : null,
            'stock' => $product->inventory?->quantity ?? 0,
            'status' => $product->inventory && $product->inventory->quantity > 0 ? 'In Stock' : 'Out of Stock',
            'is_customizable' => $product->is_customizable,
        ];
    }

    private function transformProductDetail(Product $product): array
    {
        return [
            ...$this->transformProductCard($product),
            'description' => $product->description,
            'short_description' => $product->short_description,
            'material' => $product->material,
            'protection' => $product->protection,
            'warranty' => $product->warranty,
            'rating' => (float) $product->rating,
            'review_count' => $product->review_count,
            'images' => $product->images->map(fn ($image) => [
                'id' => $image->id,
                'image' => asset($image->path),
                'alt' => $image->alt_text,
            ]),
        ];
    }
}
