import { E as ElCard } from './el-card-DzSmXEvp.mjs';
import { E as ElButton } from './index-PNCOgS_o.mjs';
import { E as ElIcon } from './index-BHfNRVO3.mjs';
import __nuxt_component_1 from './index-DWIXlG0p.mjs';
import { E as ElSelect, a as ElOption } from './el-select-BPQlIxTt.mjs';
import { E as ElInput } from './el-input-BNDntKw0.mjs';
import { E as ElDivider } from './el-divider-rqPm_q6D.mjs';
import { E as ElTable, a as ElTableColumn } from './el-table-column-BT-N5X0Q.mjs';
import { E as ElPagination } from './el-pagination-kqJD0a1s.mjs';
import { _ as _export_sfc } from './server.mjs';
import { reactive, ref, useSSRContext, h, defineComponent, mergeProps, withCtx, unref, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, Fragment, renderList } from 'vue';
import { ssrRenderComponent, ssrInterpolate, ssrRenderList } from 'vue/server-renderer';
import { defineStore } from 'pinia';
import NetworkConfiguration from './NetworkConfiguration-dialog-Cg-Dkcrm.mjs';
import './plugin-vue_export-helper-BqDg8bah.mjs';
import './index-dH96lBgG.mjs';
import './use-form-common-props-CC3LSvq9.mjs';
import './constants-BXBCHRH4.mjs';
import './icon-CuxPGMYe.mjs';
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
import './el-popper-CQsfiySM.mjs';
import './index-5xE9ffd3.mjs';
import './aria-DJRDfGoO.mjs';
import './index-Czm_4dsy.mjs';
import './index-CC9P-XPQ.mjs';
import './strings-BM6rn5bN.mjs';
import './castArray-B4NqdzRs.mjs';
import './isEqual-CLX_Tx8i.mjs';
import './_Uint8Array-Dgs1Eo5m.mjs';
import './index-DIc9CGeI.mjs';
import './event-BZTOGHfp.mjs';
import './debounce-C3sYCFTN.mjs';
import './_baseIteratee-BGwjWxGZ.mjs';
import './index-Ljao8dGX.mjs';
import './typescript-D6L75muK.mjs';
import './_initCloneObject-DE465wtn.mjs';
import './el-checkbox-eQDujLsw.mjs';
import './el-form-item-QT6sCr7_.mjs';
import './_baseClone--WFQqzi1.mjs';
import './el-input-number-BCoJU65e.mjs';

const confStore = defineStore("conf", () => {
  let topData = reactive({
    select: [
      {
        v0: null,
        Options: [
          {
            label: "\u51FA",
            value: "\u51FA"
          },
          {
            label: "\u5165",
            value: "\u5165"
          }
        ],
        placeholder: "\u8BF7\u9009\u62E9\u89C4\u5219\u65B9\u5411"
      },
      {
        v0: null,
        Options: [
          {
            label: "\u5141\u8BB8",
            value: "\u5141\u8BB8"
          },
          {
            label: "\u62D2\u7EDD",
            value: "\u62D2\u7EDD"
          }
        ],
        placeholder: "\u8BF7\u9009\u62E9\u89C4\u5219\u6388\u6743\u7B56\u7565"
      },
      {
        v0: null,
        Options: [
          {
            label: "\u5168\u90E8\u534F\u8BAE",
            value: "\u5168\u90E8\u534F\u8BAE"
          },
          {
            label: "TCP",
            value: "TCP"
          },
          {
            label: "UDP",
            value: "UDP"
          },
          {
            label: "ICMP",
            value: "ICMP"
          }
        ],
        placeholder: "\u8BF7\u9009\u62E9\u534F\u8BAE\u7C7B\u578B"
      }
    ],
    inputV: ""
  });
  const tableData = ref([]);
  let pageObj = reactive({
    currentPage: 1,
    pageSize: 100,
    total: 50
  });
  const addConfig = () => {
    (void 0).$messagebox({
      title: "\u6DFB\u52A0\u7B56\u7565",
      message: h(NetworkConfiguration),
      showCancelButton: true,
      confirmButtonText: "\u786E\u8BA4\u6DFB\u52A0",
      cancelButtonText: "\u53D6\u6D88",
      customClass: "message-box-custom-class",
      beforeClose: async (action, instance, done) => {
        if (action === "confirm") {
          console.log(instance.message.component.exposed.ruleFormRef);
          const rs = await new Promise((resolve, reject) => {
            instance.message.component.exposed.ruleFormRef.value.validate((valid, fields) => {
              var _a;
              if (valid) {
                resolve(true);
              } else {
                (_a = (void 0).$message) == null ? void 0 : _a.error("\u8BF7\u68C0\u67E5\u8868\u5355\u662F\u5426\u586B\u5199\u6B63\u786E");
                resolve(false);
              }
            });
          });
          if (rs) {
            instance.confirmButtonLoading = true;
            instance.confirmButtonText = "Loading...";
            const a = new Promise((resolve, reject) => {
              setTimeout(() => {
                resolve("success");
              }, 5e3);
            });
            await a;
            instance.confirmButtonLoading = false;
            done();
          }
        } else {
          done();
        }
      }
    });
  };
  return { pageObj, topData, tableData, addConfig };
});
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
            _push2(`<div class="m7box" data-v-ad61bb10${_scopeId}><div class="m7t grid grid-cols-1 md:grid-cols-5 gap-3 flex-wrap" data-v-ad61bb10${_scopeId}>`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/server-admin-template/template1-modules/server-admin-index-modules/m7.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const m7 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-ad61bb10"]]);

export { m7 as default };
//# sourceMappingURL=m7-BB7rXMEP.mjs.map
