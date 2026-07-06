// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: '2025-07-15',
    devtools: { enabled: true },
    modules: ['@nuxt/ui'],
    css: ['~/assets/css/main.css'],
    ssr: false,
    app: {
        pageTransition: {
            name: 'fade',
            mode: 'out-in',
            type: 'transition'
        },
        layoutTransition: {
            name: 'layout'
        }
    },
    vite: {
        optimizeDeps: {
            include: ['@vue/devtools-core', '@vue/devtools-kit']
        }
    },
    runtimeConfig: {
        public: {
            ServerURL: ''
        }
    },
    ui: {},
    experimental: { asyncContext: true }
});
