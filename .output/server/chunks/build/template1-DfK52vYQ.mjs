import { _ as __nuxt_component_0$1 } from './client-only-Bwxzq3Sq.mjs';
import { useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
import MyBanner from './banner-BVPsOHjN.mjs';
import { _ as __nuxt_component_0, a as __nuxt_component_1 } from './Footer-Dy7bw9e-.mjs';
import Region from './region-BhX9G4kW.mjs';
import Config from './config-Bl-Hvhwa.mjs';
import System from './system-C40N3d36.mjs';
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
import './index-PNCOgS_o.mjs';
import './index-BHfNRVO3.mjs';
import './index-dH96lBgG.mjs';
import './use-form-common-props-CC3LSvq9.mjs';
import './constants-BXBCHRH4.mjs';
import './icon-CuxPGMYe.mjs';
import './nuxt-link-RI3yC8vX.mjs';
import './index-Czm_4dsy.mjs';
import './index-5xE9ffd3.mjs';
import './el-dropdown-item-C7TyXQEj.mjs';
import './el-popper-CQsfiySM.mjs';
import './aria-DJRDfGoO.mjs';
import './castArray-B4NqdzRs.mjs';
import './el-avatar-kQcNg1UF.mjs';
import './usePush-DCu1BBaX.mjs';
import './index-BjIRpHlI.mjs';
import 'sm-crypto';
import './useDevice-B8_3wjUn.mjs';
import './index-Ljao8dGX.mjs';
import './typescript-D6L75muK.mjs';
import './vnode-DLeWvgzf.mjs';
import './index-D6cf7FkO.mjs';
import './index-BLFCOvlJ.mjs';
import './el-input-number-BCoJU65e.mjs';
import './el-input-BNDntKw0.mjs';
import './event-BZTOGHfp.mjs';
import './index-DIc9CGeI.mjs';
import './debounce-C3sYCFTN.mjs';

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
//# sourceMappingURL=template1-DfK52vYQ.mjs.map
