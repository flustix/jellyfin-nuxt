<script setup lang="ts">
import type { JellyfinItem } from '~/types/JellyfinItem';

defineProps<{
    lib: JellyfinItem;
}>();
</script>

<template>
    <PageSubNav
        :items="[
            {
                label: 'Albums',
                to: `/library/${lib.Id}/albums`
            },
            {
                label: 'Album Artists',
                to: `/library/${lib.Id}/albumartists`
            },
            {
                label: 'Artists',
                to: `/library/${lib.Id}/artists`
            },
            {
                label: 'Songs',
                to: `/library/${lib.Id}/songs`
            },
            {
                label: 'Genres',
                to: `/library/${lib.Id}/genres`
            }
        ]"
    />
</template>
