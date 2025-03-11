import { _ as __nuxt_component_0, a as __nuxt_component_2 } from './Footer-DiC9A2mt.mjs';
import { defineComponent, useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
import Banner from './banner-F2nc5ME9.mjs';
import MyContent from './content-CIlEMaNY.mjs';
import { u as useHead, y as useSysBaseConfig } from './server.mjs';
import './base-BNSExibW.mjs';
import './useDevice-DK90McwM.mjs';
import './index-BEZTp0SJ.mjs';
import './_baseSet-mdMs_7_L.mjs';
import './index-2P7hw2Uk.mjs';
import '@iconify/utils/lib/css/icon';
import './nuxt-link-RI3yC8vX.mjs';
import './el-scrollbar-Bldx3alj.mjs';
import './index-BPDe9DVV.mjs';
import './index-9nBjzf9i.mjs';
import 'pinia';
import 'sm-crypto';
import 'vue-router';
import './_plugin-vue_export-helper-1tPrXgE0.mjs';
import './vnode-DOymI_bo.mjs';
import './el-carousel-item-CasLaT4E.mjs';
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
import 'dayjs';
import 'dayjs/plugin/updateLocale.js';
import 'dayjs/plugin/relativeTime.js';
import 'dayjs/plugin/utc.js';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "template1",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: useSysBaseConfig("RUNXIN_SYS_NAME"),
      meta: [
        {
          name: "description",
          content: useSysBaseConfig("RUNXIN_SYS_DEFAULT_DESCRRIPTION")
        },
        {
          name: "keywords",
          content: useSysBaseConfig("RUNXIN_SYS_KEYWORDS")
        }
      ]
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Header = __nuxt_component_0;
      const _component_Footer = __nuxt_component_2;
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_component_Header, null, null, _parent));
      _push(`<div class="body pt-[60px] xl:pt-[67.8px]">`);
      _push(ssrRenderComponent(Banner, null, null, _parent));
      _push(ssrRenderComponent(MyContent, null, null, _parent));
      _push(ssrRenderComponent(_component_Footer, null, null, _parent));
      _push(`</div><!--]-->`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index/template/template1.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=template1-DMRps2uq.mjs.map
