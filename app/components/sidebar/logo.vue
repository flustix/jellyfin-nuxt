<script setup lang="ts">
defineProps<{
    open?: boolean;
}>();
</script>

<template>
    <div class="flex flex-row items-center gap-3">
        <UIcon name="simple-icons:jellyfin" class="size-8" />
        <div class="flex flex-col gap-1 transition-opacity" :class="{ 'opacity-0': !open }">
            <p class="text-xl leading-none font-bold transition-opacity">{{ state.CurrentServer.value?.ServerName }}</p>
            <p class="text-subtext0 text-sm leading-none font-medium">{{ state.CurrentServer.value?.Version }}</p>
        </div>
    </div>
</template>
