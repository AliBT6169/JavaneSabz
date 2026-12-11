import '../css/app.css';
import './bootstrap';
import Toast, {POSITION} from "vue-toastification";
import "vue-toastification/dist/index.css";
import axios from 'axios';
import {useAuthStore} from './Pages/Components/Helper/authStore.js';
import {router} from '@inertiajs/vue3';
import {createInertiaApp} from '@inertiajs/vue3';
import {createApp, createSSRApp, h} from 'vue';
import {ZiggyVue} from '../../vendor/tightenco/ziggy';
import {createPersistedState} from 'pinia-plugin-persistedstate';
import {createPageStore, resolve, title} from './inertia.js';
import {updateStorefrontHead} from './storefrontHead.js';
import {useAdminStore} from './Pages/Admin/Components/Stores/AdminStore.js';
import AOS from 'aos';
import 'aos/dist/aos.css';

// Discard legacy persisted account data; only UI preferences are persisted now.
['auth', 'index', 'search'].forEach(key => localStorage.removeItem(key));
if (localStorage.getItem('store-version') !== '2') {
    localStorage.removeItem('admin');
    localStorage.setItem('store-version', '2');
}
const hydrateAccount = async (pinia, user, initial = false) => {
    const store = useAuthStore(pinia);
    if (!user) { store.logout(); return; }
    if (store.user?.id !== user.id) {
        store.$reset();
        store.setUser(user);
    } else if (!initial) {
        return;
    }
    try {
        const {data} = await axios.get(route('account.data'));
        if (store.user?.id === user.id) store.setUser(data.data);
    } catch (error) {
        if ([401, 403, 419].includes(error.response?.status)) store.logout();
    }
};
createInertiaApp({
    title,
    resolve,
    setup({el, App, props, plugin}) {
        let hydrating = el.hasChildNodes();
        const makeApp = hydrating ? createSSRApp : createApp;
        const pinia = createPageStore(props.initialPage);
        pinia.use(createPersistedState({
            storage: {
                getItem: key => hydrating ? null : localStorage.getItem(key),
                setItem: (key, value) => localStorage.setItem(key, value),
            },
        }));
        const application = makeApp({render: () => h(App, props)})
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
        hydrating = false;
        if (props.initialPage.props.auth?.user?.is_admin) useAdminStore(pinia).$hydrate();
        router.on('navigate', event => hydrateAccount(pinia, event.detail.page.props.auth?.user));
        router.on('navigate', event => updateStorefrontHead(event.detail.page.props.seo));
        hydrateAccount(pinia, props.initialPage.props.auth?.user, true);
        document.documentElement.classList.add('aos-enabled');
        AOS.init({
            duration: 700,
            easing: 'ease-in-out',
            offset: 200,
            delay: 200,
            once: true,
        });
        return application;
    },
    progress: {
        color: 'greenyellow',
        delay: 250,
    },
});

