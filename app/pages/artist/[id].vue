<script setup lang="ts">
import BackgroundImage from '~/components/background/image.vue';
import { JellyfinItemType } from '~/types/JellyfinItem';

const route = useRoute();

const id = route.params.id as string;
const artist = await api.FindItem(id);

const { data: items } = await api.SearchItems({
    AlbumArtistIds: id,
    Recursive: 'true',
    IncludeItemTypes: JellyfinItemType.MusicAlbum
});
</script>

<template>
    <div v-if="artist">
        <BackgroundManager :component="BackgroundImage" :src="GetBackgroundAsset(artist, { fillWidth: '1024', fillHeight: '576' })" />
        <PageTitle :title="artist?.Name ?? 'unknown artist'"> </PageTitle>
        <div class="flex w-full flex-col items-center gap-6 md:h-64 md:w-auto md:flex-row">
            <LoadingImage class="size-64 rounded-xl object-cover" :src="GetAsset(artist, 'Primary', { fillWidth: '256' })" />
            <div class="flex w-full flex-col items-center md:w-auto md:items-start">
                <ItemDetailsTitle class="mb-2" :item="artist" />

                <div class="mt-4 flex flex-row justify-center gap-2 md:justify-start">
                    <UButton disabled variant="soft" color="primary" icon="ph:play-bold" label="Play" />
                    <UButton disabled variant="soft" color="secondary" icon="ph:shuffle-angular-bold" label="Shuffle" />
                    <UDropdownMenu>
                        <UButton disabled variant="ghost" :color="'neutral'" :icon="'ph:dots-three-vertical-bold'" />
                    </UDropdownMenu>
                </div>
            </div>
        </div>
        <div class="flex flex-col">
            <NuxtLink :to="GetItemLink(item)" v-for="item in items?.Items">{{ item.Name }}</NuxtLink>
        </div>
    </div>
    <ItemNotFound v-else />
</template>
