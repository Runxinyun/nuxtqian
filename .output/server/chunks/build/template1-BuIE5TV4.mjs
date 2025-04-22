import { _ as __nuxt_component_0, a as __nuxt_component_1 } from './Footer-CQcVdtC3.mjs';
import { _ as __nuxt_component_0$1 } from './client-only-Bwxzq3Sq.mjs';
import { useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderStyle } from 'vue/server-renderer';
import LeftBrand from './left-brand-D2B5S6oy.mjs';
import LoginForm from './login-form-YIvGqVV6.mjs';
import { _ as _export_sfc, u as useHead, aN as useSysBaseConfig } from './server.mjs';
import './el-divider-rqPm_q6D.mjs';
import './plugin-vue_export-helper-BqDg8bah.mjs';
import './index-DAGKwXun.mjs';
import './index-dSYMWh-4.mjs';
import './index-DoDd4e0d.mjs';
import './use-form-common-props-CxP3g5hW.mjs';
import './constants-BXBCHRH4.mjs';
import './icon-DoeDBwWE.mjs';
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
import './login-by-pwd-C0L0CAHJ.mjs';
import './el-form-item-BL7JzYWu.mjs';
import './_Uint8Array-CxafHmq4.mjs';
import './_initCloneObject-B9cAjTKq.mjs';
import './el-input-hM2Q5bPN.mjs';
import './event-BZTOGHfp.mjs';
import './index-ClO4LGYP.mjs';
import './el-checkbox-R6CjLTlN.mjs';
import './isEqual-qD6b9msF.mjs';
import './login-by-phone-BKIcsSio.mjs';
import './useSendCode-kUH4iF0L.mjs';
import './login-by-wx-DUd7p0i5.mjs';
import './el-loading-BQaGl9Fa.mjs';
import './index-DGORNb70.mjs';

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
//# sourceMappingURL=template1-BuIE5TV4.mjs.map
