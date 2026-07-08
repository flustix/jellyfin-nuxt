<script setup lang="ts">
import type { JellyfinItem } from '~/types/JellyfinItem';

defineProps<{
    item: JellyfinItem;
}>();
</script>

<template>
    <LoadingImage :src="GetAssetById(item.Id, 'Logo')" class="aspect-auto h-32 lg:max-w-lg object-contain" v-if="item.ImageTags?.Logo" />
    <p class="line-clamp-2 text-center text-5xl font-bold md:text-left" v-else>{{ item.Name }}</p>
</template>
