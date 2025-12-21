import { _ as __nuxt_component_0, a as __nuxt_component_1$1 } from './Footer-DygG5Mek.mjs';
import { Q as useApiFetch, _ as __nuxt_component_1 } from './server.mjs';
import { defineComponent, ref, unref, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
import { useRouter, useRoute } from 'vue-router';
import { f as useDateFormat } from './index-BX8I2q4p.mjs';
import './nuxt-link-BhX21Mxf.mjs';
import './index-CR_4ooXs.mjs';
import './el-dropdown-item-GUFTe4Qg.mjs';
import './castArray-Dfo_ADyP.mjs';
import './el-avatar-DqtYHqc9.mjs';
import './usePush-CgyVZNpp.mjs';
import './index-hB_M3Q8p.mjs';
import 'pinia';
import './useSM2Encrypt-Q0Lfle1K.mjs';
import 'sm-crypto';
import './useDevice-CR9zaP3I.mjs';
import './index-BzKa0WWZ.mjs';
import './index-KDfpkI7s.mjs';
import './typescript-D6L75muK.mjs';
import './vnode-ASOoNfKD.mjs';
import './client-only-Bwxzq3Sq.mjs';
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
import '@iconify/utils/lib/css/icon';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "template1",
  __ssrInlineRender: true,
  setup(__props) {
    useRouter();
    const route = useRoute();
    const notices = ref(null);
    const initNews = async (id) => {
      const { data: res } = await useApiFetch(`/news/getNewsById/${id}`);
      if (res.code === 200) {
        console.log(res);
        notices.value = res.data;
      }
    };
    initNews(route.query.id);
    return (_ctx, _push, _parent, _attrs) => {
      var _a2;
      var _a, _b, _c, _d;
      const _component_Header = __nuxt_component_0;
      const _component_Icon = __nuxt_component_1;
      const _component_Footer = __nuxt_component_1$1;
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_component_Header, null, null, _parent));
      _push(`<div class="body pt-[60px] xl:pt-[67.8px] bg-gradient-to-b from-blue-50 to-white min-h-screen px-4 xl:px-20"><div class="bg-white rounded-xl p-8 mt-6 border border-blue-100 flex flex-col items-center justify-center gap-4 mb-8"><h1 class="text-3xl font-bold text-blue-700 mb-4">${ssrInterpolate((_a = notices.value) == null ? void 0 : _a.title)}</h1><div class="text-sm text-gray-500 mb-6 flex items-center gap-2">`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "mdi:clock-outline",
        class: "text-blue-500"
      }, null, _parent));
      _push(`<span>${ssrInterpolate(((_b = notices.value) == null ? void 0 : _b.createTime) ? unref(useDateFormat)((_c = notices.value) == null ? void 0 : _c.createTime, "YYYY-MM-DD HH:mm:ss") : "------")}</span></div><div class="text-base text-gray-800 leading-relaxed mb-10">${(_a2 = (_d = notices.value) == null ? void 0 : _d.content) != null ? _a2 : ""}</div></div>`);
      _push(ssrRenderComponent(_component_Footer, null, null, _parent));
      _push(`</div><!--]-->`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/newsDetail/template/template1.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=template1-BRZ--PQL.mjs.map
