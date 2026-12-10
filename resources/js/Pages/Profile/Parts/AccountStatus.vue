<script setup>
defineProps({state: {type: Array, required: true}});
</script>

<template>
    <span class="account-status" :class="'status-' + state[1]">{{ state[0] }}</span>
</template>

<style scoped>
.account-status { display: inline-flex; align-items: center; gap: .35rem; padding: .3rem .55rem; min-height: 1.7rem; border-radius: .45rem; color: var(--store-ink); background: var(--store-soft); font-size: .73rem; font-weight: 800; white-space: normal; line-height: 1.4; }
.account-status::before { content: ''; width: .38rem; height: .38rem; flex: none; border-radius: 50%; background: currentColor; }
.status-success { background: #e6f3e7; color: #155e3a; }
.status-warning { background: #fbedd5; color: #7c480a; }
.status-danger { background: #f9e7e1; color: #8e3c2d; }
.status-info { background: #e4eff7; color: #235a77; }
.status-muted { color: var(--store-muted); }
:global(.dark .status-success) { background: #294631; color: #b6e4b7; }
:global(.dark .status-warning) { background: #4a3825; color: #f6d290; }
:global(.dark .status-danger) { background: #51332e; color: #ffc0af; }
:global(.dark .status-info) { background: #263d4c; color: #b9dff4; }
</style>
