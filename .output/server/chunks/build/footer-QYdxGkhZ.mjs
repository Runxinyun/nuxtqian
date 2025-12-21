import { E as ElInputNumber } from './el-input-number-CXoVk8b4.mjs';
import { E as ElSelect, a as ElOption } from './el-select-CXfjs7l_.mjs';
import { y as _export_sfc, A as useCookie, D as ElButton } from './server.mjs';
import { useSSRContext, defineComponent, ref, watch, unref, withCtx, createVNode, openBlock, createBlock, Fragment, renderList, createTextVNode } from 'vue';
import { ssrRenderList, ssrInterpolate, ssrRenderComponent, ssrRenderStyle, ssrRenderClass } from 'vue/server-renderer';
import { i as independentStore } from './index-I0hSno_P.mjs';
import { useRouter, useRoute } from 'vue-router';
import { s as serverBuyStore } from './index-BlA7toeJ.mjs';
import { u as useLocaleRouter } from './usePush-CgyVZNpp.mjs';
import './el-input-BDawRh-5.mjs';
import './typescript-D6L75muK.mjs';
import './event-BZTOGHfp.mjs';
import './index-DC2extKb.mjs';
import './index-BiEK2N6p.mjs';
import './index-CR_4ooXs.mjs';
import './index-OKUqUaE7.mjs';
import './strings-By01yGM7.mjs';
import './castArray-Dfo_ADyP.mjs';
import './isEqual-Doakmqur.mjs';
import './_Uint8Array-9OQ_FCfF.mjs';
import './debounce-BfhlLB9G.mjs';
import './_baseIteratee-C7vAfVX4.mjs';
import './index-KDfpkI7s.mjs';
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
import 'dayjs';
import 'dayjs/plugin/updateLocale.js';
import 'dayjs/plugin/relativeTime.js';
import 'dayjs/plugin/utc.js';
import 'pinia';
import '@iconify/utils/lib/css/icon';
import './index-BX8I2q4p.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "footer",
  __ssrInlineRender: true,
  setup(__props) {
    const serverBuy = serverBuyStore();
    const token = useCookie("token");
    const { myPush } = useLocaleRouter();
    useRouter();
    useRoute();
    const independent = independentStore();
    const serverInfo = ref([
      { label: "\u5730\u57DF", value: "\u534E\u4E1C-\u4E0A\u6D77\u53EF\u7528\u533AA" },
      { label: "\u7EBF\u8DEF", value: "BGP" },
      { label: "\u516C\u7F51\u5E26\u5BBD", value: "2\u4E2A" },
      { label: "\u9632\u5FA1\u5CF0\u503C", value: "2G" },
      { label: "\u64CD\u4F5C\u7CFB\u7EDF", value: "--" },
      { label: "\u89C4\u683C\u540D\u79F0", value: "BGP" },
      { label: " ip \u6570\u91CF", value: "0" }
    ]);
    watch(
      () => independent.userSelectData2,
      () => {
        serverInfo.value[0].value = independent.userSelectData2.region;
        serverInfo.value[1].value = independent.userSelectData2.line;
        serverInfo.value[2].value = independent.userSelectData2.bandwidth;
        serverInfo.value[3].value = independent.userSelectData2.defense;
        serverInfo.value[5].value = independent.userSelectData2.machine;
        serverInfo.value[6].value = independent.userSelectData2.ipQuantity;
      },
      {
        immediate: true,
        deep: true
      }
    );
    const durationOptions = ref([
      { label: "1\u4E2A\u6708", value: 1 },
      { label: "3\u4E2A\u6708", value: 3 },
      { label: "6\u4E2A\u6708", value: 6 },
      { label: "12\u4E2A\u6708", value: 12 }
    ]);
    const handlePurchase = () => {
      if (token.value) {
        (void 0).$messagebox.confirm("\u786E\u5B9A\u521B\u5EFA\u8BE5\u8BA2\u5355", "\u63D0\u793A", {
          confirmButtonText: "\u786E\u8BA4\u521B\u5EFA",
          cancelButtonText: "\u53D6\u6D88",
          type: "warning",
          callback: (action) => {
            if (action === "confirm") {
              console.log(serverBuy.collectConfig.loginPassword, serverBuy.collectConfig.loginPassword2, "8888888888888");
              if (serverBuy.collectConfig.loginPassword !== "" && serverBuy.collectConfig.loginPassword2 !== "") {
                independent.createOrderD();
              } else {
                (void 0).$message.warning("\u81EA\u5B9A\u4E49\u5BC6\u7801\u683C\u5F0F\u4E0D\u6B63\u786E,\u8BF7\u68C0\u67E5");
              }
            }
          }
        });
      } else {
        (void 0).$message.warning("\u8BF7\u5148\u767B\u5F55");
        myPush("/login");
      }
    };
    const mobileInfoExpanded = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d;
      const _component_el_input_number = ElInputNumber;
      const _component_el_select = ElSelect;
      const _component_el_option = ElOption;
      const _component_el_button = ElButton;
      _push(`<!--[--><section class="purchase-bar hidden md:block sticky bottom-0 bg-white backdrop-blur-md border-t border-[#e2e8f0]/80 z-[9999999]" data-v-ab7a2650><div class="purchase-info max-w-7xl mx-auto px-6 py-4 flex flex-col lg:flex-row items-center justify-between gap-6" data-v-ab7a2650><div class="info-group grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-y-3 gap-x-8 w-full" data-v-ab7a2650><!--[-->`);
      ssrRenderList(serverInfo.value, (item, index) => {
        var _a2, _b2;
        _push(`<div class="info-item flex flex-col" data-v-ab7a2650><span class="info-label text-xs text-[#64748b] whitespace-nowrap" data-v-ab7a2650>${ssrInterpolate(item.label)}</span><span class="info-value text-xs text-[#1e293b] font-medium break-all" data-v-ab7a2650>`);
        if (item.label === "\u64CD\u4F5C\u7CFB\u7EDF") {
          _push(`<span data-v-ab7a2650>${ssrInterpolate(`${((_a2 = unref(independent).osTypes.find((item2) => item2.active === true)) == null ? void 0 : _a2.name) || "\u6682\u65E0\u6570\u636E"}-${((_b2 = unref(independent).osVersions.find((item2) => item2.active === true)) == null ? void 0 : _b2.name) || "\u6682\u65E0\u6570\u636E"}`)}</span>`);
        } else {
          _push(`<span data-v-ab7a2650>${ssrInterpolate(item.value)}</span>`);
        }
        _push(`</span></div>`);
      });
      _push(`<!--]--></div><div class="purchase-options flex flex-col sm:flex-row gap-6 w-full lg:w-auto" data-v-ab7a2650><div class="quantity-select flex items-center gap-3" data-v-ab7a2650><span class="option-label text-sm text-[#64748b] whitespace-nowrap" data-v-ab7a2650>\u8D2D\u4E70\u6570\u91CF</span>`);
      _push(ssrRenderComponent(_component_el_input_number, {
        modelValue: unref(independent).number,
        "onUpdate:modelValue": ($event) => unref(independent).number = $event,
        min: 1,
        max: 10
      }, {
        suffix: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span data-v-ab7a2650${_scopeId}>\u53F0</span>`);
          } else {
            return [
              createVNode("span", null, "\u53F0")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="duration-select flex items-center gap-3" data-v-ab7a2650><span class="option-label text-sm text-[#64748b] whitespace-nowrap" data-v-ab7a2650>\u8D2D\u4E70\u65F6\u957F</span>`);
      _push(ssrRenderComponent(_component_el_select, {
        modelValue: unref(independent).months,
        "onUpdate:modelValue": ($event) => unref(independent).months = $event,
        class: "duration-input min-w-[100px]",
        placeholder: "\u8BF7\u9009\u62E9\u65F6\u957F"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<!--[-->`);
            ssrRenderList(durationOptions.value, (option) => {
              _push2(ssrRenderComponent(_component_el_option, {
                key: option.value,
                label: option.label,
                value: option.value
              }, null, _parent2, _scopeId));
            });
            _push2(`<!--]-->`);
          } else {
            return [
              (openBlock(true), createBlock(Fragment, null, renderList(durationOptions.value, (option) => {
                return openBlock(), createBlock(_component_el_option, {
                  key: option.value,
                  label: option.label,
                  value: option.value
                }, null, 8, ["label", "value"]);
              }), 128))
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div class="price-action flex items-center gap-6 w-full lg:w-auto justify-between lg:justify-end" data-v-ab7a2650><div class="price-info text-right flex flex-col gap-2" data-v-ab7a2650><div class="total-price flex items-baseline gap-2" data-v-ab7a2650><div class="rsc flex items-center flex-center" style="${ssrRenderStyle(unref(independent).isLoading ? null : { display: "none" })}" data-v-ab7a2650><div class="loader" data-v-ab7a2650></div></div><div style="${ssrRenderStyle(!unref(independent).isLoading ? null : { display: "none" })}" class="text-lg flex items-center flex-nowrap font-semibold text-[#ef4444]" data-v-ab7a2650><span class="price-label text-sm text-[#64748b] whitespace-nowrap" data-v-ab7a2650>\u603B\u8BA1:</span>\xA5${ssrInterpolate(((_a = unref(independent).priceDada) == null ? void 0 : _a.payPrice.toFixed(2)) || 0)}</div></div><div class="original-price text-xs text-[#94a3b8] line-through flex items-center whitespace-nowrap" data-v-ab7a2650> \u539F\u4EF7\uFF1A\xA5${ssrInterpolate((_b = unref(independent).priceDada) == null ? void 0 : _b.totalPrice.toFixed(2))}</div></div>`);
      _push(ssrRenderComponent(_component_el_button, {
        type: "primary",
        size: "large",
        class: "purchase-btn px-8 py-3 rounded-lg text-base text-white font-medium hover:-translate-y-0.5 hover:shadow-lg transition-all shadow shadow-[#0066ff]/20",
        onClick: handlePurchase
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` \u7ACB\u5373\u8D2D\u4E70 `);
          } else {
            return [
              createTextVNode(" \u7ACB\u5373\u8D2D\u4E70 ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></section><div class="block md:hidden sticky bottom-0 bg-white/90 backdrop-blur-md border-t border-[#e2e8f0]/80 z-[100] px-4 py-3" data-v-ab7a2650><div class="mobile-purchase-info flex flex-col gap-4" data-v-ab7a2650><div class="flex items-center justify-between" data-v-ab7a2650><div class="flex flex-col text-sm text-[#1e293b] font-medium" data-v-ab7a2650><span data-v-ab7a2650>${ssrInterpolate(serverInfo.value[0].value)}</span><span class="text-xs text-[#64748b]" data-v-ab7a2650>${ssrInterpolate(unref(independent).number)} \u53F0 / ${ssrInterpolate(unref(independent).months)} \u4E2A\u6708</span></div><svg xmlns="http://www.w3.org/2000/svg" class="${ssrRenderClass([{ "rotate-180": mobileInfoExpanded.value }, "w-5 h-5 text-[#64748b] transition-transform"])}" fill="none" viewBox="0 0 24 24" stroke="currentColor" data-v-ab7a2650><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" data-v-ab7a2650></path></svg></div>`);
      if (mobileInfoExpanded.value) {
        _push(`<div class="grid grid-cols-1 gap-y-2" data-v-ab7a2650><!--[-->`);
        ssrRenderList(serverInfo.value, (item, index) => {
          var _a2, _b2;
          _push(`<div class="flex justify-between items-center text-sm" data-v-ab7a2650><span class="text-[#64748b]" data-v-ab7a2650>${ssrInterpolate(item.label)}</span><span class="text-[#1e293b] font-medium" data-v-ab7a2650>`);
          if (item.label === "\u64CD\u4F5C\u7CFB\u7EDF") {
            _push(`<span data-v-ab7a2650>${ssrInterpolate(`${((_a2 = unref(independent).osTypes.find((item2) => item2.active === true)) == null ? void 0 : _a2.name) || "\u6682\u65E0\u6570\u636E"}-${((_b2 = unref(independent).osVersions.find((item2) => item2.active === true)) == null ? void 0 : _b2.name) || "\u6682\u65E0\u6570\u636E"}`)}</span>`);
          } else {
            _push(`<span data-v-ab7a2650>${ssrInterpolate(item.value)}</span>`);
          }
          _push(`</span></div>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="flex flex-col gap-3" data-v-ab7a2650><div class="flex items-center justify-between" data-v-ab7a2650><span class="text-sm text-[#64748b]" data-v-ab7a2650>\u8D2D\u4E70\u6570\u91CF</span>`);
      _push(ssrRenderComponent(_component_el_input_number, {
        modelValue: unref(independent).number,
        "onUpdate:modelValue": ($event) => unref(independent).number = $event,
        min: 1,
        max: 10,
        size: "small"
      }, null, _parent));
      _push(`</div><div class="flex items-center justify-between" data-v-ab7a2650><span class="text-sm text-[#64748b]" data-v-ab7a2650>\u8D2D\u4E70\u65F6\u957F</span>`);
      _push(ssrRenderComponent(_component_el_select, {
        modelValue: unref(independent).months,
        "onUpdate:modelValue": ($event) => unref(independent).months = $event,
        placeholder: "\u8BF7\u9009\u62E9\u65F6\u957F",
        size: "small",
        class: "min-w-[100px]"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<!--[-->`);
            ssrRenderList(durationOptions.value, (option) => {
              _push2(ssrRenderComponent(_component_el_option, {
                key: option.value,
                label: option.label,
                value: option.value
              }, null, _parent2, _scopeId));
            });
            _push2(`<!--]-->`);
          } else {
            return [
              (openBlock(true), createBlock(Fragment, null, renderList(durationOptions.value, (option) => {
                return openBlock(), createBlock(_component_el_option, {
                  key: option.value,
                  label: option.label,
                  value: option.value
                }, null, 8, ["label", "value"]);
              }), 128))
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div class="flex items-center justify-between" data-v-ab7a2650><div class="flex flex-col gap-2" data-v-ab7a2650><div class="rsc flex items-center flex-center" style="${ssrRenderStyle(unref(independent).isLoading ? null : { display: "none" })}" data-v-ab7a2650><div class="loader" data-v-ab7a2650></div></div><div style="${ssrRenderStyle(!unref(independent).isLoading ? null : { display: "none" })}" class="text-lg flex items-center flex-nowrap font-semibold text-[#ef4444]" data-v-ab7a2650><span class="price-label text-sm text-[#64748b] whitespace-nowrap" data-v-ab7a2650>\u603B\u8BA1:</span>\xA5${ssrInterpolate(((_c = unref(independent).priceDada) == null ? void 0 : _c.payPrice.toFixed(2)) || 0)}</div><span class="text-xs text-[#94a3b8] line-through" data-v-ab7a2650> \u539F\u4EF7\uFF1A\xA5 ${ssrInterpolate((_d = unref(independent).priceDada) == null ? void 0 : _d.totalPrice.toFixed(2))}</span></div>`);
      _push(ssrRenderComponent(_component_el_button, {
        type: "primary",
        size: "small",
        class: "px-6 py-2 rounded-lg text-sm text-white font-medium hover:-translate-y-0.5 transition-all shadow shadow-[#0066ff]/20",
        onClick: handlePurchase
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` \u7ACB\u5373\u8D2D\u4E70 `);
          } else {
            return [
              createTextVNode(" \u7ACB\u5373\u8D2D\u4E70 ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div><!--]-->`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/dedicatedCloudServer-buy-template/template1-modules/footer.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const footer = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-ab7a2650"]]);

export { footer as default };
//# sourceMappingURL=footer-QYdxGkhZ.mjs.map
