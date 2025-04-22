import { _ as __nuxt_component_0$1 } from './client-only-Bwxzq3Sq.mjs';
import { useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
import MyBanner from './banner-BVPsOHjN.mjs';
import { _ as __nuxt_component_0, a as __nuxt_component_1 } from './Footer-CQcVdtC3.mjs';
import Region from './region-rFK-NEFY.mjs';
import Config from './config-DphpHpDm.mjs';
import System from './system-BdimOEhN.mjs';
import { _ as _export_sfc } from './server.mjs';
import './index-DWIXlG0p.mjs';
import '@iconify/utils/lib/css/icon';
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
import './el-divider-rqPm_q6D.mjs';
import './plugin-vue_export-helper-BqDg8bah.mjs';
import './index-DAGKwXun.mjs';
import './index-dSYMWh-4.mjs';
import './index-DoDd4e0d.mjs';
import './use-form-common-props-CxP3g5hW.mjs';
import './constants-BXBCHRH4.mjs';
import './icon-DoeDBwWE.mjs';
import './nuxt-link-RI3yC8vX.mjs';
import './index-BfM4eD_2.mjs';
import './index-Bsw34X3V.mjs';
import './el-dropdown-item-QGjv_Haj.mjs';
import './el-popper-UPN36dDp.mjs';
import './aria-DJRDfGoO.mjs';
import './castArray-CQ4bESEE.mjs';
import './el-avatar-DgaHcy0i.mjs';
import './usePush-DCu1BBaX.mjs';
import './index-BjIRpHlI.mjs';
import 'sm-crypto';
import './useDevice-B8_3wjUn.mjs';
import './index-Dm_qHIsL.mjs';
import './typescript-D6L75muK.mjs';
import './vnode-CQLkv0aZ.mjs';
import './index-D9U9NbXl.mjs';
import './index-DGORNb70.mjs';
import './el-input-number-CmZzWcRk.mjs';
import './el-input-hM2Q5bPN.mjs';
import './event-BZTOGHfp.mjs';
import './index-ClO4LGYP.mjs';
import './debounce-D9AigEKf.mjs';

const _sfc_main = {
  __name: "template1",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_ClientOnly = __nuxt_component_0$1;
      _push(`<!--[-->`);
      _push(ssrRenderComponent(__nuxt_component_0, null, null, _parent));
      _push(`<div class="body pt-[60px] xl:pt-[67.8px]" data-v-664ea68a><div class="cloud-server-page bg-[#f5f7fa] !max-h-fit flex flex-col gap-y-14" data-v-664ea68a>`);
      _push(ssrRenderComponent(MyBanner, null, null, _parent));
      _push(`<div class="main-content mx-auto px-4 sm:px-6 flex flex-col gap-y-14" data-v-664ea68a>`);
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
const template1 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-664ea68a"]]);

export { template1 as default };
//# sourceMappingURL=template1-CjOWXZsk.mjs.map
