<?php

namespace App\Http\Controllers\Admin\Product;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\Products\ProductStoreRequest;
use App\Http\Requests\Admin\Products\ProductUpdateRequest;
use App\Http\Resources\Admin\Products\ProductsResource;
use App\Models\Product;
use App\Services\CatalogProductService;
use Inertia\Inertia;

class ProductController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/pages/Products/index', ['products' => ProductsResource::collection(Product::with('brand', 'category', 'Equipments', 'product_variations.gallery')->latest()->paginate(20))]);
    }

    public function create()
    {
        return Inertia::render('Admin/pages/Products/create');
    }

    public function store(ProductStoreRequest $request, CatalogProductService $products)
    {
        $products->save($request->validated());

        return response()->json(['message' => 'محصول ثبت شد.', 'status' => 200], 201);
    }

    public function edit(int $id)
    {
        return Inertia::render('Admin/pages/Products/edit', ['Product' => ProductsResource::make(Product::with('brand', 'category', 'Equipments', 'product_variations.gallery')->findOrFail($id))]);
    }

    public function update(ProductUpdateRequest $request, CatalogProductService $products)
    {
        return ProductsResource::make($products->save($request->validated(), (int) $request->id));
    }

    public function destroy(int $id, CatalogProductService $products)
    {
        $products->delete($id);

        return response()->noContent();
    }

    public function active_deActive(int $id)
    {
        $product = Product::findOrFail($id);
        $product->update(['is_active' => ! $product->is_active]);

        return response()->json(['success' => true]);
    }

    public function show()
    {
        return ProductsResource::collection(Product::with('brand', 'category', 'Equipments', 'product_variations.gallery')->latest()->limit(100)->get());
    }

    public function search(string $name)
    {
        abort_if(mb_strlen($name) > 100, 422);

        return ProductsResource::collection(Product::with('brand', 'category', 'Equipments', 'product_variations.gallery')->when($name !== '~', fn ($q) => $q->where('name', 'like', '%'.$name.'%'))->latest()->paginate(20));
    }
}
