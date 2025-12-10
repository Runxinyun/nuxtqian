import { y as _export_sfc, z as useLocalePath, _ as __nuxt_component_1 } from './server.mjs';
import { _ as __nuxt_component_1$1 } from './nuxt-link-BXBDk_Gw.mjs';
import { useSSRContext, defineComponent, ref, mergeProps, unref, withCtx, createVNode, createTextVNode, toDisplayString } from 'vue';
import { ssrRenderAttrs, ssrRenderStyle, ssrInterpolate, ssrRenderComponent, ssrRenderAttr } from 'vue/server-renderer';
import { u as useLocaleRouter } from './usePush-D2ZoWtcI.mjs';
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
  __name: "banner",
  __ssrInlineRender: true,
  setup(__props) {
    useLocaleRouter();
    const cloudServerIntro = ref({
      features: [
        { icon: "https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Cloudflare-Dark.svg" },
        { icon: "https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Firebase-Dark.svg" },
        { icon: "https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Azure-Dark.svg" }
      ],
      dataCenterIcon: "https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Cloudflare-Dark.svg",
      cloudIcon: "https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Azure-Dark.svg"
    });
    const localePath = useLocalePath();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_1;
      const _component_NuxtLink = __nuxt_component_1$1;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "hero-section relative overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 md:py-20" }, _attrs))} data-v-4a9b9e2c><div class="hero-bg absolute inset-0 bg-no-repeat bg-left-center bg-[70%] opacity-80" style="${ssrRenderStyle({ "background-image": "url('https://cache.yisu.com/www/images/cloud-server-banner.png')" })}" data-v-4a9b9e2c><div class="bg-overlay absolute inset-0 bg-gradient-to-r from-gray-900/80 via-gray-900/60 to-gray-900/80" data-v-4a9b9e2c></div></div><div class="hero-content relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-10 lg:gap-24" data-v-4a9b9e2c><div class="hero-left flex-1 text-left md:text-left" data-v-4a9b9e2c><div class="hero-header mb-8" data-v-4a9b9e2c><div class="title-group mb-4" data-v-4a9b9e2c><span class="title-label inline-block text-sm font-medium uppercase tracking-wide text-white/70 mb-2" data-v-4a9b9e2c>${ssrInterpolate(_ctx.$t("cloudServerIntroTitleLabel"))}</span><h1 class="hero-title text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white" data-v-4a9b9e2c>${ssrInterpolate(_ctx.$t("dedicatedCloudServer"))}</h1></div><div class="hero-tags flex gap-3 mt-5" data-v-4a9b9e2c><span class="hero-tag px-4 py-1.5 bg-white/10 rounded-full text-sm font-medium text-white/90 backdrop-blur-md" data-v-4a9b9e2c>${ssrInterpolate(_ctx.$t("cloudServerIntroTag1"))}</span><span class="hero-tag px-4 py-1.5 bg-white/10 rounded-full text-sm font-medium text-white/90 backdrop-blur-md" data-v-4a9b9e2c>${ssrInterpolate(_ctx.$t("cloudServerIntroTag2"))}</span><span class="hero-tag px-4 py-1.5 bg-white/10 rounded-full text-sm font-medium text-white/90 backdrop-blur-md" data-v-4a9b9e2c>${ssrInterpolate(_ctx.$t("cloudServerIntroTag3"))}</span></div></div><p class="hero-desc text-base sm:text-lg leading-relaxed mb-8 text-white/90 max-w-xl" data-v-4a9b9e2c>${ssrInterpolate(_ctx.$t("cloudServerIntroDescription"))}</p><div class="hero-features flex flex-col md:flex-row gap-6 mb-10" data-v-4a9b9e2c><div class="hero-feature flex items-center gap-2 px-5 py-2.5 bg-white/10 rounded-xl backdrop-blur-md transition-all duration-300 hover:bg-white/15 hover:-translate-y-0.5" data-v-4a9b9e2c>`);
      _push(ssrRenderComponent(_component_Icon, { name: "mdi:clock-fast" }, null, _parent));
      _push(`<span class="text-sm text-white/90" data-v-4a9b9e2c>${ssrInterpolate(_ctx.$t("cloudServerIntroFeature1Text"))}</span></div><div class="hero-feature flex items-center gap-2 px-5 py-2.5 bg-white/10 rounded-xl backdrop-blur-md transition-all duration-300 hover:bg-white/15 hover:-translate-y-0.5" data-v-4a9b9e2c>`);
      _push(ssrRenderComponent(_component_Icon, { name: "mdi:shield-lock" }, null, _parent));
      _push(`<span class="text-sm text-white/90" data-v-4a9b9e2c>${ssrInterpolate(_ctx.$t("cloudServerIntroFeature2Text"))}</span></div><div class="hero-feature flex items-center gap-2 px-5 py-2.5 bg-white/10 rounded-xl backdrop-blur-md transition-all duration-300 hover:bg-white/15 hover:-translate-y-0.5" data-v-4a9b9e2c>`);
      _push(ssrRenderComponent(_component_Icon, { name: "mdi:headset" }, null, _parent));
      _push(`<span class="text-sm text-white/90" data-v-4a9b9e2c>${ssrInterpolate(_ctx.$t("cloudServerIntroFeature3Text"))}</span></div></div><div class="hero-buttons flex flex-col sm:flex-row gap-4" data-v-4a9b9e2c>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/products/dedicatedCloudServer-buy"),
        class: "primary-button flex items-center justify-center gap-2 px-8 py-4 bg-white text-blue-800 font-semibold rounded-xl shadow-md hover:bg-gray-100 hover:shadow-lg transition-all duration-300"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<button data-v-4a9b9e2c${_scopeId}>${ssrInterpolate(_ctx.$t("cloudServerIntroPrimaryButton"))} <span class="button-icon text-lg transition-transform duration-300 group-hover:translate-x-1" data-v-4a9b9e2c${_scopeId}>\u2192</span></button>`);
          } else {
            return [
              createVNode("button", null, [
                createTextVNode(toDisplayString(_ctx.$t("cloudServerIntroPrimaryButton")) + " ", 1),
                createVNode("span", { class: "button-icon text-lg transition-transform duration-300 group-hover:translate-x-1" }, "\u2192")
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/products/dedicatedCloudServer-buy"),
        class: "outline-button flex items-center justify-center gap-2 px-8 py-4 bg-transparent text-white border-2 border-white/50 rounded-xl hover:border-white hover:bg-white/10 transition-all duration-300"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<button data-v-4a9b9e2c${_scopeId}>${ssrInterpolate(_ctx.$t("cloudServerIntroOutlineButton"))} <span class="button-icon text-lg transition-transform duration-300 group-hover:translate-y-1" data-v-4a9b9e2c${_scopeId}>\u2193</span></button>`);
          } else {
            return [
              createVNode("button", null, [
                createTextVNode(toDisplayString(_ctx.$t("cloudServerIntroOutlineButton")) + " ", 1),
                createVNode("span", { class: "button-icon text-lg transition-transform duration-300 group-hover:translate-y-1" }, "\u2193")
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div class="hero-right relative w-full max-w-md aspect-[4/3] mx-auto hidden md:block" data-v-4a9b9e2c><div class="server-illustration relative w-full max-w-xs h-80 mx-auto flex items-center justify-center" data-v-4a9b9e2c><div class="data-center absolute top-1/5 right-1/5" data-v-4a9b9e2c><img${ssrRenderAttr("src", cloudServerIntro.value.dataCenterIcon)}${ssrRenderAttr("alt", _ctx.$t("cloudServerIntroFeature1Alt"))}${ssrRenderAttr("aria-label", _ctx.$t("cloudServerIntroFeature1Alt"))} class="data-center-icon w-1/4 max-w-24 brightness-0 invert animate-[float_6s_ease-in-out_infinite]" data-v-4a9b9e2c></div><div class="pulse-ring absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 border-2 border-blue-500/50 rounded-full animate-[pulse_2s_ease-out_infinite]" data-v-4a9b9e2c></div><div class="cloud-computing absolute bottom-1/5 left-1/5" data-v-4a9b9e2c><img${ssrRenderAttr("src", cloudServerIntro.value.cloudIcon)}${ssrRenderAttr("alt", _ctx.$t("cloudServerIntroFeature2Alt"))}${ssrRenderAttr("aria-label", _ctx.$t("cloudServerIntroFeature2Alt"))} class="cloud-icon w-1/4 max-w-24 brightness-0 invert animate-[float_7s_ease-in-out_infinite_reverse]" data-v-4a9b9e2c></div><div class="data-flow absolute inset-0 bg-gradient-to-br from-transparent via-blue-500/30 to-transparent animate-[dataFlow_2s_linear_infinite]" data-v-4a9b9e2c></div></div></div></div></section>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/dedicatedCloudServer/template1-modules/banner.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const MyBanner = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-4a9b9e2c"]]);

export { MyBanner as default };
//# sourceMappingURL=banner-oTLeRfFB.mjs.map
