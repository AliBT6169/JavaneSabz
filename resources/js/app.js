import '../css/app.css';
import './bootstrap';
import Toast, {POSITION} from "vue-toastification";
import "vue-toastification/dist/index.css";
import axios from 'axios';
import {useAuthStore} from './Pages/Components/Helper/authStore.js';
import {router} from '@inertiajs/vue3';
import {createInertiaApp} from '@inertiajs/vue3';
import {resolvePageComponent} from 'laravel-vite-plugin/inertia-helpers';
import {createApp, h} from 'vue';
import {createPinia} from "pinia";
import {ZiggyVue} from '../../vendor/tightenco/ziggy';
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate';
import AOS from 'aos';
import 'aos/dist/aos.css';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';
const pinia = createPinia();
// Discard legacy persisted account data; only UI preferences are persisted now.
['auth', 'index', 'search'].forEach(key => localStorage.removeItem(key));
if (localStorage.getItem('store-version') !== '2') {
    localStorage.removeItem('admin');
    localStorage.setItem('store-version', '2');
}
const hydrateAccount = async (user) => {
    const store = useAuthStore(pinia);
    if (!user) { store.logout(); return; }
    if (store.user?.id === user.id) return;
    store.$reset();
    store.setUser(user);
    try {
        const {data} = await axios.get(route('account.data'));
        if (store.user?.id === user.id) store.setUser(data.data);
    } catch (error) {
        if ([401, 403, 419].includes(error.response?.status)) store.logout();
    }
};
router.on('navigate', event => hydrateAccount(event.detail.page.props.auth?.user));

pinia.use(piniaPluginPersistedstate);
createInertiaApp({
    title: (title) => `${title} - ${appName}`,
    resolve: (name) =>
        resolvePageComponent(
            `./Pages/${name}.vue`,
            import.meta.glob('./Pages/**/*.vue'),
        ),
    setup({el, App, props, plugin}) {
        const application = createApp({render: () => h(App, props)})
            .use(plugin)
            .use(ZiggyVue)
            .use(pinia)
            .use(Toast, {
                position: POSITION.TOP_CENTER,
                timeout: 3000,
                closeOnClick: true,
                pauseOnFocusLoss: true,
                pauseOnHover: true,
                draggable: false,
                draggablePercent: 0.6,
                showCloseButtonOnHover: false,
                closeButton: "button",
                icon: true,
                rtl: true,
                filterBeforeCreate: (toast, toasts) => {
                    if (toasts.filter(
                        t => t.type === toast.type
                    ).length >= 3) {
                        return false;
                    }
                    return toast;
                }
            })
            .mount(el);
        hydrateAccount(props.initialPage.props.auth?.user);
        return application;
    },
    progress: {
        color: 'greenyellow',
        delay: 250,
    },
});

AOS.init({
    duration: 700,
    easing: "ease-in-out",
    offset: 200,
    delay: 200,
    once: true
});

