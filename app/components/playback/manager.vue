<script setup lang="ts">
import { JellyfinItemType } from '~/types/JellyfinItem';

const element = ref<HTMLMediaElement>();
const time = ref<number>(0);
const skipNextTime = ref<boolean>(false);
provide('item-time', time);

player.OnLoop = () => Seek(0, true);

function Seek(t: number, play: boolean = false) {
    if (element.value) {
        element.value.currentTime = t;
        if (play) element.value.play();
    }
}

watch(player.currentItem, () => {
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
});

watch(player.Volume, () => {
    if (element.value) element.value.volume = player.Volume.value;
});
</script>

<template>
    <PlaybackBar :element="element!" :time @seek="(v) => Seek(v)" />
    <audio
        ref="element"
        :src="`${state.CurrentServerURL}/Audio/${player.currentItem.value.Id}/stream?api_key=${api.GetToken()}&static=true`"
        v-if="player.currentItem?.value?.Type == JellyfinItemType.Audio"
        autoplay
        @loadeddata="if (element) element.volume = player.Volume.value;"
        @timeupdate="
            skipNextTime = true;
            time = element?.currentTime ?? 0;
        "
        @ended="player.Next"
    />
</template>
