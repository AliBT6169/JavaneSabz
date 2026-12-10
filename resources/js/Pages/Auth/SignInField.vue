<script setup>
defineOptions({inheritAttrs: false});
const value = defineModel({type: String, required: true});
defineProps({
    id: {type: String, required: true},
    label: {type: String, required: true},
    error: {type: String, default: ''},
});
</script>

<template>
    <div class="signin-field">
        <label :for="id">{{ label }}</label>
        <div class="signin-field-control" :class="{'has-action': $slots.action}">
            <input v-bind="$attrs" :id="id" v-model="value" :aria-invalid="Boolean(error)"
                   :aria-describedby="error ? id + '-error' : undefined">
            <slot name="action"/>
        </div>
        <p v-if="error" :id="id + '-error'" role="alert">{{ error }}</p>
    </div>
</template>

<style scoped>
.signin-field { display: grid; gap: .4rem; }
.signin-field label { font-size: .9rem; font-weight: 800; }
.signin-field-control { position: relative; min-width: 0; }
.signin-field input {
    width: 100%;
    min-height: 3.2rem;
    padding: .65rem .85rem;
    border: 1px solid var(--signin-line);
    border-radius: .8rem;
    background: var(--signin-input);
    color: var(--signin-ink);
    font-size: 1rem;
}
.signin-field input[dir="ltr"] { direction: ltr; text-align: left; }
.signin-field input::placeholder { color: var(--signin-muted); }
.signin-field input[aria-invalid="true"] { border-color: var(--signin-error); }
.signin-field input:focus { border-color: var(--signin-accent); box-shadow: none; }
.signin-field p { color: var(--signin-error); font-size: .8rem; }
.has-action input[dir="ltr"] { padding-right: 4.65rem; }
.has-action :slotted(button) { position: absolute; inset-block: .2rem; right: .35rem; padding-inline: .65rem; border-radius: .5rem; color: var(--signin-accent); font-size: .82rem; font-weight: 700; }
.has-action :slotted(button:hover) { background: var(--signin-soft); }
</style>
