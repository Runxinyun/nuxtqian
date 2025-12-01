import { K as _export_sfc, c as useRouter, bl as useRoute, b as useI18n, P as useApiFetch, O as ElDivider } from './server.mjs';
import { E as ElCard } from './el-card-81zYSk7P.mjs';
import { E as ElTable, a as ElTableColumn } from './el-table-column-BDhzkfhJ.mjs';
import { ref, computed, watchEffect, mergeProps, withCtx, createVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, resolveDynamicComponent, createCommentVNode, useSSRContext, h } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderVNode } from 'vue/server-renderer';
import _sfc_main$1 from './order-top--do5l9Nj.mjs';
import _sfc_main$2 from './order-bottom-DywGTXc0.mjs';
import { u as useLocaleRouter } from './usePush-D6aSaMm8.mjs';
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
import './index-DkhcRogv.mjs';
import './_Uint8Array-C7FRi0l3.mjs';
import './_initCloneObject-VMQKJv05.mjs';
import './_baseIteratee-CYvBussD.mjs';
import './isEqual-Chh7Ecs0.mjs';
import './debounce-B3ndU3Ve.mjs';
import './el-checkbox-COXGXPYE.mjs';
import './event-BZTOGHfp.mjs';
import './index-BznHALL9.mjs';
import './index-BX8I2q4p.mjs';
import './el-radio-D26VxAQ7.mjs';
import './useWindow-ZA4R5dQ8.mjs';
import 'vue3-next-qrcode';

