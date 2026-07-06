<script setup lang="ts">
const { id } = defineProps<{
    id: string;
}>();

const item = await api.FindItem(id);
const open = ref<boolean>(false);

function Close() {
    open.value = false;
}
</script>

<template>
    <UModal v-model:open="open" title="Edit Item" v-if="item">
        <template #body>
            <p>{{ item.Name }}</p>
        </template>
        <template #footer>
            <div class="flex flex-row gap-2">
                <UButton color="neutral" label="Cancel" @click="Close()" />
                <UButton disabled color="primary" label="Save" />
            </div>
        </template>
    </UModal>
</template>
