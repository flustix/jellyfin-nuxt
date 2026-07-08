<script setup lang="ts">
import { UDashboardGroup, UDashboardSidebar } from '#components';
import type { NavigationMenuItem } from '@nuxt/ui';

definePageMeta({
    layout: 'empty'
});

const open = ref<boolean>(true);
provide('sidebar-open', open);

const items: NavigationMenuItem[] = [
    {
        label: 'Home',
        icon: 'ph:grid-four-bold'
    }
];
</script>

<template>
    <div class="flex flex-1">
        <USidebar collapsible="icon" v-model:open="open">
            <template #header>
                <SidebarLogo :open />
            </template>
            <template #default>
                <UNavigationMenu :items="items" orientation="vertical" />
                <UNavigationMenu class="mt-auto" :items="[{ label: 'Back', icon: 'ph:arrow-left-bold', to: '/' }]" orientation="vertical" />
            </template>
            <template #footer>
                <div class="ease-out-expo mb-4 w-full transition-all duration-600" :class="{ 'mb-20': player.currentItem.value }">
                    <SidebarUser />
                </div>
            </template>
        </USidebar>
        <div class="grid flex-1 p-8 pb-26 *:relative *:z-0 *:col-1 *:row-1">
            <NuxtPage />
        </div>
    </div>
</template>
