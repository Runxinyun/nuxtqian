import { _ as __nuxt_component_0$1 } from './client-only-Bwxzq3Sq.mjs';
import { useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
import MyBanner from './banner-FeBrCPI_.mjs';
import { _ as __nuxt_component_0, a as __nuxt_component_1 } from './Footer-D1j7De6H.mjs';
import Region from './region-C0D_WPUZ.mjs';
import Config from './config-W8HHEhPp.mjs';
import Config2 from './config2-Be72E456.mjs';
import System from './system-7x7DgMs7.mjs';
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
import './nuxt-link-BXBDk_Gw.mjs';
import './index-C6zJH-Jw.mjs';
import './el-dropdown-item-CwKKJ10s.mjs';
import './castArray-Dfo_ADyP.mjs';
import './el-avatar-YMB9afXf.mjs';
import './usePush-D2ZoWtcI.mjs';
import './index-CqOv_8Nt.mjs';
import './useSM2Encrypt-Q0Lfle1K.mjs';
import 'sm-crypto';
import './useDevice-CR9zaP3I.mjs';
import './index-DeoBmJr0.mjs';
import './index-BIIfFMRH.mjs';
import './typescript-D6L75muK.mjs';
import './vnode-DMYT0Vja.mjs';
import './el-skeleton-item-Kle7dqbB.mjs';
import './index-BYusD2UI.mjs';
import './index-BX8I2q4p.mjs';
import './el-card-94GB1wDY.mjs';
import './el-table-column-BkyaW7XL.mjs';
import './_Uint8Array-C7FRi0l3.mjs';
import './_initCloneObject-VMQKJv05.mjs';
import './_baseIteratee-CYvBussD.mjs';
import './isEqual-Chh7Ecs0.mjs';
import './debounce-B3ndU3Ve.mjs';
import './el-checkbox-DsqPyu9T.mjs';
import './event-BZTOGHfp.mjs';
import './el-radio-BfjqxFSE.mjs';
import './index-CGPBKP_C.mjs';
import './el-slider-DQBRIbX-.mjs';
import './el-input-number-71Vz3fBY.mjs';
import './el-input-BhZ6fvEk.mjs';
import './index-DCTrhFOz.mjs';
import './index-BiEK2N6p.mjs';
import './genarate-pwd-9mqvwU-k.mjs';
import './el-form-item-C2ZU9JBm.mjs';
import './_baseClone-CkAo-7x7.mjs';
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
//# sourceMappingURL=template1-Djw-5nFd.mjs.map
