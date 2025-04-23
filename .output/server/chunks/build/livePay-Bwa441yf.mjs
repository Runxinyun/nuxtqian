import __nuxt_component_1 from './index-DWIXlG0p.mjs';
import { E as ElDivider } from './el-divider-rqPm_q6D.mjs';
import { E as ElInput } from './el-input-BNDntKw0.mjs';
import { u as useEnvironment, w as wxCode, a as useFormPage, b as useExternalWindow, E as ElRadioGroup, c as ElRadio } from './useWindow-nAl21L53.mjs';
import { E as ElButton } from './index-PNCOgS_o.mjs';
import { _ as _export_sfc, aC as useApiFetch, aH as useI18n } from './server.mjs';
import { ref, h, computed, unref, withCtx, createVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList } from 'vue/server-renderer';
import { defineStore } from 'pinia';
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
import './plugin-vue_export-helper-BqDg8bah.mjs';
import './index-5xE9ffd3.mjs';
import './index-BHfNRVO3.mjs';
import './icon-CuxPGMYe.mjs';
import './typescript-D6L75muK.mjs';
import './event-BZTOGHfp.mjs';
import './use-form-common-props-CC3LSvq9.mjs';
import './constants-BXBCHRH4.mjs';
import './index-DIc9CGeI.mjs';
import './index-dH96lBgG.mjs';
import 'vue3-next-qrcode';

