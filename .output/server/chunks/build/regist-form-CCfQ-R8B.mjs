import { K as _export_sfc, b as useI18n, u as useSysBaseConfig } from './server.mjs';
import { useSSRContext, defineComponent, mergeProps, unref } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent } from 'vue/server-renderer';
import Regist from './regist-form-C18mwPxy.mjs';
import { useRouter, useRoute } from 'vue-router';
import { u as useLocaleRouter } from './usePush-D6aSaMm8.mjs';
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
import 'pinia';
import '@iconify/utils/lib/css/icon';
import './el-form-item-BL7sXyDO.mjs';
import './castArray-Dfo_ADyP.mjs';
import './_baseClone-CkAo-7x7.mjs';
import './_Uint8Array-C7FRi0l3.mjs';
import './_initCloneObject-VMQKJv05.mjs';
import './el-input-P0VW8b29.mjs';
import './typescript-D6L75muK.mjs';
import './event-BZTOGHfp.mjs';
import './index-DCTrhFOz.mjs';
import './index-BiEK2N6p.mjs';
import './useSendCode-qsRjyYQz.mjs';
import './index-BsbYCRQc.mjs';
import './useSM2Encrypt-Q0Lfle1K.mjs';
import 'sm-crypto';
import './useDevice-HKbB_D79.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "regist-form",
  __ssrInlineRender: true,
  setup(__props) {
    useI18n();
    useLocaleRouter();
    useRouter();
    useRoute();
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "login-container flex-[1] lg:flex-[0.6] flex items-center justify-center p-4 lg:p-10 animate-slideInRight",
        "data-aos": "slide-right",
        "data-aos-duration": "1000"
      }, _attrs))} data-v-6a2cee31><div class="login-box w-full max-w-md bg-gradient-to-br from-white to-gray-50 backdrop-blur-md rounded-3xl p-6 sm:p-8 shadow-lg" data-v-6a2cee31><div class="login-header text-center mb-8" data-v-6a2cee31><h1 class="brand-title text-3xl sm:text-4xl font-bold mb-2 bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent" data-v-6a2cee31>${ssrInterpolate(("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME"))}</h1><p class="subtitle text-base text-gray-500" data-v-6a2cee31>${ssrInterpolate(_ctx.$t("register-to-start-your-cloud-service-journey"))}</p></div><div class="login-content" data-v-6a2cee31>`);
      _push(ssrRenderComponent(Regist, null, null, _parent));
      _push(`</div><div class="login-footer mt-6 text-center" data-v-6a2cee31><p class="text-sm text-gray-500" data-v-6a2cee31>${ssrInterpolate(_ctx.$t("already-have-an-account"))}\uFF0C <a href="javascript:void(0)" class="register-link text-blue-600 hover:underline" data-v-6a2cee31>${ssrInterpolate(_ctx.$t("go-to-login"))}!</a></p></div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/regist/template/template1-module/regist-form.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const RegistForm = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-6a2cee31"]]);

export { RegistForm as default };
//# sourceMappingURL=regist-form-CCfQ-R8B.mjs.map
