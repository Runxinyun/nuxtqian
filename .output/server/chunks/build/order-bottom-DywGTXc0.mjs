import { b as useI18n, P as useApiFetch, _ as __nuxt_component_1, N as ElButton } from './server.mjs';
import { E as ElRadioGroup, a as ElRadio } from './el-radio-D26VxAQ7.mjs';
import { u as useEnvironment, w as wxCode, a as useFormPage, b as useExternalWindow } from './useWindow-ZA4R5dQ8.mjs';
import { defineComponent, ref, computed, withCtx, unref, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode, Fragment, renderList, createTextVNode, useSSRContext, h } from 'vue';
import { ssrRenderStyle, ssrRenderComponent, ssrInterpolate, ssrRenderList } from 'vue/server-renderer';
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
import './event-BZTOGHfp.mjs';
import 'vue3-next-qrcode';

const orderDetailStore = defineStore("orderDetail", () => {
  const clickPay = async (data, t) => {
    console.log(data, "\u70B9\u51FB\u652F\u4ED8\u51FD\u6570\u70B9\u51FB\u652F\u4ED8\u51FD\u6570");
    const productType = data.productType === 2;
    (void 0).$messagebox.confirm(t("store.confirm_payment_order"), t("store.prompt"), {
      confirmButtonText: t("store.confirm"),
      cancelButtonText: t("store.cancel"),
      type: "warning",
      beforeClose: async (action, instance, done) => {
        if (action === "confirm") {
          console.log("\u70B9\u51FB\u4E86\u786E\u8BA4");
          const { isIOS, isPC, isMobile, isWeChatOfficial, isMiniProgram, isApp } = useEnvironment("YourAppName");
          console.log(
            isIOS.value,
            isPC.value,
            isMobile.value,
            isWeChatOfficial.value,
            isMiniProgram.value,
            isApp.value
          );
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
          console.log(platform, "platformplatformplatformplatform");
          instance.confirmButtonLoading = true;
          instance.confirmButtonText = "Loading...";
          if (data.type === 1) {
            if (platform === "H5") {
              const { data: res } = await useApiFetch("/member/order/pay", {
                method: "post",
                body: {
                  orderNo: data.orderNo,
                  actionType: "1",
                  renewAuto: productType ? data.memberIndependentOrderServerConfig.renewAuto : data.memberServerConfig.renewAuto,
                  payType: data.type,
                  platform
                }
              });
              if (res.code === 200) {
                console.log(res, "///////");
                (void 0).location.href = res.data;
              }
            } else {
              let link = ref("");
              const { data: res } = await useApiFetch("/member/order/pay", {
                method: "post",
                body: {
                  orderNo: data.orderNo,
                  actionType: "1",
                  renewAuto: productType ? data.memberIndependentOrderServerConfig.renewAuto : data.memberServerConfig.renewAuto,
                  payType: data.type,
                  platform
                }
              });
              if (res.code === 200) {
                console.log(res, "///////");
                link.value = res.data;
                (void 0).$messagebox({
                  title: "\u626B\u7801\u652F\u4ED8",
                  message: h(wxCode, { link: link.value }),
                  showConfirmButton: false,
                  beforeClose: async (action2, instance2, done2) => {
                    if (action2 === "confirm") {
                      instance2.confirmButtonLoading = true;
                      instance2.confirmButtonText = "Loading...";
                      instance2.confirmButtonLoading = false;
                      instance2.confirmButtonText = "\u786E\u5B9A";
                    } else {
                      done2();
                    }
                  }
                });
              }
            }
          } else if (data.type === 2) {
            if (isIOS.value) {
              const { data: res } = await useApiFetch("/member/order/pay", {
                method: "post",
                body: {
                  orderNo: data.orderNo,
                  actionType: "1",
                  renewAuto: productType ? data.memberIndependentOrderServerConfig.renewAuto : data.memberServerConfig.renewAuto,
                  payType: data.type,
                  platform
                }
              });
              if (res.code === 200) {
                console.log(res, "iosres");
                const { generateFormPageUrl } = useFormPage();
                const url = generateFormPageUrl(res.data);
                (void 0).location.href = url;
              }
            } else {
              const { data: res } = await useApiFetch("/member/order/pay", {
                method: "post",
                body: {
                  orderNo: data.orderNo,
                  actionType: "1",
                  renewAuto: productType ? data.memberIndependentOrderServerConfig.renewAuto : data.memberServerConfig.renewAuto,
                  payType: data.type,
                  platform
                }
              });
              if (res.code === 200) {
                const { openExternalWindow } = useExternalWindow();
                openExternalWindow(res.data, `\u4E91\u670D\u52A1\u5668\u652F\u4ED8`);
              } else if (res.msg === "\u7528\u6237\u4F59\u989D\u4E0D\u8DB3") {
                (void 0).$message.error("\u7528\u6237\u4F59\u989D\u4E0D\u8DB3,\u9700\u8981\u8DF3\u8F6C\u5230\u5145\u503C\u9875\u9762");
              }
            }
          } else {
            const { data: res } = await useApiFetch("/member/order/pay", {
              method: "post",
              body: {
                orderNo: data.orderNo,
                actionType: "4",
                renewAuto: productType ? data.memberIndependentOrderServerConfig.renewAuto : data.memberServerConfig.renewAuto,
                payType: data.type,
                platform
              }
            });
            if (res.code === 200) {
              console.log(res.data);
              (void 0).$message.success(t("store.payment_success"));
              (void 0).location.reload();
            } else if (res.msg === "\u7528\u6237\u4F59\u989D\u4E0D\u8DB3") {
              (void 0).$message.error("\u7528\u6237\u4F59\u989D\u4E0D\u8DB3,\u9700\u8981\u8DF3\u8F6C\u5230\u5145\u503C\u9875\u9762");
            }
          }
          done();
          instance.confirmButtonLoading = false;
        } else {
          done();
        }
      }
    });
  };
  return {
    clickPay
  };
});
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "order-bottom",
  __ssrInlineRender: true,
  props: ["detail", "isShowOrder"],
  setup(__props) {
    const orderDetail = orderDetailStore();
    const { t } = useI18n();
    let balance = ref(0);
    const props = __props;
    const selectedPayment = ref(2);
    const paymentMethods = computed(() => {
      return [
        {
          value: 2,
          label: `${t("order_detail.alipay_payment")}`,
          icon: "simple-icons:alipay",
          iconColor: "text-blue-600"
        },
        {
          value: 1,
          label: `${t("order_detail.wechat_payment")}`,
          icon: "mdi:wechat",
          iconColor: "text-green-500"
        },
        {
          value: 4,
          label: `${t("order_detail.balance_payment")}`,
          icon: "mdi:wallet-outline",
          iconColor: "text-yellow-500",
          extra: `(${t("order_detail.current_balance")}: ${balance.value} \uFFE5)`
        }
      ];
    });
    const totalAmount = computed(() => {
      var _a, _b, _c;
      if (props.detail) {
        if (((_a = props.detail) == null ? void 0 : _a.productType) === 2) {
          return (_b = props.detail) == null ? void 0 : _b.memberIndependentOrderServerConfig.payPrice;
        } else {
          return (_c = props.detail) == null ? void 0 : _c.memberServerConfig.payPrice;
        }
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_1;
      const _component_el_radio_group = ElRadioGroup;
      const _component_el_radio = ElRadio;
      const _component_el_button = ElButton;
      _push(`<!--[--><div style="${ssrRenderStyle(props.isShowOrder ? null : { display: "none" })}" class="rounded-lg py-3 px-5 mb-8 border border-gray-200"><h2 class="text-gray-800 flex items-center mb-4">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "mdi:wallet-outline",
        class: "w-7 h-7 mr-3 text-blue-500"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("order_detail.payment_method"))}</h2>`);
      _push(ssrRenderComponent(_component_el_radio_group, {
        modelValue: selectedPayment.value,
        "onUpdate:modelValue": ($event) => selectedPayment.value = $event,
        class: "flex items-center gap-4"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<!--[-->`);
            ssrRenderList(unref(paymentMethods), (method, index) => {
              _push2(ssrRenderComponent(_component_el_radio, {
                style: { "height": "100% !important" },
                key: index,
                label: method.value,
                class: "flex items-center"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<div class="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all w-full"${_scopeId2}>`);
                    _push3(ssrRenderComponent(_component_Icon, {
                      name: method.icon,
                      class: ["w-8 h-8 mr-3", method.iconColor]
                    }, null, _parent3, _scopeId2));
                    _push3(`<span class="text-gray-700"${_scopeId2}>${ssrInterpolate(method.label)}</span>`);
                    if (method.extra) {
                      _push3(`<span class="ml-2 text-green-600"${_scopeId2}>${ssrInterpolate(method.extra)}</span>`);
                    } else {
                      _push3(`<!---->`);
                    }
                    _push3(`</div>`);
                  } else {
                    return [
                      createVNode("div", { class: "flex items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all w-full" }, [
                        createVNode(_component_Icon, {
                          name: method.icon,
                          class: ["w-8 h-8 mr-3", method.iconColor]
                        }, null, 8, ["name", "class"]),
                        createVNode("span", { class: "text-gray-700" }, toDisplayString(method.label), 1),
                        method.extra ? (openBlock(), createBlock("span", {
                          key: 0,
                          class: "ml-2 text-green-600"
                        }, toDisplayString(method.extra), 1)) : createCommentVNode("", true)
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
                  style: { "height": "100% !important" },
                  key: index,
                  label: method.value,
                  class: "flex items-center"
                }, {
                  default: withCtx(() => [
                    createVNode("div", { class: "flex items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all w-full" }, [
                      createVNode(_component_Icon, {
                        name: method.icon,
                        class: ["w-8 h-8 mr-3", method.iconColor]
                      }, null, 8, ["name", "class"]),
                      createVNode("span", { class: "text-gray-700" }, toDisplayString(method.label), 1),
                      method.extra ? (openBlock(), createBlock("span", {
                        key: 0,
                        class: "ml-2 text-green-600"
                      }, toDisplayString(method.extra), 1)) : createCommentVNode("", true)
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
      _push(`</div><div style="${ssrRenderStyle(__props.isShowOrder ? null : { display: "none" })}" class="bg-gradient-to-r from-blue-50 to-indigo-50 py-5 px-16 rounded-lg justify-center grid grid-cols-1 md:grid-cols-2 gap-6"><div class="text-gray-800 flex items-center">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "mdi:cash-100",
        class: "w-7 h-7 mr-3 text-green-500"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("order_detail.actual_total_payment"))}\uFF1A <span class="text-green-600 text-2xl font-bold">${ssrInterpolate(unref(totalAmount))} \u5143</span></div><div class="flex justify-end">`);
      _push(ssrRenderComponent(_component_el_button, {
        type: "primary",
        round: "",
        disabled: selectedPayment.value === -8,
        onClick: ($event) => unref(orderDetail).clickPay({ ...props.detail, type: selectedPayment.value }, unref(t)),
        class: "!max-w-[220px] !h-[40px] py-3 px-6 text-lg flex items-center !bg-gradient-to-r !from-[#23B266] !to-[#1E8E53] hover:!from-[#1E9E5A] hover:!to-[#177A43]"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "mdi:check-bold",
              class: "w-6 h-6 mr-2"
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(_ctx.$t("order_detail.confirm_payment"))}`);
          } else {
            return [
              createVNode(_component_Icon, {
                name: "mdi:check-bold",
                class: "w-6 h-6 mr-2"
              }),
              createTextVNode(" " + toDisplayString(_ctx.$t("order_detail.confirm_payment")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><!--]-->`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/orderDetail-template/template1-modules/templete1-modules/order-bottom.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=order-bottom-DywGTXc0.mjs.map
