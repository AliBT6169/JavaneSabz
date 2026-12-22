<script setup>
import {Link, Head} from '@inertiajs/vue3'
import Layout from '../Components/Layout.vue'

defineProps(['customer', 'items', 'search'])
const date = value => value ? new Date(value).toLocaleString('fa-IR', {
    dateStyle: 'medium', timeStyle: 'short'
}) : ''
</script>

<template>
    <Head title="چت دستیار فروش"/>
    <Layout>
        <main dir="rtl" class="mx-auto max-w-4xl space-y-5 pb-10 text-sm text-gray-800 dark:text-gray-100">
            <h1 class="text-xl font-bold">گفتگوهای دستیار فروش</h1>
            <template v-if="customer">
                <Link class="text-emerald-600 dark:text-emerald-300" :href="route('admin.sales-chats.index', {q: search})">→ همه گفتگوها</Link>
                <h2 class="font-bold">{{ customer.full_name || customer.name }} · {{ customer.cellphone }}</h2>
                <Link v-if="items.prev_page_url" :href="items.prev_page_url" class="block underline">پیام‌های قدیمی‌تر</Link>
                <article v-for="turn in [...items.data].reverse()" :key="turn.id" class="space-y-3 leading-7">
                    <div class="text-center text-xs opacity-70">{{ date(turn.created_at) }}</div>
                    <div class="ml-auto w-fit max-w-[90%] rounded-2xl rounded-tr-none bg-emerald-700 p-4 text-white">
                        <strong class="text-xs">کاربر</strong>
                        <p dir="auto" class="whitespace-pre-wrap break-words">{{ turn.question }}</p>
                    </div>
                    <div class="mr-auto w-fit max-w-[90%] rounded-2xl rounded-tl-none bg-white p-4 shadow dark:bg-adminColor2">
                        <strong class="text-xs">دستیار فروش</strong>
                        <p dir="auto" class="whitespace-pre-wrap break-words">{{ turn.answer ?? 'پاسخی ثبت نشده است' }}</p>
                    </div>
                </article>
            </template>
            <template v-else>
                <form :action="route('admin.sales-chats.index')" class="flex gap-2">
                    <input name="q" :value="search" maxlength="100" placeholder="نام یا شماره موبایل" aria-label="نام یا شماره موبایل"
                           class="min-w-0 flex-1 rounded-lg border-gray-300 dark:bg-adminColor2"/>
                    <button class="rounded-lg bg-emerald-700 px-4 text-white">جستجو</button>
                </form>
                <div class="divide-y rounded-xl bg-white shadow dark:bg-adminColor2 dark:divide-gray-600">
                    <Link v-for="person in items.data" :key="person.id"
                          :href="route('admin.sales-chats.index', {user: person.id, q: search})"
                          class="flex flex-wrap items-center justify-between gap-3 p-4 hover:bg-emerald-500/10">
                        <div><strong>{{ person.full_name || person.name }}</strong><div>{{ person.cellphone }}</div></div>
                        <div class="text-xs leading-6">{{ person.total }} پرسش<div>{{ date(person.last_at) }}</div></div>
                    </Link>
                </div>
                <Link v-if="items.prev_page_url" :href="items.prev_page_url" class="underline">صفحه قبل</Link>
            </template>
            <p v-if="!items.data.length">گفتگویی پیدا نشد.</p>
            <Link v-if="items.next_page_url" :href="items.next_page_url" class="inline-block px-4 underline">
                {{ customer ? 'پیام‌های جدیدتر' : 'صفحه بعد' }}
            </Link>
        </main>
    </Layout>
</template>
