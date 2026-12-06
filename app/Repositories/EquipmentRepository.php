<?php

namespace App\Repositories;

use App\DTOs\Products\EquipmentWithDTO;
use App\DTOs\Site\CollectionWithPaginationDTO;
use App\Interfaces\EquipmentRepositoryInterface;
use App\Models\Equipment;
use Illuminate\Database\Eloquent\Collection;

class EquipmentRepository implements EquipmentRepositoryInterface
{
    protected $model;

    public function __construct(Equipment $model)
    {
        $this->model = $model;
    }

    public function getIcon(int $id): ?string
    {
        return $this->model::find($id)?->icon;
    }

    public function create(EquipmentWithDTO $values): ?EquipmentWithDTO
    {
        $equipment = $this->model::create([
            'name' => $values->name,
            'slug' => $values->slug,
            'description' => $values->description,
            'icon' => $values->iconPath,
        ]);

        return new EquipmentWithDTO($equipment->id, $equipment->name, $equipment->slug, null, $equipment->description, $equipment->icon);
    }

    public function update(int $id, EquipmentWithDTO $equipmentDTO): bool
    {
        return $this->model::whereId($id)->update([
            'name' => $equipmentDTO->name,
            'slug' => $equipmentDTO->slug,
            'description' => $equipmentDTO->description,
            'icon' => $equipmentDTO->iconPath,
        ]);
    }

    public function delete(int $id): bool
    {
        return $this->model::whereId($id)->delete();
    }

    /**
     * @return list<EquipmentWithDTO>
     */
    public function getAll(): array
    {
        $data = $this->model::all();
        $dataList = [];
        foreach ($data as $d) {
            $dataList[] = EquipmentWithDTO::makeWithModel($d);
        }

        return $dataList;
    }

    /**
     * this methode returns a paginated equipments with array of equipment dto & pagination dto
     */
    public function getWithPaginate(): ?CollectionWithPaginationDTO
    {
        $data = $this->model::paginate(10);
        if ($data->isEmpty()) {
            return null;
        }

        return EquipmentWithDTO::makeCollectionFromRepository($data);
    }

    public function find(int $id): ?EquipmentWithDTO
    {
        $model = $this->model::find($id);

        return $model ? EquipmentWithDTO::makeWithModel($model) : null;
    }

    public function findByName(string $name): ?CollectionWithPaginationDTO
    {
        $data = $this->model::where('name', 'Like', '%'.$name.'%')->paginate(10);
        if ($data->isEmpty()) {
            return null;
        }

        return EquipmentWithDTO::makeCollectionFromRepository($data);
    }

    public function products(int $id): ?Collection
    {
        return $this->model::find($id)?->products;
    }

    public function attachProduct(int $equipment_id, int $product_id): bool
    {
        $this->model::findOrFail($equipment_id)->products()->syncWithoutDetaching([$product_id]);

        return true;

    }

    public function detachProduct(int $equipment_id, int $product_id): bool
    {
        $this->model::findOrFail($equipment_id)->products()->detach($product_id);

        return true;
    }

    public function equipmentsHasProduct(): ?Collection
    {
        return $this->model::has('products')->get();
    }

    public function equipmentsDontHasProduct(): ?Collection
    {
        return $this->model::doesntHave('products')->get();
    }

    public function attachProducts(int $equipment_id, array $product_ids): bool
    {
        $this->model::findOrFail($equipment_id)->products()->syncWithoutDetaching($product_ids);

        return true;
    }

    public function detachProducts(int $equipment_id, array $product_ids): bool
    {
        $this->model::findOrFail($equipment_id)->products()->detach($product_ids);

        return true;

    }

    public function syncProducts(int $equipment_id, array $product_ids): bool
    {
        $this->model::findOrFail($equipment_id)->products()->sync($product_ids);

        return true;
    }

    public function checkItsHaveProducts(int $equipment_id): bool
    {
        return $this->model::whereId($equipment_id)->has('products')->exists();
    }
}
