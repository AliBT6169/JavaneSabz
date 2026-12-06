<script setup>
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm.vue';
import UpdatePasswordForm from './Partials/UpdatePasswordForm.vue';
import DeleteUserForm from './Partials/DeleteUserForm.vue';
defineProps({mustVerifyEmail: Boolean, status: String});
</script>
<template>
    <AuthenticatedLayout>
        <main class="max-w-3xl mx-auto py-10 space-y-8">
            <UpdateProfileInformationForm :must-verify-email="mustVerifyEmail" :status="status"/>
            <UpdatePasswordForm/>
            <DeleteUserForm/>
        </main>
    </AuthenticatedLayout>
</template>
