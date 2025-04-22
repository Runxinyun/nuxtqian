import { E as ElDivider } from './el-divider-rqPm_q6D.mjs';
import { E as ElAvatar } from './el-avatar-DgaHcy0i.mjs';
import __nuxt_component_1 from './index-DWIXlG0p.mjs';
import { _ as _export_sfc, m as useState } from './server.mjs';
import { useSSRContext, defineComponent, computed, mergeProps, withCtx, unref, createTextVNode, toDisplayString } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderClass } from 'vue/server-renderer';
import { l as loginStore } from './index-BjIRpHlI.mjs';
import { s as safeSettingStore } from './safesetting-5wVINyN4.mjs';
import { u as useDateFormat } from './index-DGORNb70.mjs';
import './plugin-vue_export-helper-BqDg8bah.mjs';
import './index-dSYMWh-4.mjs';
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
  __name: "safe",
  __ssrInlineRender: true,
  setup(__props) {
    loginStore();
    const setting = safeSettingStore();
    const userInfo = computed(() => useState("userInfo").value);
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d, _e;
      const _component_el_divider = ElDivider;
      const _component_el_avatar = ElAvatar;
      const _component_icon = __nuxt_component_1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-white py-5" }, _attrs))} data-v-8d21f5c8><div class="rounded-lg bg-gray-50 border border-gray-200 p-6 md:p-8 transition-all duration-300 bg-gradient-to-r from-blue-50 to-purple-50" data-v-8d21f5c8><h2 class="text-xl md:text-2xl font-bold text-gray-800 flex items-center" data-v-8d21f5c8>${ssrInterpolate(_ctx.$t("safe.user_info"))}</h2>`);
      _push(ssrRenderComponent(_component_el_divider, null, null, _parent));
      _push(`<div class="flex flex-col md:flex-row items-center md:items-start gap-6" data-v-8d21f5c8>`);
      _push(ssrRenderComponent(_component_el_avatar, {
        alt: _ctx.$t("safe.user_avatar"),
        size: 80
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a2, _b2;
          if (_push2) {
            _push2(`${ssrInterpolate((_a2 = unref(userInfo)) == null ? void 0 : _a2.name)}`);
          } else {
            return [
              createTextVNode(toDisplayString((_b2 = unref(userInfo)) == null ? void 0 : _b2.name), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full" data-v-8d21f5c8><div data-v-8d21f5c8><p class="text-sm text-gray-600 flex items-center" data-v-8d21f5c8>`);
      _push(ssrRenderComponent(_component_icon, {
        name: "mdi:card-account-details",
        class: "w-5 h-5 mr-2 text-blue-500"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("safe.member_id"))}</p><p class="text-lg font-semibold text-gray-800" data-v-8d21f5c8>${ssrInterpolate((_a = unref(userInfo)) == null ? void 0 : _a.id)}</p></div><div data-v-8d21f5c8><p class="text-sm text-gray-600 flex items-center" data-v-8d21f5c8>`);
      _push(ssrRenderComponent(_component_icon, {
        name: "mdi:calendar",
        class: "w-5 h-5 mr-2 text-blue-500"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("safe.last_login_time"))}</p><p class="text-lg font-semibold text-gray-800" data-v-8d21f5c8>${ssrInterpolate(("useDateFormat" in _ctx ? _ctx.useDateFormat : unref(useDateFormat))((_b = unref(userInfo)) == null ? void 0 : _b.lastLoginTime, "YYYY-MM-DD HH:mm:ss"))}</p></div><div data-v-8d21f5c8><p class="text-sm text-gray-600 flex items-center" data-v-8d21f5c8>`);
      _push(ssrRenderComponent(_component_icon, {
        name: "mdi:shield-check",
        class: "w-5 h-5 mr-2 text-blue-500"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("safe.security_level_high"))}</p><div class="mt-1 w-32 h-2 bg-gray-200 rounded-full overflow-hidden" data-v-8d21f5c8><div class="h-full w-full bg-gradient-to-r from-green-500 to-green-600 rounded-full shadow-sm transform transition-all duration-300 hover:scale-105" data-v-8d21f5c8></div></div></div></div></div></div><div class="mt-8 space-y-6" data-v-8d21f5c8><div class="rounded-lg bg-gray-50 border border-gray-200 p-6 transition-all duration-300" data-v-8d21f5c8><h3 class="text-lg md:text-xl font-bold text-gray-800 flex items-center" data-v-8d21f5c8>${ssrInterpolate(_ctx.$t("safe.basic_settings"))}</h3>`);
      _push(ssrRenderComponent(_component_el_divider, null, null, _parent));
      _push(`<div class="space-y-4" data-v-8d21f5c8><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4" data-v-8d21f5c8><div class="flex items-start gap-3" data-v-8d21f5c8>`);
      _push(ssrRenderComponent(_component_icon, {
        name: "simple-icons:wechat",
        class: "w-6 h-6 text-green-500"
      }, null, _parent));
      _push(`<div data-v-8d21f5c8><p class="text-sm font-semibold text-gray-800" data-v-8d21f5c8>${ssrInterpolate(_ctx.$t("safe.wechat_notification_binding"))} <span class="text-red-500" data-v-8d21f5c8>${ssrInterpolate(_ctx.$t("safe.not_bound_1"))}</span></p><p class="text-xs text-gray-600" data-v-8d21f5c8>${ssrInterpolate(_ctx.$t("safe.wechat_binding_tip"))}</p></div></div><button class="px-4 py-2 text-white text-sm rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 transform transition-all duration-300 hover:scale-105" data-v-8d21f5c8>${ssrInterpolate(_ctx.$t("safe.bind_now_1"))}</button></div><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4" data-v-8d21f5c8><div class="flex items-start gap-3" data-v-8d21f5c8>`);
      _push(ssrRenderComponent(_component_icon, {
        name: "mdi:email",
        class: "w-6 h-6 text-blue-500"
      }, null, _parent));
      _push(`<div data-v-8d21f5c8><p class="text-sm font-semibold text-gray-800" data-v-8d21f5c8>${ssrInterpolate(_ctx.$t("safe.email_binding"))} <span class="text-red-500" data-v-8d21f5c8>${ssrInterpolate(_ctx.$t("safe.not_bound_2"))}</span></p><p class="text-xs text-gray-600" data-v-8d21f5c8>${ssrInterpolate(_ctx.$t("safe.email_binding_tip"))}</p></div></div><button class="px-4 py-2 text-white text-sm rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 transform transition-all duration-300 hover:scale-105" data-v-8d21f5c8>${ssrInterpolate(_ctx.$t("safe.bind_now_2"))}</button></div><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4" data-v-8d21f5c8><div class="flex items-start gap-3" data-v-8d21f5c8>`);
      _push(ssrRenderComponent(_component_icon, {
        name: "mdi:lock",
        class: "w-6 h-6 text-purple-500"
      }, null, _parent));
      _push(`<div data-v-8d21f5c8><p class="text-sm font-semibold text-gray-800" data-v-8d21f5c8>${ssrInterpolate(_ctx.$t("safe.security_lock"))} <span class="text-green-500" data-v-8d21f5c8>${ssrInterpolate(_ctx.$t("safe.enabled"))}</span></p><p class="text-xs text-gray-600" data-v-8d21f5c8>${ssrInterpolate(_ctx.$t("safe.security_lock_tip"))}</p></div></div><button class="px-4 py-2 text-white text-sm rounded-lg bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 transform transition-all duration-300 hover:scale-105" data-v-8d21f5c8>${ssrInterpolate(_ctx.$t("safe.disable"))}</button></div></div></div><div class="rounded-lg bg-gray-50 border border-gray-200 p-6 transition-all duration-300 hover:" data-v-8d21f5c8><h3 class="text-lg md:text-xl font-bold text-gray-800 flex items-center" data-v-8d21f5c8>${ssrInterpolate(_ctx.$t("safe.login_methods"))}</h3>`);
      _push(ssrRenderComponent(_component_el_divider, null, null, _parent));
      _push(`<div class="space-y-4" data-v-8d21f5c8><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4" data-v-8d21f5c8><div class="flex items-start gap-3" data-v-8d21f5c8>`);
      _push(ssrRenderComponent(_component_icon, {
        name: "mdi:cellphone",
        class: "w-6 h-6 text-blue-500"
      }, null, _parent));
      _push(`<div data-v-8d21f5c8><p class="text-sm font-semibold text-gray-800" data-v-8d21f5c8>${ssrInterpolate(_ctx.$t("safe.phone_binding"))}</p><p class="${ssrRenderClass([((_c = unref(userInfo)) == null ? void 0 : _c.phone) ? "text-green-500" : "text-red-500", "text-xs"])}" data-v-8d21f5c8>${ssrInterpolate(((_d = unref(userInfo)) == null ? void 0 : _d.phone) ? _ctx.$t("safe.phone_bound") : _ctx.$t("safe.phone_not_bound_tip"))}</p></div></div><button class="px-4 py-2 text-white text-sm rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 transform transition-all duration-300 hover:scale-105" data-v-8d21f5c8>${ssrInterpolate(((_e = unref(userInfo)) == null ? void 0 : _e.phone) ? _ctx.$t("safe.modify_1") : _ctx.$t("safe.bind_now_3"))}</button></div><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4" data-v-8d21f5c8><div class="flex items-start gap-3" data-v-8d21f5c8>`);
      _push(ssrRenderComponent(_component_icon, {
        name: "mdi:key",
        class: "w-6 h-6 text-purple-500"
      }, null, _parent));
      _push(`<div data-v-8d21f5c8><p class="text-sm font-semibold text-gray-800" data-v-8d21f5c8>${ssrInterpolate(_ctx.$t("safe.login_password"))}</p><p class="text-xs text-gray-600" data-v-8d21f5c8>${ssrInterpolate(_ctx.$t("safe.password_security_tip"))}</p></div></div><button class="px-4 py-2 text-white text-sm rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 transform transition-all duration-300 hover:scale-105" data-v-8d21f5c8>${ssrInterpolate(_ctx.$t("safe.modify_2"))}</button></div><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4" data-v-8d21f5c8><div class="flex items-start gap-3" data-v-8d21f5c8>`);
      _push(ssrRenderComponent(_component_icon, {
        name: "simple-icons:wechat",
        class: "w-6 h-6 text-green-500"
      }, null, _parent));
      _push(`<div data-v-8d21f5c8><p class="text-sm font-semibold text-gray-800" data-v-8d21f5c8>${ssrInterpolate(_ctx.$t("safe.wechat_login_binding"))}</p><p class="text-xs text-gray-600" data-v-8d21f5c8>${ssrInterpolate(_ctx.$t("safe.wechat_login_tip"))}</p></div></div><button class="px-4 py-2 text-white text-sm rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 transform transition-all duration-300 hover:scale-105" data-v-8d21f5c8>${ssrInterpolate(_ctx.$t("safe.bind_now_4"))}</button></div></div></div><div class="rounded-lg bg-gray-50 border border-gray-200 p-6 transition-all duration-300 hover:" data-v-8d21f5c8><h3 class="text-lg md:text-xl font-bold text-gray-800 flex items-center" data-v-8d21f5c8>${ssrInterpolate(_ctx.$t("safe.real_name_authentication"))}</h3>`);
      _push(ssrRenderComponent(_component_el_divider, null, null, _parent));
      _push(`<div class="space-y-4" data-v-8d21f5c8><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4" data-v-8d21f5c8><div class="flex items-start gap-3" data-v-8d21f5c8>`);
      _push(ssrRenderComponent(_component_icon, {
        name: "mdi:account",
        class: "w-6 h-6 text-blue-500"
      }, null, _parent));
      _push(`<div data-v-8d21f5c8><p class="text-sm font-semibold text-gray-800" data-v-8d21f5c8>${ssrInterpolate(_ctx.$t("safe.personal_real_name"))}</p><p class="text-xs text-gray-600" data-v-8d21f5c8>${ssrInterpolate(_ctx.$t("safe.real_name_status_1"))}\uFF1A <span class="${ssrRenderClass(
        unref(setting).isRealName === "0" ? "text-red-500" : unref(setting).isRealName === "1" ? `text-green-500` : `text-red-500`
      )}" data-v-8d21f5c8>${ssrInterpolate(unref(setting).isRealName === "0" ? _ctx.$t("safe.not_verified_1") : unref(setting).isRealName === "1" ? `${_ctx.$t("safe.verified_1")}` : `${_ctx.$t("safe.not_verified_2")}`)}</span></p></div></div><div data-v-8d21f5c8><button class="px-4 py-2 text-white text-sm rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 transform transition-all duration-300 hover:scale-105" data-v-8d21f5c8>${ssrInterpolate(unref(setting).isRealName === "0" ? _ctx.$t("safe.authenticate_now_1") : unref(setting).isRealName === "1" ? `${_ctx.$t("safe.view_1")}` : `${_ctx.$t("safe.authenticate_now_2")}`)}</button></div></div><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4" data-v-8d21f5c8><div class="flex items-start gap-3" data-v-8d21f5c8>`);
      _push(ssrRenderComponent(_component_icon, {
        name: "mdi:office-building",
        class: "w-6 h-6 text-purple-500"
      }, null, _parent));
      _push(`<div data-v-8d21f5c8><p class="text-sm font-semibold text-gray-800" data-v-8d21f5c8>${ssrInterpolate(_ctx.$t("safe.enterprise_real_name"))}</p><p class="text-xs text-gray-600" data-v-8d21f5c8>${ssrInterpolate(_ctx.$t("safe.real_name_status_2"))}\uFF1A <span class="${ssrRenderClass(
        unref(setting).isRealName === "0" ? "text-red-500" : unref(setting).isRealName === "1" ? `text-red-500` : `text-green-500`
      )}" data-v-8d21f5c8>${ssrInterpolate(unref(setting).isRealName === "0" ? _ctx.$t("safe.not_verified_3") : unref(setting).isRealName === "1" ? `${_ctx.$t("safe.not_verified_4")}` : `${_ctx.$t("safe.verified_2")}`)}</span></p></div></div><button class="px-4 py-2 text-white text-sm rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 transform transition-all duration-300 hover:scale-105" data-v-8d21f5c8>${ssrInterpolate(unref(setting).isRealName === "0" ? _ctx.$t("safe.authenticate_now_3") : unref(setting).isRealName === "1" ? `${_ctx.$t("safe.authenticate_now_4")}` : `${_ctx.$t("safe.view_2")}`)}</button></div></div></div><div class="rounded-lg bg-gray-50 border border-gray-200 p-6 transition-all duration-300 hover:" data-v-8d21f5c8><h3 class="text-lg md:text-xl font-bold text-gray-800 flex items-center" data-v-8d21f5c8>${ssrInterpolate(_ctx.$t("safe.service_cancellation"))}</h3>`);
      _push(ssrRenderComponent(_component_el_divider, null, null, _parent));
      _push(`<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4" data-v-8d21f5c8><div class="flex items-start gap-3" data-v-8d21f5c8>`);
      _push(ssrRenderComponent(_component_icon, {
        name: "mdi:account-remove",
        class: "w-6 h-6 text-red-500"
      }, null, _parent));
      _push(`<div data-v-8d21f5c8><p class="text-sm font-semibold text-gray-800" data-v-8d21f5c8>${ssrInterpolate(_ctx.$t("safe.account_cancellation"))}</p><p class="text-xs text-gray-600" data-v-8d21f5c8>${ssrInterpolate(_ctx.$t("safe.account_cancellation_tip"))}</p></div></div><button class="px-4 py-2 text-white text-sm rounded-lg bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 transform transition-all duration-300 hover:scale-105" data-v-8d21f5c8>${ssrInterpolate(_ctx.$t("safe.cancel_now"))}</button></div></div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/safesetting-template/template1-modules/safe.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const Safe = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-8d21f5c8"]]);

export { Safe as default };
//# sourceMappingURL=safe-Bflh1Ien.mjs.map
