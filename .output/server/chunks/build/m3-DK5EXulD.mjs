import { E as ElCard } from './el-card-DzSmXEvp.mjs';
import __nuxt_component_1 from './index-DWIXlG0p.mjs';
import { E as ElTable, a as ElTableColumn } from './el-table-column-BRoFh65m.mjs';
import { E as ElButton } from './index-DAGKwXun.mjs';
import { E as ElDivider } from './el-divider-rqPm_q6D.mjs';
import { E as ElPagination } from './el-pagination-BaEql8Eh.mjs';
import { _ as _export_sfc, aC as useApiFetch } from './server.mjs';
import { ref, useSSRContext, defineComponent, reactive, mergeProps, withCtx, createVNode, createTextVNode, toDisplayString, unref } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
import { defineStore } from 'pinia';
import { u as useResource } from './resource-Ddf4o7sG.mjs';
import _sfc_main$2 from './Bandwidth-chart-nxHFeNr8.mjs';
import _sfc_main$1 from './spherical-chart-C-E9r6gF.mjs';
import { r as resorceStore } from './index-CQ0gYqpg.mjs';
import { useRouter, useRoute } from 'vue-router';
import './plugin-vue_export-helper-BqDg8bah.mjs';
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
import 'dayjs';
import 'dayjs/plugin/updateLocale.js';
import 'dayjs/plugin/relativeTime.js';
import 'dayjs/plugin/utc.js';
import './index-BfM4eD_2.mjs';
import './index-Bsw34X3V.mjs';
import './index-dSYMWh-4.mjs';
import './el-popper-UPN36dDp.mjs';
import './aria-DJRDfGoO.mjs';
import './constants-BXBCHRH4.mjs';
import './_Uint8Array-CxafHmq4.mjs';
import './_initCloneObject-B9cAjTKq.mjs';
import './el-tag-vYF2MPYm.mjs';
import './isEqual-qD6b9msF.mjs';
import './debounce-D9AigEKf.mjs';
import './el-checkbox-R6CjLTlN.mjs';
import './event-BZTOGHfp.mjs';
import './use-form-common-props-CxP3g5hW.mjs';
import './index-DoDd4e0d.mjs';
import './index-Dm_qHIsL.mjs';
import './icon-DoeDBwWE.mjs';
import './el-select-C9Zu0mw9.mjs';
import './strings-d2KAfGq4.mjs';
import './castArray-CQ4bESEE.mjs';
import './index-ClO4LGYP.mjs';
import './typescript-D6L75muK.mjs';
import './el-input-hM2Q5bPN.mjs';
import './index-DQ763byL.mjs';
import './index-DGORNb70.mjs';
import './el-loading-BQaGl9Fa.mjs';

