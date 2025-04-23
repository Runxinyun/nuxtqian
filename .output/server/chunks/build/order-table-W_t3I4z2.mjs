import { E as ElButton } from './index-PNCOgS_o.mjs';
import __nuxt_component_1 from './index-DWIXlG0p.mjs';
import { E as ElInput } from './el-input-BNDntKw0.mjs';
import { E as ElTable, a as ElTableColumn } from './el-table-column-BT-N5X0Q.mjs';
import { E as ElTag } from './index-CC9P-XPQ.mjs';
import { E as ElDivider } from './el-divider-rqPm_q6D.mjs';
import { E as ElPagination } from './el-pagination-kqJD0a1s.mjs';
import { v as vLoading } from './el-loading-Z5t0Cbst.mjs';
import { _ as _export_sfc, aH as useI18n, aC as useApiFetch } from './server.mjs';
import { useSSRContext, defineComponent, reactive, mergeProps, unref, withCtx, createVNode, toDisplayString, createTextVNode, withModifiers } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrGetDirectiveProps } from 'vue/server-renderer';
import { u as useLocaleRouter } from './usePush-DCu1BBaX.mjs';
import { u as useDateFormat, a as useDebounceFn } from './index-BLFCOvlJ.mjs';
import './index-BHfNRVO3.mjs';
import './plugin-vue_export-helper-BqDg8bah.mjs';
import './index-dH96lBgG.mjs';
import './use-form-common-props-CC3LSvq9.mjs';
import './constants-BXBCHRH4.mjs';
import './icon-CuxPGMYe.mjs';
import '@iconify/utils/lib/css/icon';
import './index-5xE9ffd3.mjs';
import './typescript-D6L75muK.mjs';
import './event-BZTOGHfp.mjs';
import './index-DIc9CGeI.mjs';
import './index-Czm_4dsy.mjs';
import './el-popper-CQsfiySM.mjs';
import './aria-DJRDfGoO.mjs';
import './_Uint8Array-Dgs1Eo5m.mjs';
import './_initCloneObject-DE465wtn.mjs';
import './_baseIteratee-BGwjWxGZ.mjs';
import './isEqual-CLX_Tx8i.mjs';
import './debounce-C3sYCFTN.mjs';
import './el-checkbox-eQDujLsw.mjs';
import './index-Ljao8dGX.mjs';
import './el-select-BPQlIxTt.mjs';
import './strings-BM6rn5bN.mjs';
import './castArray-B4NqdzRs.mjs';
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

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "order-table",
  __ssrInlineRender: true,
  setup(__props) {
    const { myPush } = useLocaleRouter();
    const { t } = useI18n();
    const pageData = reactive({
      currentPage: 1,
      pageSize: 12,
      searchKey: "",
      loading: false,
      data: [],
      total: 0
    });
    const getOrderPage = async () => {
      pageData.loading = true;
      const { data: res } = await useApiFetch("/member/order/page", { params: { current: pageData.currentPage, size: pageData.pageSize, searchKey: pageData.searchKey } });
      pageData.loading = false;
      if (res.code === 200) {
        console.log(res, "\u521D\u59CB\u5316\u8BA2\u5355\u5206\u9875\u6570\u636E");
        pageData.total = res.data.total;
        pageData.data = res.data.records.map((item) => {
          return {
            orderNo: item.orderNo || "\u6682\u65E0\u6570\u636E",
            productName: t("cloud_server"),
            amount: item.orderPayPrice || 0,
            createTime: useDateFormat(item.orderCreateTime, "YYYY-MM-DD HH:mm:ss"),
            status: () => {
              if (item.orderStatus === 0) {
                return { str: "order.unpaid", v: 0 };
              } else if (item.orderStatus === -1) {
                return { str: "order.cancelled", v: 1 };
              } else if (item.orderStatus === 1) {
                return { str: "order.paid", v: 2 };
              } else if (item.orderStatus === -2) {
                return { str: "order.refunded", v: 3 };
              } else if (item.orderStatus === -3) {
                return { str: "order.refunding", v: 4 };
              } else {
                return { str: "order.expired", v: 5 };
              }
            },
            paymentMethod: () => {
              if (item.orderPayType === 1) {
                return "order.wechat_payment";
              } else if (item.orderPayType === 2) {
                return "order.alipay_payment";
              } else if (item.orderPayType === 3) {
                return "order.points_payment";
              } else if (item.orderPayType === 4) {
                return "order.balance_payment";
              } else {
                return "order.other_payment";
              }
            }
          };
        });
      }
    };
    getOrderPage();
    const getPaymentIcon = (method) => {
      console.log(method, "methodmethod");
      const iconMap = {
        "order.wechat_payment": { name: "simple-icons:wechat", color: "#07c160" },
        "order.alipay_payment": { name: "simple-icons:alipay", color: "#00a1d6" },
        "order.points_payment": { name: "mdi:star-circle", color: "#f1c40f" },
        "order.balance_paymen": { name: "mdi:wallet", color: "#2ecc71" },
        "order.other_payment": { name: "mdi:cash", color: "#95a5a6" }
      };
      return iconMap[method] || { name: "mdi:cash", color: "#95a5a6" };
    };
    const handleView = (row) => {
      console.log(row, "\u67E5\u770B\u8BA2\u5355");
      myPush(`/console/orderDetail?id=${row.orderNo}`);
    };
    const handleSizeChange = (val) => {
      pageData.pageSize = val;
      getOrderPage();
    };
    const handleCurrentChange = (val) => {
      pageData.currentPage = val;
      getOrderPage();
    };
    const debouncedSearch = useDebounceFn(() => {
      getOrderPage();
    }, 500);
    const handleSearch = () => {
      debouncedSearch();
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_button = ElButton;
      const _component_Icon = __nuxt_component_1;
      const _component_el_input = ElInput;
      const _component_el_table = ElTable;
      const _component_el_table_column = ElTableColumn;
      const _component_el_tag = ElTag;
      const _component_el_divider = ElDivider;
      const _component_el_pagination = ElPagination;
      const _directive_loading = vLoading;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "order-table-container" }, _attrs))} data-v-9b6939e9><div class="table-header my-3" data-v-9b6939e9>`);
      _push(ssrRenderComponent(_component_el_button, {
        type: "primary",
        round: "",
        onClick: ($event) => unref(myPush)("/products/cloud-server-buy")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex items-center" data-v-9b6939e9${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "mdi:plus",
              class: "mr-1 text-xl"
            }, null, _parent2, _scopeId));
            _push2(`<span class="hidden md:block" data-v-9b6939e9${_scopeId}>${ssrInterpolate(_ctx.$t("order.purchase_product"))}</span></div>`);
          } else {
            return [
              createVNode("div", { class: "flex items-center" }, [
                createVNode(_component_Icon, {
                  name: "mdi:plus",
                  class: "mr-1 text-xl"
                }),
                createVNode("span", { class: "hidden md:block" }, toDisplayString(_ctx.$t("order.purchase_product")), 1)
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_el_input, {
        modelValue: pageData.searchKey,
        "onUpdate:modelValue": ($event) => pageData.searchKey = $event,
        onInput: handleSearch,
        "placeh:older": "$t('order.search_order_product')",
        clearable: "",
        class: "search-input"
      }, {
        prefix: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "mdi:magnify",
              class: "search-icon"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_Icon, {
                name: "mdi:magnify",
                class: "search-icon"
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
      _push(ssrRenderComponent(_component_el_table, mergeProps({
        data: pageData.data,
        class: "order-table !max-w-[88vw] md:!max-w-[80vw]",
        stripe: ""
      }, ssrGetDirectiveProps(_ctx, _directive_loading, pageData.loading)), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "orderNo",
              label: _ctx.$t("order.order_number"),
              width: "220"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span class="order-no" data-v-9b6939e9${_scopeId2}>${ssrInterpolate(row.orderNo)}</span>`);
                } else {
                  return [
                    createVNode("span", { class: "order-no" }, toDisplayString(row.orderNo), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "productName",
              label: _ctx.$t("order.product_name"),
              "min-width": "100"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="product-cell" data-v-9b6939e9${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "mdi:package-variant",
                    class: "product-icon"
                  }, null, _parent3, _scopeId2));
                  _push3(`<span data-v-9b6939e9${_scopeId2}>${ssrInterpolate(row.productName)}</span></div>`);
                } else {
                  return [
                    createVNode("div", { class: "product-cell" }, [
                      createVNode(_component_Icon, {
                        name: "mdi:package-variant",
                        class: "product-icon"
                      }),
                      createVNode("span", null, toDisplayString(row.productName), 1)
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "amount",
              label: _ctx.$t("order.amount"),
              width: "120"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span class="amount" data-v-9b6939e9${_scopeId2}>\uFFE5${ssrInterpolate(row.amount.toFixed(2))}</span>`);
                } else {
                  return [
                    createVNode("span", { class: "amount" }, "\uFFE5" + toDisplayString(row.amount.toFixed(2)), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "createTime",
              label: _ctx.$t("order.create_time"),
              width: "180"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span data-v-9b6939e9${_scopeId2}>${ssrInterpolate(row.createTime)}</span>`);
                } else {
                  return [
                    createVNode("span", null, toDisplayString(row.createTime), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "status",
              label: _ctx.$t("order.status"),
              width: "100"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_tag, {
                    type: row.status().v === 2 ? "success" : "warning",
                    effect: "dark",
                    class: "status-tag"
                  }, {
                    default: withCtx((_2, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`${ssrInterpolate(_ctx.$t(row.status().str))}`);
                      } else {
                        return [
                          createTextVNode(toDisplayString(_ctx.$t(row.status().str)), 1)
                        ];
                      }
                    }),
                    _: 2
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_tag, {
                      type: row.status().v === 2 ? "success" : "warning",
                      effect: "dark",
                      class: "status-tag"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(_ctx.$t(row.status().str)), 1)
                      ]),
                      _: 2
                    }, 1032, ["type"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "paymentMethod",
              label: _ctx.$t("order.payment_method"),
              width: "180"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="payment-cell" data-v-9b6939e9${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: getPaymentIcon(row.paymentMethod()).name,
                    style: { color: getPaymentIcon(row.paymentMethod()).color },
                    class: "payment-icon"
                  }, null, _parent3, _scopeId2));
                  _push3(`<span data-v-9b6939e9${_scopeId2}>${ssrInterpolate(_ctx.$t(row.paymentMethod()))}</span></div>`);
                } else {
                  return [
                    createVNode("div", { class: "payment-cell" }, [
                      createVNode(_component_Icon, {
                        name: getPaymentIcon(row.paymentMethod()).name,
                        style: { color: getPaymentIcon(row.paymentMethod()).color },
                        class: "payment-icon"
                      }, null, 8, ["name", "style"]),
                      createVNode("span", null, toDisplayString(_ctx.$t(row.paymentMethod())), 1)
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              label: _ctx.$t("order.operation"),
              "min-width": "100",
              fixed: "right"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_button, {
                    type: "primary",
                    size: "small",
                    round: "",
                    onClick: ($event) => handleView(row)
                  }, {
                    default: withCtx((_2, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(ssrRenderComponent(_component_Icon, {
                          name: "mdi:eye",
                          class: "mr-1"
                        }, null, _parent4, _scopeId3));
                        _push4(` ${ssrInterpolate(_ctx.$t("order.view"))}`);
                      } else {
                        return [
                          createVNode(_component_Icon, {
                            name: "mdi:eye",
                            class: "mr-1"
                          }),
                          createTextVNode(" " + toDisplayString(_ctx.$t("order.view")), 1)
                        ];
                      }
                    }),
                    _: 2
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_button, {
                      type: "primary",
                      size: "small",
                      round: "",
                      onClick: withModifiers(($event) => handleView(row), ["stop"])
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_Icon, {
                          name: "mdi:eye",
                          class: "mr-1"
                        }),
                        createTextVNode(" " + toDisplayString(_ctx.$t("order.view")), 1)
                      ]),
                      _: 2
                    }, 1032, ["onClick"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_el_table_column, {
                prop: "orderNo",
                label: _ctx.$t("order.order_number"),
                width: "220"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("span", { class: "order-no" }, toDisplayString(row.orderNo), 1)
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "productName",
                label: _ctx.$t("order.product_name"),
                "min-width": "100"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("div", { class: "product-cell" }, [
                    createVNode(_component_Icon, {
                      name: "mdi:package-variant",
                      class: "product-icon"
                    }),
                    createVNode("span", null, toDisplayString(row.productName), 1)
                  ])
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "amount",
                label: _ctx.$t("order.amount"),
                width: "120"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("span", { class: "amount" }, "\uFFE5" + toDisplayString(row.amount.toFixed(2)), 1)
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "createTime",
                label: _ctx.$t("order.create_time"),
                width: "180"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("span", null, toDisplayString(row.createTime), 1)
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "status",
                label: _ctx.$t("order.status"),
                width: "100"
              }, {
                default: withCtx(({ row }) => [
                  createVNode(_component_el_tag, {
                    type: row.status().v === 2 ? "success" : "warning",
                    effect: "dark",
                    class: "status-tag"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(_ctx.$t(row.status().str)), 1)
                    ]),
                    _: 2
                  }, 1032, ["type"])
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "paymentMethod",
                label: _ctx.$t("order.payment_method"),
                width: "180"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("div", { class: "payment-cell" }, [
                    createVNode(_component_Icon, {
                      name: getPaymentIcon(row.paymentMethod()).name,
                      style: { color: getPaymentIcon(row.paymentMethod()).color },
                      class: "payment-icon"
                    }, null, 8, ["name", "style"]),
                    createVNode("span", null, toDisplayString(_ctx.$t(row.paymentMethod())), 1)
                  ])
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                label: _ctx.$t("order.operation"),
                "min-width": "100",
                fixed: "right"
              }, {
                default: withCtx(({ row }) => [
                  createVNode(_component_el_button, {
                    type: "primary",
                    size: "small",
                    round: "",
                    onClick: withModifiers(($event) => handleView(row), ["stop"])
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_Icon, {
                        name: "mdi:eye",
                        class: "mr-1"
                      }),
                      createTextVNode(" " + toDisplayString(_ctx.$t("order.view")), 1)
                    ]),
                    _: 2
                  }, 1032, ["onClick"])
                ]),
                _: 1
              }, 8, ["label"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_el_divider, null, null, _parent));
      _push(ssrRenderComponent(_component_el_pagination, {
        "current-page": pageData.currentPage,
        "onUpdate:currentPage": ($event) => pageData.currentPage = $event,
        "page-size": pageData.pageSize,
        "onUpdate:pageSize": ($event) => pageData.pageSize = $event,
        "pager-count": 3,
        "page-sizes": [10, 20, 30, 50],
        layout: "total, sizes, prev, pager, next",
        total: pageData.total,
        onSizeChange: handleSizeChange,
        onCurrentChange: handleCurrentChange
      }, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/order-template/template1-modules/order-table.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const OrderTable = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-9b6939e9"]]);

export { OrderTable as default };
//# sourceMappingURL=order-table-W_t3I4z2.mjs.map
