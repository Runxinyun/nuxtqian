import { _ as __nuxt_component_0$1 } from './client-only-Bwxzq3Sq.mjs';
import { useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
import MyBanner from './banner-zn7wduDj.mjs';
import { _ as __nuxt_component_0, a as __nuxt_component_1 } from './Footer-Dvb0pASt.mjs';
import Region from './region--Nkh2F7E.mjs';
import Config from './config-D-xeeDbK.mjs';
import System from './system-Cc46BIlv.mjs';
import { _ as _export_sfc } from './server.mjs';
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
import 'node:module';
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
import './el-divider-KpC7bP0U.mjs';
import './index-BEQKTLr5.mjs';
import './el-button-D368w8tk.mjs';
import './index-Dh-ENxBc.mjs';
import './constants-BgotWPAz.mjs';
import './icon-DVYYh2t3.mjs';
import './index-DbREshwJ.mjs';
import '@iconify/utils/lib/css/icon';
import './nuxt-link-RI3yC8vX.mjs';
import './index-DlSEpzR8.mjs';
import './index-vIiNySm-.mjs';
import './el-dropdown-item-DzXPioin.mjs';
import './el-popper-Qgx5i8Ue.mjs';
import './aria-DJRDfGoO.mjs';
import './castArray-BzmI-lz-.mjs';
import './el-avatar-Q8DDZY9D.mjs';
import './usePush-BINA761h.mjs';
import './index-D40nx6ma.mjs';
import 'sm-crypto';
import './useDevice-B8_3wjUn.mjs';
import './index-C8Wvlr75.mjs';
import './typescript-D6L75muK.mjs';
import './vnode-Dhm5HfhL.mjs';
import './index-89zZBzJU.mjs';
import './index-B1RbHcJD.mjs';
import './el-input-number-DcXSn34D.mjs';
import './el-input-CXnFaaE0.mjs';
import './event-BZTOGHfp.mjs';
import './debounce-BhtdecIo.mjs';

const _sfc_main = {
  __name: "template1",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_ClientOnly = __nuxt_component_0$1;
      _push(`<!--[-->`);
      _push(ssrRenderComponent(__nuxt_component_0, null, null, _parent));
      _push(`<div class="body pt-[60px] xl:pt-[67.8px]" data-v-20403baa><div class="cloud-server-page bg-[#f5f7fa] min-h-screen flex flex-col gap-y-14" data-v-20403baa>`);
      _push(ssrRenderComponent(MyBanner, null, null, _parent));
      _push(`<div class="main-content mx-auto px-4 sm:px-6 flex flex-col gap-y-14" data-v-20403baa>`);
      _push(ssrRenderComponent(Region, null, null, _parent));
      _push(ssrRenderComponent(Config, null, null, _parent));
      _push(ssrRenderComponent(System, null, null, _parent));
      _push(`</div>`);
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(`</div>`);
      _push(ssrRenderComponent(__nuxt_component_1, null, null, _parent));
      _push(`</div><!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/cloud-server-buy-template/template1.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const template1 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-20403baa"]]);

export { template1 as default };
//# sourceMappingURL=template1-Dy91fk2w.mjs.map
