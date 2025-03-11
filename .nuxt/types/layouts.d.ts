import type { ComputedRef, MaybeRef } from 'vue'
export type LayoutKey = "console"
declare module "../../node_modules/.pnpm/nuxt@3.13.2_@parcel+watcher_031dab8a87623ba9c634afcd1ebed4cb/node_modules/nuxt/dist/pages/runtime/composables" {
  interface PageMeta {
    layout?: MaybeRef<LayoutKey | false> | ComputedRef<LayoutKey | false>
  }
}