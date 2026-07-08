import { computedAsync } from '@vueuse/core';
import { JellyfinItemType, type JellyfinItem } from '~/types/JellyfinItem';
import { LoopMode } from '~/types/PlaybackModes';

export default class Player {
    static OnLoop?: () => void;

    static Looping: LoopMode = LoopMode.All;
    static Volume: Ref<number> = ref(0.2);

    static queue: Ref<string[]> = ref([]);
    static index: Ref<number> = ref(-1);

    static queueItems = computedAsync<JellyfinItem[]>(async () =>
        api.FindItems(this.queue.value, {
            Fields: ['MediaSources']
        })
    );

    static currentItem = computed(() => {
        if (this.index.value < 0 || this.index.value > this.queueItems.value!.length - 1) return undefined;
        return this.queueItems.value![this.index.value];
    });

    static async SetQueueFromItem(item: JellyfinItem) {
        if (
            item.Type == JellyfinItemType.Audio ||
            item.Type == JellyfinItemType.Video ||
            item.Type == JellyfinItemType.Episode ||
            item.Type == JellyfinItemType.MusicVideo
        ) {
            this.SetQueue([item.Id]);
            return;
        }

        // try to pull child items
        const { data: results } = await api.SearchItems({
            parentId: item.Id,
            recursive: 'true',
            mediaTypes: ['Video', 'Audio'],
            SortBy: ['ParentIndexNumber', 'IndexNumber', 'SortName']
        });

        this.SetQueue(results?.Items.map((x) => x.Id) ?? []);
    }

    static SetQueue(ids: string[]) {
        if (!ids.length) {
            this.ClearQueue();
            return;
        }

        this.queue.value = ids;
        this.index.value = 0;
    }

    static ClearQueue() {
        this.queue.value = [];
        this.index.value = -1;
    }

    static Previous() {
        if (this.index.value - 1 < 0) {
            this.index.value = this.queue.value.length - 1;
            return;
        }

        this.index.value--;
    }

    static Next() {
        if (this.Looping == LoopMode.Single) {
            if (this.OnLoop) this.OnLoop();
            return;
        }

        if (this.index.value + 1 >= this.queue.value.length) {
            if (this.Looping == LoopMode.All) {
                this.index.value = 0;
                if (this.OnLoop) this.OnLoop();
                return;
            }

            this.ClearQueue();
            return;
        }

        this.index.value++;
    }

    static CycleLoops() {
        switch (this.Looping) {
            case LoopMode.None:
                this.Looping = LoopMode.All;
                break;
            case LoopMode.All:
                this.Looping = LoopMode.Single;
                break;
            case LoopMode.Single:
                this.Looping = LoopMode.None;
                break;
        }
    }
}
