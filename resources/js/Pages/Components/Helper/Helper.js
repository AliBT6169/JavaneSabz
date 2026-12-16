import {markRaw, ref} from "vue";
import {useToast} from "vue-toastification";
import {useAuthStore} from "@/Pages/Components/Helper/authStore.js";
import Favorite from "@/Pages/Profile/Pages/Favorite.vue";

const favorite = markRaw(Favorite);

const connectUsModalVisibility = ref(false);
const Modal = ref(false);
const ModalComponent = ref();
const modalSet = (modal) => {
    if (useAuthStore().isAuthenticated) {
        Modal.value = !Modal.value;
        if (modal === 'Favorite')
            ModalComponent.value = favorite;
    } else {
        const toast = useToast();
        toast.warning('برای دسترسی باید به حساب کاربری خود وارد شوید')
    }
}
export {
    connectUsModalVisibility,
    Modal,
    ModalComponent,
    modalSet,
}