const netStore = defineStore("net", () => {
  let ipList = ref([
    {
      // ip
      ip: "150.138.78.221",
      // 子网掩码
      mask: "255.255.255.0",
      // 网关
      gateway: "150.138.78.1",
      // 是否是主IP
      isMain: true
    }
  ]);
  let privateIpList = ref([
    {
      // ip
      ip: "150.138.78.221",
      // 子网掩码
      mask: "255.255.255.0",
      // 网关
      gateway: "150.138.78.1"
    }
  ]);
  const getNetPageH = async (data) => {
    const res = await useApiFetch("/member/server/ip/page", { params: data });
    return res;
  };
  return { ipList, privateIpList, getNetPageH };
});
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "m3",
  __ssrInlineRender: true,
  setup(__props) {
    const net = netStore();
    const resource = resorceStore();
    useRouter();
    const route = useRoute();
    const { timeArr, upNet, upLine, downLine } = useResource(() => resource.getResourceData(route.query.id), 1);
    const size = ref("small");
    let t1Data = ref([]);
    let t2Data = ref([]);
    let t1Total = ref(0);
    let t2Total = ref(0);
    let t1 = reactive({
      current: 1,
      size: 10,
      serverId: route.query.id,
      type: "PUBLIC"
    });
    let t2 = reactive({
      current: 1,
      size: 10,
      serverId: route.query.id,
      type: "PRIVATE"
    });
    const getPublicPage = async () => {
      const { data: res } = await net.getNetPageH(t1);
      if (res.code === 200) {
        console.log(res, "?????????");
        t1Data.value = res.data.records.map((item) => {
          return {
            v0: item.id || "\u6682\u65E0\u6570\u636E",
            v1: item.ip || "\u6682\u65E0\u6570\u636E",
            v2: item.mask || "\u6682\u65E0\u6570\u636E",
            v3: item.gateway || "\u6682\u65E0\u6570\u636E",
            v4: item.isMain === 1 ? "\u4E3BIP" : "\u526FIP"
          };
        });
        t1Total.value = res.data.total;
      }
    };
    const getPrivatePage = async () => {
      const { data: res } = await net.getNetPageH(t2);
      if (res.code === 200) {
        console.log(res, "?????????");
        t2Data.value = res.data.records.map((item) => {
          return {
            v0: item.id || "\u6682\u65E0\u6570\u636E",
            v1: item.ip || "\u6682\u65E0\u6570\u636E",
            v2: item.mask || "\u6682\u65E0\u6570\u636E",
            v3: item.gateway || "\u6682\u65E0\u6570\u636E",
            v4: item.isMain === 1 ? "\u4E3BIP" : "\u526FIP"
          };
        });
        t2Total.value = res.data.total;
      }
    };
    const handleSizeChange1 = (val) => {
      console.log(`${val} items per page`);
      t1.size = val;
      getPublicPage();
    };
    const handleCurrentChange1 = (val) => {
      console.log(`current page: ${val}`);
      t1.current = val;
      getPublicPage();
    };
    const handleSizeChange2 = (val) => {
      console.log(`${val} items per page`);
      t2.size = val;
      getPrivatePage();
    };
    const handleCurrentChange2 = (val) => {
      console.log(`current page: ${val}`);
      t2.current = val;
      getPrivatePage();
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_card = ElCard;
      const _component_Icon = __nuxt_component_1;
      const _component_el_table = ElTable;
      const _component_el_table_column = ElTableColumn;
      const _component_el_button = ElButton;
      const _component_el_divider = ElDivider;
      const _component_el_pagination = ElPagination;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "network" }, _attrs))} data-v-ca9c104e><div class="netT grid grid-cols-1 md:grid-cols-3 gap-4" data-v-ca9c104e>`);
      _push(ssrRenderComponent(_component_el_card, {
        shadow: "never",
        class: "h-full sm:col-span-2"
      }, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="flex spanx" data-v-ca9c104e${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, { name: "mdi:format-list-bulleted" }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(_ctx.$t("m3.public_ip_list"))}</span>`);
          } else {
            return [
              createVNode("span", { class: "flex spanx" }, [
                createVNode(_component_Icon, { name: "mdi:format-list-bulleted" }),
                createTextVNode(" " + toDisplayString(_ctx.$t("m3.public_ip_list")), 1)
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="chartbox" data-v-ca9c104e${_scopeId}>`);
            _push2(ssrRenderComponent(_component_el_table, {
              height: "250",
              data: unref(t1Data),
              style: { "width": "100%" }
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_table_column, {
                    prop: "v0",
                    label: "ID"
                  }, null, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_el_table_column, {
                    prop: "v1",
                    label: "IP"
                  }, {
                    default: withCtx(({ row }, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<div class="flex" data-v-ca9c104e${_scopeId3}>`);
                        _push4(ssrRenderComponent(_component_el_button, {
                          class: "!p-0",
                          text: ""
                        }, {
                          default: withCtx((_3, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(`${ssrInterpolate(row.v1)}`);
                            } else {
                              return [
                                createTextVNode(toDisplayString(row.v1), 1)
                              ];
                            }
                          }),
                          _: 2
                        }, _parent4, _scopeId3));
                        _push4(ssrRenderComponent(_component_el_button, {
                          size: "small",
                          plain: "",
                          type: "primary"
                        }, {
                          default: withCtx((_3, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(`${ssrInterpolate(row.v4)}`);
                            } else {
                              return [
                                createTextVNode(toDisplayString(row.v4), 1)
                              ];
                            }
                          }),
                          _: 2
                        }, _parent4, _scopeId3));
                        _push4(`</div>`);
                      } else {
                        return [
                          createVNode("div", { class: "flex" }, [
                            createVNode(_component_el_button, {
                              class: "!p-0",
                              text: ""
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(row.v1), 1)
                              ]),
                              _: 2
                            }, 1024),
                            createVNode(_component_el_button, {
                              size: "small",
                              plain: "",
                              type: "primary"
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(row.v4), 1)
                              ]),
                              _: 2
                            }, 1024)
                          ])
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_el_table_column, {
                    prop: "v2",
                    label: _ctx.$t("m3.subnet_mask_1")
                  }, null, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_el_table_column, {
                    prop: "v3",
                    label: _ctx.$t("m3.gateway_1")
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_table_column, {
                      prop: "v0",
                      label: "ID"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "v1",
                      label: "IP"
                    }, {
                      default: withCtx(({ row }) => [
                        createVNode("div", { class: "flex" }, [
                          createVNode(_component_el_button, {
                            class: "!p-0",
                            text: ""
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(row.v1), 1)
                            ]),
                            _: 2
                          }, 1024),
                          createVNode(_component_el_button, {
                            size: "small",
                            plain: "",
                            type: "primary"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(row.v4), 1)
                            ]),
                            _: 2
                          }, 1024)
                        ])
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "v2",
                      label: _ctx.$t("m3.subnet_mask_1")
                    }, null, 8, ["label"]),
                    createVNode(_component_el_table_column, {
                      prop: "v3",
                      label: _ctx.$t("m3.gateway_1")
                    }, null, 8, ["label"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_divider, { style: { "margin": "15px 0" } }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_pagination, {
              "current-page": unref(t1).current,
              "onUpdate:currentPage": ($event) => unref(t1).current = $event,
              "page-size": unref(t1).size,
              "onUpdate:pageSize": ($event) => unref(t1).size = $event,
              "page-sizes": [12, 24, 36, 48],
              size: size.value,
              layout: "total, sizes, prev, pager, next, jumper",
              total: unref(t1Total),
              onSizeChange: handleSizeChange1,
              onCurrentChange: handleCurrentChange1
            }, null, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "chartbox" }, [
                createVNode(_component_el_table, {
                  height: "250",
                  data: unref(t1Data),
                  style: { "width": "100%" }
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      prop: "v0",
                      label: "ID"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "v1",
                      label: "IP"
                    }, {
                      default: withCtx(({ row }) => [
                        createVNode("div", { class: "flex" }, [
                          createVNode(_component_el_button, {
                            class: "!p-0",
                            text: ""
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(row.v1), 1)
                            ]),
                            _: 2
                          }, 1024),
                          createVNode(_component_el_button, {
                            size: "small",
                            plain: "",
                            type: "primary"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(row.v4), 1)
                            ]),
                            _: 2
                          }, 1024)
                        ])
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "v2",
                      label: _ctx.$t("m3.subnet_mask_1")
                    }, null, 8, ["label"]),
                    createVNode(_component_el_table_column, {
                      prop: "v3",
                      label: _ctx.$t("m3.gateway_1")
                    }, null, 8, ["label"])
                  ]),
                  _: 1
                }, 8, ["data"]),
                createVNode(_component_el_divider, { style: { "margin": "15px 0" } }),
                createVNode(_component_el_pagination, {
                  "current-page": unref(t1).current,
                  "onUpdate:currentPage": ($event) => unref(t1).current = $event,
                  "page-size": unref(t1).size,
                  "onUpdate:pageSize": ($event) => unref(t1).size = $event,
                  "page-sizes": [12, 24, 36, 48],
                  size: size.value,
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: unref(t1Total),
                  onSizeChange: handleSizeChange1,
                  onCurrentChange: handleCurrentChange1
                }, null, 8, ["current-page", "onUpdate:currentPage", "page-size", "onUpdate:pageSize", "size", "total"])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_el_card, {
        shadow: "never",
        class: "h-full sm:col-span-1"
      }, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="flex spanx" data-v-ca9c104e${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, { name: "mdi:swap-horizontal-bold" }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(_ctx.$t("m3.bandwidth"))}</span>`);
          } else {
            return [
              createVNode("span", { class: "flex spanx" }, [
                createVNode(_component_Icon, { name: "mdi:swap-horizontal-bold" }),
                createTextVNode(" " + toDisplayString(_ctx.$t("m3.bandwidth")), 1)
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="chartbox" data-v-ca9c104e${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$1, { upNet: unref(upNet) }, null, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "chartbox" }, [
                createVNode(_sfc_main$1, { upNet: unref(upNet) }, null, 8, ["upNet"])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="netB grid grid-cols-1 md:grid-cols-3 gap-4" data-v-ca9c104e>`);
      _push(ssrRenderComponent(_component_el_card, {
        shadow: "never",
        class: "h-full sm:col-span-2"
      }, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="flex spanx" data-v-ca9c104e${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, { name: "mdi:shield-network" }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(_ctx.$t("m3.private_ip_list"))}</span>`);
          } else {
            return [
              createVNode("span", { class: "flex spanx" }, [
                createVNode(_component_Icon, { name: "mdi:shield-network" }),
                createTextVNode(" " + toDisplayString(_ctx.$t("m3.private_ip_list")), 1)
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="chartbox" data-v-ca9c104e${_scopeId}>`);
            _push2(ssrRenderComponent(_component_el_table, {
              height: "250",
              data: unref(t2Data),
              style: { "width": "100%" }
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_table_column, {
                    prop: "v0",
                    label: "ID"
                  }, null, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_el_table_column, {
                    prop: "v1",
                    label: "IP"
                  }, null, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_el_table_column, {
                    prop: "v2",
                    label: _ctx.$t("m3.subnet_mask_2")
                  }, null, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_el_table_column, {
                    prop: "v3",
                    label: _ctx.$t("m3.gateway_2")
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_table_column, {
                      prop: "v0",
                      label: "ID"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "v1",
                      label: "IP"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "v2",
                      label: _ctx.$t("m3.subnet_mask_2")
                    }, null, 8, ["label"]),
                    createVNode(_component_el_table_column, {
                      prop: "v3",
                      label: _ctx.$t("m3.gateway_2")
                    }, null, 8, ["label"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_divider, { style: { "margin": "15px 0" } }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_pagination, {
              "current-page": unref(t2).current,
              "onUpdate:currentPage": ($event) => unref(t2).current = $event,
              "page-size": unref(t2).size,
              "onUpdate:pageSize": ($event) => unref(t2).size = $event,
              "page-sizes": [12, 24, 36, 48],
              size: size.value,
              layout: "total, sizes, prev, pager, next, jumper",
              total: unref(t2Total),
              onSizeChange: handleSizeChange2,
              onCurrentChange: handleCurrentChange2
            }, null, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "chartbox" }, [
                createVNode(_component_el_table, {
                  height: "250",
                  data: unref(t2Data),
                  style: { "width": "100%" }
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      prop: "v0",
                      label: "ID"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "v1",
                      label: "IP"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "v2",
                      label: _ctx.$t("m3.subnet_mask_2")
                    }, null, 8, ["label"]),
                    createVNode(_component_el_table_column, {
                      prop: "v3",
                      label: _ctx.$t("m3.gateway_2")
                    }, null, 8, ["label"])
                  ]),
                  _: 1
                }, 8, ["data"]),
                createVNode(_component_el_divider, { style: { "margin": "15px 0" } }),
                createVNode(_component_el_pagination, {
                  "current-page": unref(t2).current,
                  "onUpdate:currentPage": ($event) => unref(t2).current = $event,
                  "page-size": unref(t2).size,
                  "onUpdate:pageSize": ($event) => unref(t2).size = $event,
                  "page-sizes": [12, 24, 36, 48],
                  size: size.value,
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: unref(t2Total),
                  onSizeChange: handleSizeChange2,
                  onCurrentChange: handleCurrentChange2
                }, null, 8, ["current-page", "onUpdate:currentPage", "page-size", "onUpdate:pageSize", "size", "total"])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_el_card, {
        shadow: "never",
        class: "h-full sm:col-span-1"
      }, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="flex spanx" data-v-ca9c104e${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, { name: "mdi:chart-bar" }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(_ctx.$t("m3.traffic_usage"))}</span>`);
          } else {
            return [
              createVNode("span", { class: "flex spanx" }, [
                createVNode(_component_Icon, { name: "mdi:chart-bar" }),
                createTextVNode(" " + toDisplayString(_ctx.$t("m3.traffic_usage")), 1)
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="chartbox" data-v-ca9c104e${_scopeId}>`);
            _push2(ssrRenderComponent(_sfc_main$2, {
              upLine: unref(upLine),
              downLine: unref(downLine)
            }, null, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "chartbox" }, [
                createVNode(_sfc_main$2, {
                  upLine: unref(upLine),
                  downLine: unref(downLine)
                }, null, 8, ["upLine", "downLine"])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/server-admin-template/template1-modules/server-admin-index-modules/m3.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const m3 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-ca9c104e"]]);

export { m3 as default };
//# sourceMappingURL=m3-DK5EXulD.mjs.map
