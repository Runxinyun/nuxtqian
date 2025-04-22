import { E as ElAlert } from './el-alert-Da1D364f.mjs';
import __nuxt_component_1 from './index-DWIXlG0p.mjs';
import { _ as _export_sfc, m as useState } from './server.mjs';
import { useSSRContext, defineComponent, computed, ref, mergeProps, unref } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderStyle, ssrRenderList, ssrRenderClass } from 'vue/server-renderer';
import { s as safeSettingStore } from './safesetting-5wVINyN4.mjs';
import { l as loginStore } from './index-BjIRpHlI.mjs';
import { u as useLocaleRouter } from './usePush-DCu1BBaX.mjs';
import './index-dSYMWh-4.mjs';
import './plugin-vue_export-helper-BqDg8bah.mjs';
import './icon-DoeDBwWE.mjs';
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
import 'sm-crypto';
import './useDevice-B8_3wjUn.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "auth",
  __ssrInlineRender: true,
  setup(__props) {
    const userInfo = computed(() => useState("userInfo").value);
    const setting = safeSettingStore();
    useLocaleRouter();
    const login = loginStore();
    login.getUserInfo();
    const authStatus = computed(() => {
      if (setting.isRealName === "0") {
        return "none";
      } else {
        if (setting.isRealName === "1") {
          return "personal";
        } else {
          return "enterprise";
        }
      }
    });
    const authType = ref([
      {
        name: "\u4E2A\u4EBA\u5B9E\u540D\u8BA4\u8BC1",
        icon: "mdi:account",
        class: `px-6 py-3 text-white font-semibold text-sm rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 shadow-md transform transition-all duration-300 hover:scale-105 hover:shadow-glow`
      },
      {
        name: "\u4F01\u4E1A\u5B9E\u540D\u8BA4\u8BC1",
        icon: "mdi:office-building",
        class: `px-6 py-3 text-white font-semibold text-sm rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 shadow-md transform transition-all duration-300 hover:scale-105 hover:shadow-glow`
      }
    ]);
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d;
      const _component_el_alert = ElAlert;
      const _component_icon = __nuxt_component_1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "bg-white py-8 relative" }, _attrs))} data-v-0e5a1a52><div class="absolute inset-0 bg-gradient-to-br from-blue-100 to-purple-100 opacity-20 blur-3xl -z-10" data-v-0e5a1a52></div><div class="rounded-lg bg-gray-50 border border-gray-200 p-6 md:p-8 transition-all duration-300 bg-gradient-to-r from-blue-50 to-purple-50 animate-fade-in relative overflow-hidden" data-v-0e5a1a52><div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-50 animate-shine" data-v-0e5a1a52></div>`);
      if (unref(setting).isRealName === "0") {
        _push(ssrRenderComponent(_component_el_alert, {
          title: _ctx.$t("auth.not_authenticated_notice"),
          type: "warning",
          class: "!my-6",
          description: _ctx.$t("auth.cybersecurity_law_notice"),
          "show-icon": "",
          closable: false
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="text-center mb-8" data-v-0e5a1a52><h2 class="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent flex items-center justify-center" data-v-0e5a1a52>`);
      _push(ssrRenderComponent(_component_icon, {
        name: unref(authStatus) === "none" ? "mdi:alert-circle" : "mdi:check-circle",
        class: ["w-8 h-8 mr-2", unref(authStatus) === "none" ? "text-red-500" : "text-green-500"]
      }, null, _parent));
      _push(` ${ssrInterpolate(unref(authStatus) === "none" ? _ctx.$t("auth.authentication_pending") : unref(authStatus) === "personal" ? _ctx.$t("auth.personal_auth_success") : _ctx.$t("auth.enterprise_auth_success"))}</h2><div class="h-1 w-48 mx-auto mt-3 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full" data-v-0e5a1a52></div></div>`);
      if (unref(authStatus) === "personal") {
        _push(`<div data-v-0e5a1a52><table class="w-full border-collapse rounded-lg overflow-hidden bg-white shadow-sm" data-v-0e5a1a52><thead data-v-0e5a1a52><tr class="bg-gradient-to-r from-blue-100 to-indigo-100" data-v-0e5a1a52><th class="py-3 px-4 text-left text-sm font-semibold text-gray-800" data-v-0e5a1a52>${ssrInterpolate(_ctx.$t("auth.field_1"))}</th><th class="py-3 px-4 text-left text-sm font-semibold text-gray-800" data-v-0e5a1a52>${ssrInterpolate(_ctx.$t("auth.content_1"))}</th></tr></thead><tbody data-v-0e5a1a52><tr class="border-b border-gray-200 hover:bg-blue-50 transition-colors duration-200 animate-fade-in-row" data-v-0e5a1a52><td class="py-3 px-4 text-sm text-gray-600 flex items-center" data-v-0e5a1a52>`);
        _push(ssrRenderComponent(_component_icon, {
          name: "mdi:card-account-details",
          class: "w-5 h-5 mr-2 text-blue-500"
        }, null, _parent));
        _push(` ${ssrInterpolate(_ctx.$t("auth.member_id_1"))}</td><td class="py-3 px-4 text-sm font-semibold text-gray-800" data-v-0e5a1a52>${ssrInterpolate((_a = unref(userInfo)) == null ? void 0 : _a.id)}</td></tr><tr class="border-b border-gray-200 hover:bg-blue-50 transition-colors duration-200 animate-fade-in-row" style="${ssrRenderStyle({ "animation-delay": "0.1s" })}" data-v-0e5a1a52><td class="py-3 px-4 text-sm text-gray-600 flex items-center" data-v-0e5a1a52>`);
        _push(ssrRenderComponent(_component_icon, {
          name: "mdi:account",
          class: "w-5 h-5 mr-2 text-purple-500"
        }, null, _parent));
        _push(` ${ssrInterpolate(_ctx.$t("auth.name"))}</td><td class="py-3 px-4 text-sm font-semibold text-gray-800" data-v-0e5a1a52>${ssrInterpolate((_b = unref(userInfo)) == null ? void 0 : _b.name)}</td></tr><tr class="hover:bg-blue-50 transition-colors duration-200 animate-fade-in-row" style="${ssrRenderStyle({ "animation-delay": "0.2s" })}" data-v-0e5a1a52><td class="py-3 px-4 text-sm text-gray-600 flex items-center" data-v-0e5a1a52>`);
        _push(ssrRenderComponent(_component_icon, {
          name: "mdi:check-circle",
          class: "w-5 h-5 mr-2 text-green-500"
        }, null, _parent));
        _push(` ${ssrInterpolate(_ctx.$t("auth.auth_type_1"))}</td><td class="py-3 px-4 text-sm font-semibold text-gray-800" data-v-0e5a1a52>\u4E2A\u4EBA\u8BA4\u8BC1</td></tr></tbody></table><div class="flex justify-center mt-6" data-v-0e5a1a52><button class="px-6 py-3 text-white font-semibold text-sm rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 shadow-md transform transition-all duration-300 hover:scale-105 hover:shadow-glow" data-v-0e5a1a52>`);
        _push(ssrRenderComponent(_component_icon, {
          name: "mdi:office-building",
          class: "w-5 h-5 mr-2"
        }, null, _parent));
        _push(` ${ssrInterpolate(_ctx.$t("auth.to_enterprise_auth"))}</button></div></div>`);
      } else if (unref(authStatus) === "enterprise") {
        _push(`<div data-v-0e5a1a52><table class="w-full border-collapse rounded-lg overflow-hidden bg-white shadow-sm" data-v-0e5a1a52><thead data-v-0e5a1a52><tr class="bg-gradient-to-r from-blue-100 to-indigo-100" data-v-0e5a1a52><th class="py-3 px-4 text-left text-sm font-semibold text-gray-800" data-v-0e5a1a52>${ssrInterpolate(_ctx.$t("auth.field_2"))}</th><th class="py-3 px-4 text-left text-sm font-semibold text-gray-800" data-v-0e5a1a52>${ssrInterpolate(_ctx.$t("auth.content_2"))}</th></tr></thead><tbody data-v-0e5a1a52><tr class="border-b border-gray-200 hover:bg-blue-50 transition-colors duration-200 animate-fade-in-row" data-v-0e5a1a52><td class="py-3 px-4 text-sm text-gray-600 flex items-center" data-v-0e5a1a52>`);
        _push(ssrRenderComponent(_component_icon, {
          name: "mdi:card-account-details",
          class: "w-5 h-5 mr-2 text-blue-500"
        }, null, _parent));
        _push(` ${ssrInterpolate(_ctx.$t("auth.member_id_2"))}</td><td class="py-3 px-4 text-sm font-semibold text-gray-800" data-v-0e5a1a52>${ssrInterpolate((_c = unref(userInfo)) == null ? void 0 : _c.id)}</td></tr><tr class="border-b border-gray-200 hover:bg-blue-50 transition-colors duration-200 animate-fade-in-row" style="${ssrRenderStyle({ "animation-delay": "0.1s" })}" data-v-0e5a1a52><td class="py-3 px-4 text-sm text-gray-600 flex items-center" data-v-0e5a1a52>`);
        _push(ssrRenderComponent(_component_icon, {
          name: "mdi:office-building",
          class: "w-5 h-5 mr-2 text-purple-500"
        }, null, _parent));
        _push(` ${ssrInterpolate(_ctx.$t("auth.enterprise_name"))}</td><td class="py-3 px-4 text-sm font-semibold text-gray-800" data-v-0e5a1a52>${ssrInterpolate((_d = unref(userInfo)) == null ? void 0 : _d.name)}</td></tr><tr class="hover:bg-blue-50 transition-colors duration-200 animate-fade-in-row" style="${ssrRenderStyle({ "animation-delay": "0.2s" })}" data-v-0e5a1a52><td class="py-3 px-4 text-sm text-gray-600 flex items-center" data-v-0e5a1a52>`);
        _push(ssrRenderComponent(_component_icon, {
          name: "mdi:check-circle",
          class: "w-5 h-5 mr-2 text-green-500"
        }, null, _parent));
        _push(` ${ssrInterpolate(_ctx.$t("auth.auth_type_2"))}</td><td class="py-3 px-4 text-sm font-semibold text-gray-800" data-v-0e5a1a52>${ssrInterpolate(_ctx.$t("auth.enterprise_auth_alt"))}</td></tr></tbody></table><div class="flex justify-center mt-6" data-v-0e5a1a52><button class="px-6 py-3 text-white font-semibold text-sm rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 shadow-md transform transition-all duration-300 hover:scale-105 hover:shadow-glow" data-v-0e5a1a52>`);
        _push(ssrRenderComponent(_component_icon, {
          name: "mdi:account",
          class: "w-5 h-5 mr-2"
        }, null, _parent));
        _push(` ${ssrInterpolate(_ctx.$t("auth.to_personal_auth"))}</button></div></div>`);
      } else {
        _push(`<div class="mb-8 text-center" data-v-0e5a1a52><p class="text-lg font-semibold text-gray-600 mb-4" data-v-0e5a1a52>${ssrInterpolate(_ctx.$t("auth.select_auth_type"))}</p><div class="flex flex-col sm:flex-row justify-center gap-4" data-v-0e5a1a52><!--[-->`);
        ssrRenderList(authType.value, (item, index) => {
          _push(`<button class="${ssrRenderClass(item.class)}" data-v-0e5a1a52>`);
          _push(ssrRenderComponent(_component_icon, {
            name: item.icon,
            class: "w-5 h-5 mr-2"
          }, null, _parent));
          _push(` ${ssrInterpolate(item.name)}</button>`);
        });
        _push(`<!--]--></div></div>`);
      }
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/verified-template/template1-modules/auth.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const Auth = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-0e5a1a52"]]);

export { Auth as default };
//# sourceMappingURL=auth-BodJ0Vgr.mjs.map
