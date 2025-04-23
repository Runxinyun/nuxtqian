import __nuxt_component_1 from './index-DWIXlG0p.mjs';
import { E as ElCard } from './el-card-DzSmXEvp.mjs';
import { E as ElTable, a as ElTableColumn } from './el-table-column-BT-N5X0Q.mjs';
import { aH as useI18n } from './server.mjs';
import { defineComponent, ref, reactive, h, mergeProps, withCtx, createVNode, resolveDynamicComponent, openBlock, createBlock, unref, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderVNode, ssrInterpolate } from 'vue/server-renderer';
import { E as ElButton } from './index-PNCOgS_o.mjs';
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
import './plugin-vue_export-helper-BqDg8bah.mjs';
import './index-Czm_4dsy.mjs';
import './index-5xE9ffd3.mjs';
import './index-BHfNRVO3.mjs';
import './el-popper-CQsfiySM.mjs';
import './aria-DJRDfGoO.mjs';
import './constants-BXBCHRH4.mjs';
import './_Uint8Array-Dgs1Eo5m.mjs';
import './_initCloneObject-DE465wtn.mjs';
import './_baseIteratee-BGwjWxGZ.mjs';
import './isEqual-CLX_Tx8i.mjs';
import './debounce-C3sYCFTN.mjs';
import './el-checkbox-eQDujLsw.mjs';
import './event-BZTOGHfp.mjs';
import './use-form-common-props-CC3LSvq9.mjs';
import './index-dH96lBgG.mjs';
import './index-Ljao8dGX.mjs';
import './icon-CuxPGMYe.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "m6",
  __ssrInlineRender: true,
  setup(__props) {
    const Icon = __nuxt_component_1;
    const { t } = useI18n();
    const data = ref([]);
    const cardTitle = reactive({
      render: h("span", { class: "flex gap-3 flex-wrap" }, [
        h(Icon, { name: "ion-cloud-upload-outline", fontSize: 21 }),
        t("m6.backup_limit"),
        h(
          ElButton,
          {
            type: "primary",
            onclick: (row) => {
              data.value.push({
                v0: t("m6.snapshot_id"),
                v1: t("m6.snapshot_time"),
                v2: t("m6.creating")
              });
            }
          },
          () => t("m6.create_backup")
        ),
        ,
      ])
    });
    const statusColors = {
      \u521B\u5EFA\u4E2D: "primary",
      // 创建中 - 蓝色
      \u5DF2\u5220\u9664: "danger",
      // 已删除 - 红色
      \u6B63\u5E38: "success"
      // 正常 - 绿色
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_card = ElCard;
      const _component_el_table = ElTable;
      const _component_el_table_column = ElTableColumn;
      _push(ssrRenderComponent(_component_el_card, mergeProps({ class: "flex-1" }, _attrs), {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            ssrRenderVNode(_push2, createVNode(resolveDynamicComponent(cardTitle.render), null, null), _parent2, _scopeId);
          } else {
            return [
              (openBlock(), createBlock(resolveDynamicComponent(cardTitle.render)))
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_table, {
              data: data.value,
              style: { "width": "100%" }
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_table_column, {
                    prop: "v0",
                    label: _ctx.$t("m6.backup_id")
                  }, null, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_el_table_column, {
                    prop: "v1",
                    label: _ctx.$t("m6.backup_time")
                  }, null, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_el_table_column, {
                    prop: "v2",
                    label: _ctx.$t("m6.status_1")
                  }, {
                    default: withCtx(({ row }, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(ssrRenderComponent(unref(ElButton), {
                          link: "",
                          type: statusColors[row.v2]
                        }, {
                          default: withCtx((_3, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(`${ssrInterpolate(row.v2)}`);
                            } else {
                              return [
                                createTextVNode(toDisplayString(row.v2), 1)
                              ];
                            }
                          }),
                          _: 2
                        }, _parent4, _scopeId3));
                      } else {
                        return [
                          createVNode(unref(ElButton), {
                            link: "",
                            type: statusColors[row.v2]
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(row.v2), 1)
                            ]),
                            _: 2
                          }, 1032, ["type"])
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_el_table_column, {
                    prop: "v3",
                    label: _ctx.$t("m6.operation_1")
                  }, {
                    default: withCtx(({ row }, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(ssrRenderComponent(unref(ElButton), { type: "success" }, {
                          default: withCtx((_3, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(`${ssrInterpolate(_ctx.$t("m6.restore_1"))}`);
                            } else {
                              return [
                                createTextVNode(toDisplayString(_ctx.$t("m6.restore_1")), 1)
                              ];
                            }
                          }),
                          _: 2
                        }, _parent4, _scopeId3));
                        _push4(ssrRenderComponent(unref(ElButton), { type: "danger" }, {
                          default: withCtx((_3, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(`${ssrInterpolate(_ctx.$t("m6.delete_1"))}`);
                            } else {
                              return [
                                createTextVNode(toDisplayString(_ctx.$t("m6.delete_1")), 1)
                              ];
                            }
                          }),
                          _: 2
                        }, _parent4, _scopeId3));
                      } else {
                        return [
                          createVNode(unref(ElButton), { type: "success" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t("m6.restore_1")), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(unref(ElButton), { type: "danger" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t("m6.delete_1")), 1)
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
                      label: _ctx.$t("m6.backup_id")
                    }, null, 8, ["label"]),
                    createVNode(_component_el_table_column, {
                      prop: "v1",
                      label: _ctx.$t("m6.backup_time")
                    }, null, 8, ["label"]),
                    createVNode(_component_el_table_column, {
                      prop: "v2",
                      label: _ctx.$t("m6.status_1")
                    }, {
                      default: withCtx(({ row }) => [
                        createVNode(unref(ElButton), {
                          link: "",
                          type: statusColors[row.v2]
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(row.v2), 1)
                          ]),
                          _: 2
                        }, 1032, ["type"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    createVNode(_component_el_table_column, {
                      prop: "v3",
                      label: _ctx.$t("m6.operation_1")
                    }, {
                      default: withCtx(({ row }) => [
                        createVNode(unref(ElButton), { type: "success" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(_ctx.$t("m6.restore_1")), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(unref(ElButton), { type: "danger" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(_ctx.$t("m6.delete_1")), 1)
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
          } else {
            return [
              createVNode(_component_el_table, {
                data: data.value,
                style: { "width": "100%" }
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    prop: "v0",
                    label: _ctx.$t("m6.backup_id")
                  }, null, 8, ["label"]),
                  createVNode(_component_el_table_column, {
                    prop: "v1",
                    label: _ctx.$t("m6.backup_time")
                  }, null, 8, ["label"]),
                  createVNode(_component_el_table_column, {
                    prop: "v2",
                    label: _ctx.$t("m6.status_1")
                  }, {
                    default: withCtx(({ row }) => [
                      createVNode(unref(ElButton), {
                        link: "",
                        type: statusColors[row.v2]
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(row.v2), 1)
                        ]),
                        _: 2
                      }, 1032, ["type"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  createVNode(_component_el_table_column, {
                    prop: "v3",
                    label: _ctx.$t("m6.operation_1")
                  }, {
                    default: withCtx(({ row }) => [
                      createVNode(unref(ElButton), { type: "success" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(_ctx.$t("m6.restore_1")), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(unref(ElButton), { type: "danger" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(_ctx.$t("m6.delete_1")), 1)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["label"])
                ]),
                _: 1
              }, 8, ["data"])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/server-admin-template/template1-modules/server-admin-index-modules/m6.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=m6-BjH4hRQC.mjs.map
