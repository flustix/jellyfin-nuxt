<script setup lang="ts">
import { JellyfinCollectionType } from '~/types/JellyfinItem';
import BackgroundImage from '~/components/background/image.vue';

const router = useRouter();
const route = useRoute();

const id = route.params.id as string;
const library = await api.FindItem(id);

// navigate to subpage if on base path
if (route.path.split('/').length == 3) {
    let next = '/';

    switch (library?.CollectionType) {
        case JellyfinCollectionType.Music:
            next = '/albums';
            break;

        case JellyfinCollectionType.TVShows:
            next = '/shows';
            break;
    }

    router.replace(`/library/${id}${next}`);
}
</script>

<template>
    <div v-if="library">
        <BackgroundManager :component="BackgroundImage" :src="GetBackgroundAsset(library, { fillWidth: '1024', fillHeight: '576' })" />
        <PageTitle :title="library?.Name ?? 'unknown item'">
            <LibraryNavMusic :lib="library" v-if="library.CollectionType == JellyfinCollectionType.Music" />
            <LibraryNavShows :lib="library" v-if="library.CollectionType == JellyfinCollectionType.TVShows" />
        </PageTitle>
        <NuxtPage :library />
    </div>
    <ItemNotFound v-else />
</template>
