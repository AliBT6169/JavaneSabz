import {resolvePageComponent} from 'laravel-vite-plugin/inertia-helpers';
import {usePage} from '@inertiajs/vue3';
import {createPinia} from 'pinia';
import {useAuthStore} from './Pages/Components/Helper/authStore.js';
import {useIndexStore} from './Pages/Components/Helper/indexData.js';

const pages = import.meta.glob('./Pages/**/*.vue');
const appName = import.meta.env.VITE_APP_NAME || 'جوانه سبز';

export const resolve = name => resolvePageComponent(`./Pages/${name}.vue`, pages);
export function title(pageTitle) {
    const seoTitle = usePage().props?.seo?.title;
    if (seoTitle) {
        const escaped = seoTitle.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
        return `${escaped} - ${appName}`;
    }
    return pageTitle ? `${pageTitle} - ${appName}` : appName;
}

export function createPageStore(page) {
    const pinia = createPinia();
    const user = page.props.auth?.user;
    if (user) useAuthStore(pinia).setUser(user);
    if (page.props.site) useIndexStore(pinia).setSetting(page.props.site);
    return pinia;
}
