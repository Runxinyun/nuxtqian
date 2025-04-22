import { _ as __nuxt_component_0, a as __nuxt_component_1 } from './Footer-CQcVdtC3.mjs';
import { defineComponent, useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
import WxCallback from './wx-callback-B5ItQBa8.mjs';
import { l as loginStore } from './index-BjIRpHlI.mjs';
import { aH as useI18n } from './server.mjs';
import './el-divider-rqPm_q6D.mjs';
import './plugin-vue_export-helper-BqDg8bah.mjs';
import './index-DAGKwXun.mjs';
import './index-dSYMWh-4.mjs';
import './index-DoDd4e0d.mjs';
import './use-form-common-props-CxP3g5hW.mjs';
import './constants-BXBCHRH4.mjs';
import './icon-DoeDBwWE.mjs';
import './client-only-Bwxzq3Sq.mjs';
import './index-DWIXlG0p.mjs';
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
import './index-BfM4eD_2.mjs';
import './index-Bsw34X3V.mjs';
import './el-dropdown-item-QGjv_Haj.mjs';
import './el-popper-UPN36dDp.mjs';
import './aria-DJRDfGoO.mjs';
import './castArray-CQ4bESEE.mjs';
import './el-avatar-DgaHcy0i.mjs';
import './usePush-DCu1BBaX.mjs';
import './index-Dm_qHIsL.mjs';
import './typescript-D6L75muK.mjs';
import './vnode-CQLkv0aZ.mjs';
import './index-BtKAJssX.mjs';
import './strings-d2KAfGq4.mjs';
import './event-BZTOGHfp.mjs';
import './index-Dr0vz02L.mjs';
import './wx-login-BnIeIVec.mjs';
import './el-form-item-BL7JzYWu.mjs';
import './_Uint8Array-CxafHmq4.mjs';
import './_initCloneObject-B9cAjTKq.mjs';
import './el-input-hM2Q5bPN.mjs';
import './index-ClO4LGYP.mjs';
import './useSendCode-kUH4iF0L.mjs';
import 'sm-crypto';
import './useDevice-B8_3wjUn.mjs';
import './wx-register-BAotYA07.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "template1",
  __ssrInlineRender: true,
  setup(__props) {
    useI18n();
    loginStore();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Header = __nuxt_component_0;
      const _component_Footer = __nuxt_component_1;
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_component_Header, null, null, _parent));
      _push(`<div class="body pt-[60px] xl:pt-[67.8px]">`);
      _push(ssrRenderComponent(WxCallback, null, null, _parent));
      _push(ssrRenderComponent(_component_Footer, null, null, _parent));
      _push(`</div><!--]-->`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/wxloginbackup/template/template1.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=template1-CAfBtWie.mjs.map
