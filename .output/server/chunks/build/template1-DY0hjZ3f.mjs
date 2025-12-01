import { _ as __nuxt_component_0, a as __nuxt_component_1 } from './Footer-C9E9m01z.mjs';
import { defineComponent, useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
import _sfc_main$1 from './index-BDRD1A7V.mjs';
import './server.mjs';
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
import './index-zk2vs-UE.mjs';
import './useSM2Encrypt-Q0Lfle1K.mjs';
import 'sm-crypto';
import './useDevice-HKbB_D79.mjs';
import './index-w2xSNbOG.mjs';
import './index-BznHALL9.mjs';
import './typescript-D6L75muK.mjs';
import './vnode-DDXzNtWa.mjs';
import './client-only-Bwxzq3Sq.mjs';
import './banner-Dx4liV_n.mjs';
import './my-container-BhWIJBpV.mjs';
import './index-CmGvW_DP.mjs';
import './strings-DNtGygIW.mjs';
import './event-BZTOGHfp.mjs';
import './index-BMGgNRX-.mjs';
import './el-empty-WgmXh7No.mjs';
import './list-BqIit0oV.mjs';
import './el-pagination-BG96-KAY.mjs';
import './el-select-F_8TRCGe.mjs';
import './index-D9ANNrrG.mjs';
import './isEqual-Chh7Ecs0.mjs';
import './_Uint8Array-C7FRi0l3.mjs';
import './index-BiEK2N6p.mjs';
import './debounce-B3ndU3Ve.mjs';
import './_baseIteratee-CYvBussD.mjs';
import './el-input-P0VW8b29.mjs';
import './index-DCTrhFOz.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "template1",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Header = __nuxt_component_0;
      const _component_Footer = __nuxt_component_1;
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_component_Header, null, null, _parent));
      _push(`<div class="body pt-[60px] xl:pt-[67.8px]">`);
      _push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
      _push(ssrRenderComponent(_component_Footer, null, null, _parent));
      _push(`</div><!--]-->`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/services/announcements-template/template1.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=template1-DY0hjZ3f.mjs.map
