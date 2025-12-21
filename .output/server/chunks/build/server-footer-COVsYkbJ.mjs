import { E as ElInputNumber } from './el-input-number-CXoVk8b4.mjs';
import { E as ElSelect, a as ElOption } from './el-select-CXfjs7l_.mjs';
import { y as _export_sfc, A as useCookie, D as ElButton, _ as __nuxt_component_1 } from './server.mjs';
import { useSSRContext, defineComponent, computed, ref, unref, withCtx, createVNode, openBlock, createBlock, Fragment, renderList, createTextVNode } from 'vue';
import { ssrRenderList, ssrInterpolate, ssrRenderComponent, ssrRenderStyle } from 'vue/server-renderer';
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
import 'vue-router';
import 'dayjs';
import 'dayjs/plugin/updateLocale.js';
import 'dayjs/plugin/relativeTime.js';
import 'dayjs/plugin/utc.js';
import 'pinia';
import '@iconify/utils/lib/css/icon';
import './index-BX8I2q4p.mjs';

const unitPrice = 99;
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "server-footer",
  __ssrInlineRender: true,
  setup(__props) {
    const token = useCookie("token");
    const serverBuy = serverBuyStore();
    const { myPush } = useLocaleRouter();
    const serverInfo = computed(() => {
      var _a, _b, _c;
      return [
        { label: "\u5730\u57DF", value: serverBuy.userServerConf.region || "--" },
        { label: "\u53EF\u7528\u533A", value: serverBuy.userServerConf.available || "--" },
        { label: "\u7EBF\u8DEF", value: serverBuy.collectConfig.lineName || "--" },
        { label: "\u7CFB\u7EDF\u76D8", value: `${serverBuy.collectConfig.systemDiskSize || 0}G` },
        { label: "\u6570\u636E\u76D8", value: `${serverBuy.collectConfig.dataDiskFreeSize || 0}G` },
        { label: "\u9632\u5FA1", value: `${((_a = serverBuy.defenses.find((item) => item.active === true)) == null ? void 0 : _a.v) || 0}G` },
        {
          label: "\u914D\u7F6E",
          value: `${serverBuy.userServerConf.cpu}\u6838${serverBuy.userServerConf.ram}GB |  ${serverBuy.collectConfig.bandwidth}Mbps\u5E26\u5BBD`
        },
        {
          label: "\u7CFB\u7EDF",
          value: `${((_b = serverBuy.osTypes.find((item) => item.active === true)) == null ? void 0 : _b.name) || "\u6682\u65E0\u6570\u636E"}-${((_c = serverBuy.osVersions.find((item) => item.active === true)) == null ? void 0 : _c.name) || "\u6682\u65E0\u6570\u636E"}`
        }
      ];
    });
    const totalPrice = computed(() => `\xA5${(quantity.value * duration.value * unitPrice).toFixed(2)}`);
    const quantity = ref(1);
    const duration = ref(1);
    const durationOptions = computed(() => {
      if (serverBuy.lineDetail) {
        return serverBuy.lineDetail.purchaseDurations.map((item) => ({
          label: `${item}\u4E2A\u6708`,
          value: item
        }));
      }
    });
    const handlePurchase = () => {
      console.log(`\u8D2D\u4E70: \u6570\u91CF=${quantity.value}, \u65F6\u957F=${duration.value}\u4E2A\u6708, \u603B\u4EF7=${totalPrice.value}`);
      if (token.value) {
        (void 0).$messagebox.confirm("\u786E\u5B9A\u521B\u5EFA\u8BE5\u8BA2\u5355", "\u63D0\u793A", {
          confirmButtonText: "\u786E\u8BA4\u521B\u5EFA",
          cancelButtonText: "\u53D6\u6D88",
          type: "warning",
          callback: (action) => {
            if (action === "confirm") {
              console.log(serverBuy.collectConfig.loginPassword, serverBuy.collectConfig.loginPassword2, "8888888888888");
              if (serverBuy.collectConfig.loginPassword !== "" && serverBuy.collectConfig.loginPassword2 !== "") {
                serverBuy.createOrderH();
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
    const initData = async () => {
      serverBuy.collectConfig.number = 1;
      serverBuy.collectConfig.months = 1;
    };
    initData();
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d, _e;
      const _component_el_input_number = ElInputNumber;
      const _component_el_select = ElSelect;
      const _component_el_option = ElOption;
      const _component_el_button = ElButton;
      const _component_Icon = __nuxt_component_1;
      _push(`<!--[--><section class="purchase-bar hidden md:block sticky bottom-0 bg-white/90 backdrop-blur-md border-t border-[#e2e8f0]/80 z-[100]" data-v-d58c66c8><div class="purchase-info max-w-7xl mx-auto px-6 py-4 flex flex-col lg:flex-row items-center justify-between gap-6" data-v-d58c66c8><div class="info-group flex flex-wrap gap-5" data-v-d58c66c8><!--[-->`);
      ssrRenderList(unref(serverInfo), (item, index) => {
        _push(`<div class="info-item flex flex-col gap-1" data-v-d58c66c8><span class="info-label text-xs text-[#64748b]" data-v-d58c66c8>${ssrInterpolate(item.label)}</span><span class="info-value text-xs text-[#1e293b] font-medium" data-v-d58c66c8>${ssrInterpolate(item.value)}</span></div>`);
      });
      _push(`<!--]--></div><div class="purchase-options flex flex-col sm:flex-row gap-6 w-full lg:w-auto" data-v-d58c66c8><div class="quantity-select flex items-center gap-3" data-v-d58c66c8><span class="option-label text-[#64748b] text-[13px]" data-v-d58c66c8>\u8D2D\u4E70\u6570\u91CF</span><div class="number-input flex items-center gap-2" data-v-d58c66c8>`);
      _push(ssrRenderComponent(_component_el_input_number, {
        class: "max-w-[130px]",
        modelValue: unref(serverBuy).collectConfig.number,
        "onUpdate:modelValue": ($event) => unref(serverBuy).collectConfig.number = $event,
        min: 1,
        max: (_a = unref(serverBuy).lineDetail) == null ? void 0 : _a.maxOpenNum
      }, {
        suffix: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span data-v-d58c66c8${_scopeId}>\u53F0</span>`);
          } else {
            return [
              createVNode("span", null, "\u53F0")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div class="duration-select flex items-center gap-3" data-v-d58c66c8><span class="option-label text-[#64748b] text-[13px] whitespace-nowrap" data-v-d58c66c8> \u8D2D\u4E70\u65F6\u957F </span>`);
      _push(ssrRenderComponent(_component_el_select, {
        modelValue: unref(serverBuy).collectConfig.months,
        "onUpdate:modelValue": ($event) => unref(serverBuy).collectConfig.months = $event,
        class: "duration-input min-w-[100px] max-w-[110px]",
        placeholder: "\u8BF7\u9009\u62E9\u65F6\u957F"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<!--[-->`);
            ssrRenderList(unref(durationOptions), (option) => {
              _push2(ssrRenderComponent(_component_el_option, {
                key: option.value,
                label: option.label,
                value: option.value
              }, null, _parent2, _scopeId));
            });
            _push2(`<!--]-->`);
          } else {
            return [
              (openBlock(true), createBlock(Fragment, null, renderList(unref(durationOptions), (option) => {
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
      _push(`</div></div><div class="price-action flex items-center gap-6 w-full lg:w-auto justify-between lg:justify-end" data-v-d58c66c8><div class="price-info text-right" data-v-d58c66c8><div class="total-price flex items-baseline gap-2" data-v-d58c66c8><span class="price-label text-sm text-[#64748b] whitespace-nowrap" style="${ssrRenderStyle(!unref(serverBuy).isLoading ? null : { display: "none" })}" data-v-d58c66c8>\u603B\u8BA1</span><div class="rsc flex items-center flex-center" style="${ssrRenderStyle(unref(serverBuy).isLoading ? null : { display: "none" })}" data-v-d58c66c8><span class="text-[15px] text-nowrap" data-v-d58c66c8>\u8BA1\u7B97\u4E2D</span><div class="loader !max-w-[20px]" data-v-d58c66c8></div></div><span style="${ssrRenderStyle(!unref(serverBuy).isLoading ? null : { display: "none" })}" class="text-lg font-semibold text-[#ef4444]" data-v-d58c66c8>\xA5${ssrInterpolate(((_b = unref(serverBuy).priceData) == null ? void 0 : _b.payPrice) || 0)}</span></div><div class="original-price text-xs text-[#94a3b8] line-through" data-v-d58c66c8> \u539F\u4EF7\uFF1A\xA5${ssrInterpolate(((_c = unref(serverBuy).priceData) == null ? void 0 : _c.totalPrice) || 0)}</div></div>`);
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
      _push(`</div></div></section><div class="block md:hidden sticky bottom-0 bg-white/90 backdrop-blur-md border-t border-[#e2e8f0]/80 z-[100] px-4 py-3" data-v-d58c66c8><div class="mobile-purchase-info flex flex-col gap-4" data-v-d58c66c8><div class="flex items-center justify-between" data-v-d58c66c8><div class="flex items-center gap-2" data-v-d58c66c8><span class="text-sm text-[#1e293b] font-medium" data-v-d58c66c8>${ssrInterpolate(unref(serverInfo)[0].value)}</span><span class="text-xs text-[#64748b]" data-v-d58c66c8>(${ssrInterpolate(quantity.value)}\u53F0/${ssrInterpolate(duration.value)}\u4E2A\u6708)</span></div>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: mobileInfoExpanded.value ? "mdi:chevron-down" : "mdi:chevron-up",
        class: "w-5 h-5 text-[#64748b] cursor-pointer"
      }, null, _parent));
      _push(`</div>`);
      if (mobileInfoExpanded.value) {
        _push(`<div class="flex flex-col gap-4" data-v-d58c66c8><div class="grid grid-cols-1 gap-2" data-v-d58c66c8><!--[-->`);
        ssrRenderList(unref(serverInfo), (item, index) => {
          _push(`<div class="flex justify-between items-center" data-v-d58c66c8><span class="text-sm text-[#64748b]" data-v-d58c66c8>${ssrInterpolate(item.label)}</span><span class="text-sm text-[#1e293b] font-medium" data-v-d58c66c8>${ssrInterpolate(item.value)}</span></div>`);
        });
        _push(`<!--]--></div><div class="flex flex-col gap-3" data-v-d58c66c8><div class="flex items-center justify-between" data-v-d58c66c8><span class="text-sm text-[#64748b]" data-v-d58c66c8>\u8D2D\u4E70\u6570\u91CF</span><div class="flex items-center gap-2" data-v-d58c66c8>`);
        _push(ssrRenderComponent(_component_el_input_number, {
          modelValue: unref(serverBuy).collectConfig.number,
          "onUpdate:modelValue": ($event) => unref(serverBuy).collectConfig.number = $event,
          min: 1,
          max: 10
        }, {
          suffix: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<span data-v-d58c66c8${_scopeId}>\u53F0</span>`);
            } else {
              return [
                createVNode("span", null, "\u53F0")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></div><div class="flex items-center justify-between" data-v-d58c66c8><span class="text-sm text-[#64748b]" data-v-d58c66c8>\u8D2D\u4E70\u65F6\u957F</span>`);
        _push(ssrRenderComponent(_component_el_select, {
          modelValue: unref(serverBuy).collectConfig.months,
          "onUpdate:modelValue": ($event) => unref(serverBuy).collectConfig.months = $event,
          class: "min-w-[100px]",
          placeholder: "\u8BF7\u9009\u62E9\u65F6\u957F",
          size: "small"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<!--[-->`);
              ssrRenderList(unref(durationOptions), (option) => {
                _push2(ssrRenderComponent(_component_el_option, {
                  key: option.value,
                  label: option.label,
                  value: option.value
                }, null, _parent2, _scopeId));
              });
              _push2(`<!--]-->`);
            } else {
              return [
                (openBlock(true), createBlock(Fragment, null, renderList(unref(durationOptions), (option) => {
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
        _push(`</div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="flex items-center justify-between" data-v-d58c66c8><div class="flex flex-col" data-v-d58c66c8><div class="flex items-baseline gap-1" data-v-d58c66c8><span class="text-sm text-[#64748b]" data-v-d58c66c8>\u603B\u8BA1</span><div class="rsc flex items-center flex-center" style="${ssrRenderStyle(unref(serverBuy).isLoading ? null : { display: "none" })}" data-v-d58c66c8> \u8D39\u7528\u8BA1\u7B97\u4E2D <div class="loader" data-v-d58c66c8></div></div><span style="${ssrRenderStyle(!unref(serverBuy).isLoading ? null : { display: "none" })}" class="text-lg font-semibold text-[#ef4444]" data-v-d58c66c8>\xA5${ssrInterpolate(((_d = unref(serverBuy).priceData) == null ? void 0 : _d.payPrice) || 0)}</span></div><span class="text-xs text-[#94a3b8] line-through" data-v-d58c66c8>\u539F\u4EF7\uFF1A\xA5${ssrInterpolate(((_e = unref(serverBuy).priceData) == null ? void 0 : _e.totalPrice) || 0)}</span></div>`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/cloud-server-buy-template/template1-modules/server-footer.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const serverFooter = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-d58c66c8"]]);

export { serverFooter as default };
//# sourceMappingURL=server-footer-COVsYkbJ.mjs.map
