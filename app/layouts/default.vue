<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui';
import type { JellyfinItem } from '~/types/JellyfinItem';

const open = ref<boolean>(true);
provide('sidebar-open', open);

const nav = ref<NavigationMenuItem[]>([
    {
        label: 'Home',
        icon: 'ph:house-bold',
        to: '/'
    }
]);

const { data: libraries } = await api.PerformGet<{ Items: JellyfinItem[] }>('/UserViews');

if (libraries?.Items.length) {
    nav.value.push({ label: 'Libraries', type: 'label' });

    libraries.Items.forEach((x) =>
        nav.value.push({
            label: x.Name,
            to: `/library/${x.Id}`,
            icon: GetIconForLibrary(x)
        })
    );
}

const user: NavigationMenuItem[] = [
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

const background = useState<{ component: any; props: any } | undefined>('global-background', () => undefined);
const bgComponent = shallowRef<{ component: any; props: any } | undefined>(undefined);

watch(background, (v) => (bgComponent.value = v), { immediate: true });
</script>

<template>
    <div class="flex flex-1">
        <Transition name="fade-half" mode="out-in">
            <div v-if="bgComponent?.component" class="pointer-events-none fixed top-0 left-0 -z-10 h-screen w-screen opacity-25">
                <component :is="bgComponent.component" v-bind="bgComponent.props" />
            </div>
        </Transition>

        <USidebar collapsible="icon" variant="inset" v-model:open="open">
            <template #header="{ open }">
                <div class="flex flex-row items-center gap-3">
                    <UIcon name="simple-icons:jellyfin" class="size-8" />
                    <div class="flex flex-col gap-1 transition-opacity" :class="{ 'opacity-0': !open }">
                        <p class="text-xl leading-none font-bold transition-opacity">{{ state.CurrentServer.value?.ServerName }}</p>
                        <p class="text-subtext0 text-sm leading-none font-medium">{{ state.CurrentServer.value?.Version }}</p>
                    </div>
                </div>
            </template>

            <template #default="{ state }">
                <UNavigationMenu color="primary" :key="state" :items="nav" orientation="vertical" :ui="{ link: 'p-1.5 overflow-hidden' }" />
            </template>

            <template #footer>
                <div class="ease-out-expo w-full transition-all duration-600" :class="{ 'mb-14': player.currentItem.value }">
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
                </div>
            </template>
        </USidebar>
        <div class="grid flex-1 p-8 pb-26 *:relative *:z-0 *:col-1 *:row-1">
            <slot></slot>
        </div>
    </div>
</template>
