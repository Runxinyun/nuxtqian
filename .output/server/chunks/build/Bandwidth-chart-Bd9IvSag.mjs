import { E as ElCard } from './el-card-81zYSk7P.mjs';
import { N as ElButton } from './server.mjs';
import { v as vLoading } from './el-loading-Bp6PaQIz.mjs';
import { defineComponent, mergeProps, unref, withCtx, createVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrGetDirectiveProps, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
import { r as resorceStore } from './index-BBIHYCeB.mjs';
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
  __name: "Bandwidth-chart",
  __ssrInlineRender: true,
  props: {
    upLine: {
      type: Number,
      default: 0
    },
    downLine: {
      type: Number,
      default: 0
    }
  },
  setup(__props) {
    const resource = resorceStore();
    const props = __props;
    resource.loading = true;
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_card = ElCard;
      const _component_el_button = ElButton;
      const _directive_loading = vLoading;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex w-full h-full justify-center items-center flex-col gap-y-6" }, _attrs, ssrGetDirectiveProps(_ctx, _directive_loading, unref(resource).loading)))}>`);
      _push(ssrRenderComponent(_component_el_card, {
        style: { "width": "100%", "height": "100%" },
        shadow: "never"
      }, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="card-header"${_scopeId}>\u4E0A\u884C\u6D41\u91CF</div>`);
          } else {
            return [
              createVNode("div", { class: "card-header" }, "\u4E0A\u884C\u6D41\u91CF")
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_button, {
              text: "",
              type: "primary",
              style: { "width": "100%", "height": "100%" }
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span class="font-bold text-2xl"${_scopeId2}>${ssrInterpolate(props.downLine)}MB </span>`);
                } else {
                  return [
                    createVNode("span", { class: "font-bold text-2xl" }, toDisplayString(props.downLine) + "MB ", 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_el_button, {
                text: "",
                type: "primary",
                style: { "width": "100%", "height": "100%" }
              }, {
                default: withCtx(() => [
                  createVNode("span", { class: "font-bold text-2xl" }, toDisplayString(props.downLine) + "MB ", 1)
                ]),
                _: 1
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_el_card, {
        style: { "width": "100%", "height": "100%" },
        shadow: "never"
      }, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="card-header"${_scopeId}>\u4E0B\u884C\u6D41\u91CF</div>`);
          } else {
            return [
              createVNode("div", { class: "card-header" }, "\u4E0B\u884C\u6D41\u91CF")
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_button, {
              text: "",
              type: "primary",
              style: { "width": "100%", "height": "100%" }
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span class="font-bold text-2xl"${_scopeId2}>${ssrInterpolate(props.upLine)}MB </span>`);
                } else {
                  return [
                    createVNode("span", { class: "font-bold text-2xl" }, toDisplayString(props.upLine) + "MB ", 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_el_button, {
                text: "",
                type: "primary",
                style: { "width": "100%", "height": "100%" }
              }, {
                default: withCtx(() => [
                  createVNode("span", { class: "font-bold text-2xl" }, toDisplayString(props.upLine) + "MB ", 1)
                ]),
                _: 1
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=Bandwidth-chart-Bd9IvSag.mjs.map
