<?php

namespace App\Http\Controllers\Admin;

use App\Models\SalesChatTurn;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

final class SalesChatController
{
    public function __invoke(Request $request, ?User $user = null): Response
    {
        $search = trim($request->validate(['q' => 'nullable|string|max:100'])['q'] ?? '');
        $fields = ['id', 'name', 'full_name', 'cellphone'];
        if ($user) {
            $items = SalesChatTurn::where('user_id', $user->id)
                ->latest('id')->simplePaginate(20, ['id', 'question', 'answer', 'created_at']);
        } else {
            $activity = SalesChatTurn::selectRaw('user_id, MAX(id) AS last_id, MAX(created_at) AS last_at, COUNT(*) AS total')
                ->groupBy('user_id');
            $items = User::joinSub($activity, 'activity', 'users.id', '=', 'activity.user_id')
                ->when($search !== '', fn ($query) => $query->where(function ($query) use ($search) {
                    $query->where('name', 'like', "%$search%")
                        ->orWhere('full_name', 'like', "%$search%")
                        ->orWhere('cellphone', 'like', "%$search%");
                }))
                ->orderByDesc('last_id')->simplePaginate(20, [...$fields, 'last_at', 'total']);
        }

        return Inertia::render('Admin/pages/SalesChats', [
            'customer' => $user?->only($fields),
            'items' => $items->appends(['q' => $search]),
            'search' => $search,
        ]);
    }
}
