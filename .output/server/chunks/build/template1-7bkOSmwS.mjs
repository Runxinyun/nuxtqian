import { _ as __nuxt_component_0, a as __nuxt_component_1 } from './Footer-BzkOeyGi.mjs';
import { _ as __nuxt_component_0$1 } from './client-only-Bwxzq3Sq.mjs';
import { useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderStyle } from 'vue/server-renderer';
import LeftBrand from './left-brand-wpL1sMHT.mjs';
import LoginForm from './login-form-D-7VGmHq.mjs';
import { K as _export_sfc, a as useHead, u as useSysBaseConfig } from './server.mjs';
import './index-DkhcRogv.mjs';
import './el-dropdown-item-D-RGbJVD.mjs';
import './castArray-Dfo_ADyP.mjs';
import './el-avatar-WjaMCZM7.mjs';
import 'vue-router';
import './usePush-D6aSaMm8.mjs';
import './index-5j2mKh8h.mjs';
import 'pinia';
import './useSM2Encrypt-Q0Lfle1K.mjs';
import 'sm-crypto';
import './useDevice-HKbB_D79.mjs';
import './index-w2xSNbOG.mjs';
import './index-BznHALL9.mjs';
import './typescript-D6L75muK.mjs';
import './vnode-DDXzNtWa.mjs';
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
import './login-by-pwd-CISiImBn.mjs';
import './el-form-item-BL7sXyDO.mjs';
import './_baseClone-CkAo-7x7.mjs';
import './_Uint8Array-C7FRi0l3.mjs';
import './_initCloneObject-VMQKJv05.mjs';
import './el-input-P0VW8b29.mjs';
import './event-BZTOGHfp.mjs';
import './index-DCTrhFOz.mjs';
import './index-BiEK2N6p.mjs';
import './el-checkbox-COXGXPYE.mjs';
import './isEqual-Chh7Ecs0.mjs';
import './login-by-phone-ByqiuI8i.mjs';
import './useSendCode-DO9NBtLe.mjs';
import './login-by-wx-A1ZJSTtZ.mjs';
import './el-loading-Bp6PaQIz.mjs';
import './index-BX8I2q4p.mjs';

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
//# sourceMappingURL=template1-7bkOSmwS.mjs.map
