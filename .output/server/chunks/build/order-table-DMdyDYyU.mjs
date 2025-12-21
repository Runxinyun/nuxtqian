import { y as _export_sfc, u as useI18n, Q as useApiFetch, D as ElButton, _ as __nuxt_component_1 } from './server.mjs';
import { E as ElInput } from './el-input-BDawRh-5.mjs';
import { E as ElTable, a as ElTableColumn } from './el-table-column-BP4p7NMc.mjs';
import { E as ElPagination } from './el-pagination-O7G2oQ_K.mjs';
import { v as vLoading } from './el-loading-DZ4KT6jH.mjs';
import { useSSRContext, defineComponent, reactive, mergeProps, unref, withCtx, createVNode, toDisplayString, openBlock, createBlock, createTextVNode, withModifiers } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrGetDirectiveProps } from 'vue/server-renderer';
import { u as useLocaleRouter } from './usePush-CgyVZNpp.mjs';
import { e as useDebounceFn, f as useDateFormat } from './index-BX8I2q4p.mjs';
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
import './typescript-D6L75muK.mjs';
import './event-BZTOGHfp.mjs';
import './index-DC2extKb.mjs';
import './index-BiEK2N6p.mjs';
import './index-CR_4ooXs.mjs';
import './_Uint8Array-9OQ_FCfF.mjs';
import './_initCloneObject-M93z6wyh.mjs';
import './_baseIteratee-C7vAfVX4.mjs';
import './isEqual-Doakmqur.mjs';
import './debounce-BfhlLB9G.mjs';
import './el-checkbox-IE9_LrHL.mjs';
import './index-KDfpkI7s.mjs';
import './el-select-CXfjs7l_.mjs';
import './index-OKUqUaE7.mjs';
import './strings-By01yGM7.mjs';
import './castArray-Dfo_ADyP.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "order-table",
  __ssrInlineRender: true,
  setup(__props) {
    const { myPush } = useLocaleRouter();
    useI18n();
    const pageData = reactive({
      currentPage: 1,
      pageSize: 12,
      searchKey: "",
      loading: false,
      data: [],
      total: 0
    });
    const map = {
      1: "\u65B0\u8D2D\u8BA2\u5355",
      2: "\u5347\u7EA7\u8BA2\u5355",
      3: "\u7EED\u8D39\u8BA2\u5355"
    };
    const map2 = {
      1: "\u5347\u7EA7\u6838\u5FC3\u914D\u7F6E",
      2: "\u5347\u7EA7\u5E26\u5BBD",
      3: "\u5347\u7EA7\u9632\u5FA1",
      4: "\u5347\u7EA7\u78C1\u76D8"
    };
    const getOrderPage = async () => {
      pageData.loading = true;
      const { data: res } = await useApiFetch("/order/page", {
        params: { current: pageData.currentPage, size: pageData.pageSize, searchKey: pageData.searchKey }
      });
      pageData.loading = false;
      if (res.code === 200) {
        console.log(res, "\u521D\u59CB\u5316\u8BA2\u5355\u5206\u9875\u6570\u636E");
        pageData.total = res.data.total;
        pageData.data = res.data.records.map((item) => {
          return {
            orderNo: item.orderNo || "\u6682\u65E0\u6570\u636E",
            productName: item.productType === 1 ? "\u4E91\u670D\u52A1\u5668" : "\u88F8\u91D1\u5C5E\u670D\u52A1\u5668",
            orderType: map[item.orderType],
            upgradeItem: item.upgradeItem ? map2[item.upgradeItem] : "\u6682\u65E0\u6570\u636E",
            totalPrice: item.totalPrice || 0,
            payPrice: item.payPrice || 0,
            createTime: useDateFormat(item.orderCreateTime, "YYYY-MM-DD HH:mm:ss").value,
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
      const _component_el_pagination = ElPagination;
      const _directive_loading = vLoading;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "w-full h-full animate-emerge-up mt-2" }, _attrs))} data-v-ee021aa1><div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full" data-v-ee021aa1><div class="flex-none px-6 py-5 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4" data-v-ee021aa1>`);
      _push(ssrRenderComponent(_component_el_button, {
        type: "primary",
        size: "large",
        class: "!rounded-xl !px-6 !h-10 !font-bold shadow-lg shadow-primary-500/20 hover:!scale-105 transition-transform",
        onClick: ($event) => unref(myPush)("/products/cloud-server-buy")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex items-center gap-2" data-v-ee021aa1${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "mdi:plus-circle-outline",
              class: "text-lg"
            }, null, _parent2, _scopeId));
            _push2(`<span data-v-ee021aa1${_scopeId}>${ssrInterpolate(_ctx.$t("order.purchase_product"))}</span></div>`);
          } else {
            return [
              createVNode("div", { class: "flex items-center gap-2" }, [
                createVNode(_component_Icon, {
                  name: "mdi:plus-circle-outline",
                  class: "text-lg"
                }),
                createVNode("span", null, toDisplayString(_ctx.$t("order.purchase_product")), 1)
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="w-full md:w-80" data-v-ee021aa1>`);
      _push(ssrRenderComponent(_component_el_input, {
        modelValue: pageData.searchKey,
        "onUpdate:modelValue": ($event) => pageData.searchKey = $event,
        onInput: handleSearch,
        placeholder: _ctx.$t("order.search_order_product"),
        clearable: "",
        class: "custom-input"
      }, {
        prefix: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "mdi:magnify",
              class: "text-gray-400 text-lg"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_Icon, {
                name: "mdi:magnify",
                class: "text-gray-400 text-lg"
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div class="flex-1 min-h-0 p-0 relative" data-v-ee021aa1>`);
      _push(ssrRenderComponent(_component_el_table, mergeProps({
        data: pageData.data,
        class: "custom-table w-full",
        height: "100%",
        "header-cell-style": {
          background: "#f9fafb",
          color: "#6b7280",
          fontWeight: "600",
          fontSize: "12px",
          textTransform: "uppercase",
          letterSpacing: "0.05em"
        }
      }, ssrGetDirectiveProps(_ctx, _directive_loading, pageData.loading)), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "orderNo",
              label: _ctx.$t("order.order_number"),
              "min-width": "220"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span class="font-mono text-gray-700 font-medium select-all hover:text-primary-600 transition-colors" data-v-ee021aa1${_scopeId2}>${ssrInterpolate(row.orderNo)}</span>`);
                } else {
                  return [
                    createVNode("span", { class: "font-mono text-gray-700 font-medium select-all hover:text-primary-600 transition-colors" }, toDisplayString(row.orderNo), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "productName",
              label: "\u4EA7\u54C1\u7C7B\u578B",
              "min-width": "160"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="flex items-center gap-3" data-v-ee021aa1${_scopeId2}><div class="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100 shrink-0" data-v-ee021aa1${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "mdi:server-network",
                    class: "text-lg"
                  }, null, _parent3, _scopeId2));
                  _push3(`</div><span class="font-bold text-gray-800 text-sm" data-v-ee021aa1${_scopeId2}>${ssrInterpolate(row.productName)}</span></div>`);
                } else {
                  return [
                    createVNode("div", { class: "flex items-center gap-3" }, [
                      createVNode("div", { class: "w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100 shrink-0" }, [
                        createVNode(_component_Icon, {
                          name: "mdi:server-network",
                          class: "text-lg"
                        })
                      ]),
                      createVNode("span", { class: "font-bold text-gray-800 text-sm" }, toDisplayString(row.productName), 1)
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "orderType",
              label: "\u7C7B\u578B",
              "min-width": "120"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span class="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-gray-100 text-gray-600 border border-gray-200" data-v-ee021aa1${_scopeId2}>${ssrInterpolate(row.orderType)}</span>`);
                } else {
                  return [
                    createVNode("span", { class: "inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-gray-100 text-gray-600 border border-gray-200" }, toDisplayString(row.orderType), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "upgradeItem",
              label: "\u5347\u7EA7\u9879\u76EE",
              "min-width": "140"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span class="text-sm text-gray-600 truncate" data-v-ee021aa1${_scopeId2}>${ssrInterpolate(row.upgradeItem)}</span>`);
                } else {
                  return [
                    createVNode("span", { class: "text-sm text-gray-600 truncate" }, toDisplayString(row.upgradeItem), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "totalPrice",
              label: "\u603B\u4EF7",
              "min-width": "120"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  if (row.totalPrice > row.payPrice) {
                    _push3(`<span class="text-gray-400 font-mono text-xs line-through block" data-v-ee021aa1${_scopeId2}> \xA5${ssrInterpolate(row.totalPrice.toFixed(2))}</span>`);
                  } else {
                    _push3(`<span class="text-gray-600 font-mono" data-v-ee021aa1${_scopeId2}> \xA5${ssrInterpolate(row.totalPrice.toFixed(2))}</span>`);
                  }
                } else {
                  return [
                    row.totalPrice > row.payPrice ? (openBlock(), createBlock("span", {
                      key: 0,
                      class: "text-gray-400 font-mono text-xs line-through block"
                    }, " \xA5" + toDisplayString(row.totalPrice.toFixed(2)), 1)) : (openBlock(), createBlock("span", {
                      key: 1,
                      class: "text-gray-600 font-mono"
                    }, " \xA5" + toDisplayString(row.totalPrice.toFixed(2)), 1))
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "payPrice",
              label: "\u5B9E\u4ED8\u91D1\u989D",
              "min-width": "120"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span class="text-gray-900 font-bold font-mono" data-v-ee021aa1${_scopeId2}> \xA5${ssrInterpolate(row.payPrice.toFixed(2))}</span>`);
                } else {
                  return [
                    createVNode("span", { class: "text-gray-900 font-bold font-mono" }, " \xA5" + toDisplayString(row.payPrice.toFixed(2)), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "createTime",
              label: _ctx.$t("order.create_time"),
              "min-width": "170"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="flex flex-col" data-v-ee021aa1${_scopeId2}><span class="text-xs text-gray-700 font-mono" data-v-ee021aa1${_scopeId2}>${ssrInterpolate(row.createTime.split(" ")[0])}</span><span class="text-[10px] text-gray-400 font-mono" data-v-ee021aa1${_scopeId2}>${ssrInterpolate(row.createTime.split(" ")[1])}</span></div>`);
                } else {
                  return [
                    createVNode("div", { class: "flex flex-col" }, [
                      createVNode("span", { class: "text-xs text-gray-700 font-mono" }, toDisplayString(row.createTime.split(" ")[0]), 1),
                      createVNode("span", { class: "text-[10px] text-gray-400 font-mono" }, toDisplayString(row.createTime.split(" ")[1]), 1)
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "status",
              label: _ctx.$t("order.status"),
              fixed: "right",
              width: "100"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_button, {
                    type: row.status().v === 2 ? "success" : row.status().v === 0 ? "warning" : "info",
                    bg: "",
                    text: "",
                    size: "small",
                    class: "!px-2 !h-6 !text-xs !font-bold",
                    onClick: ($event) => handleView(row)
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
                    createVNode(_component_el_button, {
                      type: row.status().v === 2 ? "success" : row.status().v === 0 ? "warning" : "info",
                      bg: "",
                      text: "",
                      size: "small",
                      class: "!px-2 !h-6 !text-xs !font-bold",
                      onClick: ($event) => handleView(row)
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(_ctx.$t(row.status().str)), 1)
                      ]),
                      _: 2
                    }, 1032, ["type", "onClick"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              label: _ctx.$t("order.operation"),
              width: "100",
              fixed: "right"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_button, {
                    type: "primary",
                    link: "",
                    size: "small",
                    onClick: ($event) => handleView(row)
                  }, {
                    default: withCtx((_2, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<div class="flex items-center gap-1 hover:underline" data-v-ee021aa1${_scopeId3}>`);
                        _push4(ssrRenderComponent(_component_Icon, { name: "mdi:eye-outline" }, null, _parent4, _scopeId3));
                        _push4(` ${ssrInterpolate(_ctx.$t("order.view"))}</div>`);
                      } else {
                        return [
                          createVNode("div", { class: "flex items-center gap-1 hover:underline" }, [
                            createVNode(_component_Icon, { name: "mdi:eye-outline" }),
                            createTextVNode(" " + toDisplayString(_ctx.$t("order.view")), 1)
                          ])
                        ];
                      }
                    }),
                    _: 2
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_button, {
                      type: "primary",
                      link: "",
                      size: "small",
                      onClick: withModifiers(($event) => handleView(row), ["stop"])
                    }, {
                      default: withCtx(() => [
                        createVNode("div", { class: "flex items-center gap-1 hover:underline" }, [
                          createVNode(_component_Icon, { name: "mdi:eye-outline" }),
                          createTextVNode(" " + toDisplayString(_ctx.$t("order.view")), 1)
                        ])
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
                "min-width": "220"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("span", { class: "font-mono text-gray-700 font-medium select-all hover:text-primary-600 transition-colors" }, toDisplayString(row.orderNo), 1)
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "productName",
                label: "\u4EA7\u54C1\u7C7B\u578B",
                "min-width": "160"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("div", { class: "flex items-center gap-3" }, [
                    createVNode("div", { class: "w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100 shrink-0" }, [
                      createVNode(_component_Icon, {
                        name: "mdi:server-network",
                        class: "text-lg"
                      })
                    ]),
                    createVNode("span", { class: "font-bold text-gray-800 text-sm" }, toDisplayString(row.productName), 1)
                  ])
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "orderType",
                label: "\u7C7B\u578B",
                "min-width": "120"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("span", { class: "inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-gray-100 text-gray-600 border border-gray-200" }, toDisplayString(row.orderType), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "upgradeItem",
                label: "\u5347\u7EA7\u9879\u76EE",
                "min-width": "140"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("span", { class: "text-sm text-gray-600 truncate" }, toDisplayString(row.upgradeItem), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "totalPrice",
                label: "\u603B\u4EF7",
                "min-width": "120"
              }, {
                default: withCtx(({ row }) => [
                  row.totalPrice > row.payPrice ? (openBlock(), createBlock("span", {
                    key: 0,
                    class: "text-gray-400 font-mono text-xs line-through block"
                  }, " \xA5" + toDisplayString(row.totalPrice.toFixed(2)), 1)) : (openBlock(), createBlock("span", {
                    key: 1,
                    class: "text-gray-600 font-mono"
                  }, " \xA5" + toDisplayString(row.totalPrice.toFixed(2)), 1))
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "payPrice",
                label: "\u5B9E\u4ED8\u91D1\u989D",
                "min-width": "120"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("span", { class: "text-gray-900 font-bold font-mono" }, " \xA5" + toDisplayString(row.payPrice.toFixed(2)), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "createTime",
                label: _ctx.$t("order.create_time"),
                "min-width": "170"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("div", { class: "flex flex-col" }, [
                    createVNode("span", { class: "text-xs text-gray-700 font-mono" }, toDisplayString(row.createTime.split(" ")[0]), 1),
                    createVNode("span", { class: "text-[10px] text-gray-400 font-mono" }, toDisplayString(row.createTime.split(" ")[1]), 1)
                  ])
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "status",
                label: _ctx.$t("order.status"),
                fixed: "right",
                width: "100"
              }, {
                default: withCtx(({ row }) => [
                  createVNode(_component_el_button, {
                    type: row.status().v === 2 ? "success" : row.status().v === 0 ? "warning" : "info",
                    bg: "",
                    text: "",
                    size: "small",
                    class: "!px-2 !h-6 !text-xs !font-bold",
                    onClick: ($event) => handleView(row)
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(_ctx.$t(row.status().str)), 1)
                    ]),
                    _: 2
                  }, 1032, ["type", "onClick"])
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                label: _ctx.$t("order.operation"),
                width: "100",
                fixed: "right"
              }, {
                default: withCtx(({ row }) => [
                  createVNode(_component_el_button, {
                    type: "primary",
                    link: "",
                    size: "small",
                    onClick: withModifiers(($event) => handleView(row), ["stop"])
                  }, {
                    default: withCtx(() => [
                      createVNode("div", { class: "flex items-center gap-1 hover:underline" }, [
                        createVNode(_component_Icon, { name: "mdi:eye-outline" }),
                        createTextVNode(" " + toDisplayString(_ctx.$t("order.view")), 1)
                      ])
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
      _push(`</div><div class="flex-none px-6 py-4 border-t border-gray-100 flex justify-end bg-gray-50/50" data-v-ee021aa1>`);
      _push(ssrRenderComponent(_component_el_pagination, {
        "current-page": pageData.currentPage,
        "onUpdate:currentPage": ($event) => pageData.currentPage = $event,
        "page-size": pageData.pageSize,
        "onUpdate:pageSize": ($event) => pageData.pageSize = $event,
        "pager-count": 5,
        "page-sizes": [10, 20, 30, 50],
        layout: "total, sizes, prev, pager, next, jumper",
        total: pageData.total,
        background: "",
        class: "custom-pagination",
        onSizeChange: handleSizeChange,
        onCurrentChange: handleCurrentChange
      }, null, _parent));
      _push(`</div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/order-template/template1-modules/order-table.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const OrderTable = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-ee021aa1"]]);

export { OrderTable as default };
//# sourceMappingURL=order-table-DMdyDYyU.mjs.map
