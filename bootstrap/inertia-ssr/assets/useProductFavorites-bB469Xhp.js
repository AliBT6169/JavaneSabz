import { reactive } from "vue";
import { a as useAuthStore } from "../ssr.js";
function useProductFavorites() {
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
  return { favorites, changingFavorites, toggleFavorite };
}
export {
  useProductFavorites as u
};
