import { E as ElSkeleton } from './el-skeleton-item-Kle7dqbB.mjs';
import { y as _export_sfc, D as ElDivider, C as ElButton } from './server.mjs';
import { E as ElSlider } from './el-slider-DQBRIbX-.mjs';
import { useSSRContext, defineComponent, ref, watch, unref, mergeProps, withCtx, createTextVNode, toDisplayString } from 'vue';
import { ssrRenderComponent, ssrRenderAttrs, ssrInterpolate, ssrRenderList } from 'vue/server-renderer';
import { s as serverBuyStore } from './index-BYusD2UI.mjs';
import { u as useTimeoutFn } from './index-BX8I2q4p.mjs';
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
import './el-input-number-71Vz3fBY.mjs';
import './el-input-BhZ6fvEk.mjs';
import './typescript-D6L75muK.mjs';
import './event-BZTOGHfp.mjs';
import './index-DCTrhFOz.mjs';
import './index-BiEK2N6p.mjs';
import './debounce-B3ndU3Ve.mjs';
import './usePush-D2ZoWtcI.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "config2",
  __ssrInlineRender: true,
  setup(__props) {
    const { isPending, start, stop } = useTimeoutFn(() => {
    }, 1e3);
    const serverBuy = serverBuyStore();
    const defensesInitialized = ref(false);
    const setActive = async (selectedIndex) => {
      serverBuy.defenses.forEach((item, index) => {
        item.active = index === selectedIndex;
        if (item.active) {
          serverBuy.collectConfig.defense = item.v;
        }
      });
    };
    watch(
      () => {
        var _a;
        return (_a = serverBuy.lineDetail) == null ? void 0 : _a.defenseSize;
      },
      (val) => {
        var _a;
        if (val) {
          console.log(val, "UUUUUUUUUUUUUUUUUUUUUU");
          serverBuy.defenses = val.split(",").map((item, index) => {
            var _a2;
            return {
              name: item + "G",
              active: Number(item) === ((_a2 = serverBuy.lineDetail) == null ? void 0 : _a2.defenseFreeSize) ? true : false,
              v: Number(item)
            };
          });
          defensesInitialized.value = true;
        }
        serverBuy.collectConfig.systemDiskSize = ((_a = serverBuy.lineDetail) == null ? void 0 : _a.systemDiskMinSize) || 0;
      },
      { immediate: true }
    );
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d, _e, _f, _g, _h;
      const _component_el_skeleton = ElSkeleton;
      const _component_el_divider = ElDivider;
      const _component_el_slider = ElSlider;
      const _component_el_button = ElButton;
      if (unref(isPending)) {
        _push(ssrRenderComponent(_component_el_skeleton, mergeProps({
          rows: 5,
          class: "p-6 bg-white rounded-xl shadow-sm min-h-[300px] mb-6 w-full",
          loading: "",
          animated: ""
        }, _attrs), null, _parent));
      } else {
        _push(`<section${ssrRenderAttrs(mergeProps({ class: "config-select p-6 bg-white rounded-xl" }, _attrs))} data-v-5cc7b1a7><h2 class="section-title text-2xl font-bold text-[#1e293b] mb-6 animate-fade-in-up" data-v-5cc7b1a7>\u901A\u7528\u914D\u7F6E</h2>`);
        _push(ssrRenderComponent(_component_el_divider, null, null, _parent));
        _push(`<h2 class="section-title text-[17px] md:text-[17px] font-semibold text-gray-500 dark:text-gray-400 my-4 animate-fade-in-up" data-v-5cc7b1a7> \u5B58\u50A8\u914D\u7F6E </h2><div class="config-row flex mb-6 items-center" data-v-5cc7b1a7><div class="row-label w-[80px] md:w-[100px] text-sm text-[#1e293b]" data-v-5cc7b1a7>\u5B58\u50A8\u6A21\u5F0F</div><div class="row-content flex-1" data-v-5cc7b1a7><div class="io-option" data-v-5cc7b1a7><span class="io-text px-3 py-1.5 text-sm text-[#0066ff] bg-[#f0f7ff] rounded font-medium" data-v-5cc7b1a7>\u672C\u5730\u5B58\u50A8</span></div></div></div><div class="config-row flex mb-6 items-center flex-wrap gap-y-4" data-v-5cc7b1a7><div class="row-label w-[80px] md:w-[100px] text-sm text-[#1e293b]" data-v-5cc7b1a7>\u7CFB\u7EDF\u76D8\uFF1A</div><div class="row-content flex-1" data-v-5cc7b1a7><div class="slider-container flex items-center gap-4" data-v-5cc7b1a7><div class="flex flex-col gap-6 w-full" data-v-5cc7b1a7>`);
        _push(ssrRenderComponent(_component_el_slider, {
          modelValue: unref(serverBuy).collectConfig.systemDiskSize,
          "onUpdate:modelValue": ($event) => unref(serverBuy).collectConfig.systemDiskSize = $event,
          min: (_a = unref(serverBuy).lineDetail) == null ? void 0 : _a.systemDiskMinSize,
          max: (_b = unref(serverBuy).lineDetail) == null ? void 0 : _b.systemDiskMaxSize,
          step: (_c = unref(serverBuy).lineDetail) == null ? void 0 : _c.systemDiskStep,
          "show-input": "",
          disabled: unref(serverBuy).lineDetail ? false : true
        }, null, _parent));
        _push(`<p class="bg-[#f8fafc] text-[#1e293b] text-sm p-1" data-v-5cc7b1a7> \u5DF2\u9009\u62E9\uFF1A `);
        _push(ssrRenderComponent(_component_el_button, {
          type: "primary",
          text: "",
          size: "small"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(serverBuy).collectConfig.systemDiskSize)}G`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(serverBuy).collectConfig.systemDiskSize) + "G", 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(` \u6700\u5927\u53EF\u9009\u62E9 `);
        _push(ssrRenderComponent(_component_el_button, {
          type: "primary",
          text: "",
          size: "small"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            var _a2, _b2;
            if (_push2) {
              _push2(`${ssrInterpolate(((_a2 = unref(serverBuy).lineDetail) == null ? void 0 : _a2.systemDiskMaxSize) || 0)}G`);
            } else {
              return [
                createTextVNode(toDisplayString(((_b2 = unref(serverBuy).lineDetail) == null ? void 0 : _b2.systemDiskMaxSize) || 0) + "G", 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</p></div></div></div></div><div class="config-row flex mb-6 items-center flex-wrap gap-y-4" data-v-5cc7b1a7><div class="row-label w-[80px] md:w-[100px] text-sm text-[#1e293b]" data-v-5cc7b1a7>\u6570\u636E\u76D8\uFF1A</div><div class="row-content flex-1" data-v-5cc7b1a7><div class="slider-container flex items-center gap-4" data-v-5cc7b1a7><div class="flex flex-col gap-6 w-full" data-v-5cc7b1a7>`);
        _push(ssrRenderComponent(_component_el_slider, {
          modelValue: unref(serverBuy).collectConfig.dataDiskFreeSize,
          "onUpdate:modelValue": ($event) => unref(serverBuy).collectConfig.dataDiskFreeSize = $event,
          min: (_d = unref(serverBuy).lineDetail) == null ? void 0 : _d.dataDiskMinSize,
          max: (_e = unref(serverBuy).lineDetail) == null ? void 0 : _e.dataDiskMaxSize,
          "show-input": "",
          step: (_f = unref(serverBuy).lineDetail) == null ? void 0 : _f.dataDiskStep,
          disabled: unref(serverBuy).lineDetail ? false : true
        }, null, _parent));
        _push(`<p class="bg-[#f8fafc] text-[#1e293b] text-sm p-1" data-v-5cc7b1a7> \u5DF2\u9009\u62E9\uFF1A `);
        _push(ssrRenderComponent(_component_el_button, {
          type: "primary",
          text: "",
          size: "small"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(serverBuy).collectConfig.dataDiskFreeSize)}G`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(serverBuy).collectConfig.dataDiskFreeSize) + "G", 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(` \u6700\u5927\u53EF\u9009\u62E9 `);
        _push(ssrRenderComponent(_component_el_button, {
          type: "primary",
          text: "",
          size: "small"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            var _a2, _b2;
            if (_push2) {
              _push2(`${ssrInterpolate(((_a2 = unref(serverBuy).lineDetail) == null ? void 0 : _a2.dataDiskMaxSize) || 0)}G`);
            } else {
              return [
                createTextVNode(toDisplayString(((_b2 = unref(serverBuy).lineDetail) == null ? void 0 : _b2.dataDiskMaxSize) || 0) + "G", 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</p></div></div></div></div>`);
        _push(ssrRenderComponent(_component_el_divider, null, null, _parent));
        _push(`<h2 class="section-title text-[17px] md:text-[17px] font-semibold text-gray-500 dark:text-gray-400 my-4 animate-fade-in-up" data-v-5cc7b1a7> \u7F51\u7EDC\u4E0E\u5B89\u5168 </h2><div class="config-row flex mb-6 items-center" data-v-5cc7b1a7><div class="row-label w-[80px] md:w-[100px] text-sm text-[#1e293b]" data-v-5cc7b1a7>\u9632\u5FA1\u5CF0\u503C\uFF1A</div><div class="row-content flex-1 flex flex-col gap-3" data-v-5cc7b1a7><div class="grid grid-cols-2 md:grid-cols-10 gap-3 w-full" data-v-5cc7b1a7>`);
        if (unref(serverBuy).lineDetail) {
          _push(`<!--[-->`);
          ssrRenderList(unref(serverBuy).defenses, (defense, index) => {
            _push(ssrRenderComponent(_component_el_button, {
              key: index,
              onClick: ($event) => setActive(index),
              class: [
                defense.active ? "isactive" : "",
                "option-btn min-h-[39px] px-5 py-2 text-sm border border-[#e2e8f0]/80 bg-gradient-to-b from-white to-[#f8fafc] text-[#64748b] rounded-lg transition-all",
                "hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#0066ff]/10"
              ],
              plain: true
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(defense.name)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(defense.name), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
          });
          _push(`<!--]-->`);
        } else {
          _push(ssrRenderComponent(_component_el_button, {
            class: [
              "option-btn min-h-[39px] px-5 py-2 text-sm border border-[#e2e8f0]/80 bg-gradient-to-b from-white to-[#f8fafc] text-[#64748b] rounded-lg transition-all",
              "hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#0066ff]/10"
            ],
            plain: true
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(` \u6682\u65E0\u6570\u636E `);
              } else {
                return [
                  createTextVNode(" \u6682\u65E0\u6570\u636E ")
                ];
              }
            }),
            _: 1
          }, _parent));
        }
        _push(`</div><p class="bg-[#f8fafc] text-[#1e293b] text-sm p-1" data-v-5cc7b1a7> \u8D60\u9001\u9632\u5FA1\uFF1A `);
        _push(ssrRenderComponent(_component_el_button, {
          type: "primary",
          text: "",
          size: "small"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            var _a2, _b2;
            if (_push2) {
              _push2(`${ssrInterpolate((_a2 = unref(serverBuy).lineDetail) == null ? void 0 : _a2.defenseFreeSize)}G`);
            } else {
              return [
                createTextVNode(toDisplayString((_b2 = unref(serverBuy).lineDetail) == null ? void 0 : _b2.defenseFreeSize) + "G", 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</p></div></div><div class="config-row flex mb-6 items-center flex-wrap gap-y-4" data-v-5cc7b1a7><div class="row-label w-[80px] md:w-[100px] text-sm text-[#1e293b]" data-v-5cc7b1a7>\u516C\u7F51\u5E26\u5BBD\uFF1A</div><div class="row-content flex-1" data-v-5cc7b1a7><div class="slider-container flex items-center gap-4" data-v-5cc7b1a7><div class="flex flex-col gap-6 w-full" data-v-5cc7b1a7>`);
        _push(ssrRenderComponent(_component_el_slider, {
          modelValue: unref(serverBuy).collectConfig.bandwidth,
          "onUpdate:modelValue": ($event) => unref(serverBuy).collectConfig.bandwidth = $event,
          min: (_g = unref(serverBuy).lineDetail) == null ? void 0 : _g.bandwidthMinSize,
          max: (_h = unref(serverBuy).lineDetail) == null ? void 0 : _h.bandwidthMaxSize,
          "show-input": "",
          disabled: unref(serverBuy).lineDetail ? false : true
        }, null, _parent));
        _push(`<p class="bg-[#f8fafc] text-[#1e293b] text-sm p-1" data-v-5cc7b1a7> \u5DF2\u9009\u62E9\uFF1A `);
        _push(ssrRenderComponent(_component_el_button, {
          type: "primary",
          text: "",
          size: "small"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(serverBuy).collectConfig.bandwidth)}Mbps`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(serverBuy).collectConfig.bandwidth) + "Mbps", 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(` \u6700\u5927\u53EF\u9009\u62E9 `);
        _push(ssrRenderComponent(_component_el_button, {
          type: "primary",
          text: "",
          size: "small"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            var _a2, _b2;
            if (_push2) {
              _push2(`${ssrInterpolate(((_a2 = unref(serverBuy).lineDetail) == null ? void 0 : _a2.bandwidthMaxSize) || 0)}Mbps`);
            } else {
              return [
                createTextVNode(toDisplayString(((_b2 = unref(serverBuy).lineDetail) == null ? void 0 : _b2.bandwidthMaxSize) || 0) + "Mbps", 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</p></div></div></div></div><div class="config-row flex mb-6 items-center" data-v-5cc7b1a7><div class="row-label w-[80px] md:w-[100px] text-sm text-[#1e293b]" data-v-5cc7b1a7>\u4E0B\u884C\u5E26\u5BBD</div><div class="row-content flex-1" data-v-5cc7b1a7><div class="io-option" data-v-5cc7b1a7><span class="io-text px-3 py-1.5 text-sm text-[#0066ff] bg-[#f0f7ff] rounded font-medium" data-v-5cc7b1a7>\u4E0A\u4E0B\u5BF9\u7B49</span></div></div></div></section>`);
      }
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/cloud-server-buy-template/template1-modules/config2.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const Config2 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-5cc7b1a7"]]);

export { Config2 as default };
//# sourceMappingURL=config2-Be72E456.mjs.map
