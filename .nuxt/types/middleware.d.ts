import type { NavigationGuard } from 'vue-router'
export type MiddlewareKey = "i18n" | "wx-client"
declare module "../../node_modules/.pnpm/nuxt@3.13.2_@parcel+watcher_deeba78486c8f3580908ee589a93d27e/node_modules/nuxt/dist/pages/runtime/composables" {
  interface PageMeta {
    middleware?: MiddlewareKey | NavigationGuard | Array<MiddlewareKey | NavigationGuard>
  }
}
declare module 'nitropack' {
  interface NitroRouteConfig {
    appMiddleware?: MiddlewareKey | MiddlewareKey[] | Record<MiddlewareKey, boolean>
  }
}