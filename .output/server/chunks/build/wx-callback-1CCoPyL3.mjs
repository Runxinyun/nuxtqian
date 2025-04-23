import { _ as __nuxt_component_0 } from './client-only-Bwxzq3Sq.mjs';
import __nuxt_component_1 from './index-DWIXlG0p.mjs';
import { ref, mergeProps, unref, withCtx, createVNode, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';
import { E as ElTabs, a as ElTabPane } from './index-D86O9Xvw.mjs';
import WxLogin from './wx-login-Cp7CqsWp.mjs';
import WxRegister from './wx-register-apd9K1pk.mjs';
import { _ as _export_sfc } from './server.mjs';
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
import './index-BHfNRVO3.mjs';
import './plugin-vue_export-helper-BqDg8bah.mjs';
import './index-5xE9ffd3.mjs';
import './typescript-D6L75muK.mjs';
import './strings-BM6rn5bN.mjs';
import './aria-DJRDfGoO.mjs';
import './event-BZTOGHfp.mjs';
import './index-R3fc4bA5.mjs';
import './vnode-DLeWvgzf.mjs';
import './el-form-item-QT6sCr7_.mjs';
import './constants-BXBCHRH4.mjs';
import './castArray-B4NqdzRs.mjs';
import './use-form-common-props-CC3LSvq9.mjs';
import './_baseClone--WFQqzi1.mjs';
import './_Uint8Array-Dgs1Eo5m.mjs';
import './_initCloneObject-DE465wtn.mjs';
import './el-input-BNDntKw0.mjs';
import './icon-CuxPGMYe.mjs';
import './index-DIc9CGeI.mjs';
import './index-PNCOgS_o.mjs';
import './index-dH96lBgG.mjs';
import './index-BjIRpHlI.mjs';
import 'sm-crypto';
import './useDevice-B8_3wjUn.mjs';
import './useSendCode-kUH4iF0L.mjs';

const _sfc_main = {
  __name: "wx-callback",
  __ssrInlineRender: true,
  setup(__props) {
    const activeTab = ref("link");
    return (_ctx, _push, _parent, _attrs) => {
      const _component_ClientOnly = __nuxt_component_0;
      const _component_Icon = __nuxt_component_1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen py-28 flex items-center justify-center bg-gradient-to-br from-blue-50 to-white px-4 sm:px-6 lg:px-8" }, _attrs))} data-v-71cc9aa7><div class="w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl lg:shadow-2xl" data-v-71cc9aa7><div class="text-center mb-8" data-v-71cc9aa7><h1 class="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2" data-v-71cc9aa7> \u5FAE\u4FE1\u767B\u5F55\u56DE\u8C03 </h1><p class="text-base text-gray-600 flex items-center justify-center gap-2" data-v-71cc9aa7>`);
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(` \u8BF7\u6839\u636E\u60A8\u7684\u8D26\u53F7\u72B6\u6001\u9009\u62E9\u64CD\u4F5C </p></div>`);
      _push(ssrRenderComponent(unref(ElTabs), {
        modelValue: activeTab.value,
        "onUpdate:modelValue": ($event) => activeTab.value = $event,
        type: "card",
        class: "mb-6"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(ElTabPane), {
              name: "link",
              label: "\u5173\u8054\u5DF2\u6709\u8D26\u53F7"
            }, {
              label: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span class="flex items-center gap-2" data-v-71cc9aa7${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_ClientOnly, null, {}, _parent3, _scopeId2));
                  _push3(` \u5173\u8054\u5DF2\u6709\u8D26\u53F7 </span>`);
                } else {
                  return [
                    createVNode("span", { class: "flex items-center gap-2" }, [
                      createVNode(_component_ClientOnly, null, {
                        default: withCtx(() => [
                          createVNode(_component_Icon, {
                            name: "mdi:link",
                            class: "text-blue-400 text-base"
                          })
                        ]),
                        _: 1
                      }),
                      createTextVNode(" \u5173\u8054\u5DF2\u6709\u8D26\u53F7 ")
                    ])
                  ];
                }
              }),
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(WxLogin, null, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(WxLogin)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(unref(ElTabPane), {
              name: "register",
              label: "\u6CE8\u518C\u65B0\u8D26\u53F7"
            }, {
              label: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span class="flex items-center gap-2" data-v-71cc9aa7${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_ClientOnly, null, {}, _parent3, _scopeId2));
                  _push3(` \u6CE8\u518C\u65B0\u8D26\u53F7 </span>`);
                } else {
                  return [
                    createVNode("span", { class: "flex items-center gap-2" }, [
                      createVNode(_component_ClientOnly, null, {
                        default: withCtx(() => [
                          createVNode(_component_Icon, {
                            name: "mdi:account-plus",
                            class: "text-blue-400 text-base"
                          })
                        ]),
                        _: 1
                      }),
                      createTextVNode(" \u6CE8\u518C\u65B0\u8D26\u53F7 ")
                    ])
                  ];
                }
              }),
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(WxRegister, null, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(WxRegister)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(unref(ElTabPane), {
                name: "link",
                label: "\u5173\u8054\u5DF2\u6709\u8D26\u53F7"
              }, {
                label: withCtx(() => [
                  createVNode("span", { class: "flex items-center gap-2" }, [
                    createVNode(_component_ClientOnly, null, {
                      default: withCtx(() => [
                        createVNode(_component_Icon, {
                          name: "mdi:link",
                          class: "text-blue-400 text-base"
                        })
                      ]),
                      _: 1
                    }),
                    createTextVNode(" \u5173\u8054\u5DF2\u6709\u8D26\u53F7 ")
                  ])
                ]),
                default: withCtx(() => [
                  createVNode(WxLogin)
                ]),
                _: 1
              }),
              createVNode(unref(ElTabPane), {
                name: "register",
                label: "\u6CE8\u518C\u65B0\u8D26\u53F7"
              }, {
                label: withCtx(() => [
                  createVNode("span", { class: "flex items-center gap-2" }, [
                    createVNode(_component_ClientOnly, null, {
                      default: withCtx(() => [
                        createVNode(_component_Icon, {
                          name: "mdi:account-plus",
                          class: "text-blue-400 text-base"
                        })
                      ]),
                      _: 1
                    }),
                    createTextVNode(" \u6CE8\u518C\u65B0\u8D26\u53F7 ")
                  ])
                ]),
                default: withCtx(() => [
                  createVNode(WxRegister)
                ]),
                _: 1
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/wxloginbackup/template/template1-modules/wx-callback.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const WxCallback = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-71cc9aa7"]]);

export { WxCallback as default };
//# sourceMappingURL=wx-callback-1CCoPyL3.mjs.map
