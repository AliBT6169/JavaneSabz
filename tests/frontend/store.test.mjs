import {after, before, beforeEach, test} from 'node:test';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {createServer} from 'vite';
import {createPinia, setActivePinia} from 'pinia';
import axios from 'axios';
import {totals} from '../../resources/js/Pages/Components/Helper/pricing.js';
import {errorMessage} from '../../resources/js/Pages/Components/Helper/requestError.js';

let server, useAuthStore;
before(async () => {
    server = await createServer({configFile: false, server: {middlewareMode: true}, optimizeDeps: {noDiscovery: true, entries: [], include: []}, resolve: {alias: {
        '@': fileURLToPath(new URL('../../resources/js', import.meta.url)),
        'vue-toastification': fileURLToPath(new URL('./toast-stub.js', import.meta.url)),
    }}, ssr: {external: ['pinia', 'axios', 'vue']}});
    ({useAuthStore} = await server.ssrLoadModule('/resources/js/Pages/Components/Helper/authStore.js'));
    globalThis.route = (name, id) => `${name}/${id ?? ''}`;
    globalThis.localStorage = {removeItem() {}};
});
after(async () => { await server?.close(); });
beforeEach(() => { setActivePinia(createPinia()); });

function account() {
    const store = useAuthStore();
    store.setUser({id: 1, user_buy_cart: [{id: 7, quantity: 1}], user_orders: [], user_wish_list: []});
    return store;
}

test('cart quantity changes only after server acceptance', async () => {
    const store = account();
    let resolve;
    axios.defaults.adapter = () => new Promise(done => { resolve = done; });
    const pending = store.productIncrement(0, 7);
    assert.equal(store.Products[0].quantity, 1);
    resolve({data: 'increment', status: 200, headers: {}, config: {}});
    assert.equal(await pending, true);
    assert.equal(store.Products[0].quantity, 2);
});
test('failed cart request keeps prior state and releases busy flag', async () => {
    const store = account();
    axios.defaults.adapter = async () => { throw {response: {status: 422, data: {message: 'Unavailable'}}}; };
    assert.equal(await store.productIncrement(0, 7), false);
    assert.equal(store.Products[0].quantity, 1);
    assert.deepEqual(Object.keys(store.cartBusy), []);
});
test('decrement to zero removes only the confirmed item', async () => {
    const store = account();
    store.Products.push({id: 8, quantity: 2});
    axios.defaults.adapter = async () => ({data: 'deleted', status: 200, headers: {}, config: {}});
    await store.productDecrement(0, 7);
    assert.deepEqual(store.Products.map(x => x.id), [8]);
});
test('duplicate in-flight cart operations are coalesced', async () => {
    const store = account();
    let complete, calls = 0;
    axios.defaults.adapter = () => { calls++; return new Promise(done => { complete = done; }); };
    const one = store.productIncrement(0, 7);
    assert.equal(await store.productIncrement(0, 7), false);
    complete({data: 'increment', status: 200, headers: {}, config: {}});
    await one;
    assert.equal(calls, 1);
});
test('checkout failure retains cart and success clears it', async () => {
    const store = account();
    axios.defaults.adapter = async () => { throw new Error('offline'); };
    assert.equal(await store.orderMaker(), false);
    assert.equal(store.Products.length, 1);
    axios.defaults.adapter = async config => {
        assert.ok(config.method === 'post');
        return {data: [{id: 21}, {id: 22}], status: 200, headers: {'x-checkout-order-id': '22'}, config};
    };
    assert.equal(await store.orderMaker(), true);
    assert.equal(store.Products.length, 0);
    assert.equal(store.Orders.length, 2);
    assert.equal(store.checkoutOrderId, '22');
});
test('logout clears account state and legacy persisted data', () => {
    const store = account(), removed = [];
    globalThis.localStorage = {removeItem: key => removed.push(key)};
    store.logout();
    assert.equal(store.user, null);
    assert.equal(store.isAuthenticated, false);
    assert.equal(store.Products.length, 0);
    assert.ok(removed.includes('auth'));
});
test('error message handles validation, connection loss and request ID', () => {
    assert.match(errorMessage(new Error('offline')), /سرور/);
    assert.equal(errorMessage({response: {data: {errors: {quantity: ['Stock low']}}}}), 'Stock low');
    assert.match(errorMessage({response: {status: 503, headers: {'x-request-id': 'abc'}, data: {message: 'Unavailable'}}}), /abc/);
});
test('pricing preview uses integer amounts and product-only VAT', () => {
    assert.deepEqual(totals(100000, 25000, 10000, 9), {VAT: 8100, paying_amount: 123100});
    assert.deepEqual(totals(100000, 25000, 500000, 9), {VAT: 0, paying_amount: 25000});
});
