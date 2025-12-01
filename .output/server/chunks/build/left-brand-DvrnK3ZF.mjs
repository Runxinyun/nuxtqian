import { useSSRContext, defineComponent, mergeProps } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrRenderAttr, ssrRenderClass, ssrInterpolate, ssrRenderStyle } from 'vue/server-renderer';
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
    const featureList = [
      {
        icon: "\u26A1",
        iconBgClass: "bg-blue-100",
        glowBgClass: "bg-[radial-gradient(circle,rgba(59,130,246,0.3)_0%,transparent_70%)]",
        titleKey: "feature_high_performance_title",
        descKey: "feature_high_performance_desc",
        delay: 100
      },
      {
        icon: "\u{1F6E1}\uFE0F",
        iconBgClass: "bg-green-100",
        glowBgClass: "bg-[radial-gradient(circle,rgba(34,197,94,0.3)_0%,transparent_70%)]",
        titleKey: "feature_security_title",
        descKey: "feature_security_desc",
        delay: 200
      },
      {
        icon: "\u{1F504}",
        iconBgClass: "bg-yellow-100",
        glowBgClass: "bg-[radial-gradient(circle,rgba(234,179,8,0.3)_0%,transparent_70%)]",
        titleKey: "feature_scalability_title",
        descKey: "feature_scalability_desc",
        delay: 300
      },
      {
        icon: "\u{1F310}",
        // 更新图标
        iconBgClass: "bg-purple-100",
        // 更新背景色
        glowBgClass: "bg-[radial-gradient(circle,rgba(129,140,248,0.3)_0%,transparent_70%)]",
        // 更新渐变背景
        titleKey: "\u5168\u7403\u8986\u76D6",
        descKey: "\u63D0\u4F9B\u5168\u7403\u8303\u56F4\u5185\u7684\u9AD8\u6548\u8D44\u6E90\u5206\u914D\u548C\u652F\u6301\u3002",
        delay: 400
      }
    ];
    const statList = [
      {
        value: "99.99",
        suffix: "%",
        suffixClass: "text-blue-600",
        labelKey: "stat_availability",
        progressWidth: "99.99%",
        barColorClass: "bg-blue-600",
        delay: 400
      },
      {
        value: "1000",
        suffix: "+",
        suffixClass: "text-green-600",
        labelKey: "stat_users",
        progressWidth: "85%",
        barColorClass: "bg-green-600",
        delay: 500
      },
      {
        value: "24/7",
        labelKey: "stat_support",
        progressWidth: "100%",
        barColorClass: "bg-yellow-600",
        delay: 600
      }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "brand-sectionhidden hidden md:block lg:flex flex-[0.6] relative overflow-hidden animate-slideInLeft",
        "data-aos": "slide-left",
        "data-aos-duration": "1000"
      }, _attrs))} data-v-e952db2c><div class="brand-content relative z-10 max-w-[500px] mx-auto text-gray-800 flex flex-col" data-v-e952db2c><div class="brand-features mb-6" data-v-e952db2c><!--[-->`);
      ssrRenderList(featureList, (item) => {
        _push(`<div class="feature-item flex items-start mb-4 p-4 bg-gray-100 rounded-xl shadow-md transition-all duration-300 hover:bg-blue-50 hover:shadow-lg" data-aos="fade-up"${ssrRenderAttr("data-aos-delay", item.delay)} data-v-e952db2c><div class="${ssrRenderClass([item.iconBgClass, "feature-icon relative w-10 h-10 mr-4 flex items-center justify-center rounded-lg"])}" data-v-e952db2c><i class="icon text-xl z-10" data-v-e952db2c>${ssrInterpolate(item.icon)}</i><div class="${ssrRenderClass([item.glowBgClass, "icon-glow absolute inset-0 animate-iconGlow"])}" data-v-e952db2c></div></div><div class="feature-text" data-v-e952db2c><h3 class="text-base sm:text-lg font-semibold mb-1 text-gray-900" data-v-e952db2c>${ssrInterpolate(_ctx.$t(item.titleKey))}</h3><p class="text-sm opacity-80 leading-relaxed text-gray-600" data-v-e952db2c>${ssrInterpolate(_ctx.$t(item.descKey))}</p></div></div>`);
      });
      _push(`<!--]--></div><div class="brand-stats grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-4" data-v-e952db2c><!--[-->`);
      ssrRenderList(statList, (stat) => {
        _push(`<div class="stat-item text-center p-4 bg-gray-200 rounded-xl shadow-md" data-aos="zoom-in"${ssrRenderAttr("data-aos-delay", stat.delay)} data-v-e952db2c><div class="stat-value text-2xl sm:text-3xl font-bold mb-1 flex items-center justify-center text-gray-900" data-v-e952db2c><span data-v-e952db2c>${ssrInterpolate(stat.value)}</span>`);
        if (stat.suffix) {
          _push(`<span class="${ssrRenderClass([stat.suffixClass, "text-lg sm:text-xl ml-1"])}" data-v-e952db2c>${ssrInterpolate(stat.suffix)}</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="stat-label text-sm opacity-80 mb-2 text-gray-700" data-v-e952db2c>${ssrInterpolate(_ctx.$t(stat.labelKey))}</div><div class="stat-bar h-1 bg-gray-300 rounded-full overflow-hidden" data-v-e952db2c><div class="${ssrRenderClass([stat.barColorClass, "stat-progress h-full rounded-full transition-all duration-1000"])}" style="${ssrRenderStyle({ width: stat.progressWidth })}" data-v-e952db2c></div></div></div>`);
      });
      _push(`<!--]--></div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/regist/template/template1-module/left-brand.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const LeftBrand = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-e952db2c"]]);

export { LeftBrand as default };
//# sourceMappingURL=left-brand-DvrnK3ZF.mjs.map
