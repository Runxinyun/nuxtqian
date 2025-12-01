import type { ComputedRef, MaybeRef } from 'vue'
export type LayoutKey = "console"
declare module "../../node_modules/.pnpm/nuxt@3.13.2_@parcel+watcher_6cb8ec715c0c25dd897dd92c337e2cbe/node_modules/nuxt/dist/pages/runtime/composables" {
  interface PageMeta {
    layout?: MaybeRef<LayoutKey | false> | ComputedRef<LayoutKey | false>
  }
}