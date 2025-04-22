import { E as ElLink } from './el-link-DaLcB1cf.mjs';
import { E as ElButton } from './index-DAGKwXun.mjs';
import { _ as _export_sfc } from './server.mjs';
import { useSSRContext, defineComponent, ref, unref, mergeProps, withCtx, createTextVNode, toDisplayString } from 'vue';
import { ssrRenderAttrs, ssrRenderStyle, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
import { Vue3NextQrcode } from 'vue3-next-qrcode';
import './index-dSYMWh-4.mjs';
import './plugin-vue_export-helper-BqDg8bah.mjs';
import './icon-DoeDBwWE.mjs';
import './index-DoDd4e0d.mjs';
import './use-form-common-props-CxP3g5hW.mjs';
import './constants-BXBCHRH4.mjs';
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
  __name: "auth-dialog",
  __ssrInlineRender: true,
  setup(__props, { expose: __expose }) {
    let link = ref("1");
    let isAuth = ref(false);
    __expose({
      link,
      isAuth
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_link = ElLink;
      const _component_el_button = ElButton;
      if (unref(link) === "1") {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "code" }, _attrs))} data-v-676a0019><p style="${ssrRenderStyle({ "text-align": "left" })}" data-v-676a0019>\u60A8\u786E\u5B9A\u8981\u63D0\u4EA4\u5417\uFF1F</p></div>`);
      } else {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "code flex flex-col gap-3" }, _attrs))} data-v-676a0019><p class="flex-center" data-v-676a0019>\u8BF7\u4F7F\u7528 `);
        _push(ssrRenderComponent(_component_el_link, { type: "primary" }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`\u652F\u4ED8\u5B9D`);
            } else {
              return [
                createTextVNode("\u652F\u4ED8\u5B9D")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(` \u626B\u63CF\u4E0B\u65B9\u4E8C\u7EF4\u7801\uFF0C\u8FDB\u884C\u4EBA\u8138\u9A8C\u8BC1</p>`);
        _push(ssrRenderComponent(unref(Vue3NextQrcode), { text: unref(link) }, null, _parent));
        _push(`<p class="flex-center" data-v-676a0019>\u6B64\u4E8C\u7EF4\u7801\u6709\u6548\u671F\u4E3A `);
        _push(ssrRenderComponent(_component_el_button, {
          link: "",
          type: "primary"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`5\u5206\u949F`);
            } else {
              return [
                createTextVNode("5\u5206\u949F")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</p>`);
        _push(ssrRenderComponent(_component_el_button, {
          link: "",
          type: "danger"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`\u8BF7\u52FF\u5C06\u4E8C\u7EF4\u7801\u8F6C\u53D1\u7ED9\u5176\u4ED6\u4EBA\uFF0C\u4EE5\u514D\u9020\u6210\u8D22\u4EA7\u635F\u5931\uFF01`);
            } else {
              return [
                createTextVNode("\u8BF7\u52FF\u5C06\u4E8C\u7EF4\u7801\u8F6C\u53D1\u7ED9\u5176\u4ED6\u4EBA\uFF0C\u4EE5\u514D\u9020\u6210\u8D22\u4EA7\u635F\u5931\uFF01")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_el_button, {
          class: "status",
          type: unref(isAuth) ? "success" : "danger"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(isAuth) ? "\u8BA4\u8BC1\u5DF2\u901A\u8FC7" : "\u8BA4\u8BC1\u672A\u901A\u8FC7")}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(isAuth) ? "\u8BA4\u8BC1\u5DF2\u901A\u8FC7" : "\u8BA4\u8BC1\u672A\u901A\u8FC7"), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      }
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/verified-template/template1-modules/auth-dialog.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const authDialog = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-676a0019"]]);

export { authDialog as default };
//# sourceMappingURL=auth-dialog-C2ICJpVy.mjs.map
