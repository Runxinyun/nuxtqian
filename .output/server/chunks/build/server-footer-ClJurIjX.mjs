import { E as ElInputNumber } from './el-input-number-BCoJU65e.mjs';
import { E as ElSelect, a as ElOption } from './el-select-BPQlIxTt.mjs';
import { E as ElButton } from './index-PNCOgS_o.mjs';
import __nuxt_component_1 from './index-DWIXlG0p.mjs';
import { _ as _export_sfc, aL as useCookie } from './server.mjs';
import { useSSRContext, defineComponent, computed, ref, unref, withCtx, createVNode, openBlock, createBlock, Fragment, renderList, createTextVNode } from 'vue';
import { ssrRenderList, ssrInterpolate, ssrRenderComponent } from 'vue/server-renderer';
import { s as serverBuyStore } from './index-D6cf7FkO.mjs';
import { u as useLocaleRouter } from './usePush-DCu1BBaX.mjs';
import './el-input-BNDntKw0.mjs';
import './index-5xE9ffd3.mjs';
import './index-BHfNRVO3.mjs';
import './plugin-vue_export-helper-BqDg8bah.mjs';
import './icon-CuxPGMYe.mjs';
import './typescript-D6L75muK.mjs';
import './event-BZTOGHfp.mjs';
import './use-form-common-props-CC3LSvq9.mjs';
import './constants-BXBCHRH4.mjs';
import './index-DIc9CGeI.mjs';
import './el-popper-CQsfiySM.mjs';
import './aria-DJRDfGoO.mjs';
import './index-Czm_4dsy.mjs';
import './index-CC9P-XPQ.mjs';
import './strings-BM6rn5bN.mjs';
import './castArray-B4NqdzRs.mjs';
import './isEqual-CLX_Tx8i.mjs';
import './_Uint8Array-Dgs1Eo5m.mjs';
import './debounce-C3sYCFTN.mjs';
import './_baseIteratee-BGwjWxGZ.mjs';
import './index-Ljao8dGX.mjs';
import './index-dH96lBgG.mjs';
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
import './index-BLFCOvlJ.mjs';

