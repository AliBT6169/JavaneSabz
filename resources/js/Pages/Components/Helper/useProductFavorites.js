import {reactive} from "vue";
import {useAuthStore} from "@/Pages/Components/Helper/authStore.js";

export function useProductFavorites() {
    const auth = useAuthStore();
    const favorites = reactive({});
    const changingFavorites = reactive({});

    async function toggleFavorite(product) {
        changingFavorites[product.id] = true;
        try {
            favorites[product.id] = await auth.likeOrUnLike(product.id, favorites[product.id] ?? product.is_liked);
        } finally {
            delete changingFavorites[product.id];
        }
    }

    return {favorites, changingFavorites, toggleFavorite};
}
