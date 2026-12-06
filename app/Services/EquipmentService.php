<?php

namespace App\Services;

use App\DTOs\Products\EquipmentWithDTO;
use App\Interfaces\EquipmentRepositoryInterface;
use App\Interfaces\Services\EquipmentServiceInterface;
use Illuminate\Support\Facades\DB;

class EquipmentService implements EquipmentServiceInterface
{
    public function __construct(private EquipmentRepositoryInterface $equipmentRepository, private PublicMediaService $media) {}

    public function getWithPagination()
    {
        return $this->equipmentRepository->getWithPaginate();
    }

    public function getAll(): array
    {
        return $this->equipmentRepository->getAll();
    }

    public function search(string $text)
    {
        return $this->equipmentRepository->findByName($text);
    }

    public function find(int $id): EquipmentWithDTO
    {
        $dto = $this->equipmentRepository->find($id);
        abort_if(! $dto, 404);

        return $dto;
    }

    public function create(EquipmentWithDTO $dto): EquipmentWithDTO
    {
        $path = $dto->icon ? $this->media->store($dto->icon, 'images/equipments') : null;
        $dto->iconPath = $path;
        try {
            return $this->equipmentRepository->create($dto);
        } catch (\Throwable $e) {
            $this->media->delete($path);
            throw $e;
        }
    }

    public function update(EquipmentWithDTO $dto): bool
    {
        $old = $this->find($dto->id)->iconPath;
        $path = $dto->icon ? $this->media->store($dto->icon, 'images/equipments') : null;
        $dto->iconPath = $path ?? $old;
        try {
            return DB::transaction(function () use ($dto, $old, $path) {
                $result = $this->equipmentRepository->update($dto->id, $dto);
                if ($path) {
                    DB::afterCommit(fn () => $this->media->delete($old));
                }

                return $result;
            });
        } catch (\Throwable $e) {
            $this->media->delete($path);
            throw $e;
        }
    }

    public function destroy(int $id): bool
    {
        $icon = $this->find($id)->iconPath;

        return DB::transaction(function () use ($id, $icon) {
            $result = $this->equipmentRepository->delete($id);
            DB::afterCommit(fn () => $this->media->delete($icon));

            return $result;
        });
    }

    public function syncProducts(int $equipmentId, array $productIds): bool
    {
        return $this->equipmentRepository->syncProducts($equipmentId, $productIds);
    }

    public function setProducts(int $equipmentId, int $productId): bool
    {
        return $this->equipmentRepository->attachProduct($equipmentId, $productId);
    }

    public function getProducts(int $equipmentId): ?array
    {
        return $this->equipmentRepository->products($equipmentId)?->all();
    }

    public function HaveThisProduct(int $equipmentId, int $productId): bool
    {
        return (bool) $this->equipmentRepository->products($equipmentId)?->contains('id', $productId);
    }

    public function findProductsWithName(string $equipmentName): ?array
    {
        return \App\Models\Equipment::where('name', $equipmentName)->first()?->products->all();
    }

    public function emptyEquipments(): array
    {
        return $this->equipmentRepository->equipmentsDontHasProduct()?->all() ?? [];
    }
}
