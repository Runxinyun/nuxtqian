import { y as _export_sfc, a as useSysBaseConfig } from './server.mjs';
import { useSSRContext, defineComponent, ref, mergeProps, unref } from 'vue';
import { ssrRenderAttrs, ssrRenderStyle, ssrInterpolate } from 'vue/server-renderer';
import { u as useLocaleRouter } from './usePush-CgyVZNpp.mjs';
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
    ref({
      features: [
        { icon: "https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Cloudflare-Dark.svg" },
        { icon: "https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Firebase-Dark.svg" },
        { icon: "https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Azure-Dark.svg" }
      ],
      dataCenterIcon: "https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Cloudflare-Dark.svg",
      cloudIcon: "https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons/Azure-Dark.svg"
    });
    useLocaleRouter();
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "hero-section flex flex-col justify-center items-center min-h-[380px] md:min-h-[550px] relative overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 md:py-20" }, _attrs))} data-v-3bc2a5f8><div class="hero-bg absolute inset-0 bg-no-repeat bg-left-center bg-[70%] opacity-80" style="${ssrRenderStyle({ "background-image": "url('https://cache.yisu.com/www/images/cloud-server-banner.png')" })}" data-v-3bc2a5f8><div class="bg-overlay absolute inset-0 bg-gradient-to-r from-gray-900/80 via-gray-900/60 to-gray-900/80" data-v-3bc2a5f8></div></div><div class="hero-content relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-10 lg:gap-24 !w-full text-left" data-v-3bc2a5f8><div class="hero-left flex-1 text-left md:text-left" data-v-3bc2a5f8><div class="hero-header mb-8" data-v-3bc2a5f8><div class="title-group mb-4" data-v-3bc2a5f8><h1 class="hero-title text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white" data-v-3bc2a5f8>${ssrInterpolate(_ctx.$t("console_index.newsNotices"))}</h1></div></div><p class="hero-desc text-base sm:text-lg leading-relaxed mb-8 text-white/90 max-w-xl" data-v-3bc2a5f8> \u6211\u4EEC\u5C06\u5B9E\u65F6\u53D1\u5E03${ssrInterpolate(("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME"))}\u670D\u52A1\u52A8\u6001\u4E0E\u6700\u65B0\u8D44\u8BAF\uFF0C\u52A9\u529B\u60A8\u66F4\u597D\u5730\u4E86\u89E3\u548C\u4F7F\u7528${ssrInterpolate(("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME"))}\u4EA7\u54C1\u4E0E\u670D\u52A1\u3002 </p></div></div></section>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/services/announcements-template/template1-modules/banner.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const Banner = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-3bc2a5f8"]]);

export { Banner as default };
//# sourceMappingURL=banner-DWLKQ7oU.mjs.map
