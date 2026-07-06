<script setup lang="ts">
import type { JellyfinItem } from './types/JellyfinItem';
import type { JellyfinServerInfo } from './types/misc/JellyfinServerInfo';

useHead({
    htmlAttrs: {
        class: 'frappe'
    }
});

const config = useRuntimeConfig();
state.CurrentServerURL = config.public.ServerURL;

const router = useRouter();

if (!api.IsLoggedIn()) {
    await router.replace('/login');
} else {
    const { data } = await api.PerformGet<JellyfinItem>('/Users/Me');
    if (!data) {
        api.SetToken('');
        await router.replace('/login');
    } else {
        state.CurrentUser.value = data;

        const { data: server } = await api.PerformGet<JellyfinServerInfo>('/System/Info');
        if (server) state.CurrentServer.value = server;
    }
}
</script>

<template>
    <NuxtLoadingIndicator color="#bbc3ff" />
    <NuxtRouteAnnouncer />

    <PlaybackManager />

    <UApp>
        <NuxtLayout>
            <NuxtPage />
        </NuxtLayout>
    </UApp>
</template>

<style>
.fade-enter-active,
.fade-leave-active {
    transition: all 300ms;
}

.fade-enter-to,
.fade-leave-from {
    opacity: 1;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}

.layout-enter-active,
.layout-leave-active {
    transition: opacity 0.3s;
}

.layout-enter-from,
.layout-leave-to {
    opacity: 0;
}

.fade-half-enter-active,
.fade-half-leave-active {
    transition: opacity 700ms;
}

.fade-half-enter-from,
.fade-half-leave-to {
    opacity: 0;
}

.slidevert-enter-active,
.slidevert-leave-active {
    transition: all 600ms cubic-bezier(0.16, 1, 0.3, 1);
}

.slidevert-enter-from,
.slidevert-leave-to {
    @apply translate-y-full;
}
</style>
