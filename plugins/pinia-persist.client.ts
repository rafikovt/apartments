import { defineNuxtPlugin } from '#app'
import type { PiniaPluginContext } from 'pinia'

const persistPlugin = (ctx: PiniaPluginContext) => {
  const key = `store:${ctx.store.$id}`
  const from = localStorage.getItem(key)
  if (from) ctx.store.$patch(JSON.parse(from))
  ctx.store.$subscribe((_mutation, state) => {
    localStorage.setItem(key, JSON.stringify(state))
  })
}

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.$pinia.use(persistPlugin)
})
