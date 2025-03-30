import { _ as __nuxt_component_0, a as __nuxt_component_1 } from './Footer-BLWHu0Cc.mjs';
import { defineComponent, useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
import Banner from './banner-D_WCrqZS.mjs';
import MyContent from './content-CnTrzAag.mjs';
import { u as useHead, g as useSysBaseConfig } from './server.mjs';
import './el-divider-GeyWHB5e.mjs';
import './index-CPOvDPCB.mjs';
import './el-button-CA37rQ6x.mjs';
import './index-Dxxd-xz4.mjs';
import './constants-Coy9eRa0.mjs';
import './icon-DSUce3XI.mjs';
import './client-only-Bwxzq3Sq.mjs';
import './index-BeET5ddK.mjs';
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
import './nuxt-link-RI3yC8vX.mjs';
import './el-scrollbar-BPUhkpTf.mjs';
import './index-DvpH2c-v.mjs';
import './el-sub-menu-I0OcKjCb.mjs';
import './el-popper-D6W-oS5g.mjs';
import './aria-DJRDfGoO.mjs';
import './castArray-D42e20gL.mjs';
import './typescript-D6L75muK.mjs';
import './vnode-CvS2ro6Y.mjs';
import './index-DlzCqRZJ.mjs';
import './el-avatar-DqC4zQe8.mjs';
import './usePush-HKV2jCMI.mjs';
import './index-FcaZXjVS.mjs';
import 'sm-crypto';
import './useDevice-B8_3wjUn.mjs';
import './el-carousel-item-CXk-HHwu.mjs';
import './index-C34fG4aH.mjs';
import './throttle-BJLhA46v.mjs';
import './debounce-SelUyGtR.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "template1",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: useSysBaseConfig("RUNXIN_SYS_NAME"),
      meta: [
        {
          name: "description",
          content: useSysBaseConfig("RUNXIN_SYS_DEFAULT_DESCRRIPTION")
        },
        {
          name: "keywords",
          content: useSysBaseConfig("RUNXIN_SYS_KEYWORDS")
        }
      ]
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Header = __nuxt_component_0;
      const _component_Footer = __nuxt_component_1;
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_component_Header, null, null, _parent));
      _push(`<div class="body pt-[60px] xl:pt-[67.8px]">`);
      _push(ssrRenderComponent(Banner, null, null, _parent));
      _push(ssrRenderComponent(MyContent, null, null, _parent));
      _push(ssrRenderComponent(_component_Footer, null, null, _parent));
      _push(`</div><!--]-->`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index/template/template1.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=template1-DPJGY4l7.mjs.map
