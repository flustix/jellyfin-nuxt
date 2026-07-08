<script setup lang="ts">
async function ScanLibrary() {
    const { error } = await api.PerformPost('/Library/Refresh', {});
}
</script>

<template>
    <div>
        <PageTitle title="Dashboard" />
        <UButton label="Scan all Libraries" icon="ph:arrows-clockwise-bold" @click="ScanLibrary" />
    </div>
</template>
