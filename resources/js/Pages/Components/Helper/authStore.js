import {defineStore} from 'pinia';
import axios from 'axios';
import {useToast} from 'vue-toastification';
import {useAdminStore} from '@/Pages/Admin/Components/Stores/AdminStore.js';
import {errorMessage} from './requestError.js';

export const useAuthStore = defineStore('auth', {
    state: () => ({user: null, Products: [], Orders: [], Transactions: [], WishList: [], isAuthenticated: false, Time: 0, cartBusy: {}, checkoutOrderId: null, checkoutError: ''}),
    actions: {
        setUser(user) {
            if (!user) { this.logout(); return; }
            this.user = user;
            this.Products = Object.values(user.user_buy_cart || []);
            this.Orders = Object.values(user.user_orders || []);
            this.Transactions = Object.values(user.user_transactions || []);
            this.WishList = Object.values(user.user_wish_list || []);
            this.isAuthenticated = true;
            this.Time = Date.now();
        },
        async productIncrement(index, id) { return this.changeQuantity(id, 1); },
        async productDecrement(index, id) { return this.changeQuantity(id, -1); },
        async changeQuantity(id, delta) {
            if (this.cartBusy[id]) return false;
            this.cartBusy[id] = true;
            try {
                const {data} = await axios.post(route(delta > 0 ? 'BuyCart.CartItemIncrement' : 'BuyCart.CartItemDecrement', id));
                const item = this.Products.find(item => item.id === id);
                if (data === 'deleted') this.Products = this.Products.filter(item => item.id !== id);
                else if (item) item.quantity += delta;
                return true;
            } catch (error) { useToast().error(errorMessage(error)); return false; }
            finally { delete this.cartBusy[id]; }
        },
        async deleteItemFromCart(index, id) {
            if (this.cartBusy[id]) return false;
            this.cartBusy[id] = true;
            try {
                await axios.delete(route('BuyCart.deleteItemFromCart', id));
                this.Products = this.Products.filter(item => item.id !== id);
                return true;
            } catch (error) { useToast().error(errorMessage(error)); return false; }
            finally { delete this.cartBusy[id]; }
        },
        async addToCart(id) {
            if (!this.isAuthenticated) { window.location.assign(route('login')); return false; }
            const key = `add-${id}`;
            if (this.cartBusy[key]) return false;
            this.cartBusy[key] = true;
            try {
                const {data} = await axios.post(route('BuyCart.adToBuyCart', id));
                if (data.method === 'increment') {
                    const item = this.Products.find(item => item.id === data.data);
                    if (item) item.quantity++;
                } else this.Products.push(data.data[0]);
                useToast().success('سبد خرید به‌روز شد.');
                return true;
            } catch (error) { useToast().error(errorMessage(error)); return false; }
            finally { delete this.cartBusy[key]; }
        },
        async likeOrUnLike(product_id, liked) {
            if (!this.isAuthenticated) { window.location.assign(route('login')); return liked; }
            try {
                if (liked) {
                    await axios.delete(route('wishlist.destroy', [product_id, this.user.id]));
                    this.WishList = this.WishList.filter(item => item.product.id !== product_id);
                } else {
                    const {data} = await axios.post(route('wishlist.store', [product_id, this.user.id]));
                    if (!this.WishList.some(item => item.product.id === product_id)) this.WishList.push({product: data});
                }
                return !liked;
            } catch (error) { useToast().error(errorMessage(error)); return liked; }
        },
        async informationUpdate(form) {
            const payload = new FormData();
            for (const [key, value] of Object.entries({...form, city: form.city_id, marketing_sms_consent: form.marketing_sms_consent ? '1' : '0'})) {
                if (value !== null && value !== undefined) payload.append(key, value);
            }
            try {
                const {data} = await axios.post(route('user.update'), payload);
                this.setUser(data.data);
                useToast().success('اطلاعات ذخیره شد.');
                return true;
            } catch (error) { useToast().error(errorMessage(error)); return false; }
        },
        async orderMaker() {
            if (this.cartBusy.checkout) return false;
            this.cartBusy.checkout = true;
            this.checkoutOrderId = null;
            this.checkoutError = '';
            try {
                const {data, headers} = await axios.post(route('BuyCart.completePayment'));
                this.setUser({...this.user, user_orders: data, user_buy_cart: []});
                this.checkoutOrderId = headers['x-checkout-order-id'] ?? null;
                return true;
            } catch (error) { this.checkoutError = errorMessage(error); return false; }
            finally { delete this.cartBusy.checkout; }
        },
        async coupon_checker(coupon_code, order_id = -1) {
            try {
                const {data} = await axios.post(route('CouponChecker'), {id: order_id, coupon_code});
                this.Orders = data;
                return true;
            } catch (error) { useToast().error(errorMessage(error)); return false; }
        },
        toastMessage(method = '', message = '') {
            const toast = useToast();
            if (['error', 'success', 'warning'].includes(method)) toast[method](message);
            else toast(message);
        },
        logout() {
            useAdminStore().$reset();
            this.$reset();
            if (typeof localStorage !== 'undefined') ['auth', 'index', 'search', 'admin'].forEach(key => localStorage.removeItem(key));
        },
    },
});
