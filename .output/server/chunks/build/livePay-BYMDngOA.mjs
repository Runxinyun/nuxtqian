import { y as _export_sfc, Q as useApiFetch, u as useI18n, _ as __nuxt_component_1, D as ElButton } from './server.mjs';
import { E as ElInput } from './el-input-BDawRh-5.mjs';
import { E as ElRadioGroup, a as ElRadio } from './el-radio-CFNrl4cX.mjs';
import { u as useEnvironment, w as wxCode, a as useFormPage, b as useExternalWindow } from './useWindow-B1Pmcygt.mjs';
import { ref, h, computed, mergeProps, withCtx, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode, Fragment, renderList, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderClass } from 'vue/server-renderer';
import { defineStore } from 'pinia';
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
import '@iconify/utils/lib/css/icon';
import './typescript-D6L75muK.mjs';
import './event-BZTOGHfp.mjs';
import './index-DC2extKb.mjs';
import './index-BiEK2N6p.mjs';
import 'vue3-next-qrcode';

const rechargeStore = defineStore("recharge", () => {
  const rechargeH = async (data) => {
    const { data: res } = await useApiFetch("/pay/recharge", { method: "post", body: data });
    const { isIOS, isPC, isMobile, isWeChatOfficial, isMiniProgram, isApp } = useEnvironment("YourAppName");
    console.log(isIOS.value, isPC.value, isMobile.value, isWeChatOfficial.value, isMiniProgram.value, isApp.value);
    if (res.code === 200) {
      if (data.payType === 1) {
        if (isMobile.value) {
          (void 0).location.href = res.data;
        } else {
          let link = ref("");
          link.value = res.data;
          (void 0).$messagebox({
            title: "\u626B\u7801\u652F\u4ED8",
            message: h(wxCode, { link: link.value }),
            showConfirmButton: false,
            beforeClose: async (action, instance, done) => {
              if (action === "confirm") {
                instance.confirmButtonLoading = true;
                instance.confirmButtonText = "Loading...";
                instance.confirmButtonLoading = false;
                instance.confirmButtonText = "\u786E\u5B9A";
              } else {
                done();
              }
            }
          });
        }
      } else {
        if (isIOS.value) {
          const { generateFormPageUrl } = useFormPage();
          const url = generateFormPageUrl(res.data);
          (void 0).location.href = url;
        } else {
          const { openExternalWindow } = useExternalWindow();
          openExternalWindow(res.data, `\u4E91\u670D\u52A1\u5668\u652F\u4ED8`);
        }
      }
      return true;
    } else {
      return false;
    }
  };
  return { rechargeH };
});
const _sfc_main = {
  __name: "livePay",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    const recharge = rechargeStore();
    const tips = computed(() => {
      return [
        t("livePay.recharge_minimum_notice"),
        t("livePay.payment_process_notice"),
        t("livePay.recharge_issue_notice")
      ];
    });
    const balance = ref(50);
    const rechargeAmount = ref(0);
    const selectedPayment = ref(2);
    const paymentMethods = computed(() => {
      return [
        { value: 2, label: t("livePay.alipay_payment"), icon: "simple-icons:alipay", iconColor: "text-[#1677FF]" },
        { value: 1, label: t("livePay.wechat_payment"), icon: "mdi:wechat", iconColor: "text-[#07C160]" }
      ];
    });
    const handleRecharge = () => {
      (void 0).$messagebox({
        title: t("livePay.prompt"),
        message: `${t("livePay.confirm_payment")}${rechargeAmount.value}\uFFE5`,
        confirmButtonText: "\u786E\u8BA4",
        cancelButtonText: "\u53D6\u6D88",
        showCancelButton: true,
        beforeClose: async (action, instance, done) => {
          if (action === "confirm") {
            instance.confirmButtonLoading = true;
            instance.confirmButtonText = "Loading...";
            const { isPC, isMobile, isWeChatOfficial, isMiniProgram, isApp } = useEnvironment("YourAppName");
            let platform = "";
            if (isPC.value)
              platform = "PC";
            else if (isMobile.value)
              platform = "H5";
            else if (isWeChatOfficial.value)
              platform = "OA";
            else if (isMiniProgram.value)
              platform = "MP";
            else if (isApp.value)
              platform = "APP";
            const rs = await recharge.rechargeH({
              amount: rechargeAmount.value,
              payType: selectedPayment.value,
              platform
            });
            instance.confirmButtonLoading = false;
            if (rs)
              done();
          } else {
            done();
          }
        }
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_1;
      const _component_el_input = ElInput;
      const _component_el_radio_group = ElRadioGroup;
      const _component_el_radio = ElRadio;
      const _component_el_button = ElButton;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "w-full animate-emerge-up pb-24 md:pb-0" }, _attrs))} data-v-cd943419><div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden relative" data-v-cd943419><div class="px-5 py-2.5 bg-orange-50/60 border-b border-orange-100/50" data-v-cd943419><div class="flex items-center gap-3 text-orange-800" data-v-cd943419>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "mdi:information-slab-circle-outline",
        class: "w-4 h-4 text-orange-500 flex-shrink-0"
      }, null, _parent));
      _push(`<div class="flex flex-wrap gap-x-6 gap-y-1 text-xs" data-v-cd943419><!--[-->`);
      ssrRenderList(tips.value, (tip, index) => {
        _push(`<span class="flex items-center opacity-80" data-v-cd943419><span class="w-1 h-1 rounded-full bg-orange-400 mr-1.5" data-v-cd943419></span> ${ssrInterpolate(tip)}</span>`);
      });
      _push(`<!--]--></div></div></div><div class="p-6 md:p-8" data-v-cd943419><div class="flex flex-col md:flex-row gap-6 md:gap-8 items-stretch mb-8" data-v-cd943419><div class="md:w-5/12 relative overflow-hidden rounded-xl bg-gradient-to-br from-[#f8fafc] to-[#f1f5f9] border border-gray-200 p-5 flex flex-col justify-between group transition-all duration-300 hover:border-blue-200 hover:shadow-sm" data-v-cd943419><div class="absolute -top-4 -right-4 opacity-[0.05] transform rotate-12 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6" data-v-cd943419>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "mdi:wallet",
        class: "w-32 h-32 text-gray-900"
      }, null, _parent));
      _push(`</div><div class="relative z-10 flex items-center gap-2 mb-4" data-v-cd943419><div class="p-1 bg-white rounded shadow-sm text-blue-500" data-v-cd943419>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "mdi:wallet-outline",
        class: "w-4 h-4"
      }, null, _parent));
      _push(`</div><span class="text-xs font-bold text-gray-400 uppercase tracking-wider" data-v-cd943419>${ssrInterpolate(_ctx.$t("livePay.current_account_balance"))}</span></div><div class="relative z-10" data-v-cd943419><div class="flex items-baseline gap-1.5" data-v-cd943419><span class="text-3xl font-bold text-gray-800 font-mono tracking-tight" data-v-cd943419>${ssrInterpolate(balance.value)}</span><span class="text-xs font-semibold text-gray-400 bg-white/50 px-1.5 py-0.5 rounded" data-v-cd943419>CNY</span></div></div></div><div class="md:w-7/12 rounded-xl bg-[#fafafa] border border-gray-100 p-5 flex flex-col justify-center relative transition-colors hover:border-gray-200 hover:bg-gray-50" data-v-cd943419><div class="flex justify-between items-start mb-2" data-v-cd943419><label class="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5" data-v-cd943419>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "mdi:currency-cny",
        class: "w-4 h-4 text-primary-500"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("livePay.recharge_amount"))}</label>`);
      if (rechargeAmount.value && Number(rechargeAmount.value) < 1) {
        _push(`<span class="text-[10px] text-red-500 bg-red-50 px-2 py-0.5 rounded-full flex items-center" data-v-cd943419>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "mdi:alert-circle",
          class: "w-3 h-3 mr-1"
        }, null, _parent));
        _push(` ${ssrInterpolate(_ctx.$t("livePay.recharge_minimum_notice"))}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="flex items-baseline border-b border-gray-200 focus-within:border-primary-500 transition-colors pb-1" data-v-cd943419><span class="text-4xl font-medium text-gray-400 mr-2 transition-colors group-focus-within:text-gray-900" data-v-cd943419>\xA5</span>`);
      _push(ssrRenderComponent(_component_el_input, {
        modelValue: rechargeAmount.value,
        "onUpdate:modelValue": ($event) => rechargeAmount.value = $event,
        type: "number",
        placeholder: "0",
        min: 1,
        step: "1",
        class: "clean-input !w-full"
      }, null, _parent));
      if (rechargeAmount.value) {
        _push(`<span class="text-sm text-gray-500 font-medium ml-2 select-none" data-v-cd943419>RMB</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div></div><div class="mb-8" data-v-cd943419><label class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 block" data-v-cd943419>${ssrInterpolate(_ctx.$t("livePay.recharge_method"))}</label>`);
      _push(ssrRenderComponent(_component_el_radio_group, {
        modelValue: selectedPayment.value,
        "onUpdate:modelValue": ($event) => selectedPayment.value = $event,
        class: "!grid grid-cols-1 md:grid-cols-2 gap-4 w-full"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<!--[-->`);
            ssrRenderList(paymentMethods.value, (method, index) => {
              _push2(ssrRenderComponent(_component_el_radio, {
                key: index,
                label: method.value,
                class: "!w-full !m-0 !h-auto slim-method-card",
                border: ""
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<div class="flex items-center w-full px-3 py-2.5 relative" data-v-cd943419${_scopeId2}><div class="w-8 h-8 rounded-lg flex items-center justify-center mr-3 bg-gray-50 border border-gray-100 transition-colors group-hover:bg-white" data-v-cd943419${_scopeId2}>`);
                    _push3(ssrRenderComponent(_component_Icon, {
                      name: method.icon,
                      class: ["w-5 h-5", method.iconColor]
                    }, null, _parent3, _scopeId2));
                    _push3(`</div><span class="flex-1 text-sm font-bold text-gray-700" data-v-cd943419${_scopeId2}>${ssrInterpolate(method.label)}</span><div class="${ssrRenderClass([selectedPayment.value === method.value ? "border-primary-500 bg-primary-500" : "border-gray-200", "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors"])}" data-v-cd943419${_scopeId2}>`);
                    if (selectedPayment.value === method.value) {
                      _push3(ssrRenderComponent(_component_Icon, {
                        name: "mdi:check",
                        class: "w-3.5 h-3.5 text-white"
                      }, null, _parent3, _scopeId2));
                    } else {
                      _push3(`<!---->`);
                    }
                    _push3(`</div></div>`);
                  } else {
                    return [
                      createVNode("div", { class: "flex items-center w-full px-3 py-2.5 relative" }, [
                        createVNode("div", { class: "w-8 h-8 rounded-lg flex items-center justify-center mr-3 bg-gray-50 border border-gray-100 transition-colors group-hover:bg-white" }, [
                          createVNode(_component_Icon, {
                            name: method.icon,
                            class: ["w-5 h-5", method.iconColor]
                          }, null, 8, ["name", "class"])
                        ]),
                        createVNode("span", { class: "flex-1 text-sm font-bold text-gray-700" }, toDisplayString(method.label), 1),
                        createVNode("div", {
                          class: ["w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors", selectedPayment.value === method.value ? "border-primary-500 bg-primary-500" : "border-gray-200"]
                        }, [
                          selectedPayment.value === method.value ? (openBlock(), createBlock(_component_Icon, {
                            key: 0,
                            name: "mdi:check",
                            class: "w-3.5 h-3.5 text-white"
                          })) : createCommentVNode("", true)
                        ], 2)
                      ])
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
            });
            _push2(`<!--]-->`);
          } else {
            return [
              (openBlock(true), createBlock(Fragment, null, renderList(paymentMethods.value, (method, index) => {
                return openBlock(), createBlock(_component_el_radio, {
                  key: index,
                  label: method.value,
                  class: "!w-full !m-0 !h-auto slim-method-card",
                  border: ""
                }, {
                  default: withCtx(() => [
                    createVNode("div", { class: "flex items-center w-full px-3 py-2.5 relative" }, [
                      createVNode("div", { class: "w-8 h-8 rounded-lg flex items-center justify-center mr-3 bg-gray-50 border border-gray-100 transition-colors group-hover:bg-white" }, [
                        createVNode(_component_Icon, {
                          name: method.icon,
                          class: ["w-5 h-5", method.iconColor]
                        }, null, 8, ["name", "class"])
                      ]),
                      createVNode("span", { class: "flex-1 text-sm font-bold text-gray-700" }, toDisplayString(method.label), 1),
                      createVNode("div", {
                        class: ["w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors", selectedPayment.value === method.value ? "border-primary-500 bg-primary-500" : "border-gray-200"]
                      }, [
                        selectedPayment.value === method.value ? (openBlock(), createBlock(_component_Icon, {
                          key: 0,
                          name: "mdi:check",
                          class: "w-3.5 h-3.5 text-white"
                        })) : createCommentVNode("", true)
                      ], 2)
                    ])
                  ]),
                  _: 2
                }, 1032, ["label"]);
              }), 128))
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="hidden md:flex justify-end pt-4 border-t border-gray-50" data-v-cd943419><div class="flex items-center gap-6" data-v-cd943419><div class="text-right" data-v-cd943419><div class="text-xs text-gray-400 mb-0.5" data-v-cd943419>\u5145\u503C\u91D1\u989D</div><div class="text-xl font-bold text-gray-900 font-mono" data-v-cd943419>\xA5 ${ssrInterpolate(Number(rechargeAmount.value) || 0)}</div></div>`);
      _push(ssrRenderComponent(_component_el_button, {
        type: "primary",
        disabled: Number(rechargeAmount.value) < 1,
        onClick: handleRecharge,
        class: "!px-8 !h-10 !text-sm !font-bold !rounded-lg shadow-lg shadow-primary-500/20 hover:!translate-y-[-1px] transition-transform"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("livePay.recharge_now"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("livePay.recharge_now")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div></div><div class="md:hidden fixed bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur-md border-t border-gray-100 shadow-[0_-4px_20px_-5px_rgba(0,0,0,0.05)] z-50 safe-area-bottom" data-v-cd943419><div class="flex items-center justify-between gap-4 max-w-lg mx-auto" data-v-cd943419><div class="flex flex-col" data-v-cd943419><span class="text-[10px] text-gray-400 font-medium" data-v-cd943419>Pay Amount</span><span class="text-2xl font-bold text-gray-900 font-mono" data-v-cd943419>\xA5 ${ssrInterpolate(Number(rechargeAmount.value) || 0)}</span></div>`);
      _push(ssrRenderComponent(_component_el_button, {
        type: "primary",
        disabled: Number(rechargeAmount.value) < 1,
        onClick: handleRecharge,
        class: "flex-1 !h-11 !rounded-xl !text-base !font-bold shadow-md"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("livePay.recharge_now"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("livePay.recharge_now")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/payment-template/template1-modules/livePay.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const LivePay = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-cd943419"]]);

export { LivePay as default };
//# sourceMappingURL=livePay-BYMDngOA.mjs.map
