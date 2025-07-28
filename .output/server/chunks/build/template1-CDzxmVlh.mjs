import { _ as __nuxt_component_0, a as __nuxt_component_1$2 } from './Footer-BzkOeyGi.mjs';
import { _ as __nuxt_component_1 } from './AppBanner-9D5GSgIY.mjs';
import { b as useI18n, a as useHead, u as useSysBaseConfig, _ as __nuxt_component_1$1 } from './server.mjs';
import { defineComponent, computed, unref, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import './client-only-Bwxzq3Sq.mjs';
import './index-DkhcRogv.mjs';
import './el-dropdown-item-D-RGbJVD.mjs';
import './castArray-Dfo_ADyP.mjs';
import './el-avatar-WjaMCZM7.mjs';
import 'vue-router';
import './usePush-D6aSaMm8.mjs';
import './index-5j2mKh8h.mjs';
import 'pinia';
import './useSM2Encrypt-Q0Lfle1K.mjs';
import 'sm-crypto';
import './useDevice-HKbB_D79.mjs';
import './index-w2xSNbOG.mjs';
import './index-BznHALL9.mjs';
import './typescript-D6L75muK.mjs';
import './vnode-DDXzNtWa.mjs';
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
    const { t } = useI18n();
    useHead({
      title: `${useSysBaseConfig("RUNXIN_SYS_NAME")}-\u8054\u7CFB\u6211\u4EEC`,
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
    const contactData = computed(() => {
      return [
        {
          title: `${t("contactx.hotline")}\uFF1A`,
          text: useSysBaseConfig("RUNXIN_SERVICE_HOTLINE").split(",")[0] || "\u6682\u65E0\u6570\u636E",
          icon: "mdi:phone"
          // 电话图标
        },
        {
          title: `${t("contactx.onlineQQ")}\uFF1A`,
          text: useSysBaseConfig("RUNXIN_QQ_NUMBER") || "\u6682\u65E0\u6570\u636E",
          icon: "mdi:chat"
          // 聊天图标
        },
        {
          title: `${t("contactx.email")}\uFF1A`,
          text: useSysBaseConfig("RUNXIN_EMAIL") || "\u6682\u65E0\u6570\u636E",
          icon: "mdi:email"
          // 邮箱图标
        },
        {
          title: `${t("contactx.postalCode")}\uFF1A`,
          text: useSysBaseConfig("RUNXIN_ZIP_CODE") || "\u6682\u65E0\u6570\u636E",
          icon: "mdi:map-marker"
          // 地图标记图标
        },
        {
          title: `${t("contactx.companyAddress")}\uFF1A`,
          text: useSysBaseConfig("RUNXIN_COMPANY_ADDRESS") || "\u6682\u65E0\u6570\u636E",
          icon: "mdi:office-building"
          // 办公大楼图标
        }
      ];
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Header = __nuxt_component_0;
      const _component_AppBanner = __nuxt_component_1;
      const _component_Icon = __nuxt_component_1$1;
      const _component_Footer = __nuxt_component_1$2;
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_component_Header, null, null, _parent));
      _push(`<div class="body pt-[60px] xl:pt-[67.8px]">`);
      _push(ssrRenderComponent(_component_AppBanner, {
        title: "contactx.contactUs",
        des: "introx.companyValues"
      }, null, _parent));
      _push(`<div class="px-10 md:px-52 mb-24 pt-6 md:pt-24 gap-24 grid grid-cols-1 md:grid-cols-2 xll:grid-cols-3 hover:cursor-pointer"><!--[-->`);
      ssrRenderList(unref(contactData), (item, index) => {
        _push(`<div class="flex items-center gap-4 group"><span class="group-hover:border-blue-500 border-[1px] border-solid border-[#d9d6d5] rounded-full flex items-center justify-center w-[70px] h-[70px] transition-all duration-300 ease-in-out">`);
        _push(ssrRenderComponent(_component_Icon, {
          class: "group-hover:text-blue-500 text-5xl text-[#879099] transition-all duration-300 ease-in-out",
          name: item.icon
        }, null, _parent));
        _push(`</span><span class="font-bold whitespace-nowrap group-hover:text-blue-500 duration-300 ease-in-out">${ssrInterpolate(item.title)}</span><span class="group-hover:text-blue-500 duration-300 ease-in-out">${ssrInterpolate(item.text)}</span></div>`);
      });
      _push(`<!--]--></div>`);
      _push(ssrRenderComponent(_component_Footer, null, null, _parent));
      _push(`</div><!--]-->`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/about/contact-template/template1.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=template1-CDzxmVlh.mjs.map
