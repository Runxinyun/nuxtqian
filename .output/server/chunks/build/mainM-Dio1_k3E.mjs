import { K as _export_sfc, b as useI18n, _ as __nuxt_component_1, N as ElButton } from './server.mjs';
import { useSSRContext, defineComponent, computed, mergeProps, unref, withCtx, createTextVNode, toDisplayString } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderList, ssrRenderStyle, ssrRenderComponent, ssrRenderAttr } from 'vue/server-renderer';
import { CountTo } from 'vue3-count-to';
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

const _imports_0 = "data:image/svg+xml,%3csvg%20t='1747042595235'%20class='icon'%20viewBox='0%200%201024%201024'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20p-id='4264'%20width='200'%20height='200'%3e%3cpath%20d='M259.2%20262.4h64v64h-64z'%20fill='%23707070'%20p-id='4265'%3e%3c/path%3e%3cpath%20d='M451.2%20134.4h-320v320h320v-320z%20m-64%20256h-192v-192h192v192zM259.2%20704h64v64h-64z'%20fill='%23707070'%20p-id='4266'%3e%3c/path%3e%3cpath%20d='M451.2%20576h-320v320h320V576z%20m-64%20256h-192v-192h192v192zM700.8%20262.4h64v64h-64z'%20fill='%23707070'%20p-id='4267'%3e%3c/path%3e%3cpath%20d='M892.8%20134.4h-320v320h320v-320z%20m-64%20256h-192v-192h192v192z'%20fill='%23707070'%20p-id='4268'%3e%3c/path%3e%3cpath%20d='M444.8%20531.2v-32H134.4v32z'%20fill='%23707070'%20p-id='4269'%3e%3c/path%3e%3cpath%20d='M524.8%20140.8h-32v748.8h32z'%20fill='%23707070'%20p-id='4270'%3e%3c/path%3e%3cpath%20d='M854.4%20716.8h32v-214.4h-32z'%20fill='%23707070'%20p-id='4271'%3e%3c/path%3e%3cpath%20d='M755.2%20716.8h32v-214.4h-32z'%20fill='%23707070'%20p-id='4272'%3e%3c/path%3e%3cpath%20d='M665.6%20502.4v387.2h32V502.4h-16z'%20fill='%23707070'%20p-id='4273'%3e%3c/path%3e%3cpath%20d='M579.2%20502.4v387.2h32V502.4h-16zM758.4%20761.6h128v128h-128z'%20fill='%23707070'%20p-id='4274'%3e%3c/path%3e%3c/svg%3e";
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
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "mainM grid grid-cols-1 2xl:grid-cols-[850.66px_1fr] gap-5" }, _attrs))} data-v-230fb2ae><div class="mainM-l" data-v-230fb2ae><div class="m1T" data-v-230fb2ae>${ssrInterpolate(_ctx.$t("console_index.todoList"))}</div><div class="itembox grid grid-cols-1 md:grid-cols-3 gap-3" data-v-230fb2ae><!--[-->`);
      ssrRenderList(unref(cardData), (item, index) => {
        _push(`<div class="item" data-v-230fb2ae><span class="span0" data-v-230fb2ae><div class="n" style="${ssrRenderStyle({ color: item.color })}" data-v-230fb2ae>`);
        _push(ssrRenderComponent(unref(CountTo), {
          startVal: 0,
          endVal: item.n,
          decimals: 0,
          duration: 5e3
        }, null, _parent));
        _push(`</div><div class="t" style="${ssrRenderStyle({ color: item.color })}" data-v-230fb2ae>\u4E2A</div></span><div class="text-[13px] text-[#a0a2a3] transition-all flex items-center gap-x-2" data-v-230fb2ae>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: item.icon,
          class: "text-[16px]"
        }, null, _parent));
        _push(`<span class="text-nowrap" data-v-230fb2ae>${ssrInterpolate(item.t)}</span></div></div>`);
      });
      _push(`<!--]--></div></div><div class="mainM-r" data-v-230fb2ae><img class="mainM-rl"${ssrRenderAttr("src", _imports_0)} alt="" data-v-230fb2ae><div class="mainM-rr" data-v-230fb2ae><div class="t h-[70px] md:h-auto overflow-hidden text-ellipsis md:overflow-visible" data-v-230fb2ae>${ssrInterpolate(_ctx.$t("console_index.noDownloadSlogan"))}</div>`);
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
const mainM = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-230fb2ae"]]);

export { mainM as default };
//# sourceMappingURL=mainM-Dio1_k3E.mjs.map
