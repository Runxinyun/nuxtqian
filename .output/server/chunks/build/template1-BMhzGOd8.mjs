import { _ as __nuxt_component_0, a as __nuxt_component_1 } from './Footer-Dvb0pASt.mjs';
import { _ as __nuxt_component_0$1 } from './client-only-Bwxzq3Sq.mjs';
import { useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderStyle } from 'vue/server-renderer';
import LeftBrand from './left-brand-C5XPPEIO.mjs';
import LoginForm from './login-form-BSGwvYuE.mjs';
import { _ as _export_sfc, u as useHead, g as useSysBaseConfig } from './server.mjs';
import './el-divider-KpC7bP0U.mjs';
import './index-BEQKTLr5.mjs';
import './el-button-D368w8tk.mjs';
import './index-Dh-ENxBc.mjs';
import './constants-BgotWPAz.mjs';
import './icon-DVYYh2t3.mjs';
import './index-DbREshwJ.mjs';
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
import './login-by-pwd-BS8cSA-I.mjs';
import './el-form-item-C8wjoPx2.mjs';
import './_Uint8Array-kUjzH9Ob.mjs';
import './_initCloneObject-DVwTW4FS.mjs';
import './el-input-CXnFaaE0.mjs';
import './event-BZTOGHfp.mjs';
import './el-checkbox-gMpCRgWr.mjs';
import './isEqual-Cy1aVzNF.mjs';
import './login-by-phone-AV_oFqNk.mjs';
import './useSendCode-DIEbAjsS.mjs';
import './login-by-wx-n3P-pCKn.mjs';
import './el-loading-BF6besZ7.mjs';
import './index-B1RbHcJD.mjs';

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
      _push(`<div class="body pt-[60px] xl:pt-[67.8px] px-4 md:px-16" data-v-730fb167><div class="login-page flex min-h-screen bg-gradient-to-br from-white to-gray-100 relative overflow-hidden" data-v-730fb167><div class="particles absolute inset-0 z-0" style="${ssrRenderStyle({ "--particle-count": 60 })}" data-v-730fb167>`);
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
const template1 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-730fb167"]]);

export { template1 as default };
//# sourceMappingURL=template1-BMhzGOd8.mjs.map
