<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui';
import { type JellyfinItem, JellyfinItemType } from '~/types/JellyfinItem';
import { LoopMode } from '~/types/PlaybackModes';

const { element } = defineProps<{
    element: HTMLMediaElement;
}>();

const time = inject<number>('item-time');
const visible = ref<boolean>(false);
const item = ref<JellyfinItem>();

watch(
    player.currentItem,
    () => {
        if (player.currentItem.value) {
            item.value = player.currentItem.value;
            visible.value = true;
        } else {
            visible.value = false;
        }
    },
    { immediate: true }
);

const menuItems: DropdownMenuItem[] = [
    {
        label: 'Dismiss Queue',
        icon: 'ph:x-bold',
        onSelect: () => player.ClearQueue()
    }
];

const emit = defineEmits<{
    (e: 'seek', time: number): void;
}>();

function TogglePlayback() {
    if (element?.paused) element?.play();
    else element?.pause();
}

defineShortcuts({
    shift_space: () => TogglePlayback(),
    shift_p: () => player.Previous(),
    shift_n: () => player.Next()
});
</script>

<template>
    <Transition name="slidevert">
        <div class="bg-crust fixed bottom-0 left-0 z-50 flex h-18 w-screen flex-row pt-1.5" v-if="item" v-show="visible">
            <div class="flex w-60 flex-row items-center gap-2 px-3">
                <UButton @click="player.Previous()" color="neutral" variant="ghost" icon="ph:skip-back-bold" />
                <UButton @click="TogglePlayback" color="neutral" variant="ghost" :icon="element?.paused ? 'ph:play-bold' : 'ph:pause-bold'" size="xl" />
                <UButton @click="player.Next()" color="neutral" variant="ghost" icon="ph:skip-forward-bold" />
                <p class="text-subtext0 ml-2 text-sm">{{ FormatDuration(time ?? 0) }} / {{ FormatDuration(element?.duration ?? 0) }}</p>
            </div>
            <div class="flex flex-1 flex-row items-center justify-center gap-4">
                <LoadingImage class="aspect-auto h-12 rounded-md" :src="GetAsset(item) || GetAssetById(item.AlbumId)" />
                <div class="flex flex-col">
                    <p class="line-clamp-1 text-lg leading-tight font-bold">
                        {{ item.Name }}
                        <span class="text-subtext0 text-sm" v-if="item.ForcedSortName && item.ForcedSortName.toLowerCase() != item.Name?.toLowerCase()">
                            {{ item.ForcedSortName }}
                        </span>
                    </p>
                    <p class="line-clamp-1 max-w-lg leading-tight">
                        <template v-for="(a, idx) in item.ArtistItems">
                            <span v-if="idx != 0">, </span>
                            <NuxtLink :to="`/artist/${a.Id}`" class="hover:underline">{{ a.Name || 'unknown artist' }}</NuxtLink>
                        </template>
                        <template v-if="item?.Album">
                            •
                            <NuxtLink class="hover:underline" :to="`/album/${item.AlbumId}`" v-if="item.Album">
                                {{ item.Album }}
                            </NuxtLink>
                        </template>
                        <template v-if="item?.ProductionYear"> • {{ item?.ProductionYear }}</template>
                    </p>
                </div>
                <UButton class="ml-2" color="neutral" variant="ghost" disabled :icon="item.UserData?.IsFavorite ? 'ph:heart-fill' : 'ph:heart-bold'" />
                <UDropdownMenu :items="menuItems">
                    <UButton color="neutral" variant="ghost" icon="ph:dots-three-outline-vertical-fill" />
                </UDropdownMenu>
            </div>
            <div class="flex w-60 flex-row items-center justify-end gap-2 px-3">
                <UPopover>
                    <UButton color="neutral" variant="ghost" icon="ph:speaker-high-bold" />
                    <template #content>
                        <div class="flex w-48 flex-col items-center gap-4 p-3">
                            <UIcon name="ph:speaker-high-bold" class="size-8" />
                            <p class="text-subtext0 leading-none">{{ Math.round(player.Volume.value * 100) }}%</p>
                            <USlider :step="0.01" v-model="player.Volume.value" :min="0" :max="1" />
                        </div>
                    </template>
                </UPopover>
                <UButton
                    @click="player.CycleLoops()"
                    color="neutral"
                    variant="ghost"
                    :icon="player.Looping == LoopMode.Single ? 'ph:repeat-once-bold' : 'ph:repeat-bold'"
                    :class="{ 'text-text/75': player.Looping == LoopMode.None }"
                />
                <UButton color="neutral" variant="ghost" disabled icon="ph:shuffle-angular-bold" />
            </div>
            <USlider
                class="absolute top-0"
                size="xs"
                v-model="time"
                :max="element?.duration ?? 1"
                @change="emit('seek', time ?? 0)"
                :ui="{
                    root: 'group',
                    track: 'rounded-none',
                    range: 'rounded-none transition-all duration-500 ease-linear',
                    thumb: 'opacity-0 group-hover:opacity-100'
                }"
            />
        </div>
    </Transition>
</template>