const unitPrice = 99;
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "server-footer",
  __ssrInlineRender: true,
  setup(__props) {
    const serverBuy = serverBuyStore();
    const { myPush } = useLocaleRouter();
    const serverInfo = computed(() => {
      return [
        { label: "\u5730\u57DF", value: `${serverBuy.userServerConf.region}-${serverBuy.userServerConf.available}` },
        {
          label: "\u914D\u7F6E",
          value: `${serverBuy.userServerConf.cpu}\u6838${serverBuy.userServerConf.ram}GB | ${serverBuy.userServerConf.ssd}GB SSD | ${serverBuy.userServerConf.bandWidth}Mbps\u5E26\u5BBD`
        },
        { label: "\u7CFB\u7EDF", value: `${serverBuy.userServerConf.os}-${serverBuy.userServerConf.version}` }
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
      if (useCookie("token").value !== "") {
        (void 0).$messagebox.confirm("\u786E\u5B9A\u521B\u5EFA\u8BE5\u8BA2\u5355", "\u63D0\u793A", {
          confirmButtonText: "\u786E\u8BA4\u521B\u5EFA",
          cancelButtonText: "\u53D6\u6D88",
          type: "warning",
          callback: (action) => {
            if (action === "confirm") {
              serverBuy.createOrderH();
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
      _push(`<!--[--><section class="purchase-bar hidden md:block sticky bottom-0 bg-white/90 backdrop-blur-md border-t border-[#e2e8f0]/80 z-[100]" data-v-bfd5aa2a><div class="purchase-info max-w-7xl mx-auto px-6 py-4 flex flex-col lg:flex-row items-center justify-between gap-6" data-v-bfd5aa2a><div class="info-group flex flex-wrap gap-8" data-v-bfd5aa2a><!--[-->`);
      ssrRenderList(unref(serverInfo), (item, index) => {
        _push(`<div class="info-item flex flex-col gap-1" data-v-bfd5aa2a><span class="info-label text-sm text-[#64748b]" data-v-bfd5aa2a>${ssrInterpolate(item.label)}</span><span class="info-value text-sm text-[#1e293b] font-medium" data-v-bfd5aa2a>${ssrInterpolate(item.value)}</span></div>`);
      });
      _push(`<!--]--></div><div class="purchase-options flex flex-col sm:flex-row gap-6 w-full lg:w-auto" data-v-bfd5aa2a><div class="quantity-select flex items-center gap-3" data-v-bfd5aa2a><span class="option-label text-sm text-[#64748b]" data-v-bfd5aa2a>\u8D2D\u4E70\u6570\u91CF</span><div class="number-input flex items-center gap-2" data-v-bfd5aa2a>`);
      _push(ssrRenderComponent(_component_el_input_number, {
        modelValue: unref(serverBuy).collectConfig.number,
        "onUpdate:modelValue": ($event) => unref(serverBuy).collectConfig.number = $event,
        min: 1,
        max: (_a = unref(serverBuy).lineDetail) == null ? void 0 : _a.maxOpenNum
      }, {
        suffix: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span data-v-bfd5aa2a${_scopeId}>\u53F0</span>`);
          } else {
            return [
              createVNode("span", null, "\u53F0")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div class="duration-select flex items-center gap-3" data-v-bfd5aa2a><span class="option-label text-sm text-[#64748b]" data-v-bfd5aa2a>\u8D2D\u4E70\u65F6\u957F</span>`);
      _push(ssrRenderComponent(_component_el_select, {
        modelValue: unref(serverBuy).collectConfig.months,
        "onUpdate:modelValue": ($event) => unref(serverBuy).collectConfig.months = $event,
        class: "duration-input min-w-[100px]",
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
      _push(`</div></div><div class="price-action flex items-center gap-6 w-full lg:w-auto justify-between lg:justify-end" data-v-bfd5aa2a><div class="price-info text-right" data-v-bfd5aa2a><div class="total-price flex items-baseline gap-2" data-v-bfd5aa2a><span class="price-label text-sm text-[#64748b]" data-v-bfd5aa2a>\u603B\u8BA1</span><span class="price-value text-2xl font-semibold text-[#ef4444]" data-v-bfd5aa2a>\xA5${ssrInterpolate(((_b = unref(serverBuy).priceData) == null ? void 0 : _b.orderPayPrice) || 0)}</span></div><div class="original-price text-xs text-[#94a3b8] line-through" data-v-bfd5aa2a> \u539F\u4EF7\uFF1A\xA5${ssrInterpolate(((_c = unref(serverBuy).priceData) == null ? void 0 : _c.orderOriginalPrice) || 0)}</div></div>`);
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
      _push(`</div></div></section><div class="block md:hidden sticky bottom-0 bg-white/90 backdrop-blur-md border-t border-[#e2e8f0]/80 z-[100] px-4 py-3" data-v-bfd5aa2a><div class="mobile-purchase-info flex flex-col gap-4" data-v-bfd5aa2a><div class="flex items-center justify-between" data-v-bfd5aa2a><div class="flex items-center gap-2" data-v-bfd5aa2a><span class="text-sm text-[#1e293b] font-medium" data-v-bfd5aa2a>${ssrInterpolate(unref(serverInfo)[0].value)}</span><span class="text-xs text-[#64748b]" data-v-bfd5aa2a>(${ssrInterpolate(quantity.value)}\u53F0/${ssrInterpolate(duration.value)}\u4E2A\u6708)</span></div>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: mobileInfoExpanded.value ? "mdi:chevron-down" : "mdi:chevron-up",
        class: "w-5 h-5 text-[#64748b] cursor-pointer"
      }, null, _parent));
      _push(`</div>`);
      if (mobileInfoExpanded.value) {
        _push(`<div class="flex flex-col gap-4" data-v-bfd5aa2a><div class="grid grid-cols-1 gap-2" data-v-bfd5aa2a><!--[-->`);
        ssrRenderList(unref(serverInfo), (item, index) => {
          _push(`<div class="flex justify-between items-center" data-v-bfd5aa2a><span class="text-sm text-[#64748b]" data-v-bfd5aa2a>${ssrInterpolate(item.label)}</span><span class="text-sm text-[#1e293b] font-medium" data-v-bfd5aa2a>${ssrInterpolate(item.value)}</span></div>`);
        });
        _push(`<!--]--></div><div class="flex flex-col gap-3" data-v-bfd5aa2a><div class="flex items-center justify-between" data-v-bfd5aa2a><span class="text-sm text-[#64748b]" data-v-bfd5aa2a>\u8D2D\u4E70\u6570\u91CF</span><div class="flex items-center gap-2" data-v-bfd5aa2a>`);
        _push(ssrRenderComponent(_component_el_input_number, {
          modelValue: unref(serverBuy).collectConfig.number,
          "onUpdate:modelValue": ($event) => unref(serverBuy).collectConfig.number = $event,
          min: 1,
          max: 10
        }, {
          suffix: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<span data-v-bfd5aa2a${_scopeId}>\u53F0</span>`);
            } else {
              return [
                createVNode("span", null, "\u53F0")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></div><div class="flex items-center justify-between" data-v-bfd5aa2a><span class="text-sm text-[#64748b]" data-v-bfd5aa2a>\u8D2D\u4E70\u65F6\u957F</span>`);
        _push(ssrRenderComponent(_component_el_select, {
          modelValue: duration.value,
          "onUpdate:modelValue": ($event) => duration.value = $event,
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
      _push(`<div class="flex items-center justify-between" data-v-bfd5aa2a><div class="flex flex-col" data-v-bfd5aa2a><div class="flex items-baseline gap-1" data-v-bfd5aa2a><span class="text-sm text-[#64748b]" data-v-bfd5aa2a>\u603B\u8BA1</span><span class="text-lg font-semibold text-[#ef4444]" data-v-bfd5aa2a>\xA5${ssrInterpolate(((_d = unref(serverBuy).priceData) == null ? void 0 : _d.orderPayPrice) || 0)}</span></div><span class="text-xs text-[#94a3b8] line-through" data-v-bfd5aa2a>\u539F\u4EF7\uFF1A\xA5${ssrInterpolate(((_e = unref(serverBuy).priceData) == null ? void 0 : _e.orderOriginalPrice) || 0)}</span></div>`);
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
const serverFooter = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-bfd5aa2a"]]);

export { serverFooter as default };
//# sourceMappingURL=server-footer-ClJurIjX.mjs.map
