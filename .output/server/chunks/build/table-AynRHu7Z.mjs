import { y as _export_sfc, Q as useApiFetch, _ as __nuxt_component_1 } from './server.mjs';
import { E as ElInput } from './el-input-BDawRh-5.mjs';
import { E as ElTable, a as ElTableColumn } from './el-table-column-BP4p7NMc.mjs';
import { E as ElPagination } from './el-pagination-O7G2oQ_K.mjs';
import { v as vLoading } from './el-loading-DZ4KT6jH.mjs';
import { useSSRContext, defineComponent, reactive, mergeProps, unref, withCtx, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode, createTextVNode } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrGetDirectiveProps, ssrRenderClass, ssrRenderStyle } from 'vue/server-renderer';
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
  __name: "table",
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
    const getPayTypeStyle = (type) => {
      const map = {
        1: { class: "bg-green-50 text-green-700 border-green-200", icon: "mdi:wechat", label: "\u5FAE\u4FE1" },
        2: { class: "bg-blue-50 text-blue-700 border-blue-200", icon: "simple-icons:alipay", label: "\u652F\u4ED8\u5B9D" },
        3: { class: "bg-yellow-50 text-yellow-700 border-yellow-200", icon: "mdi:star", label: "\u79EF\u5206" },
        4: { class: "bg-indigo-50 text-indigo-700 border-indigo-200", icon: "mdi:wallet", label: "\u4F59\u989D" },
        5: { class: "bg-gray-50 text-gray-700 border-gray-200", icon: "mdi:help-circle", label: "\u5176\u4ED6" },
        6: { class: "bg-purple-50 text-purple-700 border-purple-200", icon: "mdi:plus-circle", label: "\u7BA1\u7406\u5458\u52A0\u6B3E" },
        7: { class: "bg-red-50 text-red-700 border-red-200", icon: "mdi:minus-circle", label: "\u7BA1\u7406\u5458\u6263\u6B3E" }
      };
      return map[type] || map[5];
    };
    const initRechargeRecords = async () => {
      pageData.loading = true;
      const { data: res } = await useApiFetch("/pay/page", {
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
        const formatNumber = (value) => {
          const num = Number(value);
          return isNaN(num) ? "0.00" : num.toFixed(2);
        };
        pageData.data = res.data.records.map((item) => {
          return {
            id: item.id,
            orderNo: item.orderNo,
            tradeNo: item.tradeNo,
            payAmount: formatNumber(item.payAmount),
            createTime: useDateFormat(item.createTime, "YYYY-MM-DD HH:mm:ss").value,
            payTime: useDateFormat(item.payTime, "YYYY-MM-DD HH:mm:ss").value,
            payTypeRaw: item.payType,
            // 新增：保留原始类型ID用于样式判断
            payType: (() => {
              switch (item.payType) {
                case 1:
                  return "\u5FAE\u4FE1";
                case 2:
                  return "\u652F\u4ED8\u5B9D";
                case 3:
                  return "\u79EF\u5206";
                case 4:
                  return "\u4F59\u989D";
                case 5:
                  return "\u5176\u4ED6";
                case 6:
                  return "\u7BA1\u7406\u5458\u589E\u52A0\u4F59\u989D";
                case 7:
                  return "\u7BA1\u7406\u5458\u6263\u51CF\u4F59\u989D";
                default:
                  return "\u672A\u77E5";
              }
            })(),
            businessType: item.businessType,
            remark: item.remark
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
      const _component_Icon = __nuxt_component_1;
      const _component_el_input = ElInput;
      const _component_el_table = ElTable;
      const _component_el_table_column = ElTableColumn;
      const _component_el_pagination = ElPagination;
      const _directive_loading = vLoading;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "w-full animate-emerge-up mt-2" }, _attrs))} data-v-5dc309c5><div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full" data-v-5dc309c5><div class="px-6 py-5 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4" data-v-5dc309c5><div class="flex items-center gap-2" data-v-5dc309c5><div class="p-2 bg-indigo-50 text-indigo-600 rounded-lg" data-v-5dc309c5>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "mdi:file-document-multiple-outline",
        class: "w-5 h-5"
      }, null, _parent));
      _push(`</div><h2 class="text-base font-bold text-gray-800" data-v-5dc309c5>${ssrInterpolate(_ctx.$t("payment.search_income_expense_details"))}</h2></div><div class="w-full md:w-80" data-v-5dc309c5>`);
      _push(ssrRenderComponent(_component_el_input, {
        modelValue: unref(pageData).searchKey,
        "onUpdate:modelValue": ($event) => unref(pageData).searchKey = $event,
        placeholder: _ctx.$t("payment.please_search"),
        class: "custom-input",
        clearable: "",
        onInput: inputH
      }, {
        prefix: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "mdi:magnify",
              class: "w-5 h-5 text-gray-400"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_Icon, {
                name: "mdi:magnify",
                class: "w-5 h-5 text-gray-400"
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div class="p-0" data-v-5dc309c5>`);
      _push(ssrRenderComponent(_component_el_table, mergeProps({
        data: unref(pageData).data,
        class: "custom-table w-full",
        "header-cell-style": {
          background: "#f9fafb",
          color: "#6b7280",
          fontWeight: "600",
          fontSize: "12px",
          textTransform: "uppercase",
          letterSpacing: "0.05em"
        },
        style: { "width": "100%" }
      }, ssrGetDirectiveProps(_ctx, _directive_loading, unref(pageData).loading)), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "id",
              label: _ctx.$t("ID"),
              width: "80",
              fixed: "left"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span class="text-gray-500 font-mono text-xs" data-v-5dc309c5${_scopeId2}>#${ssrInterpolate(row.id)}</span>`);
                } else {
                  return [
                    createVNode("span", { class: "text-gray-500 font-mono text-xs" }, "#" + toDisplayString(row.id), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              label: _ctx.$t("\u8BA2\u5355\u4FE1\u606F"),
              "min-width": "220"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="flex flex-col gap-1" data-v-5dc309c5${_scopeId2}><div class="flex items-center gap-1 text-xs text-gray-700" data-v-5dc309c5${_scopeId2}><span class="text-gray-400" data-v-5dc309c5${_scopeId2}>\u8BA2:</span><span class="font-mono" data-v-5dc309c5${_scopeId2}>${ssrInterpolate(row.orderNo)}</span></div>`);
                  if (row.tradeNo) {
                    _push3(`<div class="flex items-center gap-1 text-xs text-gray-500" data-v-5dc309c5${_scopeId2}><span class="text-gray-400" data-v-5dc309c5${_scopeId2}>\u6D41:</span><span class="font-mono" data-v-5dc309c5${_scopeId2}>${ssrInterpolate(row.tradeNo)}</span></div>`);
                  } else {
                    _push3(`<!---->`);
                  }
                  _push3(`</div>`);
                } else {
                  return [
                    createVNode("div", { class: "flex flex-col gap-1" }, [
                      createVNode("div", { class: "flex items-center gap-1 text-xs text-gray-700" }, [
                        createVNode("span", { class: "text-gray-400" }, "\u8BA2:"),
                        createVNode("span", { class: "font-mono" }, toDisplayString(row.orderNo), 1)
                      ]),
                      row.tradeNo ? (openBlock(), createBlock("div", {
                        key: 0,
                        class: "flex items-center gap-1 text-xs text-gray-500"
                      }, [
                        createVNode("span", { class: "text-gray-400" }, "\u6D41:"),
                        createVNode("span", { class: "font-mono" }, toDisplayString(row.tradeNo), 1)
                      ])) : createCommentVNode("", true)
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "payAmount",
              label: _ctx.$t("\u4EA4\u6613\u91D1\u989D"),
              "min-width": "120"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span class="text-gray-900 font-bold font-mono" data-v-5dc309c5${_scopeId2}>${ssrInterpolate(row.payAmount)} <span class="text-xs font-normal text-gray-400" data-v-5dc309c5${_scopeId2}>CNY</span></span>`);
                } else {
                  return [
                    createVNode("span", { class: "text-gray-900 font-bold font-mono" }, [
                      createTextVNode(toDisplayString(row.payAmount) + " ", 1),
                      createVNode("span", { class: "text-xs font-normal text-gray-400" }, "CNY")
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "payType",
              label: _ctx.$t("\u652F\u4ED8\u65B9\u5F0F"),
              "min-width": "120"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span class="${ssrRenderClass([getPayTypeStyle(row.payTypeRaw).class, "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border"])}" style="${ssrRenderStyle(getPayTypeStyle(row.payTypeRaw).style)}" data-v-5dc309c5${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: getPayTypeStyle(row.payTypeRaw).icon,
                    class: "w-3.5 h-3.5 mr-1"
                  }, null, _parent3, _scopeId2));
                  _push3(` ${ssrInterpolate(row.payType)}</span>`);
                } else {
                  return [
                    createVNode("span", {
                      class: ["inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border", getPayTypeStyle(row.payTypeRaw).class],
                      style: getPayTypeStyle(row.payTypeRaw).style
                    }, [
                      createVNode(_component_Icon, {
                        name: getPayTypeStyle(row.payTypeRaw).icon,
                        class: "w-3.5 h-3.5 mr-1"
                      }, null, 8, ["name"]),
                      createTextVNode(" " + toDisplayString(row.payType), 1)
                    ], 6)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "businessType",
              label: _ctx.$t("\u4E1A\u52A1\u7C7B\u578B"),
              "min-width": "120"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span class="text-sm text-gray-700 bg-gray-100 px-2 py-1 rounded text-xs" data-v-5dc309c5${_scopeId2}>${ssrInterpolate(row.businessType)}</span>`);
                } else {
                  return [
                    createVNode("span", { class: "text-sm text-gray-700 bg-gray-100 px-2 py-1 rounded text-xs" }, toDisplayString(row.businessType), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              label: _ctx.$t("\u65F6\u95F4"),
              "min-width": "180"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="flex flex-col" data-v-5dc309c5${_scopeId2}><span class="text-xs text-gray-900" data-v-5dc309c5${_scopeId2}>${ssrInterpolate(row.createTime)}</span><span class="text-[10px] text-gray-400 mt-0.5" data-v-5dc309c5${_scopeId2}>\u652F\u4ED8: ${ssrInterpolate(row.payTime || "-")}</span></div>`);
                } else {
                  return [
                    createVNode("div", { class: "flex flex-col" }, [
                      createVNode("span", { class: "text-xs text-gray-900" }, toDisplayString(row.createTime), 1),
                      createVNode("span", { class: "text-[10px] text-gray-400 mt-0.5" }, "\u652F\u4ED8: " + toDisplayString(row.payTime || "-"), 1)
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "remark",
              label: _ctx.$t("\u5907\u6CE8"),
              "min-width": "150",
              "show-overflow-tooltip": ""
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span class="text-xs text-gray-500" data-v-5dc309c5${_scopeId2}>${ssrInterpolate(row.remark || "-")}</span>`);
                } else {
                  return [
                    createVNode("span", { class: "text-xs text-gray-500" }, toDisplayString(row.remark || "-"), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_el_table_column, {
                prop: "id",
                label: _ctx.$t("ID"),
                width: "80",
                fixed: "left"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("span", { class: "text-gray-500 font-mono text-xs" }, "#" + toDisplayString(row.id), 1)
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                label: _ctx.$t("\u8BA2\u5355\u4FE1\u606F"),
                "min-width": "220"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("div", { class: "flex flex-col gap-1" }, [
                    createVNode("div", { class: "flex items-center gap-1 text-xs text-gray-700" }, [
                      createVNode("span", { class: "text-gray-400" }, "\u8BA2:"),
                      createVNode("span", { class: "font-mono" }, toDisplayString(row.orderNo), 1)
                    ]),
                    row.tradeNo ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "flex items-center gap-1 text-xs text-gray-500"
                    }, [
                      createVNode("span", { class: "text-gray-400" }, "\u6D41:"),
                      createVNode("span", { class: "font-mono" }, toDisplayString(row.tradeNo), 1)
                    ])) : createCommentVNode("", true)
                  ])
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "payAmount",
                label: _ctx.$t("\u4EA4\u6613\u91D1\u989D"),
                "min-width": "120"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("span", { class: "text-gray-900 font-bold font-mono" }, [
                    createTextVNode(toDisplayString(row.payAmount) + " ", 1),
                    createVNode("span", { class: "text-xs font-normal text-gray-400" }, "CNY")
                  ])
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "payType",
                label: _ctx.$t("\u652F\u4ED8\u65B9\u5F0F"),
                "min-width": "120"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("span", {
                    class: ["inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border", getPayTypeStyle(row.payTypeRaw).class],
                    style: getPayTypeStyle(row.payTypeRaw).style
                  }, [
                    createVNode(_component_Icon, {
                      name: getPayTypeStyle(row.payTypeRaw).icon,
                      class: "w-3.5 h-3.5 mr-1"
                    }, null, 8, ["name"]),
                    createTextVNode(" " + toDisplayString(row.payType), 1)
                  ], 6)
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "businessType",
                label: _ctx.$t("\u4E1A\u52A1\u7C7B\u578B"),
                "min-width": "120"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("span", { class: "text-sm text-gray-700 bg-gray-100 px-2 py-1 rounded text-xs" }, toDisplayString(row.businessType), 1)
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                label: _ctx.$t("\u65F6\u95F4"),
                "min-width": "180"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("div", { class: "flex flex-col" }, [
                    createVNode("span", { class: "text-xs text-gray-900" }, toDisplayString(row.createTime), 1),
                    createVNode("span", { class: "text-[10px] text-gray-400 mt-0.5" }, "\u652F\u4ED8: " + toDisplayString(row.payTime || "-"), 1)
                  ])
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "remark",
                label: _ctx.$t("\u5907\u6CE8"),
                "min-width": "150",
                "show-overflow-tooltip": ""
              }, {
                default: withCtx(({ row }) => [
                  createVNode("span", { class: "text-xs text-gray-500" }, toDisplayString(row.remark || "-"), 1)
                ]),
                _: 1
              }, 8, ["label"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="px-6 py-4 border-t border-gray-100 flex justify-end bg-gray-50/50" data-v-5dc309c5>`);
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
      _push(`</div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/money-template/template1-modules/table.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const MyTable = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-5dc309c5"]]);

export { MyTable as default };
//# sourceMappingURL=table-AynRHu7Z.mjs.map
