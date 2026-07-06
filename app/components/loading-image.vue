<script setup lang="ts">
const loaded = ref(false);
const img = ref<InstanceType<typeof HTMLImageElement>>();

onMounted(() => {
    if (img.value) {
        const i = img.value;

        if (i.complete) {
            loaded.value = true;
            return;
        }

        i.onload = () => (loaded.value = true);
    }
});
</script>

<template>
    <img ref="img" class="opacity-0 transition-opacity duration-700" loading="lazy" :class="{ 'opacity-100': loaded }" />
</template>
