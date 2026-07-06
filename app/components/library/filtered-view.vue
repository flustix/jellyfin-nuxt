<script setup lang="ts">
import type { JellyfinItem } from '~/types/JellyfinItem';
import type { QueryParams } from '~/types/QueryParams';

type YearEntry = {
    year: number;
    items: JellyfinItem[];
};

const { query, prefix = '/Items' } = defineProps<{
    query: QueryParams;
    prefix?: string;
}>();

let items: JellyfinItem[] = [];
let loading = ref<boolean>();

async function Reload() {
    loading.value = true;
    const { data: results } = await api.SearchItems(query, prefix);
    items = results?.Items ?? [];
    loading.value = false;
}

await Reload();

defineExpose({ Reload });

function GroupedByYear(): YearEntry[] {
    let years: YearEntry[] = [];

    items.forEach((i) => {
        const y = i.ProductionYear ?? 0;

        let match = years.find((x) => x.year == y);
        if (!match) years.push((match = { year: y, items: [] }));

        match.items.push(i);
    });

    return years;
}
</script>

<template>
    <Transition name="fade">
        <div v-if="query.SortBy == 'PremiereDate'" v-show="!loading">
            <template v-for="year in GroupedByYear()">
                <p class="my-4 text-xl font-bold">{{ year.year || "Unknown Release Date" }}</p>
                <LibraryGrid v-show="!loading">
                    <ItemBasic :item="item" v-for="item in year.items" />
                </LibraryGrid>
            </template>
        </div>
        <LibraryGrid v-show="!loading" v-else>
            <ItemBasic :item="item" v-for="item in items" />
        </LibraryGrid>
    </Transition>
</template>
