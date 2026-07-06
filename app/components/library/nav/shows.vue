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
                label: 'Shows',
                to: `/library/${lib.Id}/shows`
            },
            {
                label: 'Suggestions',
                to: `/library/${lib.Id}/suggestions`
            },
            {
                label: 'Upcoming',
                to: `/library/${lib.Id}/upcoming`
            },
            {
                label: 'Genres',
                to: `/library/${lib.Id}/genres`
            },
            {
                label: 'Episodes',
                to: `/library/${lib.Id}/episodes`
            }
        ]"
    />
</template>
