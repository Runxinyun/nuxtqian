import { E as ElAvatar } from './el-avatar-DqtYHqc9.mjs';
import { y as _export_sfc, u as useI18n, k as ElTooltip, ao as ElLink, E as ElIcon, _ as __nuxt_component_1 } from './server.mjs';
import { useSSRContext, defineComponent, computed, mergeProps, unref, withCtx, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderStyle, ssrRenderList, ssrRenderClass } from 'vue/server-renderer';
import { h as homeStore } from './home-BDLrOydd.mjs';
import { u as useLocaleRouter } from './usePush-CgyVZNpp.mjs';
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

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "iHeader",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    const home = homeStore();
    const { myPush } = useLocaleRouter();
    const iconData = computed(() => {
      var _a, _b, _c;
      const verified = ((_a = home.userInfo) == null ? void 0 : _a.realNameVerified) === "1";
      const hasPhone = !!((_b = home.userInfo) == null ? void 0 : _b.phone);
      const hasEmail = !!((_c = home.userInfo) == null ? void 0 : _c.email);
      return [
        // 1. 实名认证
        {
          icon: verified ? "solar:user-check-bold-duotone" : "solar:user-cross-bold-duotone",
          t: verified ? t("console_index.authVerified") : t("console_index.authPending"),
          isSuccess: verified,
          // 通过用绿色，未通过/未实名用橙色或灰色，看你产品风格
          color: verified ? "#28a745" : "#ffc107",
          url: "/console/verified"
        },
        // 2. 绑定手机
        {
          icon: hasPhone ? "solar:phone-calling-rounded-bold-duotone" : "solar:phone-rounded-bold-duotone",
          t: hasPhone ? t("console_index.mobileLinked") : t("console_index.mobileUnlinked"),
          isSuccess: hasPhone,
          color: hasPhone ? "#28a745" : "#6c757d",
          url: "/console/safesetting"
        },
        // 3. 绑定邮箱
        {
          icon: hasEmail ? "solar:letter-opened-bold-duotone" : "solar:letter-unread-bold-duotone",
          t: hasEmail ? t("console_index.mailAttached") : t("console_index.mailDetached"),
          isSuccess: hasEmail,
          color: hasEmail ? "#28a745" : "#6c757d",
          url: "/console/safesetting"
        }
      ];
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      const _component_el_avatar = ElAvatar;
      const _component_el_tooltip = ElTooltip;
      const _component_el_link = ElLink;
      const _component_el_icon = ElIcon;
      const _component_Icon = __nuxt_component_1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "box flex items-center gap-x-3 my-5" }, _attrs))} data-v-750a61a0><div class="flex items-center" data-v-750a61a0>`);
      _push(ssrRenderComponent(_component_el_avatar, {
        fit: "cover",
        size: "large",
        src: "https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png"
      }, null, _parent));
      _push(`<span class="span0 hidden md:block mr-3" data-v-750a61a0>${ssrInterpolate(_ctx.$t("console_index.welcomeBack"))}</span><span class="span1 font-bold text-[16px] md:text-[21px]" style="${ssrRenderStyle({ "color": "var(--el-color-primary)" })}" data-v-750a61a0>${ssrInterpolate((_a = unref(home).userInfo) == null ? void 0 : _a.account)}</span></div><div class="flex items-center" data-v-750a61a0><div class="right" data-v-750a61a0><!--[-->`);
      ssrRenderList(iconData.value, (item, index) => {
        _push(ssrRenderComponent(_component_el_tooltip, {
          placement: "bottom",
          key: index,
          effect: "light"
        }, {
          content: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<div class="flex" data-v-750a61a0${_scopeId}><span class="${ssrRenderClass(item.isSuccess ? "successx" : "infox")}" data-v-750a61a0${_scopeId}>${ssrInterpolate(item.t)}</span>`);
              if (!item.isSuccess) {
                _push2(`<span class="text-primary-500 underline cursor-pointer" type="primary" data-v-750a61a0${_scopeId}>${ssrInterpolate(_ctx.$t("console_index.clickToBind"))}</span>`);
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
                  !item.isSuccess ? (openBlock(), createBlock("span", {
                    key: 0,
                    onClick: ($event) => unref(myPush)(item.url),
                    class: "text-primary-500 underline cursor-pointer",
                    type: "primary"
                  }, toDisplayString(_ctx.$t("console_index.clickToBind")), 9, ["onClick"])) : createCommentVNode("", true)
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
const iHeader = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-750a61a0"]]);

export { iHeader as default };
//# sourceMappingURL=iHeader-C74cPF2z.mjs.map
