<script setup lang="ts">
defineProps<{
    src: string;
}>();
</script>

<template>
    <LoadingImage class="h-screen w-screen scale-105 mask-b-from-0% object-cover object-top blur-md" :src="src" alt="" />
</template>
