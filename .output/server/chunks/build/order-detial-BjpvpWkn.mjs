import { K as _export_sfc, P as useApiFetch, c as useRouter, bl as useRoute, b as useI18n, _ as __nuxt_component_1, N as ElButton } from './server.mjs';
import { E as ElTable, a as ElTableColumn } from './el-table-column-BDhzkfhJ.mjs';
import { u as useEnvironment, w as wxCode, a as useFormPage, b as useExternalWindow, E as ElRadioGroup, c as ElRadio } from './useWindow-C9-0WWYs.mjs';
import { ref, h, computed, mergeProps, withCtx, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, createCommentVNode, Fragment, renderList, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrRenderComponent, ssrInterpolate, ssrRenderClass, ssrRenderStyle } from 'vue/server-renderer';
import { defineStore } from 'pinia';
import { a as useDateFormat } from './index-BX8I2q4p.mjs';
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
import './index-DkhcRogv.mjs';
import './_Uint8Array-C7FRi0l3.mjs';
import './_initCloneObject-VMQKJv05.mjs';
import './_baseIteratee-CYvBussD.mjs';
import './isEqual-Chh7Ecs0.mjs';
import './debounce-B3ndU3Ve.mjs';
import './el-checkbox-COXGXPYE.mjs';
import './event-BZTOGHfp.mjs';
import './index-BznHALL9.mjs';
import 'vue3-next-qrcode';

