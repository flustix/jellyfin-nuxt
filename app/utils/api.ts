import type { JellyfinItem } from '~/types/JellyfinItem';
import type { QueryParams } from '~/types/QueryParams';
import type { Result } from '~/types/Result';

type ItemSearch = {
    Items: JellyfinItem[];
};

export default class API {
    static CreateQueryString(query: QueryParams): string {
        let q = '';

        for (const key in query) {
            if (q.length == 0) q += '?';
            else q += '&';

            const val = query[key]!;
            q += encodeURIComponent(key);
            q += '=';

            if (typeof val === 'string') {
                q += encodeURIComponent(val);
            } else {
                q += encodeURIComponent(val.join(','));
            }
        }

        return q;
    }

    static async SearchItems(query: QueryParams, prefix = '/Items'): Promise<Result<ItemSearch, Error>> {
        query['UserId'] = state.CurrentUser.value?.Id || '';
        return this.PerformGet<ItemSearch>(prefix + this.CreateQueryString(query));
    }

    static async FindItem(id: string): Promise<JellyfinItem | undefined> {
        const { data } = await this.PerformGet<JellyfinItem>(`/Users/${state.CurrentUser.value?.Id}/Items/${id}`);
        return data || undefined;
    }

    static async FindItems(ids: string[], query: QueryParams = {}): Promise<JellyfinItem[]> {
        if (!ids.length) return [];

        query['Ids'] = ids;

        const { data } = await this.SearchItems(query);

        return data?.Items ?? [];
    }

    static GetDeviceID(): string {
        if (!import.meta.client) return '';

        const stored = localStorage.getItem('jnx-device');
        if (stored) return stored;

        const newId = GenerateGUID();
        localStorage.setItem('jnx-device', newId);
        return newId;
    }

    static GetToken(): string {
        if (!import.meta.client) return '';
        return localStorage.getItem('jnx-token') || '';
    }

    static SetToken(token: string) {
        if (!import.meta.client) return;
        localStorage.setItem('jnx-token', token);
    }

    static IsLoggedIn(): boolean {
        if (this.GetToken()) return true;
        return false;
    }

    static async PerformGet<T, E = Error>(endpoint: string): Promise<Result<T, E>> {
        return tryPerform<T, E>(endpoint, 'GET');
    }

    static async PerformPost<T, E = Error>(endpoint: string, body: any): Promise<Result<T, E>> {
        return tryPerform<T, E>(endpoint, 'POST', body);
    }

    static async PerformPatch<T, E = Error>(endpoint: string, body: any): Promise<Result<T, E>> {
        return tryPerform<T, E>(endpoint, 'PATCH', body);
    }

    static async PerformPut<T, E = Error>(endpoint: string, body: any = {}): Promise<Result<T, E>> {
        return tryPerform<T, E>(endpoint, 'PUT', body);
    }

    static async PerformDelete<T, E = Error>(endpoint: string, body: any = {}): Promise<Result<T, E>> {
        return tryPerform<T, E>(endpoint, 'DELETE', body);
    }
}

async function tryPerform<T, E = Error>(endpoint: string, method: string, body: any = {}): Promise<Result<T, E>> {
    try {
        const res = await perform<T>(endpoint, method, body);
        return { data: res, error: null };
    } catch (ex: any) {
        return { data: null, error: ex as E };
    }
}

async function perform<T>(endpoint: string, method: string, body: any = {}): Promise<T> {
    let auth = 'MediaBrowser';
    auth += ' Client="JellfinNuxt",';
    auth += ' Device="Firefox",';
    auth += ` DeviceId="${API.GetDeviceID()}",`;
    auth += ' Version="0.0.0",';
    auth += ` Token="${API.GetToken()}"`;

    var opt = {
        baseURL: state.CurrentServerURL,
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json, text/plain, */*',
            Authorization: auth
        },
        body: undefined,
        method: method as any // ts can be really stupid sometimes
    };

    if (method != 'GET' && body) opt.body = body;
    let { data, error } = await useFetch<T>(endpoint, opt);

    if (error.value) throw error.value;
    return <T>data.value;
}
