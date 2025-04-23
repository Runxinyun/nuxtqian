import __nuxt_component_1 from './index-DWIXlG0p.mjs';
import { E as ElInput } from './el-input-BNDntKw0.mjs';
import { E as ElTable, a as ElTableColumn } from './el-table-column-BT-N5X0Q.mjs';
import { E as ElDivider } from './el-divider-rqPm_q6D.mjs';
import { E as ElPagination } from './el-pagination-kqJD0a1s.mjs';
import { v as vLoading } from './el-loading-Z5t0Cbst.mjs';
import { _ as _export_sfc, aC as useApiFetch } from './server.mjs';
import { useSSRContext, defineComponent, reactive, mergeProps, unref, withCtx, createVNode, createTextVNode, toDisplayString } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrGetDirectiveProps, ssrRenderClass } from 'vue/server-renderer';
import { u as useDateFormat, a as useDebounceFn } from './index-BLFCOvlJ.mjs';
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
import './index-5xE9ffd3.mjs';
import './index-BHfNRVO3.mjs';
import './plugin-vue_export-helper-BqDg8bah.mjs';
import './icon-CuxPGMYe.mjs';
import './typescript-D6L75muK.mjs';
import './event-BZTOGHfp.mjs';
import './use-form-common-props-CC3LSvq9.mjs';
import './constants-BXBCHRH4.mjs';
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
import './index-dH96lBgG.mjs';
import './index-Ljao8dGX.mjs';
import './el-select-BPQlIxTt.mjs';
import './index-CC9P-XPQ.mjs';
import './strings-BM6rn5bN.mjs';
import './castArray-B4NqdzRs.mjs';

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
      const { data: res } = await useApiFetch("/member/recharge/page", {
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
            // 微信支付图标
            iconColor: "#1AAD19",
            // 微信绿色
            textColor: "#1AAD19"
            // 微信绿色
          },
          2: {
            name: "livePayHistory.alipay_payment",
            icon: "simple-icons:alipay",
            // 支付宝支付图标
            iconColor: "#1677FF",
            // 支付宝蓝色
            textColor: "#1677FF"
            // 支付宝蓝色
          },
          3: {
            name: "livePayHistory.points_payment",
            icon: "mdi:star-circle-outline",
            // 积分支付图标
            iconColor: "#FFD700",
            // 金黄色
            textColor: "#FFD700"
            // 金黄色
          },
          4: {
            name: "livePayHistory.balance_payment",
            icon: "mdi:wallet-outline",
            // 余额支付图标
            iconColor: "#5A9FDC",
            // 钱包蓝色
            textColor: "#5A9FDC"
            // 钱包蓝色
          },
          5: {
            name: "livePayHistory.other_payment",
            icon: "mdi:dots-horizontal-circle-outline",
            // 其他支付图标
            iconColor: "#999999",
            // 灰色
            textColor: "#666666"
            // 深灰色
          }
        };
        pageData.data = res.data.records.map((item) => {
          console.log(item, "item");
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
      console.log(`${val} items per page`);
      pageData.pageSize = val;
      initRechargeRecords();
    };
    const handleCurrentChange = (val) => {
      console.log(`current page: ${val}`);
      pageData.currentPage = val;
      initRechargeRecords();
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_1;
      const _component_el_input = ElInput;
      const _component_el_table = ElTable;
      const _component_el_table_column = ElTableColumn;
      const _component_el_divider = ElDivider;
      const _component_el_pagination = ElPagination;
      const _directive_loading = vLoading;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex flex-col gap-5" }, _attrs))} data-v-c08a48d4><div class="rounded-xl p-2" data-v-c08a48d4><div class="flex items-center mb-4" data-v-c08a48d4><h2 class="text-xl md:text-2xl font-semibold text-gray-800 flex items-center" data-v-c08a48d4>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "mdi:magnify",
        class: "w-8 h-8 mr-3 text-indigo-500 drop-shadow-md"
      }, null, _parent));
      _push(`<span class="relative" data-v-c08a48d4>${ssrInterpolate(_ctx.$t("livePayHistory.search_recharge_records"))}</span></h2></div>`);
      _push(ssrRenderComponent(_component_el_input, {
        modelValue: unref(pageData).searchKey,
        "onUpdate:modelValue": ($event) => unref(pageData).searchKey = $event,
        placeholder: _ctx.$t("livePayHistory.enter_recharge_id_or_amount"),
        class: "!w-full md:!w-[40%]",
        clearable: "",
        onInput: inputH
      }, {
        prepend: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "mdi:filter-outline",
              class: "w-5 h-5 text-indigo-500"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_Icon, {
                name: "mdi:filter-outline",
                class: "w-5 h-5 text-indigo-500"
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="bg-white rounded-xl py-2 md:px-3" data-v-c08a48d4>`);
      _push(ssrRenderComponent(_component_el_table, mergeProps({
        data: unref(pageData).data,
        stripe: "",
        border: "",
        class: "w-full rounded-lg !max-w-[88vw] md:!max-w-[80vw]"
      }, ssrGetDirectiveProps(_ctx, _directive_loading, unref(pageData).loading)), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "id",
              label: _ctx.$t("livePayHistory.recharge_record_id"),
              "min-width": "150"
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "amount",
              label: _ctx.$t("livePayHistory.recharge_amount"),
              "min-width": "120"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span class="flex items-center" data-v-c08a48d4${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "mdi:cash",
                    class: "w-5 h-5 mr-2 text-green-500"
                  }, null, _parent3, _scopeId2));
                  _push3(` ${ssrInterpolate(row.amount)} \uFFE5 </span>`);
                } else {
                  return [
                    createVNode("span", { class: "flex items-center" }, [
                      createVNode(_component_Icon, {
                        name: "mdi:cash",
                        class: "w-5 h-5 mr-2 text-green-500"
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
              "min-width": "120"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span class="flex items-center" data-v-c08a48d4${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: row.method.icon,
                    class: "w-5 h-5 mr-2",
                    style: { color: row.method.textColor }
                  }, null, _parent3, _scopeId2));
                  _push3(` ${ssrInterpolate(_ctx.$t(row.method.name))}</span>`);
                } else {
                  return [
                    createVNode("span", { class: "flex items-center" }, [
                      createVNode(_component_Icon, {
                        name: row.method.icon,
                        class: "w-5 h-5 mr-2",
                        style: { color: row.method.textColor }
                      }, null, 8, ["name", "style"]),
                      createTextVNode(" " + toDisplayString(_ctx.$t(row.method.name)), 1)
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "createTime",
              label: _ctx.$t("livePayHistory.create_time"),
              "min-width": "160"
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "date",
              label: _ctx.$t("livePayHistory.recharge_date"),
              "min-width": "120"
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "status",
              label: _ctx.$t("livePayHistory.recharge_status"),
              "min-width": "100",
              fixed: "right"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span class="${ssrRenderClass([row.status !== 1 ? "text-green-500" : "text-yellow-500", "flex items-center"])}" data-v-c08a48d4${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: row.status !== 1 ? "mdi:check-circle" : "mdi:alert-circle",
                    class: "w-5 h-5 mr-2"
                  }, null, _parent3, _scopeId2));
                  _push3(` ${ssrInterpolate(row.status !== 1 ? _ctx.$t("livePayHistory.completed") : _ctx.$t("livePayHistory.unfinished"))}</span>`);
                } else {
                  return [
                    createVNode("span", {
                      class: ["flex items-center", row.status !== 1 ? "text-green-500" : "text-yellow-500"]
                    }, [
                      createVNode(_component_Icon, {
                        name: row.status !== 1 ? "mdi:check-circle" : "mdi:alert-circle",
                        class: "w-5 h-5 mr-2"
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
                "min-width": "150"
              }, null, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "amount",
                label: _ctx.$t("livePayHistory.recharge_amount"),
                "min-width": "120"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("span", { class: "flex items-center" }, [
                    createVNode(_component_Icon, {
                      name: "mdi:cash",
                      class: "w-5 h-5 mr-2 text-green-500"
                    }),
                    createTextVNode(" " + toDisplayString(row.amount) + " \uFFE5 ", 1)
                  ])
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "method",
                label: _ctx.$t("livePayHistory.recharge_method"),
                "min-width": "120"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("span", { class: "flex items-center" }, [
                    createVNode(_component_Icon, {
                      name: row.method.icon,
                      class: "w-5 h-5 mr-2",
                      style: { color: row.method.textColor }
                    }, null, 8, ["name", "style"]),
                    createTextVNode(" " + toDisplayString(_ctx.$t(row.method.name)), 1)
                  ])
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "createTime",
                label: _ctx.$t("livePayHistory.create_time"),
                "min-width": "160"
              }, null, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "date",
                label: _ctx.$t("livePayHistory.recharge_date"),
                "min-width": "120"
              }, null, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "status",
                label: _ctx.$t("livePayHistory.recharge_status"),
                "min-width": "100",
                fixed: "right"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("span", {
                    class: ["flex items-center", row.status !== 1 ? "text-green-500" : "text-yellow-500"]
                  }, [
                    createVNode(_component_Icon, {
                      name: row.status !== 1 ? "mdi:check-circle" : "mdi:alert-circle",
                      class: "w-5 h-5 mr-2"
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
      _push(ssrRenderComponent(_component_el_divider, { class: "!my-4" }, null, _parent));
      _push(ssrRenderComponent(_component_el_pagination, {
        "current-page": unref(pageData).currentPage,
        "onUpdate:currentPage": ($event) => unref(pageData).currentPage = $event,
        "page-size": unref(pageData).pageSize,
        "onUpdate:pageSize": ($event) => unref(pageData).pageSize = $event,
        "page-sizes": [12, 24, 36, 48],
        layout: "total, sizes, prev, pager, next",
        total: unref(pageData).total,
        onSizeChange: handleSizeChange,
        onCurrentChange: handleCurrentChange
      }, null, _parent));
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/payment-template/template1-modules/livePayHistory.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const LivePayHistory = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-c08a48d4"]]);

export { LivePayHistory as default };
//# sourceMappingURL=livePayHistory-DLQsty-K.mjs.map
