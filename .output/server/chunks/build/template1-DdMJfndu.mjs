import { E as ElCard } from './el-card-DzSmXEvp.mjs';
import __nuxt_component_1 from './index-DWIXlG0p.mjs';
import { E as ElScrollbar } from './index-Czm_4dsy.mjs';
import { _ as _export_sfc, aH as useI18n, a as useRouter } from './server.mjs';
import { useSSRContext, defineComponent, mergeProps, withCtx, createVNode, unref } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
import Enterprise from './enterprise-C_Gtudz_.mjs';
import './plugin-vue_export-helper-BqDg8bah.mjs';
import '@iconify/utils/lib/css/icon';
import './index-5xE9ffd3.mjs';
import './index-BHfNRVO3.mjs';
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
import './el-form-item-QT6sCr7_.mjs';
import './constants-BXBCHRH4.mjs';
import './castArray-B4NqdzRs.mjs';
import './use-form-common-props-CC3LSvq9.mjs';
import './_baseClone--WFQqzi1.mjs';
import './_Uint8Array-Dgs1Eo5m.mjs';
import './_initCloneObject-DE465wtn.mjs';
import './el-select-BPQlIxTt.mjs';
import './el-popper-CQsfiySM.mjs';
import './aria-DJRDfGoO.mjs';
import './index-CC9P-XPQ.mjs';
import './strings-BM6rn5bN.mjs';
import './isEqual-CLX_Tx8i.mjs';
import './index-DIc9CGeI.mjs';
import './icon-CuxPGMYe.mjs';
import './event-BZTOGHfp.mjs';
import './debounce-C3sYCFTN.mjs';
import './_baseIteratee-BGwjWxGZ.mjs';
import './index-Ljao8dGX.mjs';
import './el-input-BNDntKw0.mjs';
import './typescript-D6L75muK.mjs';
import './el-progress-BdXG9IFM.mjs';
import './el-link-BDESPKGu.mjs';
import './index-PNCOgS_o.mjs';
import './index-dH96lBgG.mjs';
import './auth-dialog-CaZn2nc8.mjs';
import 'vue3-next-qrcode';
import './index-BjIRpHlI.mjs';
import 'sm-crypto';
import './useDevice-B8_3wjUn.mjs';
import './index-BLFCOvlJ.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "template1",
  __ssrInlineRender: true,
  setup(__props) {
    useI18n();
    const router = useRouter();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_card = ElCard;
      const _component_Icon = __nuxt_component_1;
      const _component_el_scrollbar = ElScrollbar;
      _push(ssrRenderComponent(_component_el_card, mergeProps({
        shadow: "never",
        "body-class": "!p-2 md:!px-4 md:!py-1",
        class: "!bg-white !rounded-[8px] !border-0",
        style: { "height": "calc(100vh - 90px)" }
      }, _attrs), {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex items-center gap-x-4" data-v-7b185ff8${_scopeId}><button class="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 hover:bg-blue-100 transition-all duration-300" data-v-7b185ff8${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "material-symbols:arrow-back",
              class: "w-6 h-6 text-gray-600 hover:text-blue-600 transition-colors duration-300"
            }, null, _parent2, _scopeId));
            _push2(`</button><span class="font-bold text-gray-800" data-v-7b185ff8${_scopeId}>\u4F01\u4E1A\u8BA4\u8BC1</span></div>`);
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
                createVNode("span", { class: "font-bold text-gray-800" }, "\u4F01\u4E1A\u8BA4\u8BC1")
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_scrollbar, { class: "scrollbar p-3 pb-[10px]" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(Enterprise, null, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(Enterprise)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_el_scrollbar, { class: "scrollbar p-3 pb-[10px]" }, {
                default: withCtx(() => [
                  createVNode(Enterprise)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/enterprise-template/template1.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const template1 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-7b185ff8"]]);

export { template1 as default };
//# sourceMappingURL=template1-DdMJfndu.mjs.map