const _sfc_main = {
  __name: "order-detial",
  __ssrInlineRender: true,
  setup(__props) {
    const { myPush } = useLocaleRouter();
    useRouter();
    useRoute();
    const { t } = useI18n();
    const detail = ref(null);
    const orderArr = ref([]);
    const orderTypeMap = {
      1: "\u65B0\u8D2D",
      2: "\u5347\u7EA7",
      3: "\u7EED\u8D39",
      4: "\u56E2\u8D2D",
      5: "\u9884\u5B9A"
    };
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
      if (payStatusValue.value === "\u5DF2\u652F\u4ED8" || payStatusValue.value === "Paid" || payStatusValue.value === "\u5DF2\u53D6\u6D88" || payStatusValue.value === "Cancelled") {
        return false;
      } else {
        return true;
      }
    });
    const unitMap = {
      s: "\u79D2",
      d: "\u5929",
      m: "\u6708",
      y: "\u5E74"
    };
    const upgradeItemMap = {
      1: "\u5347\u7EA7\u6838\u5FC3\u914D\u7F6E",
      2: "\u5347\u7EA7\u5E26\u5BBD",
      3: "\u5347\u7EA7\u9632\u5FA1",
      4: "\u5347\u7EA7\u78C1\u76D8"
    };
    const tableData = computed(() => {
      var _a, _b, _c;
      if (detail.value) {
        if (((_a = detail.value) == null ? void 0 : _a.productType) === 2) {
          return (_b = detail.value) == null ? void 0 : _b.memberIndependentOrderServerConfig;
        } else {
          return (_c = detail.value) == null ? void 0 : _c.memberServerConfig;
        }
      }
    });
    const payPrice = computed(() => {
      var _a, _b, _c, _d, _e;
      if (detail.value) {
        if (((_a = detail.value) == null ? void 0 : _a.productType) === 2) {
          return (_c = (_b = detail.value) == null ? void 0 : _b.memberIndependentOrderServerConfig) == null ? void 0 : _c.payPrice;
        } else {
          return (_e = (_d = detail.value) == null ? void 0 : _d.memberServerConfig) == null ? void 0 : _e.payPrice;
        }
      }
    });
    const buildSpecFC = (td, isBareMetal) => {
      var _a, _b;
      const parseDisksInfo = (disksInfo = "") => {
        const arr = disksInfo.split(":");
        if (arr.length < 3)
          return "\u6682\u65E0\u6570\u636E";
        const [count, size, type] = arr;
        return `${size}G ${type} * ${count}`;
      };
      const items = isBareMetal ? [
        { label: "\u7EBF\u8DEF", value: td.lineName },
        { label: "\u673A\u578B\u540D\u79F0", value: td.machineName, strong: true },
        { label: "CPU", value: td.cpuInfo, strong: true },
        { label: "\u5185\u5B58", value: `${td.ramInfo || 0}G`, strong: true },
        { label: "\u5E26\u5BBD", value: `${td.bandwidth}M` },
        { label: "\u9632\u5FA1", value: `${td.defense}G` },
        { label: "IP\u6570\u91CF", value: `${td.ipSize}\u4E2A` },
        { label: "\u786C\u76D8\u89C4\u683C", value: parseDisksInfo(td.disksInfo) },
        { label: "\u8BA1\u8D39\u65B9\u5F0F", value: ((_a = detail.value) == null ? void 0 : _a.billingMode) === 1 ? "\u5305\u5E74\u5305\u6708" : "\u6309\u91CF\u8BA1\u8D39" }
      ] : [
        { label: t("order_detail.network_line"), value: td.lineName },
        { label: "CPU", value: `${td.cpu}\u6838`, strong: true },
        { label: t("order_detail.memory"), value: `${td.ram}G`, strong: true },
        { label: t("order_detail.bandwidth"), value: `${td.bandwidth}M` },
        { label: t("order_detail.defense"), value: `${td.defense}G` },
        { label: t("order_detail.system_disk"), value: `${td.systemDisk}G` },
        {
          label: t("order_detail.data_disk"),
          value: `${Array.isArray(td.dataDisks) ? td.dataDisks[0] : 0}G`
        },
        { label: "\u8BA1\u8D39\u65B9\u5F0F", value: ((_b = detail.value) == null ? void 0 : _b.billingMode) === 1 ? "\u5305\u5E74\u5305\u6708" : "\u6309\u91CF\u8BA1\u8D39" }
      ];
      return () => h(
        "div",
        { class: "bg-gray-50/60 rounded-md p-2 grid grid-cols-1  gap-y-3 text-xs leading-5" },
        items.map(
          (it) => {
            var _a2, _b2, _c;
            return h("div", { class: "flex min-w-0 items-start gap-2" }, [
              h("span", { class: "text-[11px] text-gray-500 shrink-0" }, `${it.label}\uFF1A`),
              it.strong ? h(
                "span",
                {
                  class: "inline-flex items-center px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 text-[11px] font-semibold truncate"
                },
                (_a2 = it.value) != null ? _a2 : "-"
              ) : h(
                "span",
                {
                  class: "text-gray-900 font-medium truncate",
                  title: String((_b2 = it.value) != null ? _b2 : "-")
                },
                (_c = it.value) != null ? _c : "-"
              )
            ]);
          }
        )
      );
    };
    watchEffect(async () => {
      var _a, _b, _c, _d, _e, _f, _g;
      if (detail.value) {
        if (((_a = detail.value) == null ? void 0 : _a.productType) === 2) {
          console.log("\u6E32\u67D3\u51E0\u4E2A\u8868\u683C");
          orderArr.value = [
            {
              productName: "\u88F8\u91D1\u5C5E\u670D\u52A1\u5668",
              type: orderTypeMap[(_b = detail.value) == null ? void 0 : _b.orderType],
              spec: buildSpecFC(tableData.value, true),
              systemVersionName: tableData.value.systemName || "\u6682\u65E0\u6570\u636E",
              duration: (tableData.value.duration || 0) + unitMap[tableData.value.unit],
              number: tableData.value.number || 0,
              quantity: tableData.value.number || 0,
              price: tableData.value.payPrice,
              renewPrice: tableData.value.renewPrice || "\u6682\u65E0\u6570\u636E",
              hostName: Object.values((_c = tableData.value) == null ? void 0 : _c.serverMap) || [],
              serverIds: Object.keys((_d = tableData.value) == null ? void 0 : _d.serverMap) || [],
              upgradeItem: upgradeItemMap[tableData.value.upgradeItem] || null
            }
          ];
        } else {
          orderArr.value = [
            {
              productName: t("cloud_server"),
              type: orderTypeMap[(_e = detail.value) == null ? void 0 : _e.orderType],
              spec: buildSpecFC(tableData.value, false),
              systemVersionName: tableData.value.systemVersionName || "\u6682\u65E0\u6570\u636E",
              duration: (tableData.value.duration || 0) + unitMap[tableData.value.unit],
              number: tableData.value.number || 0,
              quantity: tableData.value.number || 0,
              price: tableData.value.payPrice,
              renewPrice: tableData.value.renewPrice || "\u6682\u65E0\u6570\u636E",
              hostName: Object.values((_f = tableData.value) == null ? void 0 : _f.serverMap) || [],
              serverIds: Object.keys((_g = tableData.value) == null ? void 0 : _g.serverMap) || [],
              upgradeItem: upgradeItemMap[tableData.value.upgradeItem] || null
            }
          ];
        }
      }
    });
    const goServerDetail = async (id, row) => {
      var _a;
      const serverIds = Object.keys((_a = tableData.value) == null ? void 0 : _a.serverMap);
      console.log(row, "\u5148\u5224\u65AD\u662F\u4E0D\u662F\u72EC\u7ACB\u670D\u52A1\u5668");
      if (row.productName === "\u88F8\u91D1\u5C5E\u670D\u52A1\u5668") {
        const { data: res } = await useApiFetch("/member/independent/detail", {
          method: "get",
          params: { id: serverIds }
        });
        if (res.code === 200) {
          console.log(res, "wwwww");
          myPush(
            `/console/dedserver-admin?id=${res.data.id}&shareIp=${res.data.shareIp}&lineId=${res.data.lineId}&availableId=${res.data.availableId}`
          );
        }
      } else {
        const { data: res } = await useApiFetch("/member/cloud/server/detail", {
          method: "get",
          params: { id: serverIds }
        });
        if (res.code === 200) {
          console.log(res, "wwwww");
          myPush(
            `/console/server-admin?id=${res.data.id}&shareIp=${res.data.shareIp}&lineId=${res.data.lineId}&availableId=${res.data.availableId}`
          );
        }
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      const _component_el_divider = ElDivider;
      const _component_el_card = ElCard;
      const _component_el_table = ElTable;
      const _component_el_table_column = ElTableColumn;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "bg-white pt-5" }, _attrs))} data-v-2e9469fb>`);
      _push(ssrRenderComponent(_sfc_main$1, {
        detail: detail.value,
        orderTypeMap,
        payStatusValue: payStatusValue.value
      }, null, _parent));
      _push(ssrRenderComponent(_component_el_divider, null, null, _parent));
      _push(`<h2 class="text-gray-800 flex items-center my-4 font-bold text-xl" data-v-2e9469fb>${ssrInterpolate(((_a = detail.value) == null ? void 0 : _a.productType) === 2 ? "\u88F8\u91D1\u5C5E\u670D\u52A1\u5668" : _ctx.$t("order_detail.cloud_server_config"))}</h2>`);
      _push(ssrRenderComponent(_component_el_card, { shadow: "never" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<!--[-->`);
            ssrRenderList(orderArr.value, (item, index) => {
              _push2(`<div data-v-2e9469fb${_scopeId}>`);
              _push2(ssrRenderComponent(_component_el_table, {
                size: "small",
                data: [item]
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  var _a2, _b, _c, _d;
                  if (_push3) {
                    _push3(ssrRenderComponent(_component_el_table_column, {
                      prop: "productName",
                      label: _ctx.$t("order_detail.product_name"),
                      "min-width": "100"
                    }, {
                      default: withCtx(({ row }, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(`<span class="!text-[13px]" data-v-2e9469fb${_scopeId3}>${ssrInterpolate(row.productName)}</span>`);
                        } else {
                          return [
                            createVNode("span", { class: "!text-[13px]" }, toDisplayString(row.productName), 1)
                          ];
                        }
                      }),
                      _: 2
                    }, _parent3, _scopeId2));
                    _push3(ssrRenderComponent(_component_el_table_column, {
                      prop: "type",
                      label: _ctx.$t("order_detail.type"),
                      "min-width": "70"
                    }, {
                      default: withCtx(({ row }, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(`<span class="!text-[13px]" data-v-2e9469fb${_scopeId3}>${ssrInterpolate(row.type)}</span>`);
                        } else {
                          return [
                            createVNode("span", { class: "!text-[13px]" }, toDisplayString(row.type), 1)
                          ];
                        }
                      }),
                      _: 2
                    }, _parent3, _scopeId2));
                    if (item.upgradeItem) {
                      _push3(ssrRenderComponent(_component_el_table_column, {
                        prop: "upgradeItem",
                        label: "\u5347\u7EA7\u9879\u76EE",
                        "min-width": "100"
                      }, null, _parent3, _scopeId2));
                    } else {
                      _push3(`<!---->`);
                    }
                    if (((_a2 = item.hostName) == null ? void 0 : _a2.length) > 0 && ((_b = item.serverIds) == null ? void 0 : _b.length) > 0) {
                      _push3(ssrRenderComponent(_component_el_table_column, {
                        label: "\u5173\u8054\u7684\u5B9E\u4F8B",
                        "min-width": "160"
                      }, {
                        default: withCtx(({ row }, _push4, _parent4, _scopeId3) => {
                          if (_push4) {
                            _push4(`<div class="flex flex-col gap-2 text-left" data-v-2e9469fb${_scopeId3}><!--[-->`);
                            ssrRenderList(row.serverIds, (sid, i) => {
                              _push4(`<span class="text-blue-600 cursor-pointer" data-v-2e9469fb${_scopeId3}><span class="!text-[12px]" data-v-2e9469fb${_scopeId3}>${ssrInterpolate(row.hostName[i] || "\u672A\u77E5\u4E3B\u673A")}\uFF08ID: ${ssrInterpolate(sid)}\uFF09 </span></span>`);
                            });
                            _push4(`<!--]--></div>`);
                          } else {
                            return [
                              createVNode("div", { class: "flex flex-col gap-2 text-left" }, [
                                (openBlock(true), createBlock(Fragment, null, renderList(row.serverIds, (sid, i) => {
                                  return openBlock(), createBlock("span", {
                                    key: sid,
                                    onClick: ($event) => goServerDetail(sid, row),
                                    class: "text-blue-600 cursor-pointer"
                                  }, [
                                    createVNode("span", { class: "!text-[12px]" }, toDisplayString(row.hostName[i] || "\u672A\u77E5\u4E3B\u673A") + "\uFF08ID: " + toDisplayString(sid) + "\uFF09 ", 1)
                                  ], 8, ["onClick"]);
                                }), 128))
                              ])
                            ];
                          }
                        }),
                        _: 2
                      }, _parent3, _scopeId2));
                    } else {
                      _push3(`<!---->`);
                    }
                    _push3(ssrRenderComponent(_component_el_table_column, {
                      prop: "spec",
                      label: "\u670D\u52A1\u5668\u914D\u7F6E",
                      "min-width": "160"
                    }, {
                      default: withCtx(({ row }, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(`<div class="py-[5px] align-top" data-v-2e9469fb${_scopeId3}>`);
                          ssrRenderVNode(_push4, createVNode(resolveDynamicComponent(row.spec), null, null), _parent4, _scopeId3);
                          _push4(`</div>`);
                        } else {
                          return [
                            createVNode("div", { class: "py-[5px] align-top" }, [
                              (openBlock(), createBlock(resolveDynamicComponent(row.spec)))
                            ])
                          ];
                        }
                      }),
                      _: 2
                    }, _parent3, _scopeId2));
                    _push3(ssrRenderComponent(_component_el_table_column, {
                      prop: "systemVersionName",
                      label: "\u64CD\u4F5C\u7CFB\u7EDF"
                    }, {
                      default: withCtx(({ row }, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(`<div class="!text-[13px]" data-v-2e9469fb${_scopeId3}>${ssrInterpolate(row.systemVersionName)}</div>`);
                        } else {
                          return [
                            createVNode("div", { class: "!text-[13px]" }, toDisplayString(row.systemVersionName), 1)
                          ];
                        }
                      }),
                      _: 2
                    }, _parent3, _scopeId2));
                    _push3(ssrRenderComponent(_component_el_table_column, {
                      prop: "number",
                      label: "\u6570\u91CF",
                      "min-width": "number"
                    }, {
                      default: withCtx(({ row }, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(`<div class="!text-[13px]" data-v-2e9469fb${_scopeId3}>${ssrInterpolate(row.number)}</div>`);
                        } else {
                          return [
                            createVNode("div", { class: "!text-[13px]" }, toDisplayString(row.number), 1)
                          ];
                        }
                      }),
                      _: 2
                    }, _parent3, _scopeId2));
                    _push3(ssrRenderComponent(_component_el_table_column, {
                      prop: "duration",
                      label: "\u8D2D\u4E70\u65F6\u957F",
                      "min-width": "100"
                    }, {
                      default: withCtx(({ row }, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(`<div class="!text-[13px]" data-v-2e9469fb${_scopeId3}>${ssrInterpolate(row.duration)}</div>`);
                        } else {
                          return [
                            createVNode("div", { class: "!text-[13px]" }, toDisplayString(row.duration), 1)
                          ];
                        }
                      }),
                      _: 2
                    }, _parent3, _scopeId2));
                    _push3(ssrRenderComponent(_component_el_table_column, {
                      prop: "renewPrice",
                      label: "\u7EED\u8D39\u4EF7\u683C",
                      "min-width": "120"
                    }, {
                      default: withCtx(({ row }, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(`<div class="!text-base text-blue-600" data-v-2e9469fb${_scopeId3}>${ssrInterpolate(row.renewPrice)}\u5143</div>`);
                        } else {
                          return [
                            createVNode("div", { class: "!text-base text-blue-600" }, toDisplayString(row.renewPrice) + "\u5143", 1)
                          ];
                        }
                      }),
                      _: 2
                    }, _parent3, _scopeId2));
                  } else {
                    return [
                      createVNode(_component_el_table_column, {
                        prop: "productName",
                        label: _ctx.$t("order_detail.product_name"),
                        "min-width": "100"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode("span", { class: "!text-[13px]" }, toDisplayString(row.productName), 1)
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        prop: "type",
                        label: _ctx.$t("order_detail.type"),
                        "min-width": "70"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode("span", { class: "!text-[13px]" }, toDisplayString(row.type), 1)
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      item.upgradeItem ? (openBlock(), createBlock(_component_el_table_column, {
                        key: 0,
                        prop: "upgradeItem",
                        label: "\u5347\u7EA7\u9879\u76EE",
                        "min-width": "100"
                      })) : createCommentVNode("", true),
                      ((_c = item.hostName) == null ? void 0 : _c.length) > 0 && ((_d = item.serverIds) == null ? void 0 : _d.length) > 0 ? (openBlock(), createBlock(_component_el_table_column, {
                        key: 1,
                        label: "\u5173\u8054\u7684\u5B9E\u4F8B",
                        "min-width": "160"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode("div", { class: "flex flex-col gap-2 text-left" }, [
                            (openBlock(true), createBlock(Fragment, null, renderList(row.serverIds, (sid, i) => {
                              return openBlock(), createBlock("span", {
                                key: sid,
                                onClick: ($event) => goServerDetail(sid, row),
                                class: "text-blue-600 cursor-pointer"
                              }, [
                                createVNode("span", { class: "!text-[12px]" }, toDisplayString(row.hostName[i] || "\u672A\u77E5\u4E3B\u673A") + "\uFF08ID: " + toDisplayString(sid) + "\uFF09 ", 1)
                              ], 8, ["onClick"]);
                            }), 128))
                          ])
                        ]),
                        _: 1
                      })) : createCommentVNode("", true),
                      createVNode(_component_el_table_column, {
                        prop: "spec",
                        label: "\u670D\u52A1\u5668\u914D\u7F6E",
                        "min-width": "160"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode("div", { class: "py-[5px] align-top" }, [
                            (openBlock(), createBlock(resolveDynamicComponent(row.spec)))
                          ])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        prop: "systemVersionName",
                        label: "\u64CD\u4F5C\u7CFB\u7EDF"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode("div", { class: "!text-[13px]" }, toDisplayString(row.systemVersionName), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "number",
                        label: "\u6570\u91CF",
                        "min-width": "number"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode("div", { class: "!text-[13px]" }, toDisplayString(row.number), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "duration",
                        label: "\u8D2D\u4E70\u65F6\u957F",
                        "min-width": "100"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode("div", { class: "!text-[13px]" }, toDisplayString(row.duration), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "renewPrice",
                        label: "\u7EED\u8D39\u4EF7\u683C",
                        "min-width": "120"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode("div", { class: "!text-base text-blue-600" }, toDisplayString(row.renewPrice) + "\u5143", 1)
                        ]),
                        _: 1
                      })
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
              if (index !== orderArr.value.length - 1) {
                _push2(ssrRenderComponent(_component_el_divider, null, null, _parent2, _scopeId));
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
            });
            _push2(`<!--]--><div class="text-green-600 font-bold text-[17px] text-right mt-4" data-v-2e9469fb${_scopeId}>\u8BA2\u5355\u5B9E\u4ED8\uFF1A ${ssrInterpolate(payPrice.value)}\u5143</div>`);
          } else {
            return [
              (openBlock(true), createBlock(Fragment, null, renderList(orderArr.value, (item, index) => {
                return openBlock(), createBlock("div", { key: index }, [
                  createVNode(_component_el_table, {
                    size: "small",
                    data: [item]
                  }, {
                    default: withCtx(() => {
                      var _a2, _b;
                      return [
                        createVNode(_component_el_table_column, {
                          prop: "productName",
                          label: _ctx.$t("order_detail.product_name"),
                          "min-width": "100"
                        }, {
                          default: withCtx(({ row }) => [
                            createVNode("span", { class: "!text-[13px]" }, toDisplayString(row.productName), 1)
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        createVNode(_component_el_table_column, {
                          prop: "type",
                          label: _ctx.$t("order_detail.type"),
                          "min-width": "70"
                        }, {
                          default: withCtx(({ row }) => [
                            createVNode("span", { class: "!text-[13px]" }, toDisplayString(row.type), 1)
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        item.upgradeItem ? (openBlock(), createBlock(_component_el_table_column, {
                          key: 0,
                          prop: "upgradeItem",
                          label: "\u5347\u7EA7\u9879\u76EE",
                          "min-width": "100"
                        })) : createCommentVNode("", true),
                        ((_a2 = item.hostName) == null ? void 0 : _a2.length) > 0 && ((_b = item.serverIds) == null ? void 0 : _b.length) > 0 ? (openBlock(), createBlock(_component_el_table_column, {
                          key: 1,
                          label: "\u5173\u8054\u7684\u5B9E\u4F8B",
                          "min-width": "160"
                        }, {
                          default: withCtx(({ row }) => [
                            createVNode("div", { class: "flex flex-col gap-2 text-left" }, [
                              (openBlock(true), createBlock(Fragment, null, renderList(row.serverIds, (sid, i) => {
                                return openBlock(), createBlock("span", {
                                  key: sid,
                                  onClick: ($event) => goServerDetail(sid, row),
                                  class: "text-blue-600 cursor-pointer"
                                }, [
                                  createVNode("span", { class: "!text-[12px]" }, toDisplayString(row.hostName[i] || "\u672A\u77E5\u4E3B\u673A") + "\uFF08ID: " + toDisplayString(sid) + "\uFF09 ", 1)
                                ], 8, ["onClick"]);
                              }), 128))
                            ])
                          ]),
                          _: 1
                        })) : createCommentVNode("", true),
                        createVNode(_component_el_table_column, {
                          prop: "spec",
                          label: "\u670D\u52A1\u5668\u914D\u7F6E",
                          "min-width": "160"
                        }, {
                          default: withCtx(({ row }) => [
                            createVNode("div", { class: "py-[5px] align-top" }, [
                              (openBlock(), createBlock(resolveDynamicComponent(row.spec)))
                            ])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        createVNode(_component_el_table_column, {
                          prop: "systemVersionName",
                          label: "\u64CD\u4F5C\u7CFB\u7EDF"
                        }, {
                          default: withCtx(({ row }) => [
                            createVNode("div", { class: "!text-[13px]" }, toDisplayString(row.systemVersionName), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          prop: "number",
                          label: "\u6570\u91CF",
                          "min-width": "number"
                        }, {
                          default: withCtx(({ row }) => [
                            createVNode("div", { class: "!text-[13px]" }, toDisplayString(row.number), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          prop: "duration",
                          label: "\u8D2D\u4E70\u65F6\u957F",
                          "min-width": "100"
                        }, {
                          default: withCtx(({ row }) => [
                            createVNode("div", { class: "!text-[13px]" }, toDisplayString(row.duration), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          prop: "renewPrice",
                          label: "\u7EED\u8D39\u4EF7\u683C",
                          "min-width": "120"
                        }, {
                          default: withCtx(({ row }) => [
                            createVNode("div", { class: "!text-base text-blue-600" }, toDisplayString(row.renewPrice) + "\u5143", 1)
                          ]),
                          _: 1
                        })
                      ];
                    }),
                    _: 2
                  }, 1032, ["data"]),
                  index !== orderArr.value.length - 1 ? (openBlock(), createBlock(_component_el_divider, { key: 0 })) : createCommentVNode("", true)
                ]);
              }), 128)),
              createVNode("div", { class: "text-green-600 font-bold text-[17px] text-right mt-4" }, "\u8BA2\u5355\u5B9E\u4ED8\uFF1A " + toDisplayString(payPrice.value) + "\u5143", 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$2, {
        isShowOrder: isShowOrder.value,
        detail: detail.value
      }, null, _parent));
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/orderDetail-template/template1-modules/order-detial.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const UserOrderDetial = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-2e9469fb"]]);

export { UserOrderDetial as default };
//# sourceMappingURL=order-detial-COghl2AU.mjs.map
