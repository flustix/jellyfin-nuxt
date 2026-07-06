import { JellyfinCollectionType, JellyfinItemType, type JellyfinItem } from '~/types/JellyfinItem';
import type { QueryParams } from '~/types/QueryParams';

export function GenerateGUID() {
    function s4() {
        return Math.floor((1 + Math.random()) * 0x10000)
            .toString(16)
            .substring(1);
    }

    return s4() + s4() + '-' + s4() + '-' + s4() + '-' + s4() + '-' + s4() + s4() + s4();
}

export function GetItemLink(item: JellyfinItem): string {
    let link = `/library/${item.Id}`;

    switch (item.Type) {
        case JellyfinItemType.MusicArtist:
            link = `/artist/${item.Id}`;
            break;

        case JellyfinItemType.MusicAlbum:
            link = `/album/${item.Id}`;
            break;
    }

    return link;
}

export function GetAssetById(id?: string, type: string = 'Primary', namespace: string = 'Items', query: QueryParams = {}): string {
    if (!id) return '';

    query['format'] = 'Webp';
    return `${state.CurrentServerURL}/${namespace}/${id}/Images/${type}${api.CreateQueryString(query)}`;
}

export function GetAsset(item?: JellyfinItem, type: string = 'Primary', query: QueryParams = {}): string {
    if (type == 'Primary') {
        const hash = (item?.ImageTags ?? {})['Primary'];
        if (!hash) return '';
    }

    return GetAssetById(item?.Id, type, 'Items', query);
}

export function GetBackgroundAsset(item?: JellyfinItem, query: QueryParams = {}) {
    let image = GetAsset(item, 'Primary', query);

    if (item?.BackdropImageTags?.length) {
        const rng = Math.floor(Math.random() * item.BackdropImageTags.length);
        image = GetAsset(item, `Backdrop/${rng}`, query);
    }

    return image;
}

export function GetIconForLibrary(lib: JellyfinItem): string {
    switch (lib.CollectionType) {
        case JellyfinCollectionType.Movies:
            return 'ph:video-bold';
        case JellyfinCollectionType.Music:
            return 'ph:music-notes-bold';
        case JellyfinCollectionType.MusicVideos:
            return 'ph:music-note-fill';
        case JellyfinCollectionType.TVShows:
            return 'ph:television-bold';
        case JellyfinCollectionType.HomeVideos:
            return 'ph:video-bold';
        case JellyfinCollectionType.Playlists:
            return 'ph:playlist-bold';
    }

    return '';
}

export function FormatDuration(duration: number): string {
    const hrs = ~~(duration / 3600);
    const mins = ~~((duration % 3600) / 60);
    const secs = ~~duration % 60;

    let ret = '';

    if (hrs > 0) ret += '' + hrs + ':' + (mins < 10 ? '0' : '');

    ret += '' + mins + ':' + (secs < 10 ? '0' : '');
    ret += '' + secs;

    return ret;
}

export function Shuffle<T>(array: T[]): T[] {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j]!, shuffled[i]!];
    }

    return shuffled;
}
