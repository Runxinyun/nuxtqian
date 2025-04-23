import { E as ElCard } from './el-card-DzSmXEvp.mjs';
import __nuxt_component_1 from './index-DWIXlG0p.mjs';
import { E as ElScrollbar } from './index-Czm_4dsy.mjs';
import { E as ElTabs, a as ElTabPane } from './index-D86O9Xvw.mjs';
import { _ as _export_sfc, aH as useI18n, aB as useRoute, a as useRouter } from './server.mjs';
import { useSSRContext, defineComponent, defineAsyncComponent, ref, computed, mergeProps, withCtx, createVNode, unref, toDisplayString, resolveDynamicComponent, openBlock, createBlock, createCommentVNode, Fragment, renderList } from 'vue';
import { ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderVNode } from 'vue/server-renderer';
import { s as serverStore } from './index-DvrloNAW.mjs';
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
import 'vue-router';
import 'dayjs';
import 'dayjs/plugin/updateLocale.js';
import 'dayjs/plugin/relativeTime.js';
import 'dayjs/plugin/utc.js';
import 'pinia';
import './index-5xE9ffd3.mjs';
import './index-BHfNRVO3.mjs';
import './typescript-D6L75muK.mjs';
import './strings-BM6rn5bN.mjs';
import './aria-DJRDfGoO.mjs';
import './event-BZTOGHfp.mjs';
import './index-R3fc4bA5.mjs';
import './vnode-DLeWvgzf.mjs';
import './resetPws-BkIYj8pb.mjs';
import './el-alert-CTUTBHzw.mjs';
import './icon-CuxPGMYe.mjs';
import './el-form-item-QT6sCr7_.mjs';
import './constants-BXBCHRH4.mjs';
import './castArray-B4NqdzRs.mjs';
import './use-form-common-props-CC3LSvq9.mjs';
import './_baseClone--WFQqzi1.mjs';
import './_Uint8Array-Dgs1Eo5m.mjs';
import './_initCloneObject-DE465wtn.mjs';
import './el-input-BNDntKw0.mjs';
import './index-DIc9CGeI.mjs';
import './index-PNCOgS_o.mjs';
import './index-dH96lBgG.mjs';
import './generatePassword-BWJR7zgd.mjs';
import './reinstall-server-CY4mk_AJ.mjs';
import './el-select-BPQlIxTt.mjs';
import './el-popper-CQsfiySM.mjs';
import './index-CC9P-XPQ.mjs';
import './isEqual-CLX_Tx8i.mjs';
import './debounce-C3sYCFTN.mjs';
import './_baseIteratee-BGwjWxGZ.mjs';
import './index-Ljao8dGX.mjs';
import './el-input-number-BCoJU65e.mjs';
import './el-divider-rqPm_q6D.mjs';
import './index-BLFCOvlJ.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "template1",
  __ssrInlineRender: true,
  setup(__props) {
    const m1 = defineAsyncComponent(() => import('./m1-CvkAYqnb.mjs'));
    const m2 = defineAsyncComponent(() => import('./m2-Bs8wv4fA.mjs'));
    const m3 = defineAsyncComponent(() => import('./m3-CgQP2Xri.mjs'));
    const m4 = defineAsyncComponent(() => import('./m4-CZhSFVsi.mjs'));
    const m5 = defineAsyncComponent(() => import('./m5-BIuy-Mse.mjs'));
    const m6 = defineAsyncComponent(() => import('./m6-BjH4hRQC.mjs'));
    const m7 = defineAsyncComponent(() => import('./m7-BB7rXMEP.mjs'));
    const m8 = defineAsyncComponent(() => import('./m8-C4r3lxGr.mjs'));
    const m9 = defineAsyncComponent(() => import('./m9-xrHsDogW.mjs'));
    const { t } = useI18n();
    const activeName = ref(t("server_main.server_overview"));
    serverStore();
    const route = useRoute();
    const handleClick = (tab, event) => {
      console.log(tab, event);
    };
    const router = useRouter();
    const tabs = computed(() => {
      return [
        { name: t("server_main.server_overview"), vc: m1 },
        { name: t("server_main.resource_monitoring"), vc: m2 },
        { name: t("server_main.network_configuration"), vc: m3 },
        { name: t("server_main.optical_drive"), vc: m4 },
        { name: t("server_main.snapshot"), vc: m5 },
        { name: t("server_main.backup"), vc: m6 },
        { name: t("server_main.firewall_policy"), vc: m7 },
        { name: t("server_main.operation_log"), vc: m8 },
        ...route.query.shareIp === "1" ? [{ name: t("server_main.port_mapping"), vc: m9 }] : []
      ];
    });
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
            _push2(`<div class="flex items-center gap-x-4" data-v-5f9d1caf${_scopeId}><button class="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 hover:bg-blue-100 transition-all duration-300" data-v-5f9d1caf${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "material-symbols:arrow-back",
              class: "w-6 h-6 text-gray-600 hover:text-blue-600 transition-colors duration-300"
            }, null, _parent2, _scopeId));
            _push2(`</button><span class="font-bold text-gray-800" data-v-5f9d1caf${_scopeId}>${ssrInterpolate(_ctx.$t("server_main.cloud_server_details"))}</span></div>`);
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
                createVNode("span", { class: "font-bold text-gray-800" }, toDisplayString(_ctx.$t("server_main.cloud_server_details")), 1)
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
                    class: "demo-tabs max-w-[88vw]",
                    onTabClick: handleClick
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<!--[-->`);
                        ssrRenderList(unref(tabs), (item, index) => {
                          _push4(ssrRenderComponent(_component_el_tab_pane, {
                            key: index,
                            label: item.name,
                            name: item.name
                          }, {
                            default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                              if (_push5) {
                                if (activeName.value === item.name) {
                                  ssrRenderVNode(_push5, createVNode(resolveDynamicComponent(item.vc), { key: index }, null), _parent5, _scopeId4);
                                } else {
                                  _push5(`<!---->`);
                                }
                              } else {
                                return [
                                  activeName.value === item.name ? (openBlock(), createBlock(resolveDynamicComponent(item.vc), { key: index })) : createCommentVNode("", true)
                                ];
                              }
                            }),
                            _: 2
                          }, _parent4, _scopeId3));
                        });
                        _push4(`<!--]-->`);
                      } else {
                        return [
                          (openBlock(true), createBlock(Fragment, null, renderList(unref(tabs), (item, index) => {
                            return openBlock(), createBlock(_component_el_tab_pane, {
                              key: index,
                              label: item.name,
                              name: item.name
                            }, {
                              default: withCtx(() => [
                                activeName.value === item.name ? (openBlock(), createBlock(resolveDynamicComponent(item.vc), { key: index })) : createCommentVNode("", true)
                              ]),
                              _: 2
                            }, 1032, ["label", "name"]);
                          }), 128))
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
                      class: "demo-tabs max-w-[88vw]",
                      onTabClick: handleClick
                    }, {
                      default: withCtx(() => [
                        (openBlock(true), createBlock(Fragment, null, renderList(unref(tabs), (item, index) => {
                          return openBlock(), createBlock(_component_el_tab_pane, {
                            key: index,
                            label: item.name,
                            name: item.name
                          }, {
                            default: withCtx(() => [
                              activeName.value === item.name ? (openBlock(), createBlock(resolveDynamicComponent(item.vc), { key: index })) : createCommentVNode("", true)
                            ]),
                            _: 2
                          }, 1032, ["label", "name"]);
                        }), 128))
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
                    class: "demo-tabs max-w-[88vw]",
                    onTabClick: handleClick
                  }, {
                    default: withCtx(() => [
                      (openBlock(true), createBlock(Fragment, null, renderList(unref(tabs), (item, index) => {
                        return openBlock(), createBlock(_component_el_tab_pane, {
                          key: index,
                          label: item.name,
                          name: item.name
                        }, {
                          default: withCtx(() => [
                            activeName.value === item.name ? (openBlock(), createBlock(resolveDynamicComponent(item.vc), { key: index })) : createCommentVNode("", true)
                          ]),
                          _: 2
                        }, 1032, ["label", "name"]);
                      }), 128))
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/server-admin-template/template1.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const template1 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-5f9d1caf"]]);

export { template1 as default };
//# sourceMappingURL=template1-CZ99aciK.mjs.map
