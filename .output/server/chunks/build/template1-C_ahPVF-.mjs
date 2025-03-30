import { _ as __nuxt_component_0, a as __nuxt_component_1 } from './Footer-BLWHu0Cc.mjs';
import { _ as __nuxt_component_0$1 } from './client-only-Bwxzq3Sq.mjs';
import { useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderStyle } from 'vue/server-renderer';
import LeftBrand from './left-brand-C5XPPEIO.mjs';
import LoginForm from './login-form-BHAAGmbq.mjs';
import { _ as _export_sfc, u as useHead, g as useSysBaseConfig } from './server.mjs';
import './el-divider-GeyWHB5e.mjs';
import './index-CPOvDPCB.mjs';
import './el-button-CA37rQ6x.mjs';
import './index-Dxxd-xz4.mjs';
import './constants-Coy9eRa0.mjs';
import './icon-DSUce3XI.mjs';
import './index-BeET5ddK.mjs';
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
import './el-scrollbar-BPUhkpTf.mjs';
import './index-DvpH2c-v.mjs';
import './el-sub-menu-I0OcKjCb.mjs';
import './el-popper-D6W-oS5g.mjs';
import './aria-DJRDfGoO.mjs';
import './castArray-D42e20gL.mjs';
import './typescript-D6L75muK.mjs';
import './vnode-CvS2ro6Y.mjs';
import './index-DlzCqRZJ.mjs';
import './el-avatar-DqC4zQe8.mjs';
import './usePush-HKV2jCMI.mjs';
import './index-FcaZXjVS.mjs';
import 'sm-crypto';
import './useDevice-B8_3wjUn.mjs';
import './login-by-pwd-D4aZGpvi.mjs';
import './el-form-item-DChWgRTw.mjs';
import './_Uint8Array-XyCbD5pR.mjs';
import './el-input-ev8BPLrC.mjs';
import './index-BSBIeI-3.mjs';
import './el-checkbox-BD5Ghgc4.mjs';
import './isEqual-R_PywSUe.mjs';
import './login-by-phone-CzIHk8_t.mjs';
import './useSendCode-BTlHpESb.mjs';
import './login-by-wx-CM-zjtdl.mjs';
import './el-loading-duDORrc3.mjs';
import './index-DF1_1yGJ.mjs';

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
//# sourceMappingURL=template1-C_ahPVF-.mjs.map
