import { E as ElCard } from './el-card-94GB1wDY.mjs';
import { y as _export_sfc, C as ElButton, E as ElIcon, _ as __nuxt_component_1, D as ElDivider } from './server.mjs';
import { E as ElSelect, a as ElOption } from './el-select-DOniwxXs.mjs';
import { E as ElInput } from './el-input-BhZ6fvEk.mjs';
import { E as ElTable, a as ElTableColumn } from './el-table-column-BkyaW7XL.mjs';
import { E as ElPagination } from './el-pagination-Ca6Fhfem.mjs';
import { useSSRContext, defineComponent, mergeProps, withCtx, unref, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, Fragment, renderList } from 'vue';
import { ssrRenderComponent, ssrInterpolate, ssrRenderList } from 'vue/server-renderer';
import { c as confStore } from './index-B4zOQM2m.mjs';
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
import './index-C6zJH-Jw.mjs';
import './index-CGPBKP_C.mjs';
import './strings-DNtGygIW.mjs';
import './castArray-Dfo_ADyP.mjs';
import './isEqual-Chh7Ecs0.mjs';
import './_Uint8Array-C7FRi0l3.mjs';
import './index-BiEK2N6p.mjs';
import './event-BZTOGHfp.mjs';
import './debounce-B3ndU3Ve.mjs';
import './_baseIteratee-CYvBussD.mjs';
import './index-BIIfFMRH.mjs';
import './typescript-D6L75muK.mjs';
import './index-DCTrhFOz.mjs';
import './_initCloneObject-VMQKJv05.mjs';
import './el-checkbox-DsqPyu9T.mjs';
import './NetworkConfiguration-dialog-CWlRvQ5p.mjs';
import './el-form-item-C2ZU9JBm.mjs';
import './_baseClone-CkAo-7x7.mjs';
import './el-input-number-71Vz3fBY.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "m7",
  __ssrInlineRender: true,
  setup(__props) {
    const conf = confStore();
    const handleSizeChange = (val) => {
      console.log(`${val} items per page`);
    };
    const handleCurrentChange = (val) => {
      console.log(`current page: ${val}`);
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_card = ElCard;
      const _component_el_button = ElButton;
      const _component_el_icon = ElIcon;
      const _component_Icon = __nuxt_component_1;
      const _component_el_select = ElSelect;
      const _component_el_option = ElOption;
      const _component_el_input = ElInput;
      const _component_el_divider = ElDivider;
      const _component_el_table = ElTable;
      const _component_el_table_column = ElTableColumn;
      const _component_el_pagination = ElPagination;
      _push(ssrRenderComponent(_component_el_card, mergeProps({ class: "flex-1" }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="m7box" data-v-835d99d8${_scopeId}><div class="m7t grid grid-cols-1 md:grid-cols-5 gap-3 flex-wrap" data-v-835d99d8${_scopeId}>`);
            _push2(ssrRenderComponent(_component_el_button, {
              onClick: unref(conf).addConfig,
              class: "m7btn",
              type: "primary"
            }, {
              icon: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_icon, null, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(ssrRenderComponent(_component_Icon, { name: "ion-shield-outline" }, null, _parent4, _scopeId3));
                      } else {
                        return [
                          createVNode(_component_Icon, { name: "ion-shield-outline" })
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(_component_Icon, { name: "ion-shield-outline" })
                      ]),
                      _: 1
                    })
                  ];
                }
              }),
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` ${ssrInterpolate(_ctx.$t("m7.add_config"))}`);
                } else {
                  return [
                    createTextVNode(" " + toDisplayString(_ctx.$t("m7.add_config")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<!--[-->`);
            ssrRenderList(unref(conf).topData.select, (item, index) => {
              _push2(ssrRenderComponent(_component_el_select, {
                key: index,
                modelValue: item.v0,
                "onUpdate:modelValue": ($event) => item.v0 = $event,
                placeholder: item.placeholder
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<!--[-->`);
                    ssrRenderList(item.Options, (item1, index1) => {
                      _push3(ssrRenderComponent(_component_el_option, {
                        key: index1,
                        label: item1.label,
                        value: item1.value
                      }, null, _parent3, _scopeId2));
                    });
                    _push3(`<!--]-->`);
                  } else {
                    return [
                      (openBlock(true), createBlock(Fragment, null, renderList(item.Options, (item1, index1) => {
                        return openBlock(), createBlock(_component_el_option, {
                          key: index1,
                          label: item1.label,
                          value: item1.value
                        }, null, 8, ["label", "value"]);
                      }), 128))
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
            });
            _push2(`<!--]-->`);
            _push2(ssrRenderComponent(_component_el_input, {
              modelValue: unref(conf).topData.inputV,
              "onUpdate:modelValue": ($event) => unref(conf).topData.inputV = $event,
              placeholder: _ctx.$t("m7.enter_search_keyword")
            }, {
              append: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_button, {
                    class: "m7btn",
                    type: "primary"
                  }, {
                    icon: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(ssrRenderComponent(_component_el_icon, null, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(ssrRenderComponent(_component_Icon, { name: "oui:search" }, null, _parent5, _scopeId4));
                            } else {
                              return [
                                createVNode(_component_Icon, { name: "oui:search" })
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                      } else {
                        return [
                          createVNode(_component_el_icon, null, {
                            default: withCtx(() => [
                              createVNode(_component_Icon, { name: "oui:search" })
                            ]),
                            _: 1
                          })
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_button, {
                      class: "m7btn",
                      type: "primary"
                    }, {
                      icon: withCtx(() => [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(_component_Icon, { name: "oui:search" })
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    })
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div>`);
            _push2(ssrRenderComponent(_component_el_divider, null, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table, {
              data: unref(conf).tableData,
              border: "",
              style: { "width": "100%" }
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_table_column, {
                    prop: "v0",
                    label: _ctx.$t("m7.protocol_type")
                  }, null, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_el_table_column, {
                    prop: "v1",
                    label: _ctx.$t("m7.direction")
                  }, null, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_el_table_column, {
                    prop: "v2",
                    label: _ctx.$t("m7.strategy")
                  }, null, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_el_table_column, {
                    prop: "v3",
                    label: _ctx.$t("m7.port")
                  }, null, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_el_table_column, {
                    prop: "v4",
                    label: "IP"
                  }, null, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_el_table_column, {
                    prop: "v5",
                    label: _ctx.$t("m7.priority")
                  }, null, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_el_table_column, {
                    prop: "v6",
                    label: _ctx.$t("m7.operation")
                  }, {
                    default: withCtx(({ row }, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(ssrRenderComponent(_component_el_button, { type: "danger" }, {
                          default: withCtx((_3, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(`${ssrInterpolate(_ctx.$t("m7.delete"))}`);
                            } else {
                              return [
                                createTextVNode(toDisplayString(_ctx.$t("m7.delete")), 1)
                              ];
                            }
                          }),
                          _: 2
                        }, _parent4, _scopeId3));
                      } else {
                        return [
                          createVNode(_component_el_button, { type: "danger" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t("m7.delete")), 1)
                            ]),
                            _: 1
                          })
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_table_column, {
                      prop: "v0",
                      label: _ctx.$t("m7.protocol_type")
                    }, null, 8, ["label"]),
                    createVNode(_component_el_table_column, {
                      prop: "v1",
                      label: _ctx.$t("m7.direction")
                    }, null, 8, ["label"]),
                    createVNode(_component_el_table_column, {
                      prop: "v2",
                      label: _ctx.$t("m7.strategy")
                    }, null, 8, ["label"]),
                    createVNode(_component_el_table_column, {
                      prop: "v3",
                      label: _ctx.$t("m7.port")
                    }, null, 8, ["label"]),
                    createVNode(_component_el_table_column, {
                      prop: "v4",
                      label: "IP"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "v5",
                      label: _ctx.$t("m7.priority")
                    }, null, 8, ["label"]),
                    createVNode(_component_el_table_column, {
                      prop: "v6",
                      label: _ctx.$t("m7.operation")
                    }, {
                      default: withCtx(({ row }) => [
                        createVNode(_component_el_button, { type: "danger" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(_ctx.$t("m7.delete")), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["label"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_divider, null, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_pagination, {
              "current-page": unref(conf).pageObj.currentPage,
              "onUpdate:currentPage": ($event) => unref(conf).pageObj.currentPage = $event,
              "page-size": unref(conf).pageObj.pageSize,
              "onUpdate:pageSize": ($event) => unref(conf).pageObj.pageSize = $event,
              "page-sizes": [12, 24, 36, 48],
              layout: "total, sizes, prev, pager, next, jumper",
              total: unref(conf).pageObj.total,
              onSizeChange: handleSizeChange,
              onCurrentChange: handleCurrentChange
            }, null, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "m7box" }, [
                createVNode("div", { class: "m7t grid grid-cols-1 md:grid-cols-5 gap-3 flex-wrap" }, [
                  createVNode(_component_el_button, {
                    onClick: unref(conf).addConfig,
                    class: "m7btn",
                    type: "primary"
                  }, {
                    icon: withCtx(() => [
                      createVNode(_component_el_icon, null, {
                        default: withCtx(() => [
                          createVNode(_component_Icon, { name: "ion-shield-outline" })
                        ]),
                        _: 1
                      })
                    ]),
                    default: withCtx(() => [
                      createTextVNode(" " + toDisplayString(_ctx.$t("m7.add_config")), 1)
                    ]),
                    _: 1
                  }, 8, ["onClick"]),
                  (openBlock(true), createBlock(Fragment, null, renderList(unref(conf).topData.select, (item, index) => {
                    return openBlock(), createBlock(_component_el_select, {
                      key: index,
                      modelValue: item.v0,
                      "onUpdate:modelValue": ($event) => item.v0 = $event,
                      placeholder: item.placeholder
                    }, {
                      default: withCtx(() => [
                        (openBlock(true), createBlock(Fragment, null, renderList(item.Options, (item1, index1) => {
                          return openBlock(), createBlock(_component_el_option, {
                            key: index1,
                            label: item1.label,
                            value: item1.value
                          }, null, 8, ["label", "value"]);
                        }), 128))
                      ]),
                      _: 2
                    }, 1032, ["modelValue", "onUpdate:modelValue", "placeholder"]);
                  }), 128)),
                  createVNode(_component_el_input, {
                    modelValue: unref(conf).topData.inputV,
                    "onUpdate:modelValue": ($event) => unref(conf).topData.inputV = $event,
                    placeholder: _ctx.$t("m7.enter_search_keyword")
                  }, {
                    append: withCtx(() => [
                      createVNode(_component_el_button, {
                        class: "m7btn",
                        type: "primary"
                      }, {
                        icon: withCtx(() => [
                          createVNode(_component_el_icon, null, {
                            default: withCtx(() => [
                              createVNode(_component_Icon, { name: "oui:search" })
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                ]),
                createVNode(_component_el_divider),
                createVNode(_component_el_table, {
                  data: unref(conf).tableData,
                  border: "",
                  style: { "width": "100%" }
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      prop: "v0",
                      label: _ctx.$t("m7.protocol_type")
                    }, null, 8, ["label"]),
                    createVNode(_component_el_table_column, {
                      prop: "v1",
                      label: _ctx.$t("m7.direction")
                    }, null, 8, ["label"]),
                    createVNode(_component_el_table_column, {
                      prop: "v2",
                      label: _ctx.$t("m7.strategy")
                    }, null, 8, ["label"]),
                    createVNode(_component_el_table_column, {
                      prop: "v3",
                      label: _ctx.$t("m7.port")
                    }, null, 8, ["label"]),
                    createVNode(_component_el_table_column, {
                      prop: "v4",
                      label: "IP"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "v5",
                      label: _ctx.$t("m7.priority")
                    }, null, 8, ["label"]),
                    createVNode(_component_el_table_column, {
                      prop: "v6",
                      label: _ctx.$t("m7.operation")
                    }, {
                      default: withCtx(({ row }) => [
                        createVNode(_component_el_button, { type: "danger" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(_ctx.$t("m7.delete")), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["label"])
                  ]),
                  _: 1
                }, 8, ["data"]),
                createVNode(_component_el_divider),
                createVNode(_component_el_pagination, {
                  "current-page": unref(conf).pageObj.currentPage,
                  "onUpdate:currentPage": ($event) => unref(conf).pageObj.currentPage = $event,
                  "page-size": unref(conf).pageObj.pageSize,
                  "onUpdate:pageSize": ($event) => unref(conf).pageObj.pageSize = $event,
                  "page-sizes": [12, 24, 36, 48],
                  layout: "total, sizes, prev, pager, next, jumper",
                  total: unref(conf).pageObj.total,
                  onSizeChange: handleSizeChange,
                  onCurrentChange: handleCurrentChange
                }, null, 8, ["current-page", "onUpdate:currentPage", "page-size", "onUpdate:pageSize", "total"])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m7.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const m7 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-835d99d8"]]);

export { m7 as default };
//# sourceMappingURL=m7-C-dHqkU_.mjs.map
