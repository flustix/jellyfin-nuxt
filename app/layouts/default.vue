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
            <template #header>
                <SidebarLogo :open />
            </template>

            <template #default="{ state }">
                <UNavigationMenu color="primary" :key="state" :items="nav" orientation="vertical" :ui="{ link: 'p-1.5 overflow-hidden' }" />
            </template>

            <template #footer>
                <div class="ease-out-expo w-full transition-all duration-600" :class="{ 'mb-14': player.currentItem.value }">
                    <SidebarUser />
                </div>
            </template>
        </USidebar>
        <div class="grid flex-1 p-8 pb-26 *:relative *:z-0 *:col-1 *:row-1">
            <slot></slot>
        </div>
    </div>
</template>
