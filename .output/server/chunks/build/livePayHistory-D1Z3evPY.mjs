import { E as ElInput } from './el-input-BDawRh-5.mjs';
import { y as _export_sfc, Q as useApiFetch, _ as __nuxt_component_1 } from './server.mjs';
import { E as ElTable, a as ElTableColumn } from './el-table-column-BP4p7NMc.mjs';
import { E as ElPagination } from './el-pagination-O7G2oQ_K.mjs';
import { v as vLoading } from './el-loading-DZ4KT6jH.mjs';
import { useSSRContext, defineComponent, reactive, mergeProps, unref, withCtx, createVNode, toDisplayString, createTextVNode } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrGetDirectiveProps, ssrInterpolate, ssrRenderClass } from 'vue/server-renderer';
import { e as useDebounceFn, f as useDateFormat } from './index-BX8I2q4p.mjs';
import './typescript-D6L75muK.mjs';
import './event-BZTOGHfp.mjs';
import './index-DC2extKb.mjs';
import './index-BiEK2N6p.mjs';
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
  __name: "livePayHistory",
  __ssrInlineRender: true,
  setup(__props) {
    const pageData = reactive({
      currentPage: 1,
      pageSize: 12,
      searchKey: "",
      data: [],
      loading: false,
      total: 0
    });
    const initRechargeRecords = async () => {
      pageData.loading = true;
      const { data: res } = await useApiFetch("/recharge/page", {
        params: {
          current: pageData.currentPage,
          size: pageData.pageSize,
          ...pageData.searchKey ? { searchKey: pageData.searchKey } : {}
        }
      });
      pageData.loading = false;
      if (res.code === 200) {
        console.log(res, "res");
        pageData.total = res.data.total;
        const paymentMethods = {
          1: {
            name: "livePayHistory.wechat_payment",
            icon: "mdi:wechat",
            iconColor: "#1AAD19",
            textColor: "#1AAD19"
          },
          2: {
            name: "livePayHistory.alipay_payment",
            icon: "simple-icons:alipay",
            iconColor: "#1677FF",
            textColor: "#1677FF"
          },
          3: {
            name: "livePayHistory.points_payment",
            icon: "mdi:star-circle-outline",
            iconColor: "#FFD700",
            textColor: "#FFD700"
          },
          4: {
            name: "livePayHistory.balance_payment",
            icon: "mdi:wallet-outline",
            iconColor: "#5A9FDC",
            textColor: "#5A9FDC"
          },
          5: {
            name: "livePayHistory.other_payment",
            icon: "mdi:dots-horizontal-circle-outline",
            iconColor: "#999999",
            textColor: "#666666"
          }
        };
        pageData.data = res.data.records.map((item) => {
          return {
            id: item.id,
            amount: item.amount.toFixed(2),
            method: paymentMethods[item.payType || 5],
            createTime: item.createTime ? useDateFormat(item.createTime, "YYYY-MM-DD HH:mm:ss").value : "------------",
            date: item.rechargeTime ? useDateFormat(item.rechargeTime, "YYYY-MM-DD HH:mm:ss").value : "------------",
            status: item.status
          };
        });
      }
    };
    initRechargeRecords();
    const debouncedFn = useDebounceFn(() => {
      initRechargeRecords();
    }, 1e3);
    const inputH = () => {
      debouncedFn();
    };
    const handleSizeChange = (val) => {
      pageData.pageSize = val;
      initRechargeRecords();
    };
    const handleCurrentChange = (val) => {
      pageData.currentPage = val;
      initRechargeRecords();
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_input = ElInput;
      const _component_Icon = __nuxt_component_1;
      const _component_el_table = ElTable;
      const _component_el_table_column = ElTableColumn;
      const _component_el_pagination = ElPagination;
      const _directive_loading = vLoading;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "w-full animate-emerge-up" }, _attrs))} data-v-83b2a789><div class="bg-white shadow-sm border border-gray-100 overflow-hidden" data-v-83b2a789><div class="p-3 md:p-4 !pb-0" data-v-83b2a789><div class="w-full md:w-80 group" data-v-83b2a789>`);
      _push(ssrRenderComponent(_component_el_input, {
        modelValue: unref(pageData).searchKey,
        "onUpdate:modelValue": ($event) => unref(pageData).searchKey = $event,
        placeholder: _ctx.$t("livePayHistory.enter_recharge_id_or_amount"),
        class: "custom-input w-full",
        clearable: "",
        onInput: inputH
      }, {
        prefix: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "mdi:magnify",
              class: "w-5 h-5 text-gray-400 group-hover:text-primary-500 transition-colors"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_Icon, {
                name: "mdi:magnify",
                class: "w-5 h-5 text-gray-400 group-hover:text-primary-500 transition-colors"
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div class="p-3 md:p-4" data-v-83b2a789><div class="rounded-xl border border-gray-100 overflow-hidden" data-v-83b2a789>`);
      _push(ssrRenderComponent(_component_el_table, mergeProps({
        data: unref(pageData).data,
        class: "custom-table w-full",
        "header-cell-style": { background: "#f9fafb", color: "#4b5563", fontWeight: "600" }
      }, ssrGetDirectiveProps(_ctx, _directive_loading, unref(pageData).loading)), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "id",
              label: _ctx.$t("livePayHistory.recharge_record_id"),
              "min-width": "180"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span class="font-mono text-gray-600 text-sm" data-v-83b2a789${_scopeId2}>${ssrInterpolate(row.id)}</span>`);
                } else {
                  return [
                    createVNode("span", { class: "font-mono text-gray-600 text-sm" }, toDisplayString(row.id), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "amount",
              label: _ctx.$t("livePayHistory.recharge_amount"),
              "min-width": "140"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span class="inline-flex items-center font-bold text-gray-800 bg-gray-50 px-2.5 py-1 rounded-md" data-v-83b2a789${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "mdi:cash",
                    class: "w-4 h-4 mr-1.5 text-success-500"
                  }, null, _parent3, _scopeId2));
                  _push3(` ${ssrInterpolate(row.amount)} \uFFE5 </span>`);
                } else {
                  return [
                    createVNode("span", { class: "inline-flex items-center font-bold text-gray-800 bg-gray-50 px-2.5 py-1 rounded-md" }, [
                      createVNode(_component_Icon, {
                        name: "mdi:cash",
                        class: "w-4 h-4 mr-1.5 text-success-500"
                      }),
                      createTextVNode(" " + toDisplayString(row.amount) + " \uFFE5 ", 1)
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "method",
              label: _ctx.$t("livePayHistory.recharge_method"),
              "min-width": "140"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="flex items-center gap-2" data-v-83b2a789${_scopeId2}><div class="w-8 h-8 rounded-full flex items-center justify-center bg-gray-50 border border-gray-100 shadow-sm" data-v-83b2a789${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: row.method.icon,
                    class: "w-4 h-4",
                    style: { color: row.method.textColor }
                  }, null, _parent3, _scopeId2));
                  _push3(`</div><span class="text-sm text-gray-700" data-v-83b2a789${_scopeId2}>${ssrInterpolate(_ctx.$t(row.method.name))}</span></div>`);
                } else {
                  return [
                    createVNode("div", { class: "flex items-center gap-2" }, [
                      createVNode("div", { class: "w-8 h-8 rounded-full flex items-center justify-center bg-gray-50 border border-gray-100 shadow-sm" }, [
                        createVNode(_component_Icon, {
                          name: row.method.icon,
                          class: "w-4 h-4",
                          style: { color: row.method.textColor }
                        }, null, 8, ["name", "style"])
                      ]),
                      createVNode("span", { class: "text-sm text-gray-700" }, toDisplayString(_ctx.$t(row.method.name)), 1)
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              label: _ctx.$t("livePayHistory.create_time"),
              "min-width": "200"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="flex flex-col" data-v-83b2a789${_scopeId2}><span class="text-sm text-gray-800" data-v-83b2a789${_scopeId2}>${ssrInterpolate(row.createTime)}</span><span class="text-xs text-gray-400 mt-0.5" data-v-83b2a789${_scopeId2}>${ssrInterpolate(_ctx.$t("livePayHistory.recharge_date"))}: ${ssrInterpolate(row.date)}</span></div>`);
                } else {
                  return [
                    createVNode("div", { class: "flex flex-col" }, [
                      createVNode("span", { class: "text-sm text-gray-800" }, toDisplayString(row.createTime), 1),
                      createVNode("span", { class: "text-xs text-gray-400 mt-0.5" }, toDisplayString(_ctx.$t("livePayHistory.recharge_date")) + ": " + toDisplayString(row.date), 1)
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "status",
              label: _ctx.$t("livePayHistory.recharge_status"),
              "min-width": "120",
              fixed: "right"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span class="${ssrRenderClass([
                    row.status !== 1 ? "bg-success-50 text-success-700 border-success-200" : "bg-warning-50 text-warning-700 border-warning-200",
                    "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border"
                  ])}" data-v-83b2a789${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: row.status !== 1 ? "mdi:check-circle" : "mdi:check-circle",
                    class: "w-3.5 h-3.5 mr-1.5"
                  }, null, _parent3, _scopeId2));
                  _push3(` ${ssrInterpolate(row.status !== 1 ? _ctx.$t("livePayHistory.completed") : _ctx.$t("livePayHistory.unfinished"))}</span>`);
                } else {
                  return [
                    createVNode("span", {
                      class: [
                        "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border",
                        row.status !== 1 ? "bg-success-50 text-success-700 border-success-200" : "bg-warning-50 text-warning-700 border-warning-200"
                      ]
                    }, [
                      createVNode(_component_Icon, {
                        name: row.status !== 1 ? "mdi:check-circle" : "mdi:check-circle",
                        class: "w-3.5 h-3.5 mr-1.5"
                      }, null, 8, ["name"]),
                      createTextVNode(" " + toDisplayString(row.status !== 1 ? _ctx.$t("livePayHistory.completed") : _ctx.$t("livePayHistory.unfinished")), 1)
                    ], 2)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_el_table_column, {
                prop: "id",
                label: _ctx.$t("livePayHistory.recharge_record_id"),
                "min-width": "180"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("span", { class: "font-mono text-gray-600 text-sm" }, toDisplayString(row.id), 1)
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "amount",
                label: _ctx.$t("livePayHistory.recharge_amount"),
                "min-width": "140"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("span", { class: "inline-flex items-center font-bold text-gray-800 bg-gray-50 px-2.5 py-1 rounded-md" }, [
                    createVNode(_component_Icon, {
                      name: "mdi:cash",
                      class: "w-4 h-4 mr-1.5 text-success-500"
                    }),
                    createTextVNode(" " + toDisplayString(row.amount) + " \uFFE5 ", 1)
                  ])
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "method",
                label: _ctx.$t("livePayHistory.recharge_method"),
                "min-width": "140"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("div", { class: "flex items-center gap-2" }, [
                    createVNode("div", { class: "w-8 h-8 rounded-full flex items-center justify-center bg-gray-50 border border-gray-100 shadow-sm" }, [
                      createVNode(_component_Icon, {
                        name: row.method.icon,
                        class: "w-4 h-4",
                        style: { color: row.method.textColor }
                      }, null, 8, ["name", "style"])
                    ]),
                    createVNode("span", { class: "text-sm text-gray-700" }, toDisplayString(_ctx.$t(row.method.name)), 1)
                  ])
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                label: _ctx.$t("livePayHistory.create_time"),
                "min-width": "200"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("div", { class: "flex flex-col" }, [
                    createVNode("span", { class: "text-sm text-gray-800" }, toDisplayString(row.createTime), 1),
                    createVNode("span", { class: "text-xs text-gray-400 mt-0.5" }, toDisplayString(_ctx.$t("livePayHistory.recharge_date")) + ": " + toDisplayString(row.date), 1)
                  ])
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "status",
                label: _ctx.$t("livePayHistory.recharge_status"),
                "min-width": "120",
                fixed: "right"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("span", {
                    class: [
                      "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border",
                      row.status !== 1 ? "bg-success-50 text-success-700 border-success-200" : "bg-warning-50 text-warning-700 border-warning-200"
                    ]
                  }, [
                    createVNode(_component_Icon, {
                      name: row.status !== 1 ? "mdi:check-circle" : "mdi:check-circle",
                      class: "w-3.5 h-3.5 mr-1.5"
                    }, null, 8, ["name"]),
                    createTextVNode(" " + toDisplayString(row.status !== 1 ? _ctx.$t("livePayHistory.completed") : _ctx.$t("livePayHistory.unfinished")), 1)
                  ], 2)
                ]),
                _: 1
              }, 8, ["label"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="mt-6 flex justify-end" data-v-83b2a789>`);
      _push(ssrRenderComponent(_component_el_pagination, {
        "current-page": unref(pageData).currentPage,
        "onUpdate:currentPage": ($event) => unref(pageData).currentPage = $event,
        "page-size": unref(pageData).pageSize,
        "onUpdate:pageSize": ($event) => unref(pageData).pageSize = $event,
        "page-sizes": [12, 24, 36, 48],
        layout: "total, sizes, prev, pager, next, jumper",
        total: unref(pageData).total,
        background: "",
        class: "custom-pagination",
        onSizeChange: handleSizeChange,
        onCurrentChange: handleCurrentChange
      }, null, _parent));
      _push(`</div></div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/payment-template/template1-modules/livePayHistory.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const LivePayHistory = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-83b2a789"]]);

export { LivePayHistory as default };
//# sourceMappingURL=livePayHistory-D1Z3evPY.mjs.map
