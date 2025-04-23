import { _ as __nuxt_component_0, a as __nuxt_component_1 } from './Footer-Dy7bw9e-.mjs';
import { _ as __nuxt_component_0$1 } from './client-only-Bwxzq3Sq.mjs';
import { useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderStyle } from 'vue/server-renderer';
import LeftBrand from './left-brand-D2B5S6oy.mjs';
import LoginForm from './login-form-C5cups6-.mjs';
import { _ as _export_sfc, u as useHead, aP as useSysBaseConfig } from './server.mjs';
import './el-divider-rqPm_q6D.mjs';
import './plugin-vue_export-helper-BqDg8bah.mjs';
import './index-PNCOgS_o.mjs';
import './index-BHfNRVO3.mjs';
import './index-dH96lBgG.mjs';
import './use-form-common-props-CC3LSvq9.mjs';
import './constants-BXBCHRH4.mjs';
import './icon-CuxPGMYe.mjs';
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
import './login-by-pwd-bdZDtQP4.mjs';
import './el-form-item-QT6sCr7_.mjs';
import './_baseClone--WFQqzi1.mjs';
import './_Uint8Array-Dgs1Eo5m.mjs';
import './_initCloneObject-DE465wtn.mjs';
import './el-input-BNDntKw0.mjs';
import './event-BZTOGHfp.mjs';
import './index-DIc9CGeI.mjs';
import './el-checkbox-eQDujLsw.mjs';
import './isEqual-CLX_Tx8i.mjs';
import './login-by-phone-BVamAK83.mjs';
import './useSendCode-kUH4iF0L.mjs';
import './login-by-wx-C-tNof9n.mjs';
import './el-loading-Z5t0Cbst.mjs';
import './index-BLFCOvlJ.mjs';

const _sfc_main = {
  __name: "template1",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: `${useSysBaseConfig("RUNXIN_SYS_NAME")}-\u767B\u5F55`,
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
      const _component_ClientOnly = __nuxt_component_0$1;
      const _component_Footer = __nuxt_component_1;
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_component_Header, null, null, _parent));
      _push(`<div class="body pt-[60px] xl:pt-[67.8px] px-4 md:px-16" data-v-1195a58f><div class="login-page flex !max-h-fit bg-gradient-to-br from-white to-gray-100 relative overflow-hidden" data-v-1195a58f><div class="particles absolute inset-0 z-0" style="${ssrRenderStyle({ "--particle-count": 60 })}" data-v-1195a58f>`);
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
const template1 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-1195a58f"]]);

export { template1 as default };
//# sourceMappingURL=template1-CKmjsw4Q.mjs.map
