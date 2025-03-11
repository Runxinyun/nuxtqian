import { E as ElScrollbar } from './el-scrollbar-Bldx3alj.mjs';
import { _ as __nuxt_component_1 } from './server.mjs';
import { useSSRContext, defineComponent, mergeProps, withCtx, createVNode } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
import './index-BPDe9DVV.mjs';
import './base-BNSExibW.mjs';
import './_baseSet-mdMs_7_L.mjs';
import 'node:http';
import 'node:https';
import 'node:zlib';
import 'node:stream';
import 'node:buffer';
import 'node:util';
import 'node:url';
import 'node:net';
import 'node:fs';
import 'node:path';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import '../routes/api/index.mjs';
import '@iconify/utils';
import 'consola/core';
import 'devalue';
import '@unhead/ssr';
import 'unhead';
import '@unhead/shared';
import 'vue-router';
import 'dayjs';
import 'dayjs/plugin/updateLocale.js';
import 'dayjs/plugin/relativeTime.js';
import 'dayjs/plugin/utc.js';
import 'pinia';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "console",
  __ssrInlineRender: true,
  setup(__props) {
    console.log("Console layout loaded");
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_scrollbar = ElScrollbar;
      const _component_NuxtPage = __nuxt_component_1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "console-layout" }, _attrs))} data-v-42399f4f><header class="bg-blue-500 text-white p-4 fixed top-0 left-0 right-0 z-10" data-v-42399f4f><h1 class="text-xl font-bold" data-v-42399f4f>Header</h1></header><div class="flex mt-16" data-v-42399f4f><nav class="bg-gray-200 p-4 w-64 shrink-0 fixed top-16 bottom-0 hidden md:block" data-v-42399f4f><h2 class="text-lg font-semibold" data-v-42399f4f>Nav</h2></nav><main class="bg-pink-600 flex-1 p-4 md:ml-64" data-v-42399f4f>`);
      _push(ssrRenderComponent(_component_el_scrollbar, { class: "h-full" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_NuxtPage, null, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_NuxtPage)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</main></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/console.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const console$1 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-42399f4f"]]);

export { console$1 as default };
//# sourceMappingURL=console-D6o38ehP.mjs.map
