<script setup>

</script>

<template>
    <div class="overflow-scroll no-scrollbar border h-fit border-current rounded-2xl text-xs sm:text-base">
        <table class="text-nowrap w-full table-auto md:table-fixed">
            <thead class="border-b border-current">
                <tr class="h-14 *:text-center *:!pr-4">
                    <td class="hidden md:table-cell w-[5%]">عکس</td>
                    <td>نام و نام خانوادگی</td>
                    <td>نام کاربری</td>
                    <td class="text-center">عملیات</td>
                    <td class="w-[7%]">مقام</td>
                    <td class="w-[7%]">تعداد خرید</td>
                    <td class="hidden md:table-cell w-[7%]">جنسیت</td>
                    <td>شماره تماس</td>
                    <td class="hidden md:table-cell">ایمیل</td>
                </tr>
            </thead>
            <tbody class="*:*:!pr-4 *:border-b *:border-current *:last:border-none *:even:bg-adminColor1 dark:*:even:bg-adminColor4">
                <slot/>
            </tbody>
        </table>
    </div>
</template>
