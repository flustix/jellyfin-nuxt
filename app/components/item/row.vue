<script setup lang="ts">
import { type JellyfinItem } from '~/types/JellyfinItem';
import { NuxtLink } from '#components';

const { item, navigate = true } = defineProps<{
    item: JellyfinItem;
    navigate?: boolean;
}>();

const link = GetItemLink(item);
</script>

<template>
    <component
        :is="navigate ? NuxtLink : 'div'"
        :to="link"
        class="group hover:bg-overlay0/50 flex h-14 flex-row items-center rounded-xl transition-all hover:duration-75"
        :class="{ 'bg-overlay0/25': item.Id == player.currentItem.value?.Id }"
    >
        <div class="flex size-14 flex-col items-center justify-center">
            <UIcon name="ph:equalizer-bold" v-if="item.Id == player.currentItem.value?.Id" />
            <p v-else>{{ item.IndexNumber }}</p>
        </div>
        <div class="flex-1">
            <p class="text-lg">{{ item.Name }}</p>
        </div>
        <div class="flex flex-row items-center gap-2 p-2.5">
            <p>{{ FormatDuration((item.RunTimeTicks ?? 0) / 10000000) }}</p>
            <UButton
                disabled
                variant="ghost"
                :color="item.UserData?.IsFavorite ? 'error' : 'neutral'"
                :icon="item.UserData?.IsFavorite ? 'ph:heart-fill' : 'ph:heart-bold'"
            />
            <UButton disabled variant="ghost" :color="'neutral'" :icon="'ph:dots-three-vertical-bold'" />
        </div>
    </component>
</template>
