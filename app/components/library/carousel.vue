<script setup lang="ts">
import type { QueryParams } from '~/types/QueryParams';

const {
    title,
    query,
    prefix = '/Items'
} = defineProps<{
    title: string;
    query: QueryParams;
    prefix?: string;
}>();

const { data: items } = await api.SearchItems(query, prefix);
</script>

<template>
    <div class="w-full" v-if="items?.Items.length">
        <h1 class="mb-2 text-2xl font-semibold">{{ title }}</h1>
        <UCarousel class="w-full" :items="items.Items" v-slot="{ item }" :ui="{ viewport: 'overflow-visible', item: 'basis-1/9' }">
            <ItemBasic :item />
        </UCarousel>
    </div>
</template>
