import { _ as __nuxt_component_0$1 } from './client-only-Bwxzq3Sq.mjs';
import { useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
import MyBanner from './banner-4oa2i26l.mjs';
import { _ as __nuxt_component_0, a as __nuxt_component_1 } from './Footer-Dre7iuYs.mjs';
import Region from './region-D-n3fc-a.mjs';
import Config from './config-DjTQVkx_.mjs';
import Config2 from './config2-DYivJfaa.mjs';
import System from './system-CD0pRljX.mjs';
import { K as _export_sfc } from './server.mjs';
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
import './index-DkhcRogv.mjs';
import './el-dropdown-item-D-RGbJVD.mjs';
import './castArray-Dfo_ADyP.mjs';
import './el-avatar-WjaMCZM7.mjs';
import './usePush-D6aSaMm8.mjs';
import './index-BsbYCRQc.mjs';
import './useSM2Encrypt-Q0Lfle1K.mjs';
import 'sm-crypto';
import './useDevice-HKbB_D79.mjs';
import './index-w2xSNbOG.mjs';
import './index-BznHALL9.mjs';
import './typescript-D6L75muK.mjs';
import './vnode-DDXzNtWa.mjs';
import './el-skeleton-item-BR-sps0Z.mjs';
import './index-ZSynlZM9.mjs';
import './index-BX8I2q4p.mjs';
import './el-card-81zYSk7P.mjs';
import './el-table-column-BDhzkfhJ.mjs';
import './_Uint8Array-C7FRi0l3.mjs';
import './_initCloneObject-VMQKJv05.mjs';
import './_baseIteratee-CYvBussD.mjs';
import './isEqual-Chh7Ecs0.mjs';
import './debounce-B3ndU3Ve.mjs';
import './el-checkbox-COXGXPYE.mjs';
import './event-BZTOGHfp.mjs';
import './el-radio-D26VxAQ7.mjs';
import './index-D9ANNrrG.mjs';
import './el-slider-CyliZBRz.mjs';
import './el-input-number-CrYp_QVz.mjs';
import './el-input-P0VW8b29.mjs';
import './index-DCTrhFOz.mjs';
import './index-BiEK2N6p.mjs';
import './genarate-pwd-DlupprXW.mjs';
import './el-form-item-BL7sXyDO.mjs';
import './_baseClone-CkAo-7x7.mjs';
import './useGenerateRandomStr-DU-XT1fi.mjs';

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
//# sourceMappingURL=template1-gtoF7pqJ.mjs.map
