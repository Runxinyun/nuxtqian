import __nuxt_component_1 from './index-DWIXlG0p.mjs';
import { E as ElButton } from './index-PNCOgS_o.mjs';
import { _ as _export_sfc, aH as useI18n } from './server.mjs';
import { useSSRContext, defineComponent, computed, mergeProps, unref, withCtx, createTextVNode, toDisplayString } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderList, ssrRenderStyle, ssrRenderComponent } from 'vue/server-renderer';
import { CountTo } from 'vue3-count-to';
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
import './index-dH96lBgG.mjs';
import './use-form-common-props-CC3LSvq9.mjs';
import './constants-BXBCHRH4.mjs';
import './icon-CuxPGMYe.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "mainM",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    let cardData = computed(() => {
      return [
        { n: 0, t: t("console_index.pendingRenewal"), color: "#F56C6C", icon: "mdi:credit-card-refresh" },
        { n: 0, t: t("console_index.pendingPayment"), color: "#F56C6C", icon: "mdi:cart-arrow-right" },
        { n: 0, t: t("console_index.pendingTicket"), color: "#F56C6C", icon: "mdi:ticket-confirmation-outline" }
      ];
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_1;
      const _component_el_button = ElButton;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "mainM grid grid-cols-1 2xl:grid-cols-[850.66px_1fr] gap-5" }, _attrs))} data-v-195b7efc><div class="mainM-l" data-v-195b7efc><div class="m1T" data-v-195b7efc>${ssrInterpolate(_ctx.$t("console_index.todoList"))}</div><div class="itembox grid grid-cols-1 md:grid-cols-3 gap-3" data-v-195b7efc><!--[-->`);
      ssrRenderList(unref(cardData), (item, index) => {
        _push(`<div class="item" data-v-195b7efc><span class="span0" data-v-195b7efc><div class="n" style="${ssrRenderStyle({ color: item.color })}" data-v-195b7efc>`);
        _push(ssrRenderComponent(unref(CountTo), {
          startVal: 0,
          endVal: item.n,
          decimals: 0,
          duration: 5e3
        }, null, _parent));
        _push(`</div><div class="t" style="${ssrRenderStyle({ color: item.color })}" data-v-195b7efc>\u4E2A</div></span><div class="text-[13px] text-[#a0a2a3] transition-all flex items-center gap-x-2" data-v-195b7efc>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: item.icon,
          class: "text-[16px]"
        }, null, _parent));
        _push(`<span class="text-nowrap" data-v-195b7efc>${ssrInterpolate(item.t)}</span></div></div>`);
      });
      _push(`<!--]--></div></div><div class="mainM-r" data-v-195b7efc><img class="mainM-rl" src="https://www.rxinyun.com/Uploads/2022-10-24/6355aafb7335a.jpg" alt="" data-v-195b7efc><div class="mainM-rr" data-v-195b7efc><div class="t h-[70px] md:h-auto overflow-hidden text-ellipsis md:overflow-visible" data-v-195b7efc>${ssrInterpolate(_ctx.$t("console_index.noDownloadSlogan"))}</div>`);
      _push(ssrRenderComponent(_component_el_button, {
        class: "btn",
        type: "primary",
        plain: ""
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("console_index.suggest"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("console_index.suggest")), 1)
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
const mainM = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-195b7efc"]]);

export { mainM as default };
//# sourceMappingURL=mainM-Cn6D7KjA.mjs.map
