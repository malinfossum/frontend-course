// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  telemetry: false,
  ssr: true,
  nitro: { preset: 'node-server' },
  app: {
    head: {
      htmlAttrs: { lang: 'nb' },
      title: 'Boklista',
    },
  },
})
