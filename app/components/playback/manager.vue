<script setup lang="ts">
import Hls from 'hls.js';
import { fi } from 'zod/locales';
import { JellyfinItemType, type JellyfinItem } from '~/types/JellyfinItem';
import type { QueryParams } from '~/types/QueryParams';

const element = ref<HTMLMediaElement>(null!);

const skipNextTime = ref<boolean>(false);
const time = ref<number>(0);
provide('item-time', time);

let hls: Hls | undefined = undefined;

player.OnLoop = () => Seek(0, true);

function Seek(t: number, play: boolean = false) {
    if (element.value) {
        element.value.currentTime = t;
        if (play) element.value.play();
    }
}

function IsVideo(item?: JellyfinItem) {
    if (!item) return false;

    const type = item.Type;
    return type == JellyfinItemType.Video || type == JellyfinItemType.Episode || type == JellyfinItemType.MusicVideo || type == JellyfinItemType.Movie;
}

function IsDirect(item?: JellyfinItem): boolean {
    if (!item?.MediaSources) return false;

    const first = item.MediaSources[0];
    if (!first) return false;

    if (first.Container == 'mkv') return false;
    return first.SupportsDirectStream;
}

function GetURL(item: JellyfinItem): string {
    const video = IsVideo(item);

    let url = `${state.CurrentServerURL}/${video ? 'Videos' : 'Audio'}/${item.Id}`;
    let query: QueryParams = {};

    if (item.MediaSources?.length) {
        if (IsDirect(item)) {
            url += '/stream.' + item.Container;
            query.static = 'true';
        } else {
            url += '/main.m3u8';
            query.MediaSourceId = item.Id;
            query.TranscodingProtocol = 'hls';
            query.AudioCodec = 'aac';
            query.SegmentContainer = 'ts';
            query.VideoBitrate = '9999999';
        }
    } else {
        alert('no media sources have been provided by jellyfin');
    }

    query.ApiKey = api.GetToken();
    return url + api.CreateQueryString(query);
}

function AttachHLS() {
    if (!hls) return;

    hls.attachMedia(element.value);
    hls.on(Hls.Events.ERROR, (e, d) => {
        console.error(e, d);
    });
}

function DetachHLS() {
    if (!hls) return;

    hls.detachMedia();
    hls.off(Hls.Events.ERROR);
}

watch(player.currentItem, async () => {
    DetachHLS();
    await nextTick();

    const item = player.currentItem.value;

    navigator.mediaSession.metadata = item
        ? new MediaMetadata({
              title: item.Name,
              artist: (item.Artists ?? [])[0],
              album: item.Album,
              artwork: [96, 128, 192, 256, 384, 512].map((size) => ({
                  src: GetAsset(item, 'Primary', { fillWidth: size.toString(), fillHeight: size.toString() }),
                  sizes: `${size}x${size}`
              }))
          })
        : null;

    if (!item || !element.value) return;

    const url = GetURL(item);

    if (IsVideo(item)) {
        if (IsDirect(item)) {
            console.log('direct');
            element.value.src = url;
        } else {
            console.log('using hls');
            if (!hls) hls = new Hls();
            hls.loadSource(url);
            AttachHLS();
        }
    } else {
        element.value.src = url;
    }
});

watch(player.Volume, () => {
    if (element.value) element.value.volume = player.Volume.value;
});

watch(element, () => {
    DetachHLS();

    if (element.value) {
        if (IsVideo(player.currentItem.value) && !IsDirect(player.currentItem.value)) AttachHLS();
    }
});

onBeforeUnmount(() => {
    if (hls) hls.destroy();
});
</script>

<template>
    <PlaybackBar :element="element!" :time @seek="(v) => Seek(v)" />
    <div class="fixed z-40 h-screen w-screen pb-18" :class="{ 'pointer-events-none': !IsVideo(player.currentItem.value) }">
        <Transition name="fade">
            <component
                :is="IsVideo(player.currentItem.value) ? 'video' : 'audio'"
                class="bg-crust size-full"
                :class="{ hidden: !IsVideo(player.currentItem.value) }"
                ref="element"
                autoplay
                crossorigin
                playsinline
                @loadeddata="if (element) element.volume = player.Volume.value;"
                @timeupdate="
                    skipNextTime = true;
                    time = element?.currentTime ?? 0;
                "
                @ended="player.Next"
            />
        </Transition>
    </div>
</template>
