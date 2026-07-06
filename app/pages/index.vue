<script setup lang="ts">
import type { JellyfinItem } from '~/types/JellyfinItem';

const { data: libraries } = await api.PerformGet<{ Items: JellyfinItem[] }>('/UserViews');
</script>

<template>
    <div>
        <PageTitle title="Home">
            <PageSubNav :items="[{ label: 'Home', to: '/' }, { label: 'Favorites', to: '/favorites' }]" />
        </PageTitle>
        <h2 class="mb-3 text-2xl font-bold text-ctp-red">Libraries</h2>
        <UCarousel dots :items="libraries.Items" v-if="libraries" v-slot="{ item }" :ui="{ item: 'basis-[calc(1/1.5*100%)] md:basis-1/2 lg:basis-1/3 xl:basis-1/4' }">
            <NuxtLink :to="`/library/${item.Id}`">
                <LoadingImage class="w-full aspect-2/1 rounded-xl object-cover" :src="GetAsset(item, 'Primary')"" />
            </NuxtLink>
        </UCarousel>
    </div>
</template>
