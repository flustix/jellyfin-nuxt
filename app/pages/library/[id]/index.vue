<script setup lang="ts">
import type { JellyfinItem } from '~/types/JellyfinItem';

defineProps<{
    library: JellyfinItem;
}>();
</script>

<template>
    <LibraryFilteredView
        prefix="/Items"
        :query="{
            ParentId: library.Id
        }"
    />
</template>
