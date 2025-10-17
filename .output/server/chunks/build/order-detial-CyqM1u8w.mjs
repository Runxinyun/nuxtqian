import { K as _export_sfc, c as useRouter, bl as useRoute, b as useI18n, P as useApiFetch, _ as __nuxt_component_1, O as ElDivider } from './server.mjs';
import { E as ElCard } from './el-card-81zYSk7P.mjs';
import { E as ElTable, a as ElTableColumn } from './el-table-column-BDhzkfhJ.mjs';
import { ref, computed, watchEffect, mergeProps, withCtx, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList } from 'vue/server-renderer';
import _sfc_main$1 from './order-top--do5l9Nj.mjs';
import _sfc_main$2 from './order-bottom-DsMX6XbL.mjs';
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
    watchEffect(async () => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t, _u;
      if (detail.value) {
        console.log(Object.keys((_b = (_a = detail.value) == null ? void 0 : _a.memberServerConfig) == null ? void 0 : _b.serverMap), "HHHHHHHHHHH");
        orderArr.value = [
          {
            productName: t("cloud_server"),
            type: orderTypeMap[(_c = detail.value) == null ? void 0 : _c.orderType],
            spec: `${t("order_detail.network_line")} : ${(_d = detail.value) == null ? void 0 : _d.memberServerConfig.lineName} <br />
CPU : ${(_e = detail.value) == null ? void 0 : _e.memberServerConfig.cpu}\u6838 <br />
${t("order_detail.memory")} : ${(_f = detail.value) == null ? void 0 : _f.memberServerConfig.ram}G<br />
${t("order_detail.bandwidth")} : ${(_g = detail.value) == null ? void 0 : _g.memberServerConfig.bandwidth}M<br />
${t("order_detail.defense")} : ${(_h = detail.value) == null ? void 0 : _h.memberServerConfig.defense}G<br />
${t("order_detail.system_disk")} : ${(_i = detail.value) == null ? void 0 : _i.memberServerConfig.systemDisk}G<br />
${t("order_detail.data_disk")} : ${Array.isArray((_j = detail.value) == null ? void 0 : _j.memberServerConfig.dataDisks) ? (_k = detail.value) == null ? void 0 : _k.memberServerConfig.dataDisks[0] : "0"}G<br />
`,
            duration: (((_l = detail.value) == null ? void 0 : _l.memberServerConfig.duration) || 0) + unitMap[(_m = detail.value) == null ? void 0 : _m.memberServerConfig.unit],
            quantity: ((_n = detail.value) == null ? void 0 : _n.memberServerConfig.number) || 0,
            price: (_o = detail.value) == null ? void 0 : _o.memberServerConfig.payPrice,
            renewPrice: ((_p = detail.value) == null ? void 0 : _p.memberServerConfig.renewPrice) || "\u6682\u65E0\u6570\u636E",
            hostName: Object.values((_r = (_q = detail.value) == null ? void 0 : _q.memberServerConfig) == null ? void 0 : _r.serverMap) || [],
            serverIds: Object.keys((_t = (_s = detail.value) == null ? void 0 : _s.memberServerConfig) == null ? void 0 : _t.serverMap) || [],
            upgradeItem: upgradeItemMap[(_u = detail.value) == null ? void 0 : _u.memberServerConfig.upgradeItem] || null
          }
        ];
      }
    });
    const goServerDetail = async (id) => {
      var _a, _b;
      const serverIds = Object.keys((_b = (_a = detail.value) == null ? void 0 : _a.memberServerConfig) == null ? void 0 : _b.serverMap);
      const { data: res } = await useApiFetch("/member/cloud/server/list", {
        method: "post",
        body: { serverIds }
      });
      if (res.code === 200) {
        console.log(res, "wwwww");
        const item = res.data.find((item2) => item2.id === id);
        console.log(item, "item");
        myPush(
          `/console/server-admin?id=${item.id}&shareIp=${item.shareIp}&lineId=${item.lineId}&availableId=${item.availableId}`
        );
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_1;
      const _component_el_card = ElCard;
      const _component_el_table = ElTable;
      const _component_el_table_column = ElTableColumn;
      const _component_el_divider = ElDivider;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "bg-white pt-5" }, _attrs))} data-v-c83204cc>`);
      _push(ssrRenderComponent(_sfc_main$1, {
        detail: detail.value,
        orderTypeMap,
        payStatusValue: payStatusValue.value
      }, null, _parent));
      _push(`<h2 class="text-gray-800 flex items-center my-4" data-v-c83204cc>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "mdi:server-network",
        class: "w-6 h-6 mr-3 text-blue-500"
      }, null, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("order_detail.cloud_server_config"))}</h2>`);
      _push(ssrRenderComponent(_component_el_card, { shadow: "never" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b;
          if (_push2) {
            _push2(`<!--[-->`);
            ssrRenderList(orderArr.value, (item, index) => {
              _push2(`<div data-v-c83204cc${_scopeId}>`);
              _push2(ssrRenderComponent(_component_el_table, {
                data: [item],
                class: "custom-table"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  var _a2, _b2, _c, _d;
                  if (_push3) {
                    _push3(ssrRenderComponent(_component_el_table_column, {
                      prop: "productName",
                      label: _ctx.$t("order_detail.product_name"),
                      "min-width": "150"
                    }, {
                      default: withCtx(({ row }, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(`<span class="flex items-center" data-v-c83204cc${_scopeId3}>`);
                          _push4(ssrRenderComponent(_component_Icon, {
                            name: "mdi:cloud-outline",
                            class: "w-5 h-5 mr-2 text-indigo-500"
                          }, null, _parent4, _scopeId3));
                          _push4(` ${ssrInterpolate(row.productName)}</span>`);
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
                      _: 2
                    }, _parent3, _scopeId2));
                    _push3(ssrRenderComponent(_component_el_table_column, {
                      prop: "type",
                      label: _ctx.$t("order_detail.type"),
                      "min-width": "100"
                    }, null, _parent3, _scopeId2));
                    if (item.upgradeItem) {
                      _push3(ssrRenderComponent(_component_el_table_column, {
                        prop: "upgradeItem",
                        label: "\u5347\u7EA7\u9879\u76EE",
                        "min-width": "100"
                      }, null, _parent3, _scopeId2));
                    } else {
                      _push3(`<!---->`);
                    }
                    if (((_a2 = item.hostName) == null ? void 0 : _a2.length) > 0 && ((_b2 = item.serverIds) == null ? void 0 : _b2.length) > 0) {
                      _push3(ssrRenderComponent(_component_el_table_column, {
                        label: "\u5173\u8054\u7684\u5B9E\u4F8B",
                        "min-width": "220"
                      }, {
                        default: withCtx(({ row }, _push4, _parent4, _scopeId3) => {
                          if (_push4) {
                            _push4(`<div class="flex flex-col gap-2 text-left" data-v-c83204cc${_scopeId3}><!--[-->`);
                            ssrRenderList(row.serverIds, (sid, i) => {
                              _push4(`<span class="text-primary-500 cursor-pointer" data-v-c83204cc${_scopeId3}><span class="!text-[12px]" data-v-c83204cc${_scopeId3}>${ssrInterpolate(row.hostName[i] || "\u672A\u77E5\u4E3B\u673A")}\uFF08ID: ${ssrInterpolate(sid)}\uFF09 </span></span>`);
                            });
                            _push4(`<!--]--></div>`);
                          } else {
                            return [
                              createVNode("div", { class: "flex flex-col gap-2 text-left" }, [
                                (openBlock(true), createBlock(Fragment, null, renderList(row.serverIds, (sid, i) => {
                                  return openBlock(), createBlock("span", {
                                    key: sid,
                                    onClick: ($event) => goServerDetail(sid),
                                    class: "text-primary-500 cursor-pointer"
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
                      label: _ctx.$t("order_detail.configuration"),
                      "min-width": "200"
                    }, {
                      default: withCtx(({ row }, _push4, _parent4, _scopeId3) => {
                        var _a3;
                        if (_push4) {
                          _push4(`<div class="!text-[12px] text-primary-500" data-v-c83204cc${_scopeId3}>${(_a3 = row.spec) != null ? _a3 : ""}</div>`);
                        } else {
                          return [
                            createVNode("div", {
                              class: "!text-[12px] text-primary-500",
                              innerHTML: row.spec
                            }, null, 8, ["innerHTML"])
                          ];
                        }
                      }),
                      _: 2
                    }, _parent3, _scopeId2));
                    _push3(ssrRenderComponent(_component_el_table_column, {
                      prop: "duration",
                      label: _ctx.$t("order_detail.duration"),
                      "min-width": "100"
                    }, {
                      default: withCtx(({ row }, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(`<div class="!text-base text-primary-500" data-v-c83204cc${_scopeId3}>${ssrInterpolate(row.duration)}</div>`);
                        } else {
                          return [
                            createVNode("div", { class: "!text-base text-primary-500" }, toDisplayString(row.duration), 1)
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
                          _push4(`<div class="!text-base text-success-500" data-v-c83204cc${_scopeId3}>${ssrInterpolate(row.renewPrice)}\u5143</div>`);
                        } else {
                          return [
                            createVNode("div", { class: "!text-base text-success-500" }, toDisplayString(row.renewPrice) + "\u5143", 1)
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
                      item.upgradeItem ? (openBlock(), createBlock(_component_el_table_column, {
                        key: 0,
                        prop: "upgradeItem",
                        label: "\u5347\u7EA7\u9879\u76EE",
                        "min-width": "100"
                      })) : createCommentVNode("", true),
                      ((_c = item.hostName) == null ? void 0 : _c.length) > 0 && ((_d = item.serverIds) == null ? void 0 : _d.length) > 0 ? (openBlock(), createBlock(_component_el_table_column, {
                        key: 1,
                        label: "\u5173\u8054\u7684\u5B9E\u4F8B",
                        "min-width": "220"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode("div", { class: "flex flex-col gap-2 text-left" }, [
                            (openBlock(true), createBlock(Fragment, null, renderList(row.serverIds, (sid, i) => {
                              return openBlock(), createBlock("span", {
                                key: sid,
                                onClick: ($event) => goServerDetail(sid),
                                class: "text-primary-500 cursor-pointer"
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
                        label: _ctx.$t("order_detail.configuration"),
                        "min-width": "200"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode("div", {
                            class: "!text-[12px] text-primary-500",
                            innerHTML: row.spec
                          }, null, 8, ["innerHTML"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        prop: "duration",
                        label: _ctx.$t("order_detail.duration"),
                        "min-width": "100"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode("div", { class: "!text-base text-primary-500" }, toDisplayString(row.duration), 1)
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        prop: "renewPrice",
                        label: "\u7EED\u8D39\u4EF7\u683C",
                        "min-width": "120"
                      }, {
                        default: withCtx(({ row }) => [
                          createVNode("div", { class: "!text-base text-success-500" }, toDisplayString(row.renewPrice) + "\u5143", 1)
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
            _push2(`<!--]--><div class="text-green-600 font-bold text-[17px] text-right mt-4" data-v-c83204cc${_scopeId}> \u8BA2\u5355\u5B9E\u4ED8\uFF1A ${ssrInterpolate((_a = detail.value) == null ? void 0 : _a.memberServerConfig.payPrice)}\u5143 </div>`);
          } else {
            return [
              (openBlock(true), createBlock(Fragment, null, renderList(orderArr.value, (item, index) => {
                return openBlock(), createBlock("div", { key: index }, [
                  createVNode(_component_el_table, {
                    data: [item],
                    class: "custom-table"
                  }, {
                    default: withCtx(() => {
                      var _a2, _b2;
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
                        item.upgradeItem ? (openBlock(), createBlock(_component_el_table_column, {
                          key: 0,
                          prop: "upgradeItem",
                          label: "\u5347\u7EA7\u9879\u76EE",
                          "min-width": "100"
                        })) : createCommentVNode("", true),
                        ((_a2 = item.hostName) == null ? void 0 : _a2.length) > 0 && ((_b2 = item.serverIds) == null ? void 0 : _b2.length) > 0 ? (openBlock(), createBlock(_component_el_table_column, {
                          key: 1,
                          label: "\u5173\u8054\u7684\u5B9E\u4F8B",
                          "min-width": "220"
                        }, {
                          default: withCtx(({ row }) => [
                            createVNode("div", { class: "flex flex-col gap-2 text-left" }, [
                              (openBlock(true), createBlock(Fragment, null, renderList(row.serverIds, (sid, i) => {
                                return openBlock(), createBlock("span", {
                                  key: sid,
                                  onClick: ($event) => goServerDetail(sid),
                                  class: "text-primary-500 cursor-pointer"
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
                          label: _ctx.$t("order_detail.configuration"),
                          "min-width": "200"
                        }, {
                          default: withCtx(({ row }) => [
                            createVNode("div", {
                              class: "!text-[12px] text-primary-500",
                              innerHTML: row.spec
                            }, null, 8, ["innerHTML"])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        createVNode(_component_el_table_column, {
                          prop: "duration",
                          label: _ctx.$t("order_detail.duration"),
                          "min-width": "100"
                        }, {
                          default: withCtx(({ row }) => [
                            createVNode("div", { class: "!text-base text-primary-500" }, toDisplayString(row.duration), 1)
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        createVNode(_component_el_table_column, {
                          prop: "renewPrice",
                          label: "\u7EED\u8D39\u4EF7\u683C",
                          "min-width": "120"
                        }, {
                          default: withCtx(({ row }) => [
                            createVNode("div", { class: "!text-base text-success-500" }, toDisplayString(row.renewPrice) + "\u5143", 1)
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
              createVNode("div", { class: "text-green-600 font-bold text-[17px] text-right mt-4" }, " \u8BA2\u5355\u5B9E\u4ED8\uFF1A " + toDisplayString((_b = detail.value) == null ? void 0 : _b.memberServerConfig.payPrice) + "\u5143 ", 1)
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
const UserOrderDetial = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-c83204cc"]]);

export { UserOrderDetial as default };
//# sourceMappingURL=order-detial-CyqM1u8w.mjs.map
