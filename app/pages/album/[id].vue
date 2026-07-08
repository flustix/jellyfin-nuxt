<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui';
import BackgroundImage from '~/components/background/image.vue';
import type { JellyfinItem } from '~/types/JellyfinItem';
import { LazyItemModalEdit } from '#components';

const route = useRoute();
const overlay = useOverlay();

const id = route.params.id as string;
const album = await api.FindItem(id);

const { data: items } = await api.SearchItems({
    parentId: id,
    recursive: 'true',
    SortBy: ['ParentIndexNumber', 'IndexNumber', 'SortName']
});

const menuItems: DropdownMenuItem[][] = [
    [
        {
            label: 'Add to Playlist',
            icon: 'ph:list-plus-bold'
        }
    ],
    [
        {
            label: 'Edit Metadata',
            icon: 'ph:pencil-bold',
            onSelect: () => {
                const modal = overlay.create(LazyItemModalEdit);
                modal.open({ id: id });
            }
        },
        {
            label: 'Edit Images',
            icon: 'ph:image-bold'
        },
        {
            label: 'Refresh Metadata',
            icon: 'ph:arrows-clockwise-bold'
        }
    ]
];

function PlaySpecific(item: JellyfinItem) {
    if (!items) return;

    const idx = items.Items.indexOf(item);
    PlayAll();
    player.index.value = idx;
}

function PlayAll() {
    if (!items) return;

    player.SetQueue(items.Items.map((x) => x.Id));
}

function PlayShuffle() {
    if (!items) return;

    player.SetQueue(Shuffle(items.Items.map((x) => x.Id)));
}

defineShortcuts({
    p: () => PlayAll(),
    s: () => PlayShuffle()
});
</script>

<template>
    <div class="w-full" v-if="album && items">
        <BackgroundManager :component="BackgroundImage" :src="GetBackgroundAsset(album, { fillWidth: '1024', fillHeight: '576' })" />
        <PageTitle :title="album.Name ?? 'unknown album'"> </PageTitle>
        <div class="flex w-full flex-col items-center gap-6 md:h-64 md:w-auto md:flex-row">
            <LoadingImage class="size-64 rounded-xl object-cover" :src="GetAsset(album, 'Primary', { fillWidth: '256' })" />
            <div class="flex w-full flex-col items-center md:w-auto md:items-start">
                <ItemDetailsTitle class="mb-2" :item="album" />

                <p class="line-clamp-1 text-center text-xl md:text-left" v-if="album.ArtistItems">
                    <template v-for="(a, idx) in album.AlbumArtists">
                        <span v-if="idx != 0">, </span>
                        <NuxtLink :to="`/artist/${a.Id}`" class="hover:underline">{{ a.Name || 'unknown artist' }}</NuxtLink>
                    </template>
                </p>

                <p class="text-center md:text-left">
                    {{ album.ProductionYear }}
                    •
                    {{ items.Items.length }} Song{{ items.Items.length > 1 ? 's' : '' }}
                    •
                    {{ FormatDuration((album.CumulativeRunTimeTicks ?? 0) / 10000000) }}
                </p>

                <div class="mt-4 flex flex-row justify-center gap-2 md:justify-start">
                    <UButton variant="soft" color="primary" icon="ph:play-bold" label="Play" @click="PlayAll" />
                    <UButton variant="soft" color="secondary" icon="ph:shuffle-angular-bold" label="Shuffle" @click="PlayShuffle" />
                    <UButton
                        disabled
                        variant="ghost"
                        :color="album.UserData?.IsFavorite ? 'error' : 'neutral'"
                        :icon="album.UserData?.IsFavorite ? 'ph:heart-fill' : 'ph:heart-bold'"
                    />
                    <UDropdownMenu :items="menuItems">
                        <UButton variant="ghost" :color="'neutral'" :icon="'ph:dots-three-vertical-bold'" />
                    </UDropdownMenu>
                </div>
            </div>
        </div>
        <LibraryList class="mt-6">
            <ItemRow :item="item" v-for="item in items?.Items" @click.prevent="PlaySpecific(item)" :navigate="false" />
        </LibraryList>
        <!-- <LibraryCarousel class="mt-16 max-w-full" title="More like this" :prefix="`/Items/${album.Id}/Similar`" :query="{ limit: '9' }" /> -->
    </div>
    <ItemNotFound v-else />
</template>
