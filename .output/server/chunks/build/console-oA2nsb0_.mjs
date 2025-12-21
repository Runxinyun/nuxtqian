import { _ as __nuxt_component_0 } from './client-only-Bwxzq3Sq.mjs';
import { y as _export_sfc } from './server.mjs';
import { useSSRContext, defineComponent } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
import { h as homeStore } from './home-BDLrOydd.mjs';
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
import '@iconify/utils/lib/css/icon';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "console",
  __ssrInlineRender: true,
  setup(__props) {
    const home = homeStore();
    home.getUserInfo();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_ClientOnly = __nuxt_component_0;
      _push(ssrRenderComponent(_component_ClientOnly, _attrs, {}, _parent));
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/console.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const console = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-6a1501cc"]]);

export { console as default };
//# sourceMappingURL=console-oA2nsb0_.mjs.map
