<?php

namespace App\Http\Controllers\Admin\Product;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\Products\ProductStoreRequest;
use App\Http\Requests\Admin\Products\ProductUpdateRequest;
use App\Http\Resources\Admin\Products\ProductListResource;
use App\Http\Resources\Admin\Products\ProductsResource;
use App\Models\Product;
use App\Services\CatalogProductService;
use App\Services\ProductLabelReader;
use App\Services\ProductResearch;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class ProductController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/pages/Products/index', ['products' => $this->listProducts()]);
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

    public function research(Request $request, ProductResearch $research)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255', Rule::unique('products', 'name')->withoutTrashed()],
            'size' => 'required|string|max:50',
            'source_brand' => 'nullable|string|max:120',
            'source_registration' => 'nullable|string|max:48',
            'source_text' => 'nullable|required_with:source_url|string|max:12000',
            'source_url' => 'nullable|url:http,https|max:2048',
        ], ['name.unique' => 'محصولی با این نام در فهرست محصولات وجود دارد.']);

        return response()->json($research->draft(
            $data['name'], $data['size'], $data['source_text'] ?? null, $data['source_url'] ?? null, $data['source_brand'] ?? null,
            $data['source_registration'] ?? null,
        ));
    }

    public function readLabel(Request $request, ProductLabelReader $reader)
    {
        $data = $request->validate([
            'focus' => 'nullable|in:analysis',
            'photos' => $request->input('focus') === 'analysis' ? 'required|array|size:1' : 'required|array|min:1|max:3',
            'photos.*' => 'required|image|mimes:jpg,jpeg,png,webp,gif|max:5120',
            'original_hashes' => 'sometimes|array|max:10',
            'original_hashes.*' => 'required|string|regex:/\A[a-f0-9]{64}\z/',
        ]);

        return response()->json($reader->read($data['photos'], ($data['focus'] ?? null) === 'analysis', $data['original_hashes'] ?? []));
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
        abort_if(mb_strlen($name) > 255, 422);

        return $this->listProducts($name);
    }

    private function listProducts(string $name = '~')
    {
        return ProductListResource::collection(
            Product::with('brand:id,name', 'category:id,name', 'product_variations:id,product_id,value')
                ->when($name !== '~', fn ($query) => $query->where('name', 'like', '%'.$name.'%'))
                ->latest()
                ->orderByDesc('id')
                ->paginate(20)
        );
    }
}
