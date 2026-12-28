<?php

namespace App\Services;

use App\Models\Product;
use Illuminate\Database\UniqueConstraintViolationException;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

final class CatalogProductService
{
    public function __construct(private PublicMediaService $media) {}

    public function save(array $data, ?int $id = null): Product
    {
        $created = [];
        try {
            return DB::transaction(function () use ($data, $id, &$created) {
                $product = $id ? Product::lockForUpdate()->findOrFail($id) : new Product;
                $name = $data['name'];
                $slug = $product->slug;
                if ($product->name !== $name) {
                    if (Product::where('name', $name)->when($id, fn ($query) => $query->whereKeyNot($id))->exists()) {
                        throw ValidationException::withMessages(['name' => 'محصولی با این نام در فهرست محصولات وجود دارد.']);
                    }

                    $slug = $this->availableSlug($name, $id);
                }
                $image = $product->primary_image;
                if (! empty($data['image'])) {
                    $image = $this->media->store($data['image'], 'images/products');
                    $created[] = $image;
                }
                try {
                    $product->fill(['name' => $name, 'slug' => $slug, 'brand_id' => $data['brand'], 'category_id' => $data['category'], 'description' => $data['description'], 'is_active' => $data['is_active'], 'primary_image' => $image])->save();
                } catch (UniqueConstraintViolationException) {
                    throw ValidationException::withMessages(['name' => 'هم‌زمان محصولی با این آدرس ثبت شد. دوباره تلاش کنید.']);
                }
                $product->Equipments()->sync($data['equipments'] ?? []);
                $kept = [];
                foreach ($data['variation'] as $row) {
                    $v = isset($row['id']) && (int) $row['id'] > 0 ? $product->product_variations()->lockForUpdate()->findOrFail($row['id']) : $product->product_variations()->make();
                    if ($v->exists && $v->orderItems()->whereHas('order', fn ($q) => $q->where('inventory_reserved', true)->where('payment_status', 0))->exists()) {
                        throw ValidationException::withMessages(['variation' => 'محصول دارای رزرو پرداخت‌نشده است؛ ابتدا سفارش تعیین تکلیف شود.']);
                    }
                    $price = (int) $row['price'];
                    $off = (int) ($row['off_sale'] ?? 0);
                    $v->fill(['value' => $row['size'], 'weight' => $row['weight'], 'price' => $price, 'sale_price' => $price - intdiv($price * $off, 100), 'off_sale' => $off, 'quantity' => $row['quantity'], 'is_active' => $row['is_active'] ?? true, 'is_special' => $row['is_special'] ?? false])->save();
                    $kept[] = $v->id;
                    if (isset($row['passed_image'])) {
                        $imageIds = array_column($row['passed_image'], 'id');
                        if ($v->gallery()->whereIn('id', $imageIds)->count() !== count(array_unique($imageIds))) {
                            throw ValidationException::withMessages(['variation' => 'تصویر متعلق به این محصول نیست.']);
                        }
                        foreach ($v->gallery()->whereNotIn('id', $imageIds)->get() as $old) {
                            $path = $old->media;
                            $old->delete();
                            DB::afterCommit(fn () => $this->media->delete($path));
                        }
                    }
                    foreach ($row['image'] ?? [] as $file) {
                        if (! $file) {
                            continue;
                        }
                        $path = $this->media->store($file, 'images/products/variations');
                        $created[] = $path;
                        $v->gallery()->create(['media' => $path]);
                    }
                }
                foreach ($product->product_variations()->whereNotIn('id', $kept)->lockForUpdate()->get() as $removed) {
                    if ($removed->orderItems()->whereHas('order', fn ($q) => $q->where('inventory_reserved', true)->where('payment_status', 0))->exists()) {
                        throw ValidationException::withMessages(['variation' => 'تنوع دارای رزرو فعال قابل حذف نیست.']);
                    }
                    $removed->delete();
                }
                // Old primary images are retained: paid order snapshots can reference them.
                \App\Support\AuditLog::info('catalog.product_saved', ['product_id' => $product->id, 'actor_id' => auth()->id()]);

                return $product->refresh();
            });
        } catch (\Throwable $e) {
            foreach ($created as $path) {
                $this->media->delete($path);
            } throw $e;
        }
    }

    private function availableSlug(string $name, ?int $productId): string
    {
        $slug = $name;
        $existing = Product::withTrashed()->when($productId, fn ($query) => $query->whereKeyNot($productId));
        for ($number = 2; (clone $existing)->where('slug', $slug)->exists(); $number++) {
            $suffix = '-'.$number;
            $slug = mb_substr($name, 0, 255 - strlen($suffix)).$suffix;
        }

        return $slug;
    }

    public function delete(int $id): void
    {
        DB::transaction(function () use ($id) {
            $product = Product::lockForUpdate()->findOrFail($id);
            foreach ($product->product_variations()->orderBy('id')->lockForUpdate()->get() as $variation) {
                abort_if($variation->orderItems()->whereHas('order', fn ($q) => $q->where('inventory_reserved', true)->where('payment_status', 0))->exists(), 409, 'محصول دارای رزرو فعال است.');
                $variation->delete();
            }
            $product->delete();
            \App\Support\AuditLog::notice('catalog.product_archived', ['product_id' => $id, 'actor_id' => auth()->id()]);
        });
    }
}
