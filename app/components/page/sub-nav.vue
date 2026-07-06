<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui';

defineProps<{
    items: NavigationMenuItem[];
}>();
</script>

<template>
    <UNavigationMenu
        class="hidden md:block"
        :items
        :ui="{
            linkLabel: 'text-lg'
        }"
    />
    <USlideover title="Item Types" class="block md:hidden" close-icon="ph:x-bold">
        <UButton class="size-8" icon="ph:list-bold" variant="ghost" color="neutral" />

        <template #body>
            <UNavigationMenu
                :items
                orientation="vertical"
                :ui="{
                    linkLabel: 'text-lg'
                }"
            />
        </template>
    </USlideover>
</template>
