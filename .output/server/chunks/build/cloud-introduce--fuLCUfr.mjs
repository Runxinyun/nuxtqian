import __nuxt_component_1 from './index-DbREshwJ.mjs';
import { useSSRContext, defineComponent, ref, mergeProps } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import MyBanner from './banner-DVi7blD_.mjs';
import { _ as _export_sfc, f as useI18n } from './server.mjs';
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
import './usePush-BINA761h.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "cloud-introduce",
  __ssrInlineRender: true,
  setup(__props) {
    useI18n();
    const features = ref([
      { icon: "carbon:container-software" },
      // Docker
      { icon: "carbon:data-base" },
      // MySQL
      { icon: "carbon:container-services" },
      // Docker
      { icon: "carbon:terminal" }
      // Linux
    ]);
    const plans = ref({
      items: [
        {
          specs: [
            { icon: "carbon:kubernetes" },
            // Kubernetes
            { icon: "carbon:data-base-alt" },
            // Redis
            { icon: "carbon:network-3" }
            // Nginx
          ]
        },
        {
          specs: [
            { icon: "carbon:kubernetes" },
            // Kubernetes
            { icon: "carbon:data-base-alt" },
            // Redis
            { icon: "carbon:network-3" }
            // Nginx
          ]
        },
        {
          specs: [
            { icon: "carbon:kubernetes" },
            // Kubernetes
            { icon: "carbon:data-base-alt" },
            // Redis
            { icon: "carbon:network-3" }
            // Nginx
          ]
        },
        {
          specs: [
            { icon: "carbon:kubernetes" },
            // Kubernetes
            { icon: "carbon:data-base-alt" },
            // Redis
            { icon: "carbon:network-3" }
            // Nginx
          ]
        }
      ]
    });
    const functions = ref({
      items: [
        { icon: "mdi:database" },
        // MongoDB
        { icon: "carbon:cloud" },
        // GCP
        { icon: "carbon:cloud-service-management" }
        // DigitalOcean
      ]
    });
    const services = ref([
      { icon: "carbon:checkmark" },
      // 0元快速备案
      { icon: "carbon:money" },
      // 5天无理由退款
      { icon: "carbon:time" },
      // 7×24小时服务
      { icon: "carbon:thumbs-up" }
      // 100倍故障赔偿
    ]);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "products-page bg-gray-50" }, _attrs))} data-v-c5a22fe4>`);
      _push(ssrRenderComponent(MyBanner, null, null, _parent));
      _push(`<section class="features-section relative py-16 md:py-20 bg-gradient-to-b from-white to-gray-50 overflow-hidden" data-v-c5a22fe4><div class="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.05)_0%,transparent_50%)] pointer-events-none" data-v-c5a22fe4></div><div class="features-grid max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8" data-v-c5a22fe4><!--[-->`);
      ssrRenderList(features.value, (feature, index) => {
        _push(`<div class="feature-card flex items-center gap-5 p-6 bg-white/90 backdrop-blur-md border border-white/20 rounded-xl shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-blue-500/50" data-v-c5a22fe4>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: feature.icon,
          class: "feature-icon w-20 h-20 text-blue-500 hover:text-blue-400 drop-shadow-lg transition-all duration-400 transform hover:scale-110 hover:-translate-y-1 hover:rotate-3"
        }, null, _parent));
        _push(`<div class="feature-content" data-v-c5a22fe4><h3 class="text-lg font-semibold text-gray-900" data-v-c5a22fe4>${ssrInterpolate(_ctx.$t(`cloudServerFeature${index + 1}Title`))}</h3><p class="text-sm text-gray-600 leading-relaxed" data-v-c5a22fe4>${ssrInterpolate(_ctx.$t(`cloudServerFeature${index + 1}Description`))}</p></div></div>`);
      });
      _push(`<!--]--></div></section><section class="plans-section relative py-20 bg-gradient-to-b from-white to-gray-50 overflow-hidden" data-v-c5a22fe4><div class="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.05)_0%,transparent_50%)] pointer-events-none" data-v-c5a22fe4></div><h2 class="section-title text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12" data-v-c5a22fe4>${ssrInterpolate(_ctx.$t("cloudServerPlansTitle"))}</h2><div class="plans-grid max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" data-v-c5a22fe4><!--[-->`);
      ssrRenderList(plans.value.items, (plan, index) => {
        _push(`<div class="plan-card flex flex-col bg-white/90 backdrop-blur-md border border-white/20 rounded-xl p-8 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl" data-v-c5a22fe4><div class="plan-content flex flex-col flex-1" data-v-c5a22fe4><div class="plan-header text-center mb-6 pb-6 border-b border-gray-200" data-v-c5a22fe4><h3 class="text-2xl font-semibold text-gray-900 mb-3 h-9 flex items-center justify-center" data-v-c5a22fe4>${ssrInterpolate(_ctx.$t(`cloudServerPlan${index + 1}Title`))}</h3><p class="text-sm text-gray-600 leading-relaxed min-h-11 flex items-center justify-center" data-v-c5a22fe4>${ssrInterpolate(_ctx.$t(`cloudServerPlan${index + 1}Description`))}</p><div class="plan-price mt-5 py-4 bg-blue-500/5 rounded-xl h-20 flex flex-col items-center justify-center" data-v-c5a22fe4><span class="amount text-4xl font-bold text-blue-500" data-v-c5a22fe4>${ssrInterpolate(_ctx.$t(`cloudServerPlan${index + 1}Price`))}</span><span class="unit text-sm text-gray-600 ml-1" data-v-c5a22fe4>${ssrInterpolate(_ctx.$t(`cloudServerPlan${index + 1}Unit`))}</span></div></div><div class="plan-specs flex flex-col justify-between flex-1 pt-6" data-v-c5a22fe4><!--[-->`);
        ssrRenderList(plan.specs, (spec, specIndex) => {
          _push(`<div class="spec-item flex items-center gap-3 py-3 h-12" data-v-c5a22fe4>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: spec.icon,
            class: "spec-icon w-9 h-9 text-blue-500 hover:text-blue-400 drop-shadow-md transition-transform duration-300 hover:scale-110 hover:rotate-2"
          }, null, _parent));
          _push(`<span class="text-sm text-gray-700" data-v-c5a22fe4>${ssrInterpolate(_ctx.$t(`cloudServerPlan${index + 1}Spec${specIndex + 1}Text`))}</span></div>`);
        });
        _push(`<!--]--></div></div><button class="buy-button w-full h-12 mt-6 bg-blue-500 text-white font-semibold rounded-xl hover:bg-blue-600 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300" data-v-c5a22fe4>${ssrInterpolate(_ctx.$t(`cloudServerPlan${index + 1}ButtonText`))}</button></div>`);
      });
      _push(`<!--]--></div></section><section class="functions-section relative py-20 bg-gradient-to-b from-white to-gray-50 overflow-hidden" data-v-c5a22fe4><div class="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.05)_0%,transparent_50%)] pointer-events-none" data-v-c5a22fe4></div><h2 class="section-title text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12" data-v-c5a22fe4>${ssrInterpolate(_ctx.$t("cloudServerFunctionsTitle"))}</h2><div class="functions-grid max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8" data-v-c5a22fe4><!--[-->`);
      ssrRenderList(functions.value.items, (functionItem, index) => {
        _push(`<div class="function-card flex flex-col items-center text-center bg-white/90 backdrop-blur-md border border-white/20 rounded-xl p-8 shadow-lg transition-all duration-300 hover:-translate-y- Conversion hover:shadow-xl hover:border-blue-500/50" data-v-c5a22fe4>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: functionItem.icon,
          class: "function-icon w-20 h-20 mb-6 text-blue-500 hover:text-blue-400 drop-shadow-lg transition-all duration-400 transform hover:scale-110 hover:-translate-y-1"
        }, null, _parent));
        _push(`<div class="function-content" data-v-c5a22fe4><h3 class="text-xl font-semibold text-gray-900 mb-4" data-v-c5a22fe4>${ssrInterpolate(_ctx.$t(`cloudServerFunction${index + 1}Title`))}</h3><p class="text-sm text-gray-600 leading-relaxed" data-v-c5a22fe4>${ssrInterpolate(_ctx.$t(`cloudServerFunction${index + 1}Description`))}</p></div></div>`);
      });
      _push(`<!--]--></div></section><section class="service-section relative py-20 bg-gradient-to-b from-white to-gray-50 overflow-hidden" data-v-c5a22fe4><div class="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.05)_0%,transparent_50%)] pointer-events-none" data-v-c5a22fe4></div><div class="service-grid max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8" data-v-c5a22fe4><!--[-->`);
      ssrRenderList(services.value, (service, index) => {
        _push(`<div class="service-item flex items-center gap-5 p-6 bg-white/90 backdrop-blur-md border border-white/20 rounded-xl shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-blue-500/50" data-v-c5a22fe4>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: service.icon,
          class: "service-icon w-16 h-16 text-blue-500 hover:text-blue-400 drop-shadow-lg transition-all duration-400 transform hover:scale-110 hover:-translate-y-1 hover:rotate-3"
        }, null, _parent));
        _push(`<div class="service-content" data-v-c5a22fe4><h3 class="text-lg font-semibold text-gray-900 mb-2" data-v-c5a22fe4>${ssrInterpolate(_ctx.$t(`cloudServerService${index + 1}Title`))}</h3><p class="text-sm text-gray-600 leading-relaxed" data-v-c5a22fe4>${ssrInterpolate(_ctx.$t(`cloudServerService${index + 1}Description`))}</p></div></div>`);
      });
      _push(`<!--]--></div></section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/cloud_server-template/template1-modules/cloud-introduce.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const CloudIntroduce = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-c5a22fe4"]]);

export { CloudIntroduce as default };
//# sourceMappingURL=cloud-introduce--fuLCUfr.mjs.map
