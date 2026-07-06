<script setup lang="ts">
import * as z from 'zod';
import type { AuthFormField, FormSubmitEvent } from '@nuxt/ui';
import type { JellyfinItem } from '~/types/JellyfinItem';

definePageMeta({
    layout: 'center'
});

if (api.IsLoggedIn()) {
    useRouter().replace('/home');
}

const fields: AuthFormField[] = [
    {
        name: 'username',
        label: 'Username',
        type: 'text',
        required: true
    },
    {
        name: 'password',
        label: 'Password',
        type: 'password',
        required: true
    }
];

const schema = z.object({
    username: z.string('Username is required'),
    password: z.string('Password is required')
});

type Schema = z.output<typeof schema>;

async function Submit(payload: FormSubmitEvent<Schema>) {
    const { data, error } = await api.PerformPost<{
        User: JellyfinItem;
        SessionInfo: any;
        AccessToken: string;
        ServerId: string;
    }>('/Users/AuthenticateByName', {
        Username: payload.data.username,
        Pw: payload.data.password
    });

    if (error) {
        return;
    }

    api.SetToken(data.AccessToken);
    window.location.href = '/';
}
</script>

<template>
    <UPageCard class="max-w-md">
        <UAuthForm title="MintChip" :schema="schema" icon="ph-lock" :fields="fields" @submit="Submit">
            <template #description>Log in to continue.</template>
        </UAuthForm>
    </UPageCard>
</template>