const rechargeStore = defineStore("recharge", () => {
  const rechargeH = async (data) => {
    const { data: res } = await useApiFetch("/member/pay/recharge", { method: "post", body: data });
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
        { value: 2, label: t("livePay.alipay_payment"), icon: "simple-icons:alipay", iconColor: "text-blue-600" },
        { value: 1, label: t("livePay.wechat_payment"), icon: "mdi:wechat", iconColor: "text-green-500" }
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
            const { isIOS, isPC, isMobile, isWeChatOfficial, isMiniProgram, isApp } = useEnvironment("YourAppName");
            console.log(isIOS.value, isPC.value, isMobile.value, isWeChatOfficial.value, isMiniProgram.value, isApp.value);
            let platform = "";
            if (isPC.value) {
              platform = "PC";
            } else if (isMobile.value) {
              platform = "H5";
            } else if (isWeChatOfficial.value) {
              platform = "OA";
            } else if (isMiniProgram.value) {
              platform = "MP";
            } else if (isApp.value) {
              platform = "APP";
            }
            const rs = await recharge.rechargeH({
              amount: rechargeAmount.value,
              payType: selectedPayment.value,
              platform
            });
            console.log(rs, "rs");
            instance.confirmButtonLoading = false;
            if (rs) {
              done();
            }
          } else {
            done();
          }
        }
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_1;
      const _component_el_divider = ElDivider;
      const _component_el_input = ElInput;
      const _component_el_radio_group = ElRadioGroup;
      const _component_el_radio = ElRadio;
      const _component_el_button = ElButton;
      _push(`<div${ssrRenderAttrs(_attrs)} data-v-04ec4b73><div class="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-8 border border-gray-100" data-v-04ec4b73><h2 class="text-xl text-gray-800 flex items-center mb-4" data-v-04ec4b73>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "mdi:alert-circle-outline",
        class: "w-8 h-8 mr-3 text-yellow-500 drop-shadow-md"
      }, null, _parent));
      _push(`<span class="relative" data-v-04ec4b73>${ssrInterpolate(_ctx.$t("livePay.recharge_notice"))}</span></h2><ul class="space-y-3 text-gray-700 text-sm md:text-base" data-v-04ec4b73><!--[-->`);
      ssrRenderList(unref(tips), (tip, index) => {
        _push(`<li class="flex items-start" data-v-04ec4b73>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "mdi:check-circle-outline",
          class: "w-5 h-5 mr-2 text-green-500 flex-shrink-0"
        }, null, _parent));
        _push(`<span data-v-04ec4b73>${ssrInterpolate(tip)}</span></li>`);
      });
      _push(`<!--]--></ul></div><div class="bg-white rounded-xl p-6 border border-gray-100" data-v-04ec4b73><div data-v-04ec4b73><h3 class="text-gray-800 flex items-center mb-4" data-v-04ec4b73>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "mdi:wallet-outline",
        class: "w-7 h-7 text-gray-700 mr-3 drop-shadow-md"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("livePay.current_account_balance"))}</h3><div class="flex items-center" data-v-04ec4b73><span class="md:text-3xl font-bold text-gray-800" data-v-04ec4b73><span class="bg-gradient-to-r from-yellow-500 to-orange-500 text-transparent bg-clip-text" data-v-04ec4b73>${ssrInterpolate(balance.value)}\uFFE5 </span></span></div></div>`);
      _push(ssrRenderComponent(_component_el_divider, { class: "!my-4" }, null, _parent));
      _push(`<div class="mb-8" data-v-04ec4b73><h3 class="text-gray-800 flex items-center mb-4" data-v-04ec4b73>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "mdi:currency-cny",
        class: "w-7 h-7 mr-3 text-gray-700 drop-shadow-md"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("livePay.recharge_amount"))}</h3>`);
      _push(ssrRenderComponent(_component_el_input, {
        modelValue: rechargeAmount.value,
        "onUpdate:modelValue": ($event) => rechargeAmount.value = $event,
        type: "number",
        placeholder: _ctx.$t("livePay.enter_recharge_amount"),
        min: 1,
        step: "1",
        clearable: "",
        class: "!w-[100%] md:!w-[40%] min-h-[39px]"
      }, {
        append: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="text-gray-600" data-v-04ec4b73${_scopeId}>\uFFE5</span>`);
          } else {
            return [
              createVNode("span", { class: "text-gray-600" }, "\uFFE5")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
      _push(ssrRenderComponent(_component_el_divider, { class: "!my-4" }, null, _parent));
      _push(`<div class="flex flex-col" data-v-04ec4b73><h3 class="text-gray-800 flex items-center mb-4" data-v-04ec4b73>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "mdi:credit-card-outline",
        class: "w-7 h-7 mr-3 text-gray-700 drop-shadow-md"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("livePay.recharge_method"))}</h3>`);
      _push(ssrRenderComponent(_component_el_radio_group, {
        modelValue: selectedPayment.value,
        "onUpdate:modelValue": ($event) => selectedPayment.value = $event,
        class: "!flex items-center !gap-4"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<!--[-->`);
            ssrRenderList(unref(paymentMethods), (method, index) => {
              _push2(ssrRenderComponent(_component_el_radio, {
                key: index,
                label: method.value,
                class: "m-0"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<div class="flex items-center !min-w-fit !max-w-[180px] p-3 bg-gradient-to-r from-gray-50 to-white rounded-lg border border-gray-200 hover:border-indigo-400 hover:bg-indigo-50 transition-all duration-200 cursor-pointer group" data-v-04ec4b73${_scopeId2}>`);
                    _push3(ssrRenderComponent(_component_Icon, {
                      name: method.icon,
                      class: ["w-10 h-10 mr-4 transform group-hover:scale-110 transition-transform duration-200 drop-shadow-sm", method.iconColor]
                    }, null, _parent3, _scopeId2));
                    _push3(`<span class="text-gray-800 text-lg group-hover:text-indigo-600 transition-colors duration-200 flex items-center" data-v-04ec4b73${_scopeId2}>${ssrInterpolate(method.label)}</span></div>`);
                  } else {
                    return [
                      createVNode("div", { class: "flex items-center !min-w-fit !max-w-[180px] p-3 bg-gradient-to-r from-gray-50 to-white rounded-lg border border-gray-200 hover:border-indigo-400 hover:bg-indigo-50 transition-all duration-200 cursor-pointer group" }, [
                        createVNode(_component_Icon, {
                          name: method.icon,
                          class: ["w-10 h-10 mr-4 transform group-hover:scale-110 transition-transform duration-200 drop-shadow-sm", method.iconColor]
                        }, null, 8, ["name", "class"]),
                        createVNode("span", { class: "text-gray-800 text-lg group-hover:text-indigo-600 transition-colors duration-200 flex items-center" }, toDisplayString(method.label), 1)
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
              (openBlock(true), createBlock(Fragment, null, renderList(unref(paymentMethods), (method, index) => {
                return openBlock(), createBlock(_component_el_radio, {
                  key: index,
                  label: method.value,
                  class: "m-0"
                }, {
                  default: withCtx(() => [
                    createVNode("div", { class: "flex items-center !min-w-fit !max-w-[180px] p-3 bg-gradient-to-r from-gray-50 to-white rounded-lg border border-gray-200 hover:border-indigo-400 hover:bg-indigo-50 transition-all duration-200 cursor-pointer group" }, [
                      createVNode(_component_Icon, {
                        name: method.icon,
                        class: ["w-10 h-10 mr-4 transform group-hover:scale-110 transition-transform duration-200 drop-shadow-sm", method.iconColor]
                      }, null, 8, ["name", "class"]),
                      createVNode("span", { class: "text-gray-800 text-lg group-hover:text-indigo-600 transition-colors duration-200 flex items-center" }, toDisplayString(method.label), 1)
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
      _push(`</div><div class="flex mt-[50px]" data-v-04ec4b73>`);
      _push(ssrRenderComponent(_component_el_button, {
        type: "primary",
        round: "",
        disabled: Number(rechargeAmount.value) < 1,
        onClick: handleRecharge,
        class: "!py-3 !min-h-[50px] !px-8 !text-lg !flex !items-center !bg-gradient-to-r !from-[#23B266] !to-[#1E8E53] hover:!from-[#1E9E5A] hover:!to-[#177A43] !shadow-md hover:!shadow-lg !transition-all !duration-200"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "mdi:rocket-launch",
              class: "w-6 h-6 mr-2 animate-bounce text-white"
            }, null, _parent2, _scopeId));
            _push2(`<span class="flex items-center" data-v-04ec4b73${_scopeId}>${ssrInterpolate(_ctx.$t("livePay.recharge_now"))}</span>`);
          } else {
            return [
              createVNode(_component_Icon, {
                name: "mdi:rocket-launch",
                class: "w-6 h-6 mr-2 animate-bounce text-white"
              }),
              createVNode("span", { class: "flex items-center" }, toDisplayString(_ctx.$t("livePay.recharge_now")), 1)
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
const LivePay = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-04ec4b73"]]);

export { LivePay as default };
//# sourceMappingURL=livePay-Bwa441yf.mjs.map
