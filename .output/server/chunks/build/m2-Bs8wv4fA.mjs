import { E as ElCard } from './el-card-DzSmXEvp.mjs';
import { _ as _export_sfc } from './server.mjs';
import { useSSRContext, defineComponent, ref, mergeProps, withCtx, createVNode, toDisplayString, unref } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr } from 'vue/server-renderer';
import _sfc_main$1 from './line-chart-BizTtOya.mjs';
import _sfc_main$2 from './line-chart2-DgRfDcEW.mjs';
import _sfc_main$3 from './line-chart3-eyEoGgt-.mjs';
import { r as resorceStore } from './index-CQ0gYqpg.mjs';
import { u as useResource } from './resource-BFf4ke2o.mjs';
import { useRouter, useRoute } from 'vue-router';
import './plugin-vue_export-helper-BqDg8bah.mjs';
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
import './echarts-C1U7oX8X.mjs';
import './index-CoPf0aiV.mjs';
import './index-BLFCOvlJ.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "m2",
  __ssrInlineRender: true,
  setup(__props) {
    const resource = resorceStore();
    useRouter();
    const route = useRoute();
    let img = ref("");
    const { timeArr, cpuArr, memArr, BytesSentPersecArr, BytesReceivedPersecArr } = useResource(
      () => resource.getResourceData(route.query.id),
      100
    );
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_card = ElCard;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex-col cardbox grid grid-cols-1 md:grid-cols-2" }, _attrs))} data-v-f137bfab>`);
      _push(ssrRenderComponent(_component_el_card, {
        class: "flex-col",
        shadow: "never"
      }, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="card-header" data-v-f137bfab${_scopeId}><span data-v-f137bfab${_scopeId}>${ssrInterpolate(_ctx.$t("m2.snapshot"))}</span></div>`);
          } else {
            return [
              createVNode("div", { class: "card-header" }, [
                createVNode("span", null, toDisplayString(_ctx.$t("m2.snapshot")), 1)
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="containerBox flex-center" data-v-f137bfab${_scopeId}><img class="h-100 w-full object-cover"${ssrRenderAttr("src", unref(img))} alt="" data-v-f137bfab${_scopeId}></div>`);
          } else {
            return [
              createVNode("div", { class: "containerBox flex-center" }, [
                createVNode("img", {
                  class: "h-100 w-full object-cover",
                  src: unref(img),
                  alt: ""
                }, null, 8, ["src"])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_el_card, { shadow: "never" }, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="card-header" data-v-f137bfab${_scopeId}><span data-v-f137bfab${_scopeId}>${ssrInterpolate(_ctx.$t("m2.cpu"))}</span></div>`);
          } else {
            return [
              createVNode("div", { class: "card-header" }, [
                createVNode("span", null, toDisplayString(_ctx.$t("m2.cpu")), 1)
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$1, {
              timeArr: unref(timeArr),
              cpuArr: unref(cpuArr)
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_sfc_main$1, {
                timeArr: unref(timeArr),
                cpuArr: unref(cpuArr)
              }, null, 8, ["timeArr", "cpuArr"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_el_card, { shadow: "never" }, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="card-header" data-v-f137bfab${_scopeId}><span data-v-f137bfab${_scopeId}>${ssrInterpolate(_ctx.$t("m2.network"))}</span></div>`);
          } else {
            return [
              createVNode("div", { class: "card-header" }, [
                createVNode("span", null, toDisplayString(_ctx.$t("m2.network")), 1)
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$2, {
              timeArr: unref(timeArr),
              BytesSentPersecArr: unref(BytesSentPersecArr),
              BytesReceivedPersecArr: unref(BytesReceivedPersecArr)
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_sfc_main$2, {
                timeArr: unref(timeArr),
                BytesSentPersecArr: unref(BytesSentPersecArr),
                BytesReceivedPersecArr: unref(BytesReceivedPersecArr)
              }, null, 8, ["timeArr", "BytesSentPersecArr", "BytesReceivedPersecArr"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_el_card, { shadow: "never" }, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="card-header" data-v-f137bfab${_scopeId}><span data-v-f137bfab${_scopeId}>${ssrInterpolate(_ctx.$t("m2.memory"))}</span></div>`);
          } else {
            return [
              createVNode("div", { class: "card-header" }, [
                createVNode("span", null, toDisplayString(_ctx.$t("m2.memory")), 1)
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$3, {
              timeArr: unref(timeArr),
              memArr: unref(memArr)
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_sfc_main$3, {
                timeArr: unref(timeArr),
                memArr: unref(memArr)
              }, null, 8, ["timeArr", "memArr"])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/server-admin-template/template1-modules/server-admin-index-modules/m2.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const m2 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-f137bfab"]]);

export { m2 as default };
//# sourceMappingURL=m2-Bs8wv4fA.mjs.map
