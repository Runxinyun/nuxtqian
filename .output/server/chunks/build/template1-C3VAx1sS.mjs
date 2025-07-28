import { E as ElCard } from './el-card-81zYSk7P.mjs';
import { K as _export_sfc, c as useRouter, _ as __nuxt_component_1 } from './server.mjs';
import { E as ElScrollbar } from './index-DkhcRogv.mjs';
import { E as ElTabs, a as ElTabPane } from './index-CmGvW_DP.mjs';
import { useSSRContext, defineComponent, ref, mergeProps, withCtx, createVNode, unref, toDisplayString } from 'vue';
import { ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
import serverTable from './server-table-snd8c7sl.mjs';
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
import './strings-DNtGygIW.mjs';
import './event-BZTOGHfp.mjs';
import './index-BMGgNRX-.mjs';
import './vnode-DDXzNtWa.mjs';
import './el-input-P0VW8b29.mjs';
import './index-DCTrhFOz.mjs';
import './index-BiEK2N6p.mjs';
import './el-table-column-BDhzkfhJ.mjs';
import './_Uint8Array-C7FRi0l3.mjs';
import './_initCloneObject-VMQKJv05.mjs';
import './_baseIteratee-CYvBussD.mjs';
import './isEqual-Chh7Ecs0.mjs';
import './debounce-B3ndU3Ve.mjs';
import './el-checkbox-COXGXPYE.mjs';
import './index-BznHALL9.mjs';
import './index-D9ANNrrG.mjs';
import './el-dropdown-item-D-RGbJVD.mjs';
import './castArray-Dfo_ADyP.mjs';
import './el-pagination-BG96-KAY.mjs';
import './el-select-F_8TRCGe.mjs';
import './el-loading-Bp6PaQIz.mjs';
import './index-BGdp-V7C.mjs';
import './resetPws-BP8oft9V.mjs';
import './el-alert-tuGJPufR.mjs';
import './el-form-item-BL7sXyDO.mjs';
import './_baseClone-CkAo-7x7.mjs';
import './generatePassword-BUC7CnQp.mjs';
import './reinstall-server-D75DG_2m.mjs';
import './el-skeleton-item-BR-sps0Z.mjs';
import './el-input-number-CrYp_QVz.mjs';
import './index-BX8I2q4p.mjs';
import './transferDialog-Dp1Ql8r9.mjs';
import './usePush-D6aSaMm8.mjs';
import './useSM2Encrypt-Q0Lfle1K.mjs';
import 'sm-crypto';
import './addRemarkDialog-Wj7Jq2jr.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "template1",
  __ssrInlineRender: true,
  setup(__props) {
    const activeName = ref(1);
    const handleClick = (tab, event) => {
      console.log(tab, event);
    };
    const router = useRouter();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_card = ElCard;
      const _component_Icon = __nuxt_component_1;
      const _component_el_scrollbar = ElScrollbar;
      const _component_el_tabs = ElTabs;
      const _component_el_tab_pane = ElTabPane;
      _push(ssrRenderComponent(_component_el_card, mergeProps({
        shadow: "never",
        "body-class": "!p-2 md:!px-4 md:!py-1",
        class: "!bg-white !rounded-[8px] !border-0",
        style: { "height": "calc(100vh - 90px)" }
      }, _attrs), {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex items-center gap-x-4" data-v-1f8105a2${_scopeId}><button class="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 hover:bg-blue-100 transition-all duration-300" data-v-1f8105a2${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "material-symbols:arrow-back",
              class: "w-6 h-6 text-gray-600 hover:text-blue-600 transition-colors duration-300"
            }, null, _parent2, _scopeId));
            _push2(`</button><span class="font-bold text-gray-800" data-v-1f8105a2${_scopeId}>${ssrInterpolate(_ctx.$t("server_list.cloud_server"))}</span></div>`);
          } else {
            return [
              createVNode("div", { class: "flex items-center gap-x-4" }, [
                createVNode("button", {
                  class: "flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 hover:bg-blue-100 transition-all duration-300",
                  onClick: ($event) => unref(router).back()
                }, [
                  createVNode(_component_Icon, {
                    name: "material-symbols:arrow-back",
                    class: "w-6 h-6 text-gray-600 hover:text-blue-600 transition-colors duration-300"
                  })
                ], 8, ["onClick"]),
                createVNode("span", { class: "font-bold text-gray-800" }, toDisplayString(_ctx.$t("server_list.cloud_server")), 1)
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_scrollbar, { class: "scrollbar p-3 pb-[10px]" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_tabs, {
                    modelValue: activeName.value,
                    "onUpdate:modelValue": ($event) => activeName.value = $event,
                    class: "demo-tabs",
                    onTabClick: handleClick
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(ssrRenderComponent(_component_el_tab_pane, {
                          label: _ctx.$t("server_list.normal"),
                          name: 1
                        }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(ssrRenderComponent(serverTable, { activeName: activeName.value }, null, _parent5, _scopeId4));
                            } else {
                              return [
                                createVNode(serverTable, { activeName: activeName.value }, null, 8, ["activeName"])
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                        _push4(ssrRenderComponent(_component_el_tab_pane, {
                          label: _ctx.$t("\u5DF2\u8FC7\u671F"),
                          name: -1
                        }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(ssrRenderComponent(serverTable, { activeName: activeName.value }, null, _parent5, _scopeId4));
                            } else {
                              return [
                                createVNode(serverTable, { activeName: activeName.value }, null, 8, ["activeName"])
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                        _push4(ssrRenderComponent(_component_el_tab_pane, {
                          label: _ctx.$t("server_list.deleted2"),
                          name: -2
                        }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(ssrRenderComponent(serverTable, { activeName: activeName.value }, null, _parent5, _scopeId4));
                            } else {
                              return [
                                createVNode(serverTable, { activeName: activeName.value }, null, 8, ["activeName"])
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                      } else {
                        return [
                          createVNode(_component_el_tab_pane, {
                            label: _ctx.$t("server_list.normal"),
                            name: 1
                          }, {
                            default: withCtx(() => [
                              createVNode(serverTable, { activeName: activeName.value }, null, 8, ["activeName"])
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          createVNode(_component_el_tab_pane, {
                            label: _ctx.$t("\u5DF2\u8FC7\u671F"),
                            name: -1
                          }, {
                            default: withCtx(() => [
                              createVNode(serverTable, { activeName: activeName.value }, null, 8, ["activeName"])
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          createVNode(_component_el_tab_pane, {
                            label: _ctx.$t("server_list.deleted2"),
                            name: -2
                          }, {
                            default: withCtx(() => [
                              createVNode(serverTable, { activeName: activeName.value }, null, 8, ["activeName"])
                            ]),
                            _: 1
                          }, 8, ["label"])
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_tabs, {
                      modelValue: activeName.value,
                      "onUpdate:modelValue": ($event) => activeName.value = $event,
                      class: "demo-tabs",
                      onTabClick: handleClick
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_tab_pane, {
                          label: _ctx.$t("server_list.normal"),
                          name: 1
                        }, {
                          default: withCtx(() => [
                            createVNode(serverTable, { activeName: activeName.value }, null, 8, ["activeName"])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        createVNode(_component_el_tab_pane, {
                          label: _ctx.$t("\u5DF2\u8FC7\u671F"),
                          name: -1
                        }, {
                          default: withCtx(() => [
                            createVNode(serverTable, { activeName: activeName.value }, null, 8, ["activeName"])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        createVNode(_component_el_tab_pane, {
                          label: _ctx.$t("server_list.deleted2"),
                          name: -2
                        }, {
                          default: withCtx(() => [
                            createVNode(serverTable, { activeName: activeName.value }, null, 8, ["activeName"])
                          ]),
                          _: 1
                        }, 8, ["label"])
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_el_scrollbar, { class: "scrollbar p-3 pb-[10px]" }, {
                default: withCtx(() => [
                  createVNode(_component_el_tabs, {
                    modelValue: activeName.value,
                    "onUpdate:modelValue": ($event) => activeName.value = $event,
                    class: "demo-tabs",
                    onTabClick: handleClick
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_tab_pane, {
                        label: _ctx.$t("server_list.normal"),
                        name: 1
                      }, {
                        default: withCtx(() => [
                          createVNode(serverTable, { activeName: activeName.value }, null, 8, ["activeName"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_tab_pane, {
                        label: _ctx.$t("\u5DF2\u8FC7\u671F"),
                        name: -1
                      }, {
                        default: withCtx(() => [
                          createVNode(serverTable, { activeName: activeName.value }, null, 8, ["activeName"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_tab_pane, {
                        label: _ctx.$t("server_list.deleted2"),
                        name: -2
                      }, {
                        default: withCtx(() => [
                          createVNode(serverTable, { activeName: activeName.value }, null, 8, ["activeName"])
                        ]),
                        _: 1
                      }, 8, ["label"])
                    ]),
                    _: 1
                  }, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                _: 1
              })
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/cloudConsole-template/template1.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const template1 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-1f8105a2"]]);

export { template1 as default };
//# sourceMappingURL=template1-C3VAx1sS.mjs.map
