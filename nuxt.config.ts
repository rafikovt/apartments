import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  ssr: true,
  typescript: { strict: true, shim: false },
  modules: ['@pinia/nuxt'],
  css: ['~/assets/styles/main.scss','nouislider/dist/nouislider.css'],
  app: { head: { htmlAttrs: { lang: 'ru' }, meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }] } },
  vite: { css: { preprocessorOptions: { scss: { additionalData: '@use "~/assets/styles/_variables.scss" as *;' } } } },
  compatibilityDate: '2025-08-27'
})