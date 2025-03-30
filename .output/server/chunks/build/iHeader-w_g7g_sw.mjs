import { E as ElAvatar } from './el-avatar-DqC4zQe8.mjs';
import { E as ElTooltip } from './el-popper-D6W-oS5g.mjs';
import { E as ElLink } from './el-link-BknoTfcl.mjs';
import { E as ElIcon } from './index-CPOvDPCB.mjs';
import __nuxt_component_2 from './index-BeET5ddK.mjs';
import { useSSRContext, defineComponent, computed, mergeProps, withCtx, createTextVNode, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderClass } from 'vue/server-renderer';
import { _ as _export_sfc, i as useState } from './server.mjs';
import './constants-Coy9eRa0.mjs';
import './icon-DSUce3XI.mjs';
import './index-DvpH2c-v.mjs';
import './aria-DJRDfGoO.mjs';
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

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "iHeader",
  __ssrInlineRender: true,
  setup(__props) {
    const userInfo = computed(() => useState("userInfo").value);
    const iconData = computed(() => {
      return [
        {
          icon: (userInfo == null ? void 0 : userInfo.realNameVerified) === "1" ? "ri:user-received-2-line" : "ri:user-forbid-line",
          t: (userInfo == null ? void 0 : userInfo.realNameVerified) === "1" ? "\u5DF2\u5B9E\u540D" : "\u672A\u5B9E\u540D",
          isSuccess: (userInfo == null ? void 0 : userInfo.realNameVerified) === "1" ? true : false,
          color: (userInfo == null ? void 0 : userInfo.realNameVerified) === "1" ? "#28a745" : "#6c757d"
          // 绿色 / 灰色
        },
        {
          icon: (userInfo == null ? void 0 : userInfo.phone) ? "ri:cellphone-line" : "ri:cellphone-fill",
          t: (userInfo == null ? void 0 : userInfo.phone) ? "\u5DF2\u7ED1\u5B9A\u624B\u673A" : "\u8FD8\u672A\u7ED1\u5B9A\u624B\u673A",
          isSuccess: (userInfo == null ? void 0 : userInfo.phone) ? true : false,
          color: (userInfo == null ? void 0 : userInfo.phone) ? "#28a745" : "#6c757d"
          // 绿色 / 灰色
        },
        {
          icon: (userInfo == null ? void 0 : userInfo.email) ? "ri:mail-line" : "ri:mail-close-line",
          t: (userInfo == null ? void 0 : userInfo.email) ? "\u5DF2\u7ED1\u5B9A\u90AE\u7BB1" : "\u8FD8\u672A\u7ED1\u5B9A\u90AE\u7BB1",
          isSuccess: (userInfo == null ? void 0 : userInfo.email) ? true : false,
          color: (userInfo == null ? void 0 : userInfo.email) ? "#28a745" : "#6c757d"
          // 绿色 / 灰色
        }
      ];
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      const _component_el_avatar = ElAvatar;
      const _component_el_tooltip = ElTooltip;
      const _component_el_link = ElLink;
      const _component_el_icon = ElIcon;
      const _component_Icon = __nuxt_component_2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "box flex items-center gap-x-3 my-5" }, _attrs))} data-v-921199b8><div class="flex items-center" data-v-921199b8>`);
      _push(ssrRenderComponent(_component_el_avatar, {
        fit: "cover",
        size: "large",
        src: "https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png"
      }, null, _parent));
      _push(`<span class="span0" data-v-921199b8>\u6B22\u8FCE\u60A8\u56DE\u6765\uFF0C</span><span class="span1 font-bold text-[16px] md:text-[21px]" data-v-921199b8>${ssrInterpolate((_a = userInfo.value) == null ? void 0 : _a.account)}</span></div><div class="flex items-center" data-v-921199b8><div class="right" data-v-921199b8><!--[-->`);
      ssrRenderList(iconData.value, (item, index) => {
        _push(ssrRenderComponent(_component_el_tooltip, {
          placement: "bottom",
          key: index,
          effect: "light"
        }, {
          content: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<div class="flex" data-v-921199b8${_scopeId}><span class="${ssrRenderClass(item.isSuccess ? "successx" : "infox")}" data-v-921199b8${_scopeId}>${ssrInterpolate(item.t)}</span>`);
              if (!item.isSuccess) {
                _push2(ssrRenderComponent(_component_el_link, {
                  href: "/console/safesetting",
                  class: "linktoauth",
                  type: "primary"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(` \u70B9\u6211\u53BB\u7ED1\u5B9A `);
                    } else {
                      return [
                        createTextVNode(" \u70B9\u6211\u53BB\u7ED1\u5B9A ")
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
            } else {
              return [
                createVNode("div", { class: "flex" }, [
                  createVNode("span", {
                    class: item.isSuccess ? "successx" : "infox"
                  }, toDisplayString(item.t), 3),
                  !item.isSuccess ? (openBlock(), createBlock(_component_el_link, {
                    key: 0,
                    href: "/console/safesetting",
                    class: "linktoauth",
                    type: "primary"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(" \u70B9\u6211\u53BB\u7ED1\u5B9A ")
                    ]),
                    _: 1
                  })) : createCommentVNode("", true)
                ])
              ];
            }
          }),
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_el_link, {
                class: "link0",
                underline: false,
                target: "_blank"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(ssrRenderComponent(_component_el_icon, { class: "el-icon--left" }, {
                      default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(ssrRenderComponent(_component_Icon, {
                            name: item.icon,
                            style: { color: item.color }
                          }, null, _parent4, _scopeId3));
                        } else {
                          return [
                            createVNode(_component_Icon, {
                              name: item.icon,
                              style: { color: item.color }
                            }, null, 8, ["name", "style"])
                          ];
                        }
                      }),
                      _: 2
                    }, _parent3, _scopeId2));
                  } else {
                    return [
                      createVNode(_component_el_icon, { class: "el-icon--left" }, {
                        default: withCtx(() => [
                          createVNode(_component_Icon, {
                            name: item.icon,
                            style: { color: item.color }
                          }, null, 8, ["name", "style"])
                        ]),
                        _: 2
                      }, 1024)
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
            } else {
              return [
                createVNode(_component_el_link, {
                  class: "link0",
                  underline: false,
                  target: "_blank"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_icon, { class: "el-icon--left" }, {
                      default: withCtx(() => [
                        createVNode(_component_Icon, {
                          name: item.icon,
                          style: { color: item.color }
                        }, null, 8, ["name", "style"])
                      ]),
                      _: 2
                    }, 1024)
                  ]),
                  _: 2
                }, 1024)
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/template/template1-modules/iHeader.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const iHeader = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-921199b8"]]);

export { iHeader as default };
//# sourceMappingURL=iHeader-w_g7g_sw.mjs.map
