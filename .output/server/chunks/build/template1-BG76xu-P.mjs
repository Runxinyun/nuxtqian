import { _ as __nuxt_component_0, a as __nuxt_component_1 } from './Footer-Bh12UXgK.mjs';
import { _ as __nuxt_component_0$1 } from './client-only-Bwxzq3Sq.mjs';
import { useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderStyle } from 'vue/server-renderer';
import LeftBrand from './left-brand-K4J3NWjn.mjs';
import LoginForm from './login-form-Cxk3R27j.mjs';
import { y as _export_sfc } from './server.mjs';
import './nuxt-link-BhX21Mxf.mjs';
import './index-CR_4ooXs.mjs';
import './el-dropdown-item-GUFTe4Qg.mjs';
import './castArray-Dfo_ADyP.mjs';
import './el-avatar-DqtYHqc9.mjs';
import 'vue-router';
import './usePush-CgyVZNpp.mjs';
import './index-BIh7mZmZ.mjs';
import 'pinia';
import './useSM2Encrypt-Q0Lfle1K.mjs';
import 'sm-crypto';
import './useDevice-CR9zaP3I.mjs';
import './index-BzKa0WWZ.mjs';
import './index-KDfpkI7s.mjs';
import './typescript-D6L75muK.mjs';
import './vnode-ASOoNfKD.mjs';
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
import '@iconify/utils/lib/css/icon';
import './login-by-pwd-iZLmBJTc.mjs';
import './el-form-item-p0IUjTQA.mjs';
import './_baseClone-iKitIS8B.mjs';
import './_Uint8Array-9OQ_FCfF.mjs';
import './_initCloneObject-M93z6wyh.mjs';
import './el-input-BDawRh-5.mjs';
import './event-BZTOGHfp.mjs';
import './index-DC2extKb.mjs';
import './index-BiEK2N6p.mjs';
import './el-checkbox-IE9_LrHL.mjs';
import './isEqual-Doakmqur.mjs';
import './login-by-phone-Bejn-ehj.mjs';
import './useSendCode-DZJVPXFz.mjs';
import './login-by-wx-B2Wt4IOG.mjs';
import './el-loading-DZ4KT6jH.mjs';
import './index-BX8I2q4p.mjs';

const _sfc_main = {
  __name: "template1",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Header = __nuxt_component_0;
      const _component_ClientOnly = __nuxt_component_0$1;
      const _component_Footer = __nuxt_component_1;
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_component_Header, null, null, _parent));
      _push(`<div class="body pt-[60px] xl:pt-[67.8px] px-4 md:px-16" data-v-576504e4><div class="login-page pb-12 flex !max-h-fit bg-gradient-to-br from-white to-gray-100 relative overflow-hidden pt-8" data-v-576504e4><div class="particles absolute inset-0 z-0" style="${ssrRenderStyle({ "--particle-count": 60 })}" data-v-576504e4>`);
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(`</div>`);
      _push(ssrRenderComponent(LeftBrand, null, null, _parent));
      _push(ssrRenderComponent(LoginForm, null, null, _parent));
      _push(`</div></div>`);
      _push(ssrRenderComponent(_component_Footer, null, null, _parent));
      _push(`<!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/login/template/template1.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const template1 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-576504e4"]]);

export { template1 as default };
//# sourceMappingURL=template1-BG76xu-P.mjs.map
