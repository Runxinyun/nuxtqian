import type { ComputedRef, MaybeRef } from 'vue'
export type LayoutKey = "console"
declare module "../../node_modules/.pnpm/nuxt@3.13.2_@parcel+watcher_deeba78486c8f3580908ee589a93d27e/node_modules/nuxt/dist/pages/runtime/composables" {
  interface PageMeta {
    layout?: MaybeRef<LayoutKey | false> | ComputedRef<LayoutKey | false>
  }
}