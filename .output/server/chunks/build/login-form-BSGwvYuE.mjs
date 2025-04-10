import { _ as _export_sfc, f as useI18n, g as useSysBaseConfig } from './server.mjs';
import { useSSRContext, defineComponent, ref, mergeProps, unref, createVNode, resolveDynamicComponent } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrRenderVNode } from 'vue/server-renderer';
import LoginByPwd from './login-by-pwd-BS8cSA-I.mjs';
import LoginByPhone from './login-by-phone-AV_oFqNk.mjs';
import LoginByWx from './login-by-wx-n3P-pCKn.mjs';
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
import './el-form-item-C8wjoPx2.mjs';
import './constants-BgotWPAz.mjs';
import './castArray-BzmI-lz-.mjs';
import './index-BEQKTLr5.mjs';
import './index-Dh-ENxBc.mjs';
import './index-vIiNySm-.mjs';
import './_Uint8Array-kUjzH9Ob.mjs';
import './_initCloneObject-DVwTW4FS.mjs';
import './el-input-CXnFaaE0.mjs';
import './icon-DVYYh2t3.mjs';
import './typescript-D6L75muK.mjs';
import './event-BZTOGHfp.mjs';
import './el-checkbox-gMpCRgWr.mjs';
import './isEqual-Cy1aVzNF.mjs';
import './el-button-D368w8tk.mjs';
import './index-D40nx6ma.mjs';
import 'sm-crypto';
import './useDevice-B8_3wjUn.mjs';
import './usePush-BINA761h.mjs';
import './useSendCode-DIEbAjsS.mjs';
import './el-loading-BF6besZ7.mjs';
import './index-B1RbHcJD.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "login-form",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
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
      }, _attrs))} data-v-a0d9f287><div class="login-box w-full !max-h-[1000px] max-w-md bg-gradient-to-br from-white to-gray-50 backdrop-blur-md rounded-3xl p-6 sm:p-8 shadow-lg" data-v-a0d9f287><div class="login-header text-center mb-8" data-v-a0d9f287><h1 class="brand-title text-3xl sm:text-4xl font-bold mt-4 mb-2 bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent" data-v-a0d9f287>${ssrInterpolate(("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME"))}</h1><p class="subtitle text-base text-gray-500" data-v-a0d9f287>${ssrInterpolate(_ctx.$t("login_subtitle"))}</p></div><div class="login-content" data-v-a0d9f287><div class="login-tabs flex justify-around mb-6" data-v-a0d9f287><!--[-->`);
      ssrRenderList(["account", "phone", "wechat"], (tab) => {
        _push(`<div class="${ssrRenderClass([{ "text-blue-600": activeTab.value === tab }, "tab-item relative flex flex-col items-center gap-2 p-3 cursor-pointer transition-all duration-300"])}" data-v-a0d9f287><i class="${ssrRenderClass([activeTab.value === tab ? "opacity-100" : "opacity-50", "tab-icon text-2xl"])}" data-v-a0d9f287>${ssrInterpolate(getTabIcon(tab))}</i><span class="text-sm" data-v-a0d9f287>${ssrInterpolate(getTabLabel(tab))}</span><div class="${ssrRenderClass([activeTab.value === tab ? "w-5" : "w-0", "tab-line absolute bottom-0 left-1/2 transform -translate-x-1/2 h-1 bg-blue-600 rounded-t"])}" data-v-a0d9f287></div></div>`);
      });
      _push(`<!--]--></div>`);
      ssrRenderVNode(_push, createVNode(resolveDynamicComponent(getTabComponent()), null, null), _parent);
      _push(`<div class="other-login mt-6 text-center" data-v-a0d9f287><div class="divider relative my-5" data-v-a0d9f287><span class="bg-white px-4 text-sm text-gray-500" data-v-a0d9f287>${ssrInterpolate(_ctx.$t("other_login"))}</span><div class="absolute top-1/2 left-0 w-[calc(50%-70px)] h-px bg-gray-200" data-v-a0d9f287></div><div class="absolute top-1/2 right-0 w-[calc(50%-70px)] h-px bg-gray-200" data-v-a0d9f287></div></div><div class="social-login flex justify-center gap-6 mt-5" data-v-a0d9f287><!--[-->`);
      ssrRenderList(socialIcons, (icon, index) => {
        _push(`<div class="social-icon w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-xl cursor-pointer transition-all duration-300 transform hover:-translate-y-1 hover:bg-gray-200" data-v-a0d9f287>${ssrInterpolate(icon)}</div>`);
      });
      _push(`<!--]--></div></div></div><div class="login-footer mt-6 text-center" data-v-a0d9f287><p class="text-sm text-gray-500" data-v-a0d9f287>${ssrInterpolate(_ctx.$t("no_account"))} <a href="#" class="register-link text-blue-600 hover:underline" data-v-a0d9f287>${ssrInterpolate(_ctx.$t("register_now"))}</a></p></div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/login/template/template1-module/login-form.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const LoginForm = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-a0d9f287"]]);

export { LoginForm as default };
//# sourceMappingURL=login-form-BSGwvYuE.mjs.map
