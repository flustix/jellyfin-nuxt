import type { JellyfinItem } from '~/types/JellyfinItem';
import type { JellyfinServerInfo } from '~/types/misc/JellyfinServerInfo';

export default class State {
    static CurrentServerURL: string = '';
    static CurrentServer: Ref<JellyfinServerInfo | undefined> = ref<JellyfinServerInfo>();
    static CurrentUser: Ref<JellyfinItem | undefined> = ref<JellyfinItem>();
}
