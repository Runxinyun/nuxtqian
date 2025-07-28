import { useSSRContext, defineComponent, mergeProps } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderStyle } from 'vue/server-renderer';
import { K as _export_sfc } from './server.mjs';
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

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "left-brand",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "brand-section hidden lg:flex flex-[0.6] relative overflow-hidden pt-10 animate-slideInLeft",
        "data-aos": "slide-left",
        "data-aos-duration": "1000"
      }, _attrs))} data-v-61131b65><div class="brand-bg-pattern absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(59,130,246,0.1)_0%,transparent_50%)] opacity-50 animate-patternFloat" data-v-61131b65></div><div class="brand-content relative z-10 max-w-[500px] mx-auto text-gray-800" data-v-61131b65><div class="brand-logo text-center mb-8" data-v-61131b65><div class="logo-container relative inline-block" data-v-61131b65><div class="logo-glow absolute inset-[-15px] bg-[radial-gradient(circle,rgba(59,130,246,0.2)_0%,transparent_70%)] animate-glowPulse" data-v-61131b65></div></div><h1 class="brand-title text-3xl sm:text-4xl font-bold my-2 bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent" data-v-61131b65>${ssrInterpolate(_ctx.$t("brand_subtitle"))}</h1></div><div class="brand-features mb-8" data-v-61131b65><div class="feature-item flex items-start mb-4 p-4 bg-gray-100 rounded-xl shadow-md transition-all duration-300 hover:bg-blue-50 hover:shadow-lg" data-aos="fade-up" data-aos-delay="100" data-v-61131b65><div class="feature-icon relative w-10 h-10 mr-4 flex items-center justify-center bg-blue-100 rounded-lg" data-v-61131b65><i class="icon text-xl z-10" data-v-61131b65>\u26A1</i><div class="icon-glow absolute inset-0 bg-[radial-gradient(circle,rgba(59,130,246,0.3)_0%,transparent_70%)] animate-iconGlow" data-v-61131b65></div></div><div class="feature-text" data-v-61131b65><h3 class="text-base sm:text-lg font-semibold mb-1 text-gray-900" data-v-61131b65>${ssrInterpolate(_ctx.$t("feature_high_performance_title"))}</h3><p class="text-sm opacity-80 leading-relaxed text-gray-600" data-v-61131b65>${ssrInterpolate(_ctx.$t("feature_high_performance_desc"))}</p></div></div><div class="feature-item flex items-start mb-4 p-4 bg-gray-100 rounded-xl shadow-md transition-all duration-300 hover:bg-blue-50 hover:shadow-lg" data-aos="fade-up" data-aos-delay="200" data-v-61131b65><div class="feature-icon relative w-10 h-10 mr-4 flex items-center justify-center bg-green-100 rounded-lg" data-v-61131b65><i class="icon text-xl z-10" data-v-61131b65>\u{1F6E1}\uFE0F</i><div class="icon-glow absolute inset-0 bg-[radial-gradient(circle,rgba(34,197,94,0.3)_0%,transparent_70%)] animate-iconGlow" data-v-61131b65></div></div><div class="feature-text" data-v-61131b65><h3 class="text-base sm:text-lg font-semibold mb-1 text-gray-900" data-v-61131b65>${ssrInterpolate(_ctx.$t("feature_security_title"))}</h3><p class="text-sm opacity-80 leading-relaxed text-gray-600" data-v-61131b65>${ssrInterpolate(_ctx.$t("feature_security_desc"))}</p></div></div><div class="feature-item flex items-start mb-4 p-4 bg-gray-100 rounded-xl shadow-md transition-all duration-300 hover:bg-blue-50 hover:shadow-lg" data-aos="fade-up" data-aos-delay="300" data-v-61131b65><div class="feature-icon relative w-10 h-10 mr-4 flex items-center justify-center bg-yellow-100 rounded-lg" data-v-61131b65><i class="icon text-xl z-10" data-v-61131b65>\u{1F504}</i><div class="icon-glow absolute inset-0 bg-[radial-gradient(circle,rgba(234,179,8,0.3)_0%,transparent_70%)] animate-iconGlow" data-v-61131b65></div></div><div class="feature-text" data-v-61131b65><h3 class="text-base sm:text-lg font-semibold mb-1 text-gray-900" data-v-61131b65>${ssrInterpolate(_ctx.$t("feature_scalability_title"))}</h3><p class="text-sm opacity-80 leading-relaxed text-gray-600" data-v-61131b65>${ssrInterpolate(_ctx.$t("feature_scalability_desc"))}</p></div></div></div><div class="brand-stats grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-4" data-v-61131b65><div class="stat-item text-center p-4 bg-gray-200 rounded-xl shadow-md" data-aos="zoom-in" data-aos-delay="400" data-v-61131b65><div class="stat-value text-2xl sm:text-3xl font-bold mb-1 flex items-center justify-center text-gray-900" data-v-61131b65> 99.99<span class="percent text-lg sm:text-xl ml-1 text-blue-600" data-v-61131b65>%</span></div><div class="stat-label text-sm opacity-80 mb-2 text-gray-700" data-v-61131b65>${ssrInterpolate(_ctx.$t("stat_availability"))}</div><div class="stat-bar h-1 bg-gray-300 rounded-full overflow-hidden" data-v-61131b65><div class="stat-progress h-full bg-blue-600 rounded-full transition-all duration-1000" style="${ssrRenderStyle({ "width": "99.99%" })}" data-v-61131b65></div></div></div><div class="stat-item text-center p-4 bg-gray-200 rounded-xl shadow-md" data-aos="zoom-in" data-aos-delay="500" data-v-61131b65><div class="stat-value text-2xl sm:text-3xl font-bold mb-1 flex items-center justify-center text-gray-900" data-v-61131b65> 1000<span class="plus text-lg sm:text-xl ml-1 text-green-600" data-v-61131b65>+</span></div><div class="stat-label text-sm opacity-80 mb-2 text-gray-700" data-v-61131b65>${ssrInterpolate(_ctx.$t("stat_users"))}</div><div class="stat-bar h-1 bg-gray-300 rounded-full overflow-hidden" data-v-61131b65><div class="stat-progress h-full bg-green-600 rounded-full transition-all duration-1000" style="${ssrRenderStyle({ "width": "85%" })}" data-v-61131b65></div></div></div><div class="stat-item text-center p-4 bg-gray-200 rounded-xl shadow-md" data-aos="zoom-in" data-aos-delay="600" data-v-61131b65><div class="stat-value text-2xl sm:text-3xl font-bold mb-1 text-gray-900" data-v-61131b65>24/7</div><div class="stat-label text-sm opacity-80 mb-2 text-gray-700" data-v-61131b65>${ssrInterpolate(_ctx.$t("stat_support"))}</div><div class="stat-bar h-1 bg-gray-300 rounded-full overflow-hidden" data-v-61131b65><div class="stat-progress h-full bg-yellow-600 rounded-full transition-all duration-1000" style="${ssrRenderStyle({ "width": "100%" })}" data-v-61131b65></div></div></div></div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/regist/template/template1-module/left-brand.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const LeftBrand = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-61131b65"]]);

export { LeftBrand as default };
//# sourceMappingURL=left-brand-Lzee_uaI.mjs.map
