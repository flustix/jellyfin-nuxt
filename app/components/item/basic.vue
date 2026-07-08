<script setup lang="ts">
import { JellyfinItemType, type JellyfinItem } from '~/types/JellyfinItem';

const { item } = defineProps<{
    item: JellyfinItem;
}>();

const link = GetItemLink(item);

const tall = item.Type == JellyfinItemType.Series || item.Type == JellyfinItemType.Movie;
</script>

<template>
    <NuxtLink :to="link" class="bg-mantle group flex basis-1/8 flex-col rounded-xl transition-transform hover:scale-110">
        <div class="relative w-full" :class="{ 'aspect-1/1.5': tall, 'aspect-square': !tall }">
            <LoadingImage class="size-full rounded-xl object-cover" :src="GetAsset(item, 'Primary', { fillWidth: '128', fillHeight: '128' })" />
            <UButton
                @click.prevent="player.SetQueueFromItem(item)"
                icon="ph:play-bold"
                size="xl"
                class="bg-default/50 absolute top-1/2 left-1/2 -translate-1/2 opacity-0 transition-opacity group-hover:opacity-100"
                variant="soft"
                color="neutral"
            />
        </div>

        <div class="items-center p-2 pb-3">
            <p class="line-clamp-1 text-center font-medium break-all">{{ item.Name }}</p>

            <!-- music artist -->
            <p class="text-subtext0 -mt-0.5 line-clamp-1 text-center text-sm break-all" v-if="item.ArtistItems">
                <template v-for="(a, idx) in item.ArtistItems">
                    <span v-if="idx != 0">, </span>
                    <NuxtLink :to="`/artist/${a.Id}`" class="hover:underline">{{ a.Name || 'unknown artist' }}</NuxtLink>
                </template>
            </p>
        </div>
    </NuxtLink>
</template>
