import { v as vLoading } from './el-loading-Bp6PaQIz.mjs';
import { defineComponent, computed, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrGetDirectiveProps, ssrRenderStyle, ssrInterpolate } from 'vue/server-renderer';
import { r as resorceStore } from './index-BBIHYCeB.mjs';
import './server.mjs';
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
  __name: "spherical-chart",
  __ssrInlineRender: true,
  props: {
    upNet: {
      type: Number,
      default: 0
    }
  },
  setup(__props) {
    const resource = resorceStore();
    const props = __props;
    const rs = computed(() => {
      if (props.upNet !== 0) {
        return props.upNet / 128;
      } else {
        return 0;
      }
    });
    resource.loading = true;
    return (_ctx, _push, _parent, _attrs) => {
      const _directive_loading = vLoading;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "cbox w-full h-full flex flex-col justify-end gap-y-4" }, _attrs, ssrGetDirectiveProps(_ctx, _directive_loading, unref(resource).loading)))}><div style="${ssrRenderStyle({ "color": "var(--el-color-primary)" })}" class="font-bold text-2xl w-full flex-[3.3] flex items-center justify-center border-solid border-[#e6e6e8] border-[1px]">${ssrInterpolate(rs.value)}MB/S </div><div class="p-4 flex items-center justify-start w-full flex-[1] h-[60px] bg-[#FAFAFC]">1Mbps\u7B49\u4E8E128k/s</div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=spherical-chart-CoVtQl2K.mjs.map
