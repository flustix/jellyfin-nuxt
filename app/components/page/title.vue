<script setup lang="ts">
const sidebarCollapsed = inject<Ref<boolean>>('sidebar-open');

defineProps<{
    title: string;
}>();

function ToggleSidebar() {
    if (!sidebarCollapsed) return;

    sidebarCollapsed.value = !sidebarCollapsed.value;
}
</script>

<template>
    <div class="mb-4 flex h-8 w-full flex-row items-center justify-between">
        <div class="flex flex-row items-center gap-4">
            <UButton icon="ph:sidebar-simple-bold" color="neutral" variant="ghost" @click="ToggleSidebar()" v-if="sidebarCollapsed != null" />
            <p class="text-3xl font-bold">{{ title }}</p>
        </div>
        <slot></slot>
    </div>
</template>
