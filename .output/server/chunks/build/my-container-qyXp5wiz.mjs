import { E as ElCard } from './el-card-94GB1wDY.mjs';
import { b as useI18n, _ as __nuxt_component_1, C as ElButton } from './server.mjs';
import { defineComponent, unref, withCtx, createVNode, toDisplayString, createTextVNode, useSSRContext } from 'vue';
import { ssrInterpolate, ssrRenderList, ssrRenderComponent, ssrRenderStyle, ssrRenderAttr } from 'vue/server-renderer';
import { _ as _imports_0 } from './web-deploy-DNpJ6BCH.mjs';
import { useRouter, useRoute } from 'vue-router';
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
import 'dayjs';
import 'dayjs/plugin/updateLocale.js';
import 'dayjs/plugin/relativeTime.js';
import 'dayjs/plugin/utc.js';
import 'pinia';
import '@iconify/utils/lib/css/icon';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "my-container",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    const router = useRouter();
    useRoute();
    const cardData = [
      {
        title: "ecommerce.trafficImpact",
        icon: "mdi:chart-timeline-variant",
        text: "ecommerce.trafficImpactText"
      },
      {
        title: "ecommerce.transactionSecurity",
        icon: "mdi:lock-check-outline",
        text: "ecommerce.transactionSecurityText"
      },
      {
        title: "ecommerce.inventoryOrder",
        icon: "mdi:clipboard-list-outline",
        text: "ecommerce.inventoryOrderText"
      },
      {
        title: "ecommerce.userExperience",
        icon: "mdi:human-greeting-variant",
        text: "ecommerce.userExperienceText"
      }
    ];
    const cardData1 = [
      {
        title: "ecommerce.ops",
        icon: "mdi:tools",
        text: "ecommerce.opsText"
      },
      {
        title: "ecommerce.backup",
        icon: "mdi:backup-restore",
        text: "ecommerce.backupText"
      },
      {
        title: "ecommerce.scalability",
        icon: "mdi:cloud-sync-outline",
        text: "ecommerce.scalabilityText"
      },
      {
        title: "ecommerce.network",
        icon: "mdi:lan-connect",
        text: "ecommerce.networkText"
      }
    ];
    const cardData2 = [
      {
        title: "ecommerce.websiteSolution",
        icon: "mdi:web"
      },
      {
        title: "ecommerce.mobileSolution",
        icon: "mdi:cellphone-link"
      },
      {
        title: "ecommerce.gameSolution",
        icon: "mdi:gamepad-square-outline"
      },
      {
        title: "ecommerce.financeSolution",
        icon: "mdi:bank-outline"
      }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_card = ElCard;
      const _component_Icon = __nuxt_component_1;
      const _component_el_button = ElButton;
      _push(`<!--[--><div class="question"><h1 class="text-4xl py-6 md:py-24 text-center">${ssrInterpolate(unref(t)("ecommerce.problemTitle"))}</h1><div class="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-12"><!--[-->`);
      ssrRenderList(cardData, (c, index) => {
        _push(ssrRenderComponent(_component_el_card, {
          shadow: "hover",
          key: index
        }, {
          header: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<div class="flex items-center gap-2"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                style: { "color": "var(--el-color-primary)" },
                class: "text-3xl",
                name: c.icon
              }, null, _parent2, _scopeId));
              _push2(`<span class="text-xl" style="${ssrRenderStyle({ "color": "var(--el-color-primary)" })}"${_scopeId}>${ssrInterpolate(unref(t)(c.title))}</span></div>`);
            } else {
              return [
                createVNode("div", { class: "flex items-center gap-2" }, [
                  createVNode(_component_Icon, {
                    style: { "color": "var(--el-color-primary)" },
                    class: "text-3xl",
                    name: c.icon
                  }, null, 8, ["name"]),
                  createVNode("span", {
                    class: "text-xl",
                    style: { "color": "var(--el-color-primary)" }
                  }, toDisplayString(unref(t)(c.title)), 1)
                ])
              ];
            }
          }),
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<p class="leading-8" style="${ssrRenderStyle({ "color": "var(--el-color-info)" })}"${_scopeId}>${ssrInterpolate(unref(t)(c.text))}</p>`);
            } else {
              return [
                createVNode("p", {
                  class: "leading-8",
                  style: { "color": "var(--el-color-info)" }
                }, toDisplayString(unref(t)(c.text)), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></div></div><div class="question"><h1 class="text-4xl py-6 md:py-24 text-center">${ssrInterpolate(unref(t)("ecommerce.deployTitle"))}</h1><div class="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-12"><div class="md:col-span-2 flex"><img${ssrRenderAttr("src", _imports_0)} alt="" class="w-full"></div><div class="md:col-span-1 flex">`);
      _push(ssrRenderComponent(_component_el_card, {
        shadow: "hover",
        class: "flex-1 h-[100%]"
      }, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex items-center gap-2"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              style: { "color": "var(--el-color-primary)" },
              class: "text-3xl",
              name: "mdi:cube-outline"
            }, null, _parent2, _scopeId));
            _push2(`<span class="text-xl" style="${ssrRenderStyle({ "color": "var(--el-color-primary)" })}"${_scopeId}>${ssrInterpolate(unref(t)("ecommerce.architectureTitle"))}</span></div>`);
          } else {
            return [
              createVNode("div", { class: "flex items-center gap-2" }, [
                createVNode(_component_Icon, {
                  style: { "color": "var(--el-color-primary)" },
                  class: "text-3xl",
                  name: "mdi:cube-outline"
                }),
                createVNode("span", {
                  class: "text-xl",
                  style: { "color": "var(--el-color-primary)" }
                }, toDisplayString(unref(t)("ecommerce.architectureTitle")), 1)
              ])
            ];
          }
        }),
        footer: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_button, {
              size: "large",
              type: "primary",
              onClick: ($event) => unref(router).push({ name: "login" })
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(unref(t)("ecommerce.onlineConsult"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(t)("ecommerce.onlineConsult")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_el_button, {
                size: "large",
                type: "primary",
                onClick: ($event) => unref(router).push({ name: "login" })
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(unref(t)("ecommerce.onlineConsult")), 1)
                ]),
                _: 1
              }, 8, ["onClick"])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<p class="leading-8" style="${ssrRenderStyle({ "color": "var(--el-color-info)" })}"${_scopeId}>${ssrInterpolate(unref(t)("ecommerce.architectureText"))}</p>`);
          } else {
            return [
              createVNode("p", {
                class: "leading-8",
                style: { "color": "var(--el-color-info)" }
              }, toDisplayString(unref(t)("ecommerce.architectureText")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div><div class="question"><h1 class="text-4xl py-6 md:py-24 text-center">${ssrInterpolate(unref(t)("ecommerce.advantageTitle"))}</h1><div class="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-12"><!--[-->`);
      ssrRenderList(cardData1, (c, index) => {
        _push(ssrRenderComponent(_component_el_card, {
          shadow: "hover",
          key: index
        }, {
          header: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<div class="flex items-center gap-2 justify-center"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                style: { "color": "var(--el-color-primary)" },
                class: "text-8xl",
                name: c.icon
              }, null, _parent2, _scopeId));
              _push2(`</div>`);
            } else {
              return [
                createVNode("div", { class: "flex items-center gap-2 justify-center" }, [
                  createVNode(_component_Icon, {
                    style: { "color": "var(--el-color-primary)" },
                    class: "text-8xl",
                    name: c.icon
                  }, null, 8, ["name"])
                ])
              ];
            }
          }),
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<p class="leading-8" style="${ssrRenderStyle({ "color": "var(--el-color-info)" })}"${_scopeId}><span class="text-xl" style="${ssrRenderStyle({ "color": "var(--el-color-primary)" })}"${_scopeId}>${ssrInterpolate(unref(t)(c.title))}\uFF1A</span>${ssrInterpolate(unref(t)(c.text))}</p>`);
            } else {
              return [
                createVNode("p", {
                  class: "leading-8",
                  style: { "color": "var(--el-color-info)" }
                }, [
                  createVNode("span", {
                    class: "text-xl",
                    style: { "color": "var(--el-color-primary)" }
                  }, toDisplayString(unref(t)(c.title)) + "\uFF1A", 1),
                  createTextVNode(toDisplayString(unref(t)(c.text)), 1)
                ])
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></div></div><div class="question"><h1 class="text-4xl py-6 md:py-24 text-center">${ssrInterpolate(unref(t)("ecommerce.moreSolutions"))}</h1><div class="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-12"><!--[-->`);
      ssrRenderList(cardData2, (c, index) => {
        _push(ssrRenderComponent(_component_el_card, {
          class: "hover:cursor-pointer",
          shadow: "hover",
          key: index
        }, {
          header: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<div class="flex items-center gap-2 justify-center"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                style: { "color": "var(--el-color-info)" },
                class: "text-8xl",
                name: c.icon
              }, null, _parent2, _scopeId));
              _push2(`</div>`);
            } else {
              return [
                createVNode("div", { class: "flex items-center gap-2 justify-center" }, [
                  createVNode(_component_Icon, {
                    style: { "color": "var(--el-color-info)" },
                    class: "text-8xl",
                    name: c.icon
                  }, null, 8, ["name"])
                ])
              ];
            }
          }),
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<p class="text-xl text-center" style="${ssrRenderStyle({ "color": "var(--el-color-primary)" })}"${_scopeId}>${ssrInterpolate(unref(t)(c.title))}</p>`);
            } else {
              return [
                createVNode("p", {
                  class: "text-xl text-center",
                  style: { "color": "var(--el-color-primary)" }
                }, toDisplayString(unref(t)(c.title)), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></div></div><!--]-->`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/solutions/ecommerce-template/template1-modules/my-container.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=my-container-qyXp5wiz.mjs.map
