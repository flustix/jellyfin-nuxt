<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui';

const user: DropdownMenuItem[] = [
    {
        label: 'Settings',
        icon: 'ph:gear-six-bold',
        to: '/settings'
    },
    {
        label: 'Quick Connect',
        icon: 'ph:device-mobile-bold'
    },
    {
        label: 'Dashboard',
        icon: 'ph:grid-four-bold',
        to: '/dashboard'
    },
    {
        label: 'Sign Out',
        icon: 'ph:door-open-bold'
    }
];
</script>

<template>
    <UDropdownMenu :items="user" :ui="{ content: 'w-(--reka-dropdown-menu-trigger-width) min-w-48' }">
        <UButton
            v-if="state.CurrentServer.value"
            :avatar="{
                src: GetAssetById(state.CurrentUser.value?.Id ?? '', 'Primary', 'Users'),
                loading: 'lazy'
            }"
            class="w-full p-1.5"
            :label="state.CurrentUser.value?.Name"
            color="neutral"
            variant="ghost"
        />
    </UDropdownMenu>
</template>
