<script setup>
import axios from "axios";
import {Link} from "@inertiajs/vue3";
import {ref} from "vue";
import {useAuthStore} from "@/Pages/Components/Helper/authStore.js";
import {errorMessage} from "@/Pages/Components/Helper/requestError.js";

const props = defineProps({
    comments: {type: Array, required: true},
    product_id: {type: Number, required: true},
});

const auth = useAuthStore();
const comment = ref("");
const submitting = ref(false);
const sent = ref(false);
const error = ref("");

async function submit() {
    if (submitting.value) return;
    submitting.value = true;
    sent.value = false;
    error.value = "";
    try {
        await axios.post(route("Comment.store"), {product_id: props.product_id, comment: comment.value.trim()});
        comment.value = "";
        sent.value = true;
    } catch (problem) {
        error.value = errorMessage(problem);
    } finally {
        submitting.value = false;
    }
}
</script>

<template>
    <div class="comments">
        <p v-if="!comments.length" class="empty">هنوز نظری برای این محصول ثبت نشده است.</p>
        <ul v-else class="comment-list">
            <li v-for="(item, index) in comments" :key="index">
                <div class="comment-author">
                    <img :src="item.user_image" alt="" width="34" height="34" loading="lazy">
                    <strong>{{ item.user_name || 'کاربر فروشگاه' }}</strong>
                </div>
                <p>{{ item.comment }}</p>
            </li>
        </ul>
        <details v-if="auth.isAuthenticated" class="comment-entry">
            <summary>نوشتن نظر</summary>
            <form @submit.prevent="submit">
                <label for="product-comment">نظر شما دربارهٔ محصول</label>
                <textarea id="product-comment" v-model="comment" rows="3" required minlength="20" maxlength="500"
                          aria-describedby="product-comment-help" placeholder="تجربهٔ خود را بنویسید"></textarea>
                <p id="product-comment-help" class="hint">۲۰ تا ۵۰۰ نویسه</p>
                <button type="submit" :disabled="submitting">{{ submitting ? 'در حال ثبت…' : 'ثبت نظر' }}</button>
                <p v-if="sent" role="status">نظر شما ثبت شد و پس از تأیید نمایش داده می‌شود.</p>
                <p v-if="error" role="alert" class="comment-error">{{ error }}</p>
            </form>
        </details>
        <Link v-else :href="route('login')" class="login-link">ورود برای ثبت نظر و امتیاز</Link>
    </div>
</template>

<style scoped>
.comments { margin-top: .75rem; font-size: .9rem; }
.empty, .hint { color: var(--store-muted); }
.comment-list { display: grid; gap: .55rem; }
.comment-list li { padding: .8rem; border: 1px solid var(--store-line); border-radius: .75rem; }
.comment-list li p { margin-top: .45rem; line-height: 1.8; overflow-wrap: anywhere; white-space: pre-line; }
.comment-author { display: flex; align-items: center; gap: .5rem; }
.comment-author img { object-fit: cover; border-radius: 50%; }
.comment-entry { margin-top: .55rem; }
.comment-entry summary, .login-link { display: list-item; padding-block: .65rem; min-height: 2.75rem; width: fit-content; color: var(--store-accent); font-weight: 800; cursor: pointer; }
.login-link { display: inline-flex; align-items: center; text-decoration: underline; text-underline-offset: .25em; }
.comment-entry form { display: grid; gap: .4rem; max-width: 38rem; }
.comment-entry label { font-weight: 700; }
.comment-entry textarea { width: 100%; padding: .65rem; border: 1px solid var(--store-line); border-radius: .6rem; background: var(--store-card); color: var(--store-ink); }
.comment-entry button { justify-self: start; min-height: 2.75rem; padding: .35rem 1rem; border: 1px solid var(--store-accent); border-radius: .6rem; color: var(--store-accent); font-weight: 800; }
.comment-entry button:disabled { opacity: .7; cursor: wait; }
.comment-error { color: #b64936; }
</style>
