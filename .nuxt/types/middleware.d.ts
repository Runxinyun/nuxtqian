import type { NavigationGuard } from 'vue-router'
export type MiddlewareKey = "i18n"
declare module "../../node_modules/.pnpm/nuxt@3.13.2_@parcel+watcher_031dab8a87623ba9c634afcd1ebed4cb/node_modules/nuxt/dist/pages/runtime/composables" {
  interface PageMeta {
    middleware?: MiddlewareKey | NavigationGuard | Array<MiddlewareKey | NavigationGuard>
  }
}
declare module 'nitropack' {
  interface NitroRouteConfig {
    appMiddleware?: MiddlewareKey | MiddlewareKey[] | Record<MiddlewareKey, boolean>
  }
}