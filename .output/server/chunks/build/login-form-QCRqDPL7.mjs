import { K as _export_sfc, b as useI18n, u as useSysBaseConfig } from './server.mjs';
import { useSSRContext, defineComponent, ref, mergeProps, unref, createVNode, resolveDynamicComponent } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrRenderVNode } from 'vue/server-renderer';
import LoginByPwd from './login-by-pwd-B6959otb.mjs';
import LoginByPhone from './login-by-phone-CapCRquD.mjs';
import LoginByWx from './login-by-wx-A1ZJSTtZ.mjs';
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
import 'vue-router';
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
import './el-checkbox-COXGXPYE.mjs';
import './isEqual-Chh7Ecs0.mjs';
import './index-BsbYCRQc.mjs';
import './useSM2Encrypt-Q0Lfle1K.mjs';
import 'sm-crypto';
import './useDevice-HKbB_D79.mjs';
import './useSendCode-qsRjyYQz.mjs';
import './el-loading-Bp6PaQIz.mjs';
import './index-BX8I2q4p.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "login-form",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    useLocaleRouter();
    const activeTab = ref("account");
    const getTabComponent = () => {
      if (activeTab.value === "account") {
        return LoginByPwd;
      } else if (activeTab.value === "phone") {
        return LoginByPhone;
      } else if (activeTab.value === "wechat") {
        return LoginByWx;
      }
    };
    const socialIcons = ["\u{1F511}", "\u{1F4F1}", "\u{1F4BB}"];
    const getTabIcon = (tab) => {
      const icons = {
        account: "\u{1F464}",
        phone: "\u{1F4F1}",
        wechat: "\u{1F4AC}"
      };
      return icons[tab];
    };
    const getTabLabel = (tab) => {
      return t(`tab_${tab}`);
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "login-container flex-[1] lg:flex-[0.6] flex justify-center p-4 lg:p-10 animate-slideInRight",
        "data-aos": "slide-right",
        "data-aos-duration": "1000"
      }, _attrs))} data-v-54e9bdcf><div class="login-box w-full !max-h-fit max-w-md bg-gradient-to-br from-white to-gray-50 backdrop-blur-md rounded-3xl p-6 sm:p-8 shadow-lg" data-v-54e9bdcf><div class="login-header text-center mb-8" data-v-54e9bdcf><h1 class="brand-title text-3xl sm:text-4xl font-bold my-2 bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent" data-v-54e9bdcf>${ssrInterpolate(("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME"))}</h1><p class="subtitle text-base text-gray-500" data-v-54e9bdcf>${ssrInterpolate(_ctx.$t("login_subtitle"))}</p></div><div class="login-content" data-v-54e9bdcf><div class="login-tabs flex justify-around mb-6" data-v-54e9bdcf><!--[-->`);
      ssrRenderList(["account", "phone", "wechat"], (tab) => {
        _push(`<div class="${ssrRenderClass([{ "text-blue-600": activeTab.value === tab }, "tab-item relative flex flex-col items-center gap-2 p-3 cursor-pointer transition-all duration-300"])}" data-v-54e9bdcf><i class="${ssrRenderClass([activeTab.value === tab ? "opacity-100" : "opacity-50", "tab-icon text-2xl"])}" data-v-54e9bdcf>${ssrInterpolate(getTabIcon(tab))}</i><span class="text-sm" data-v-54e9bdcf>${ssrInterpolate(getTabLabel(tab))}</span><div class="${ssrRenderClass([activeTab.value === tab ? "w-5" : "w-0", "tab-line absolute bottom-0 left-1/2 transform -translate-x-1/2 h-1 bg-blue-600 rounded-t"])}" data-v-54e9bdcf></div></div>`);
      });
      _push(`<!--]--></div>`);
      ssrRenderVNode(_push, createVNode(resolveDynamicComponent(getTabComponent()), null, null), _parent);
      _push(`<div class="other-login mt-6 text-center" data-v-54e9bdcf><div class="divider relative my-5" data-v-54e9bdcf><span class="bg-white px-4 text-sm text-gray-500" data-v-54e9bdcf>${ssrInterpolate(_ctx.$t("other_login"))}</span><div class="absolute top-1/2 left-0 w-[calc(50%-70px)] h-px bg-gray-200" data-v-54e9bdcf></div><div class="absolute top-1/2 right-0 w-[calc(50%-70px)] h-px bg-gray-200" data-v-54e9bdcf></div></div><div class="social-login flex justify-center gap-6 mt-5" data-v-54e9bdcf><!--[-->`);
      ssrRenderList(socialIcons, (icon, index) => {
        _push(`<div class="social-icon w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-xl cursor-pointer transition-all duration-300 transform hover:-translate-y-1 hover:bg-gray-200" data-v-54e9bdcf>${ssrInterpolate(icon)}</div>`);
      });
      _push(`<!--]--></div></div></div><div class="login-footer mt-6 text-center" data-v-54e9bdcf><p class="text-sm text-gray-500" data-v-54e9bdcf>${ssrInterpolate(_ctx.$t("no_account"))} <span class="cursor-pointer register-link text-blue-600 hover:underline" data-v-54e9bdcf>${ssrInterpolate(_ctx.$t("register_now"))}</span></p></div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/login/template/template1-module/login-form.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const LoginForm = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-54e9bdcf"]]);

export { LoginForm as default };
//# sourceMappingURL=login-form-QCRqDPL7.mjs.map
