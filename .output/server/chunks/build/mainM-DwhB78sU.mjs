import { E as ElButton } from './el-button-CA37rQ6x.mjs';
import { useSSRContext, defineComponent, ref, resolveComponent, mergeProps, unref, withCtx, createTextVNode } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrRenderStyle, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
import { _ as _export_sfc } from './server.mjs';
import './index-CPOvDPCB.mjs';
import './index-Dxxd-xz4.mjs';
import './constants-Coy9eRa0.mjs';
import './icon-DSUce3XI.mjs';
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
  __name: "mainM",
  __ssrInlineRender: true,
  setup(__props) {
    let cardData = ref([
      { n: 0, t: "\u5F85\u7EED\u8D39\u4EA7\u54C1\u524D\u5F80\u7EED\u8D39", color: "#F56C6C" },
      { n: 0, t: "\u672A\u5B8C\u6210\u8BA2\u5355\u524D\u5F80\u652F\u4ED8", color: "#F56C6C" },
      { n: 0, t: "\u672A\u5904\u7406\u5DE5\u5355", color: "#F56C6C" }
    ]);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_count_to = resolveComponent("count-to");
      const _component_el_button = ElButton;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "mainM grid grid-cols-1 2xl:grid-cols-[850.66px_1fr] gap-5" }, _attrs))} data-v-e016af6e><div class="mainM-l" data-v-e016af6e><div class="m1T" data-v-e016af6e>\u5F85\u529E\u4E8B\u9879</div><div class="itembox grid grid-cols-1 md:grid-cols-3 gap-3" data-v-e016af6e><!--[-->`);
      ssrRenderList(unref(cardData), (item, index) => {
        _push(`<div class="item" data-v-e016af6e><span class="span0" data-v-e016af6e><div class="n" style="${ssrRenderStyle({ color: item.color })}" data-v-e016af6e>`);
        _push(ssrRenderComponent(_component_count_to, {
          startVal: 0,
          endVal: item.n,
          decimals: 0,
          duration: 5e3
        }, null, _parent));
        _push(`</div><div class="t" data-v-e016af6e>\u4E2A</div></span><span class="span1" data-v-e016af6e>${ssrInterpolate(item.t)}</span></div>`);
      });
      _push(`<!--]--></div></div><div class="mainM-r" data-v-e016af6e><img class="mainM-rl" src="https://www.rxinyun.com/Uploads/2022-10-24/6355aafb7335a.jpg" alt="" data-v-e016af6e><div class="mainM-rr" data-v-e016af6e><div class="t" data-v-e016af6e>\u65E0\u9700\u4E0B\u8F7D\uFF0C\u968F\u65F6\u968F\u5730\u79FB\u52A8\u7BA1\u63A7\u4EA7\u54C1\u4FE1\u606F \u66F4\u8F7B\u91CF\uFF0C\u66F4\u5B89\u5168\uFF0C\u66F4\u4FBF\u6377</div>`);
      _push(ssrRenderComponent(_component_el_button, {
        class: "btn",
        type: "primary",
        plain: ""
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`\u6211\u8981\u63D0\u5EFA\u8BAE`);
          } else {
            return [
              createTextVNode("\u6211\u8981\u63D0\u5EFA\u8BAE")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/template/template1-modules/main/mainM.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const mainM = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-e016af6e"]]);

export { mainM as default };
//# sourceMappingURL=mainM-DwhB78sU.mjs.map
