<script setup lang="ts">
import { JellyfinItemType, type JellyfinItem } from '~/types/JellyfinItem';

defineProps<{
    library: JellyfinItem;
}>();
</script>

<template>
    <LibraryFilteredView
        :query="{
            ParentId: library.Id,
            IncludeItemTypes: JellyfinItemType.MusicAlbum,
            Recursive: 'true',
            SortBy: 'PremiereDate',
            SortOrder: 'Descending'
        }"
    />
</template>