const orderDetailStore = defineStore("orderDetail", () => {
  const clickPay = async (data, t) => {
    console.log(data);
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
                  renewAuto: data.orderServer.renewAuto,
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
                  renewAuto: data.orderServer.renewAuto,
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
                  renewAuto: data.orderServer.renewAuto,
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
                  renewAuto: data.orderServer.renewAuto,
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
                renewAuto: data.orderServer.renewAuto,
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
const _sfc_main = {
  __name: "order-detial",
  __ssrInlineRender: true,
  setup(__props) {
    const orderDetail = orderDetailStore();
    useRouter();
    const route = useRoute();
    const { t } = useI18n();
    const detail = ref(null);
    const getServerDetail = async () => {
      console.log(route.query, "route.queryroute.queryroute.queryroute.queryroute.queryroute.queryroute.query", {
        orderNo: route.query.id ? route.query.id : route.query.orderNo
      });
      const { data: res } = await useApiFetch("/member/order/detail", {
        params: { orderNo: route.query.id ? route.query.id : route.query.orderNo }
      });
      if (res.code === 200) {
        console.log(res.data, "KKKKK");
        detail.value = res.data;
      }
    };
    getServerDetail();
    const config = computed(() => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k;
      return [
        {
          productName: t("cloud_server"),
          type: t("order_detail.new_purchase"),
          spec: `${t("order_detail.network_line")} : ${(_a = detail.value) == null ? void 0 : _a.orderServer.lineName} <br />
CPU : ${(_b = detail.value) == null ? void 0 : _b.orderServer.cpu}\u6838 <br />
${t("order_detail.memory")} : ${(_c = detail.value) == null ? void 0 : _c.orderServer.ram}G<br />
${t("order_detail.bandwidth")} : ${(_d = detail.value) == null ? void 0 : _d.orderServer.bandwidth}M<br />
${t("order_detail.defense")} : ${(_e = detail.value) == null ? void 0 : _e.orderServer.defense}G<br />
${t("order_detail.image")} : ${(_f = detail.value) == null ? void 0 : _f.orderServer.systemVersionName}<br />
${t("order_detail.system_disk")} : 40G<br />
${t("order_detail.data_disk")} : ${(_g = detail.value) == null ? void 0 : _g.orderServer.harddisks}G<br />
${t("order_detail.auto_renewal")} : ${((_h = detail.value) == null ? void 0 : _h.orderServer.renewAuto) === 1 ? "\u662F" : "\u5426"}`,
          duration: (_i = detail.value) == null ? void 0 : _i.orderServer.months,
          quantity: (_j = detail.value) == null ? void 0 : _j.orderServer.number,
          price: (_k = detail.value) == null ? void 0 : _k.orderPayPrice
        }
      ];
    });
    const payStatusStyle = computed(() => {
      var _a, _b, _c, _d, _e;
      if (((_a = detail.value) == null ? void 0 : _a.orderStatus) === 0) {
        return "text-yellow-500";
      } else if (((_b = detail.value) == null ? void 0 : _b.orderStatus) === -1) {
        return "text-gray-500";
      } else if (((_c = detail.value) == null ? void 0 : _c.orderStatus) === 1) {
        return "text-green-500";
      } else if (((_d = detail.value) == null ? void 0 : _d.orderStatus) === -2) {
        return "text-blue-500";
      } else if (((_e = detail.value) == null ? void 0 : _e.orderStatus) === -3) {
        return "text-orange-500";
      } else {
        return "text-red-500";
      }
    });
    const payStatusValue = computed(() => {
      var _a, _b, _c, _d, _e;
      if (((_a = detail.value) == null ? void 0 : _a.orderStatus) === 0) {
        return t("order_detail.unpaid");
      } else if (((_b = detail.value) == null ? void 0 : _b.orderStatus) === -1) {
        return t("order_detail.cancelled");
      } else if (((_c = detail.value) == null ? void 0 : _c.orderStatus) === 1) {
        return t("order_detail.paid");
      } else if (((_d = detail.value) == null ? void 0 : _d.orderStatus) === -2) {
        return t("order_detail.refunded");
      } else if (((_e = detail.value) == null ? void 0 : _e.orderStatus) === -3) {
        return t("order_detail.refunding");
      } else {
        return t("order_detail.status_abnormal");
      }
    });
    const isShowOrder = computed(() => {
      console.log(payStatusValue.value);
      if (payStatusValue.value === "\u5DF2\u652F\u4ED8" || payStatusValue.value === "Paid" || payStatusValue.value === "\u5DF2\u53D6\u6D88" || payStatusValue.value === "Cancelled") {
        return false;
      } else {
        return true;
      }
    });
    const orderInfo = computed(() => {
      var _a, _b, _c, _d, _e, _f;
      return [
        {
          label: t("order_detail.order_number"),
          value: (_a = detail.value) == null ? void 0 : _a.orderNo,
          icon: "mdi:numeric",
          iconColor: "text-blue-500"
        },
        {
          label: t("order_detail.create_time"),
          value: useDateFormat((_b = detail.value) == null ? void 0 : _b.orderCreateTime, "YYYY-MM-DD HH:mm:ss"),
          icon: "mdi:calendar-clock",
          iconColor: "text-blue-500"
        },
        {
          label: t("order_detail.payment_status"),
          value: payStatusValue.value,
          icon: "mdi:cash-check",
          iconColor: "text-blue-500",
          valueClass: payStatusStyle.value
        },
        {
          label: t("order_detail.order_type"),
          value: t("order_detail.new_purchase"),
          icon: "mdi:tag-outline",
          iconColor: "text-blue-500"
        },
        {
          label: t("order_detail.payment_time"),
          value: ((_c = detail.value) == null ? void 0 : _c.orderPayTime) ? useDateFormat((_d = detail.value) == null ? void 0 : _d.orderPayTime, "YYYY-MM-DD HH:mm:ss") : "------",
          icon: "mdi:clock-check-outline",
          iconColor: "text-blue-500"
        },
        {
          label: t("order_detail.expiration_time"),
          value: ((_e = detail.value) == null ? void 0 : _e.orderExpiresTime) ? useDateFormat((_f = detail.value) == null ? void 0 : _f.orderExpiresTime, "YYYY-MM-DD HH:mm:ss") : "------",
          icon: "mdi:calendar-remove",
          iconColor: "text-blue-500"
        }
      ];
    });
    let balance = ref(0);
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
    const selectedPayment = ref(-8);
    const totalAmount = computed(() => {
      var _a;
      return (_a = detail.value) == null ? void 0 : _a.orderPayPrice;
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_1;
      const _component_el_table = ElTable;
      const _component_el_table_column = ElTableColumn;
      const _component_el_radio_group = ElRadioGroup;
      const _component_el_radio = ElRadio;
      const _component_el_button = ElButton;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "bg-white pt-5" }, _attrs))} data-v-d637c247><div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 !text-[16px]" data-v-d637c247><!--[-->`);
      ssrRenderList(orderInfo.value, (item, index) => {
        _push(`<div class="flex items-center text-gray-700" data-v-d637c247>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: item.icon,
          class: ["w-5 h-5 mr-3", item.iconColor]
        }, null, _parent));
        _push(`<span class="!text-[15px]" data-v-d637c247>${ssrInterpolate(item.label)}\uFF1A</span><span class="${ssrRenderClass([item.valueClass || "text-gray-800", "ml-1"])}" data-v-d637c247>${ssrInterpolate(item.value)}</span></div>`);
      });
      _push(`<!--]--></div><div class="bg-white rounded-lg &lt;Icon icon p-5 mb-8 border border-gray-200" data-v-d637c247><h2 class="text-gray-800 flex items-center mb-4" data-v-d637c247>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "mdi:server-network",
        class: "w-7 h-7 mr-3 text-blue-500"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("order_detail.cloud_server_config"))}</h2>`);
      _push(ssrRenderComponent(_component_el_table, {
        data: config.value,
        class: "custom-table !max-w-[78vw] md:!max-w-[80vw]",
        stripe: "",
        border: ""
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "productName",
              label: _ctx.$t("order_detail.product_name"),
              "min-width": "150"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span class="flex items-center" data-v-d637c247${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "mdi:cloud-outline",
                    class: "w-5 h-5 mr-2 text-indigo-500"
                  }, null, _parent3, _scopeId2));
                  _push3(` ${ssrInterpolate(row.productName)}</span>`);
                } else {
                  return [
                    createVNode("span", { class: "flex items-center" }, [
                      createVNode(_component_Icon, {
                        name: "mdi:cloud-outline",
                        class: "w-5 h-5 mr-2 text-indigo-500"
                      }),
                      createTextVNode(" " + toDisplayString(row.productName), 1)
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "type",
              label: _ctx.$t("order_detail.type"),
              "min-width": "100"
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "spec",
              label: _ctx.$t("order_detail.configuration"),
              "min-width": "200"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                var _a;
                if (_push3) {
                  _push3(`<div data-v-d637c247${_scopeId2}>${(_a = row.spec) != null ? _a : ""}</div>`);
                } else {
                  return [
                    createVNode("div", {
                      innerHTML: row.spec
                    }, null, 8, ["innerHTML"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "duration",
              label: _ctx.$t("order_detail.duration"),
              "min-width": "100"
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "quantity",
              label: _ctx.$t("order_detail.quantity"),
              "min-width": "80"
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "price",
              label: _ctx.$t("order_detail.cost"),
              "min-width": "100"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span class="text-green-600" data-v-d637c247${_scopeId2}>${ssrInterpolate(row.price)} \u5143</span>`);
                } else {
                  return [
                    createVNode("span", { class: "text-green-600" }, toDisplayString(row.price) + " \u5143", 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_el_table_column, {
                prop: "productName",
                label: _ctx.$t("order_detail.product_name"),
                "min-width": "150"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("span", { class: "flex items-center" }, [
                    createVNode(_component_Icon, {
                      name: "mdi:cloud-outline",
                      class: "w-5 h-5 mr-2 text-indigo-500"
                    }),
                    createTextVNode(" " + toDisplayString(row.productName), 1)
                  ])
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "type",
                label: _ctx.$t("order_detail.type"),
                "min-width": "100"
              }, null, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "spec",
                label: _ctx.$t("order_detail.configuration"),
                "min-width": "200"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("div", {
                    innerHTML: row.spec
                  }, null, 8, ["innerHTML"])
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "duration",
                label: _ctx.$t("order_detail.duration"),
                "min-width": "100"
              }, null, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "quantity",
                label: _ctx.$t("order_detail.quantity"),
                "min-width": "80"
              }, null, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "price",
                label: _ctx.$t("order_detail.cost"),
                "min-width": "100"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("span", { class: "text-green-600" }, toDisplayString(row.price) + " \u5143", 1)
                ]),
                _: 1
              }, 8, ["label"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div style="${ssrRenderStyle(isShowOrder.value ? null : { display: "none" })}" class="rounded-lg py-3 px-5 mb-8 border border-gray-200" data-v-d637c247><h2 class="text-gray-800 flex items-center mb-4" data-v-d637c247>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "mdi:wallet-outline",
        class: "w-7 h-7 mr-3 text-blue-500"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("order_detail.payment_method"))}</h2>`);
      _push(ssrRenderComponent(_component_el_radio_group, {
        modelValue: selectedPayment.value,
        "onUpdate:modelValue": ($event) => selectedPayment.value = $event,
        class: "!grid !grid-cols-1 gap-4"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<!--[-->`);
            ssrRenderList(paymentMethods.value, (method, index) => {
              _push2(ssrRenderComponent(_component_el_radio, {
                style: { "height": "100% !important" },
                key: index,
                label: method.value,
                class: "flex items-center"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<div class="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all w-full" data-v-d637c247${_scopeId2}>`);
                    _push3(ssrRenderComponent(_component_Icon, {
                      name: method.icon,
                      class: ["w-8 h-8 mr-3", method.iconColor]
                    }, null, _parent3, _scopeId2));
                    _push3(`<span class="text-gray-700" data-v-d637c247${_scopeId2}>${ssrInterpolate(method.label)}</span>`);
                    if (method.extra) {
                      _push3(`<span class="ml-2 text-green-600" data-v-d637c247${_scopeId2}>${ssrInterpolate(method.extra)}</span>`);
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
              (openBlock(true), createBlock(Fragment, null, renderList(paymentMethods.value, (method, index) => {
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
      _push(`</div><div style="${ssrRenderStyle(isShowOrder.value ? null : { display: "none" })}" class="bg-gradient-to-r from-blue-50 to-indigo-50 py-5 px-16 rounded-lg justify-center grid grid-cols-1 md:grid-cols-2 gap-6" data-v-d637c247><div class="text-gray-800 flex items-center" data-v-d637c247>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "mdi:cash-100",
        class: "w-7 h-7 mr-3 text-green-500"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("order_detail.actual_total_payment"))}\uFF1A <span class="text-green-600 text-2xl font-bold" data-v-d637c247>${ssrInterpolate(totalAmount.value)} \u5143</span></div><div class="flex justify-end" data-v-d637c247>`);
      _push(ssrRenderComponent(_component_el_button, {
        type: "primary",
        round: "",
        disabled: selectedPayment.value === -8,
        onClick: ($event) => unref(orderDetail).clickPay({ ...detail.value, type: selectedPayment.value }, unref(t)),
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
      _push(`</div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/orderDetail-template/template1-modules/order-detial.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const UserOrderDetial = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-d637c247"]]);

export { UserOrderDetial as default };
//# sourceMappingURL=order-detial-BjpvpWkn.mjs.map
