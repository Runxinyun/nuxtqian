import { E as ElSlider } from './el-slider-CyliZBRz.mjs';
import { K as _export_sfc, N as ElButton } from './server.mjs';
import { useSSRContext, defineComponent, mergeProps, unref, withCtx, createTextVNode, toDisplayString } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrInterpolate, ssrRenderClass, ssrRenderComponent } from 'vue/server-renderer';
import { i as independentStore } from './index-CDETRFCF.mjs';
import './el-input-number-CrYp_QVz.mjs';
import './el-input-P0VW8b29.mjs';
import './typescript-D6L75muK.mjs';
import './event-BZTOGHfp.mjs';
import './index-DCTrhFOz.mjs';
import './index-BiEK2N6p.mjs';
import './debounce-B3ndU3Ve.mjs';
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
import './index-BX8I2q4p.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "region",
  __ssrInlineRender: true,
  setup(__props) {
    const independent = independentStore();
    independent.getRegion();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_slider = ElSlider;
      const _component_el_button = ElButton;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "region-select p-6 bg-white rounded-xl shadow-sm w-full" }, _attrs))} data-v-1cd70161><h2 class="section-title text-2xl font-bold text-[#1e293b] mb-6 animate-fade-in-up" data-v-1cd70161>\u9009\u62E9\u533A\u57DF</h2><!--[-->`);
      ssrRenderList(unref(independent).selectGroups, (group, groupIndex) => {
        _push(`<div class="select-group mb-6" data-v-1cd70161>`);
        if (group.key === "conf" && group.options.length !== 0) {
          _push(`<div class="select-options flex flex-col md:flex-row gap-4 mb-6" data-v-1cd70161><div class="option-label min-w-[70px] text-sm text-[#64748b] pt-4" data-v-1cd70161>${ssrInterpolate(group.label)}\uFF1A</div><div class="option-items grid grid-cols-1 md:grid-cols-2 gap-4 w-full" data-v-1cd70161><!--[-->`);
          ssrRenderList(group.options, (item, index) => {
            _push(`<div class="${ssrRenderClass([
              item.active ? "isactive" : "",
              "select-item p-4 rounded-lg border border-[#e2e8f0]/80 bg-gradient-to-br from-white to-[#f8fafc] shadow-sm cursor-pointer transition-all",
              "hover:-translate-y-1 hover:shadow-lg hover:shadow-[#0066ff]/10"
            ])}" data-v-1cd70161><div class="flex flex-col gap-2 text-sm text-[#1e293b]" data-v-1cd70161><div class="font-medium text-base" data-v-1cd70161>${ssrInterpolate(item.name)}</div><div class="grid grid-cols-4 gap-2" data-v-1cd70161><div class="col-span-1 text-[#64748b]" data-v-1cd70161>\u5904\u7406\u5668\uFF1A</div><div class="col-span-3" data-v-1cd70161>${ssrInterpolate(item.specs.core)}</div><div class="col-span-1 text-[#64748b]" data-v-1cd70161>\u5185\u5B58\uFF1A</div><div class="col-span-3" data-v-1cd70161>${ssrInterpolate(item.specs.memory)}</div><div class="col-span-1 text-[#64748b]" data-v-1cd70161>\u786C\u76D8\uFF1A</div><div class="col-span-3" data-v-1cd70161>${ssrInterpolate(item.specs.disk)}</div><div class="col-span-1 text-[#64748b]" data-v-1cd70161>\u8D60\u9001ip\u6570\u91CF\uFF1A</div><div class="col-span-3" data-v-1cd70161>${ssrInterpolate(item.specs.cpu)}</div></div></div></div>`);
          });
          _push(`<!--]--></div></div>`);
        } else if (group.key === "bandwidth") {
          _push(`<div class="select-options flex flex-col md:flex-row gap-4 mb-6" data-v-1cd70161><div class="option-label min-w-[70px] text-sm text-[#64748b] pt-4" data-v-1cd70161>${ssrInterpolate(group.label)}\uFF1A</div><div class="option-items grid grid-cols-1 md:grid-cols-2 gap-4 w-full" data-v-1cd70161><div class="row-content flex-1" data-v-1cd70161><div class="slider-container flex items-center gap-4" data-v-1cd70161><div class="flex flex-col gap-6 w-full" data-v-1cd70161>`);
          _push(ssrRenderComponent(_component_el_slider, {
            modelValue: group.bandwidth,
            "onUpdate:modelValue": ($event) => group.bandwidth = $event,
            min: group.bandwidthMinSize,
            max: group.bandwidthMaxSize,
            "show-input": ""
          }, null, _parent));
          _push(`<p class="bg-[#f8fafc] text-[#1e293b] text-sm" data-v-1cd70161> \u5DF2\u9009\u62E9\uFF1A `);
          _push(ssrRenderComponent(_component_el_button, {
            type: "primary",
            text: "",
            size: "small"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(group.bandwidthMinSize)}Mbps`);
              } else {
                return [
                  createTextVNode(toDisplayString(group.bandwidthMinSize) + "Mbps", 1)
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(` \u6700\u5927\u53EF\u9009\u62E9 `);
          _push(ssrRenderComponent(_component_el_button, {
            type: "primary",
            text: "",
            size: "small"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(group.bandwidthMaxSize || 0)}Mbps`);
              } else {
                return [
                  createTextVNode(toDisplayString(group.bandwidthMaxSize || 0) + "Mbps", 1)
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`</p></div></div></div></div></div>`);
        } else if (group.key === "ip") {
          _push(`<div class="select-options flex flex-col md:flex-row gap-4 mb-6" data-v-1cd70161><div class="option-label min-w-[70px] text-sm text-[#64748b] pt-4" data-v-1cd70161>${ssrInterpolate(group.label)}\uFF1A</div><div class="option-items grid grid-cols-1 md:grid-cols-2 gap-4 w-full" data-v-1cd70161><div class="row-content flex-1" data-v-1cd70161><div class="slider-container flex items-center gap-4" data-v-1cd70161><div class="flex flex-col gap-6 w-full" data-v-1cd70161>`);
          _push(ssrRenderComponent(_component_el_slider, {
            modelValue: group.bandwidth,
            "onUpdate:modelValue": ($event) => group.bandwidth = $event,
            min: group.bandwidthMinSize,
            max: group.bandwidthMaxSize,
            "show-input": ""
          }, null, _parent));
          _push(`<p class="bg-[#f8fafc] text-[#1e293b] text-sm" data-v-1cd70161> \u5DF2\u9009\u62E9\uFF1A `);
          _push(ssrRenderComponent(_component_el_button, {
            type: "primary",
            text: "",
            size: "small"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(group.bandwidthMinSize)}\u4E2A`);
              } else {
                return [
                  createTextVNode(toDisplayString(group.bandwidthMinSize) + "\u4E2A", 1)
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(` \u6700\u5927\u53EF\u9009\u62E9 `);
          _push(ssrRenderComponent(_component_el_button, {
            type: "primary",
            text: "",
            size: "small"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(group.bandwidthMaxSize || 0)}\u4E2A`);
              } else {
                return [
                  createTextVNode(toDisplayString(group.bandwidthMaxSize || 0) + "\u4E2A", 1)
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`</p></div></div></div></div></div>`);
        } else {
          _push(`<div data-v-1cd70161>`);
          if (group.options.length !== 0) {
            _push(`<div class="select-options flex flex-col md:flex-row gap-4" data-v-1cd70161><div class="option-label min-w-[70px] text-sm text-[#64748b] pt-4" data-v-1cd70161>${ssrInterpolate(group.label)}\uFF1A</div><div class="option-items grid grid-cols-2 md:grid-cols-6 gap-3 w-full" data-v-1cd70161><!--[-->`);
            ssrRenderList(group.options, (item, index) => {
              _push(`<div class="${ssrRenderClass([
                item.active ? "isactive" : "",
                "select-item flex-1 p-4 rounded-lg border border-[#e2e8f0]/80 bg-gradient-to-br from-white to-[#f8fafc] shadow-sm cursor-pointer transition-all",
                "hover:-translate-y-1 hover:shadow-lg hover:shadow-[#0066ff]/10"
              ])}" data-v-1cd70161><div class="item-content flex items-center gap-3" data-v-1cd70161><div class="item-main flex items-center gap-3 flex-1" data-v-1cd70161><div class="item-info flex flex-col gap-1" data-v-1cd70161><span class="item-name text-sm font-medium text-[#1e293b]" data-v-1cd70161>${ssrInterpolate(item.name)}</span></div></div></div></div>`);
            });
            _push(`<!--]--></div></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div>`);
        }
        _push(`</div>`);
      });
      _push(`<!--]--></section>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/dedicatedCloudServer-buy-template/template1-modules/region.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const MyRegion = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-1cd70161"]]);

export { MyRegion as default };
//# sourceMappingURL=region-C19R0jkU.mjs.map
