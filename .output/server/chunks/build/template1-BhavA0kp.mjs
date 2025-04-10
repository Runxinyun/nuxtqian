import { E as ElCard } from './el-card-v3zJL_Gj.mjs';
import __nuxt_component_1 from './index-DbREshwJ.mjs';
import { E as ElScrollbar } from './index-DlSEpzR8.mjs';
import { E as ElTabs, a as ElTabPane } from './index-7pN8Irt7.mjs';
import { _ as _export_sfc, a as useRouter } from './server.mjs';
import { useSSRContext, defineComponent, ref, mergeProps, withCtx, createVNode, unref, toDisplayString } from 'vue';
import { ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
import serverTable from './server-table-fAUNpOP8.mjs';
import './index-BEQKTLr5.mjs';
import '@iconify/utils/lib/css/icon';
import './index-vIiNySm-.mjs';
import './typescript-D6L75muK.mjs';
import './strings-B46aCyoF.mjs';
import './aria-DJRDfGoO.mjs';
import './event-BZTOGHfp.mjs';
import './index-Czhcj6YU.mjs';
import './vnode-Dhm5HfhL.mjs';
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
import 'node:module';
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
import './el-button-D368w8tk.mjs';
import './index-Dh-ENxBc.mjs';
import './constants-BgotWPAz.mjs';
import './icon-DVYYh2t3.mjs';
import './el-input-CXnFaaE0.mjs';
import './el-divider-KpC7bP0U.mjs';
import './el-table-column-nWgHOyBz.mjs';
import './el-popper-Qgx5i8Ue.mjs';
import './_Uint8Array-kUjzH9Ob.mjs';
import './_initCloneObject-DVwTW4FS.mjs';
import './el-tag-CruMGi4E.mjs';
import './isEqual-Cy1aVzNF.mjs';
import './debounce-BhtdecIo.mjs';
import './el-checkbox-gMpCRgWr.mjs';
import './index-C8Wvlr75.mjs';
import './el-select-CYaAkavl.mjs';
import './castArray-BzmI-lz-.mjs';
import './el-dropdown-item-DzXPioin.mjs';
import './el-pagination-DRZqbImV.mjs';
import './el-loading-BF6besZ7.mjs';
import './index-CxWY_Hgw.mjs';
import './resetPws-DbPf1pvh.mjs';
import './generatePassword-B_KDJGcO.mjs';
import './el-form-item-C8wjoPx2.mjs';
import './reinstall-server-C50vjr3h.mjs';
import './el-input-number-DcXSn34D.mjs';
import './index-B1RbHcJD.mjs';
import './usePush-BINA761h.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "template1",
  __ssrInlineRender: true,
  setup(__props) {
    const activeName = ref("1");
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
            _push2(`<div class="flex items-center gap-x-4" data-v-0ff4f483${_scopeId}><button class="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 hover:bg-blue-100 transition-all duration-300" data-v-0ff4f483${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "material-symbols:arrow-back",
              class: "w-6 h-6 text-gray-600 hover:text-blue-600 transition-colors duration-300"
            }, null, _parent2, _scopeId));
            _push2(`</button><span class="font-bold text-gray-800" data-v-0ff4f483${_scopeId}>${ssrInterpolate(_ctx.$t("server_list.cloud_server"))}</span></div>`);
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
                          name: "1"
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
                          name: "0"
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
                            name: "1"
                          }, {
                            default: withCtx(() => [
                              createVNode(serverTable, { activeName: activeName.value }, null, 8, ["activeName"])
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          createVNode(_component_el_tab_pane, {
                            label: _ctx.$t("server_list.deleted2"),
                            name: "0"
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
                          name: "1"
                        }, {
                          default: withCtx(() => [
                            createVNode(serverTable, { activeName: activeName.value }, null, 8, ["activeName"])
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        createVNode(_component_el_tab_pane, {
                          label: _ctx.$t("server_list.deleted2"),
                          name: "0"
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
                        name: "1"
                      }, {
                        default: withCtx(() => [
                          createVNode(serverTable, { activeName: activeName.value }, null, 8, ["activeName"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_tab_pane, {
                        label: _ctx.$t("server_list.deleted2"),
                        name: "0"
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
const template1 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-0ff4f483"]]);

export { template1 as default };
//# sourceMappingURL=template1-BhavA0kp.mjs.map
