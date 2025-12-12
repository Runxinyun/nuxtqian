import { _ as __nuxt_component_0$1 } from './client-only-Bwxzq3Sq.mjs';
import { useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
import MyBanner from './banner-CT98bVrD.mjs';
import { _ as __nuxt_component_0, a as __nuxt_component_1 } from './Footer-Bh12UXgK.mjs';
import Region from './region-BeIC_USf.mjs';
import Config from './config-Ded8z7pb.mjs';
import Config2 from './config2-D5INwirT.mjs';
import System from './system-DO90R57_.mjs';
import { y as _export_sfc } from './server.mjs';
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
import './nuxt-link-BhX21Mxf.mjs';
import './index-CR_4ooXs.mjs';
import './el-dropdown-item-GUFTe4Qg.mjs';
import './castArray-Dfo_ADyP.mjs';
import './el-avatar-DqtYHqc9.mjs';
import './usePush-CgyVZNpp.mjs';
import './index-BIh7mZmZ.mjs';
import './useSM2Encrypt-Q0Lfle1K.mjs';
import 'sm-crypto';
import './useDevice-CR9zaP3I.mjs';
import './index-BzKa0WWZ.mjs';
import './index-KDfpkI7s.mjs';
import './typescript-D6L75muK.mjs';
import './vnode-ASOoNfKD.mjs';
import './el-skeleton-item-YLhrjY2K.mjs';
import './index-BlA7toeJ.mjs';
import './index-BX8I2q4p.mjs';
import './el-card-DCwHGh_Q.mjs';
import './el-table-column-BP4p7NMc.mjs';
import './_Uint8Array-9OQ_FCfF.mjs';
import './_initCloneObject-M93z6wyh.mjs';
import './_baseIteratee-C7vAfVX4.mjs';
import './isEqual-Doakmqur.mjs';
import './debounce-BfhlLB9G.mjs';
import './el-checkbox-IE9_LrHL.mjs';
import './event-BZTOGHfp.mjs';
import './el-radio-CFNrl4cX.mjs';
import './index-OKUqUaE7.mjs';
import './el-slider-ZIgedw4T.mjs';
import './el-input-number-CXoVk8b4.mjs';
import './el-input-BDawRh-5.mjs';
import './index-DC2extKb.mjs';
import './index-BiEK2N6p.mjs';
import './genarate-pwd-CWWQj4tO.mjs';
import './el-form-item-p0IUjTQA.mjs';
import './_baseClone-iKitIS8B.mjs';
import './cpu-BNK-Gq1w.mjs';

const _sfc_main = {
  __name: "template1",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_ClientOnly = __nuxt_component_0$1;
      _push(`<!--[-->`);
      _push(ssrRenderComponent(__nuxt_component_0, null, null, _parent));
      _push(`<div class="body pt-[60px] xl:pt-[67.8px]" data-v-47d581a6><div class="cloud-server-page bg-[#f5f7fa] !max-h-fit flex flex-col gap-y-14" data-v-47d581a6>`);
      _push(ssrRenderComponent(MyBanner, null, null, _parent));
      _push(`<div class="main-content mx-auto md:w-[1300px] px-4 sm:px-6 flex flex-col gap-y-14" data-v-47d581a6>`);
      _push(ssrRenderComponent(Region, null, null, _parent));
      _push(ssrRenderComponent(Config, null, null, _parent));
      _push(ssrRenderComponent(Config2, null, null, _parent));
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
const template1 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-47d581a6"]]);

export { template1 as default };
//# sourceMappingURL=template1-ErW1YSBv.mjs.map
