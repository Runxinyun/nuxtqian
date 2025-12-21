import { E as ElCard } from './el-card-DCwHGh_Q.mjs';
import { y as _export_sfc, G as useRouter, _ as __nuxt_component_1 } from './server.mjs';
import { E as ElScrollbar } from './index-CR_4ooXs.mjs';
import { E as ElTabs, a as ElTabPane } from './index-DzL7KFtA.mjs';
import { useSSRContext, defineComponent, ref, mergeProps, withCtx, createVNode, unref, openBlock, createBlock, createCommentVNode, Fragment, renderList } from 'vue';
import { ssrRenderComponent, ssrRenderList } from 'vue/server-renderer';
import serverTable from './server-table-BYE2rW6c.mjs';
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
import './strings-By01yGM7.mjs';
import './event-BZTOGHfp.mjs';
import './index-CnYZkdz_.mjs';
import './vnode-ASOoNfKD.mjs';
import './el-input-BDawRh-5.mjs';
import './index-DC2extKb.mjs';
import './index-BiEK2N6p.mjs';
import './el-table-column-BP4p7NMc.mjs';
import './_Uint8Array-9OQ_FCfF.mjs';
import './_initCloneObject-M93z6wyh.mjs';
import './_baseIteratee-C7vAfVX4.mjs';
import './isEqual-Doakmqur.mjs';
import './debounce-BfhlLB9G.mjs';
import './el-checkbox-IE9_LrHL.mjs';
import './index-KDfpkI7s.mjs';
import './el-dropdown-item-GUFTe4Qg.mjs';
import './castArray-Dfo_ADyP.mjs';
import './el-pagination-O7G2oQ_K.mjs';
import './el-select-CXfjs7l_.mjs';
import './index-OKUqUaE7.mjs';
import './el-loading-DZ4KT6jH.mjs';
import './dedserver-BezBdBLz.mjs';
import './resetPws-BLGueWdJ.mjs';
import './el-alert-BZKsBzd9.mjs';
import './el-form-item-p0IUjTQA.mjs';
import './_baseClone-iKitIS8B.mjs';
import './generatePassword-BUC7CnQp.mjs';
import './reinstall-server-BvQypkN2.mjs';
import './renewal-dialog-z3O3kxWX.mjs';
import './el-skeleton-item-YLhrjY2K.mjs';
import './index--KU1UoEn.mjs';
import './resetPws-D7KED_LQ.mjs';
import './reinstall-server-BemJI7Vj.mjs';
import './cpu-BNK-Gq1w.mjs';
import './el-input-number-CXoVk8b4.mjs';
import './home-BDLrOydd.mjs';
import './index-BX8I2q4p.mjs';
import './transferDialog-DVsP8ia_.mjs';
import './usePush-CgyVZNpp.mjs';
import './useSM2Encrypt-Q0Lfle1K.mjs';
import 'sm-crypto';
import './transferDialog-CcudjxSV.mjs';
import './el-slider-ZIgedw4T.mjs';
import './addRemarkDialog-DBFgECZ4.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "template1",
  __ssrInlineRender: true,
  setup(__props) {
    const activeName = ref(1);
    const tabs = [
      { name: 1, vc: serverTable, label: "server_list.normal" },
      { name: -1, vc: serverTable, label: "\u5DF2\u8FC7\u671F" },
      { name: -2, vc: serverTable, label: "server_list.deleted2" }
    ];
    const handleClick = (tab, event) => {
      console.log(tab, event);
      activeName.value = tab.props.name;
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
            _push2(`<div class="flex items-center gap-x-4" data-v-d0afaec3${_scopeId}><button class="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 hover:bg-blue-100 transition-all duration-300" data-v-d0afaec3${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "material-symbols:arrow-back",
              class: "w-6 h-6 text-gray-600 hover:text-blue-600 transition-colors duration-300"
            }, null, _parent2, _scopeId));
            _push2(`</button><span class="font-bold text-gray-800" data-v-d0afaec3${_scopeId}>\u72EC\u7ACB\u670D\u52A1\u5668</span></div>`);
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
                createVNode("span", { class: "font-bold text-gray-800" }, "\u72EC\u7ACB\u670D\u52A1\u5668")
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
                    onTabClick: handleClick
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<!--[-->`);
                        ssrRenderList(tabs, (tab, index) => {
                          _push4(ssrRenderComponent(_component_el_tab_pane, {
                            key: index,
                            lazy: "",
                            label: _ctx.$t(tab.label),
                            name: tab.name
                          }, {
                            default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                              if (_push5) {
                                if (activeName.value === tab.name) {
                                  _push5(ssrRenderComponent(serverTable, {
                                    activeName: tab.name
                                  }, null, _parent5, _scopeId4));
                                } else {
                                  _push5(`<!---->`);
                                }
                              } else {
                                return [
                                  activeName.value === tab.name ? (openBlock(), createBlock(serverTable, {
                                    key: 0,
                                    activeName: tab.name
                                  }, null, 8, ["activeName"])) : createCommentVNode("", true)
                                ];
                              }
                            }),
                            _: 2
                          }, _parent4, _scopeId3));
                        });
                        _push4(`<!--]-->`);
                      } else {
                        return [
                          (openBlock(), createBlock(Fragment, null, renderList(tabs, (tab, index) => {
                            return createVNode(_component_el_tab_pane, {
                              key: index,
                              lazy: "",
                              label: _ctx.$t(tab.label),
                              name: tab.name
                            }, {
                              default: withCtx(() => [
                                activeName.value === tab.name ? (openBlock(), createBlock(serverTable, {
                                  key: 0,
                                  activeName: tab.name
                                }, null, 8, ["activeName"])) : createCommentVNode("", true)
                              ]),
                              _: 2
                            }, 1032, ["label", "name"]);
                          }), 64))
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
                      onTabClick: handleClick
                    }, {
                      default: withCtx(() => [
                        (openBlock(), createBlock(Fragment, null, renderList(tabs, (tab, index) => {
                          return createVNode(_component_el_tab_pane, {
                            key: index,
                            lazy: "",
                            label: _ctx.$t(tab.label),
                            name: tab.name
                          }, {
                            default: withCtx(() => [
                              activeName.value === tab.name ? (openBlock(), createBlock(serverTable, {
                                key: 0,
                                activeName: tab.name
                              }, null, 8, ["activeName"])) : createCommentVNode("", true)
                            ]),
                            _: 2
                          }, 1032, ["label", "name"]);
                        }), 64))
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
                    onTabClick: handleClick
                  }, {
                    default: withCtx(() => [
                      (openBlock(), createBlock(Fragment, null, renderList(tabs, (tab, index) => {
                        return createVNode(_component_el_tab_pane, {
                          key: index,
                          lazy: "",
                          label: _ctx.$t(tab.label),
                          name: tab.name
                        }, {
                          default: withCtx(() => [
                            activeName.value === tab.name ? (openBlock(), createBlock(serverTable, {
                              key: 0,
                              activeName: tab.name
                            }, null, 8, ["activeName"])) : createCommentVNode("", true)
                          ]),
                          _: 2
                        }, 1032, ["label", "name"]);
                      }), 64))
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/dedcloudServer-template/template1.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const template1 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-d0afaec3"]]);

export { template1 as default };
//# sourceMappingURL=template1-BTUu3k9a.mjs.map
