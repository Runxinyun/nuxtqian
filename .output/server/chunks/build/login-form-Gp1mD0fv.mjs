import { K as _export_sfc, b as useI18n, a as useSysBaseConfig } from './server.mjs';
import { useSSRContext, defineComponent, ref, mergeProps, unref, createVNode, resolveDynamicComponent } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrRenderAttr, ssrRenderVNode } from 'vue/server-renderer';
import LoginByPwd from './login-by-pwd-DpC3TSm1.mjs';
import LoginByPhone from './login-by-phone-3qAGlaRZ.mjs';
import LoginByWx from './login-by-wx-A1ZJSTtZ.mjs';
import { u as useLocaleRouter } from './usePush-D6aSaMm8.mjs';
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
import './el-form-item-BL7sXyDO.mjs';
import './castArray-Dfo_ADyP.mjs';
import './_baseClone-CkAo-7x7.mjs';
import './_Uint8Array-C7FRi0l3.mjs';
import './_initCloneObject-VMQKJv05.mjs';
import './el-input-P0VW8b29.mjs';
import './typescript-D6L75muK.mjs';
import './event-BZTOGHfp.mjs';
import './index-DCTrhFOz.mjs';
import './index-BiEK2N6p.mjs';
import './el-checkbox-COXGXPYE.mjs';
import './isEqual-Chh7Ecs0.mjs';
import './index-zk2vs-UE.mjs';
import './useSM2Encrypt-Q0Lfle1K.mjs';
import 'sm-crypto';
import './useDevice-HKbB_D79.mjs';
import './useSendCode-DGMUDQIW.mjs';
import './el-loading-Bp6PaQIz.mjs';
import './index-BX8I2q4p.mjs';

const account = "data:image/svg+xml,%3csvg%20t='1763448677894'%20class='icon'%20viewBox='0%200%201024%201024'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20p-id='2565'%20width='200'%20height='200'%3e%3cpath%20d='M621.568%20781.824h-24.064c-9.728%200-17.92-8.192-17.92-17.92s8.192-17.92%2017.92-17.92h24.064c9.728%200%2017.92%208.192%2017.92%2017.92s-8.192%2017.92-17.92%2017.92z'%20fill='%23000'%20p-id='2566'%3e%3c/path%3e%3cpath%20d='M731.136%20781.824h-55.808c-9.728%200-17.92-8.192-17.92-17.92s8.192-17.92%2017.92-17.92h55.296c-3.584-39.424-19.968-75.264-46.592-103.936-26.112-27.648-60.928-46.592-98.304-52.736-0.512%200-1.024%200-1.536%200.512-22.016%2028.16-51.2%2067.072-56.832%2074.752-3.584%204.608-9.216%207.68-15.36%207.68s-11.776-2.56-15.872-7.168c-8.192-10.24-36.864-45.568-59.392-72.704-0.512-0.512-1.024-0.512-1.536-0.512-37.888%208.192-71.168%2027.136-95.744%2054.272-25.088%2027.136-40.448%2061.952-44.032%2099.84h244.736c9.728%200%2017.92%208.192%2017.92%2017.92s-8.192%2017.92-17.92%2017.92h-245.76c-9.728%200-19.456-4.096-26.112-11.264-6.656-7.168-9.728-17.408-9.216-27.136%208.192-92.16%2074.24-165.376%20167.424-186.368%2013.824-3.072%2027.648%201.536%2036.352%2012.288%2015.872%2018.944%2034.304%2041.472%2047.104%2057.344%2011.776-15.872%2030.208-39.424%2044.544-58.88%208.192-10.752%2022.016-16.384%2035.328-13.824%2045.056%207.68%2087.04%2030.208%20118.272%2063.488%2032.256%2034.304%2051.712%2077.824%2056.32%20125.44%201.024%209.728-2.56%2019.456-9.216%2026.624-4.608%207.68-13.824%2012.288-24.064%2012.288zM508.416%20278.528c30.72%200%2059.392%2011.776%2080.896%2033.792%2021.504%2021.504%2033.792%2050.176%2033.792%2080.896s-11.776%2059.392-33.792%2080.896c-21.504%2021.504-50.176%2033.792-80.896%2033.792s-59.392-11.776-80.896-33.792c-21.504-21.504-33.792-50.176-33.792-80.896s12.288-59.904%2033.792-81.408%2050.688-33.28%2080.896-33.28m0-35.84C425.472%20242.688%20358.4%20309.76%20358.4%20392.704s67.072%20150.016%20150.016%20150.016%20150.016-67.072%20150.016-150.016-67.072-150.016-150.016-150.016z'%20fill='%23000'%20p-id='2567'%3e%3c/path%3e%3cpath%20d='M512%208.192c-278.016%200-503.808%20225.792-503.808%20503.808s225.792%20503.808%20503.808%20503.808%20503.808-225.792%20503.808-503.808c0-277.504-225.792-503.808-503.808-503.808z%20m0%20966.656c-254.976%200-462.848-207.872-462.848-462.848S257.024%2049.152%20512%2049.152s462.848%20207.872%20462.848%20462.848c0%20255.488-207.872%20462.848-462.848%20462.848z'%20fill='%23000'%20p-id='2568'%3e%3c/path%3e%3c/svg%3e";
const code = "data:image/svg+xml,%3csvg%20t='1763449636991'%20class='icon'%20viewBox='0%200%201024%201024'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20p-id='7441'%20width='200'%20height='200'%3e%3cpath%20d='M512%2021.333333a489.066667%20489.066667%200%201%200%20190.976%2038.549334A487.573333%20487.573333%200%200%200%20512%2021.333333m0-21.333333A512%20512%200%201%201%200%20512%20512%20512%200%200%201%20512%200z'%20fill='%23000'%20p-id='7442'%3e%3c/path%3e%3cpath%20d='M675.050667%20805.952H349.333333a30.549333%2030.549333%200%200%201-29.077333-30.421333V248.106667a30.890667%2030.890667%200%200%201%2029.077333-30.997334h325.717334a28.693333%2028.693333%200%200%201%2026.410666%2030.997334v527.424a28.352%2028.352%200%200%201-26.410666%2030.421333z%20m-165.034667-114.88a39.978667%2039.978667%200%201%200%2039.829333%2039.957333%2040%2040%200%200%200-39.829333-39.957333z%20m-149.461333-416.533333a15.893333%2015.893333%200%200%200-15.616%2013.461333v362.133333c0%206.741333%208.042667%2010.368%2015.616%2010.368h298.88c7.957333%200%2012.8-3.882667%2012.8-10.368V288a13.12%2013.12%200%200%200-12.8-13.461333z%20m98.581333-33.962667a3.925333%203.925333%200%200%200-3.989333%203.882667v2.837333a3.925333%203.925333%200%200%200%204.010666%203.882667h96.533334a3.84%203.84%200%200%200%203.882666-3.882667v-2.837333a3.84%203.84%200%200%200-3.882666-3.882667z'%20fill='%23000'%20p-id='7443'%3e%3c/path%3e%3c/svg%3e";
const wx = "data:image/svg+xml,%3csvg%20t='1763448837729'%20class='icon'%20viewBox='0%200%201024%201024'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20p-id='6425'%20width='200'%20height='200'%3e%3cpath%20d='M347.729118%20353.0242c-16.487119%200-29.776737%2013.389539-29.776737%2029.776737S331.241998%20412.677596%20347.729118%20412.677596s29.776737-13.389539%2029.776737-29.776737-13.289617-29.876659-29.776737-29.876659zM577.749415%20511.800156c-13.689305%200-24.880562%2011.091335-24.880563%2024.880562%200%2013.689305%2011.091335%2024.880562%2024.880563%2024.880562%2013.689305%200%2024.880562-11.191257%2024.880562-24.880562s-11.191257-24.880562-24.880562-24.880562zM500.909446%20412.677596c16.487119%200%2029.776737-13.389539%2029.776737-29.776737s-13.389539-29.776737-29.776737-29.776737c-16.487119%200-29.776737%2013.389539-29.776737%2029.776737s13.289617%2029.776737%2029.776737%2029.776737zM698.455113%20511.600312c-13.689305%200-24.880562%2011.091335-24.880562%2024.880562%200%2013.689305%2011.091335%2024.880562%2024.880562%2024.880562%2013.689305%200%2024.880562-11.091335%2024.880562-24.880562-0.099922-13.689305-11.191257-24.880562-24.880562-24.880562z'%20fill='%2300C800'%20p-id='6426'%3e%3c/path%3e%3cpath%20d='M511.601093%200.799375C229.12178%200.799375%200.000781%20229.820453%200.000781%20512.399688s229.021077%20511.600312%20511.600312%20511.600312%20511.600312-229.021077%20511.600312-511.600312S794.180328%200.799375%20511.601093%200.799375z%20m-90.229508%20634.504294c-27.37861%200-49.361436-5.595628-76.839969-10.991413l-76.640125%2038.469945%2021.882904-65.948477c-54.957065-38.370023-87.73146-87.831382-87.73146-148.084309%200-104.318501%2098.722873-186.554254%20219.32865-186.554255%20107.815769%200%20202.34192%2065.648712%20221.327088%20153.979703-6.994536-0.799375-13.989071-1.298985-21.083529-1.298985-104.118657%200-186.454333%2077.739266-186.454332%20173.564403%200%2015.98751%202.498048%2031.275566%206.794692%2045.964091-6.794692%200.599532-13.689305%200.899297-20.583919%200.899297z%20m323.547228%2076.839969l16.48712%2054.757221-60.153006-32.874317c-21.882904%205.495706-43.965652%2010.991413-65.848555%2010.991413-104.318501%200-186.554254-71.344262-186.554255-159.175644%200-87.631538%2082.135831-159.175644%20186.554255-159.175644%2098.523029%200%20186.254489%2071.444184%20186.254488%20159.175644%200.099922%2049.461358-32.774395%2093.227166-76.740047%20126.301327z'%20fill='%2300C800'%20p-id='6427'%3e%3c/path%3e%3c/svg%3e";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "login-form",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    useLocaleRouter();
    const activeTab = ref("account");
    const getTabComponent = () => {
      if (activeTab.value === "account") {
        return LoginByPwd;
      } else if (activeTab.value === "phone") {
        return LoginByPhone;
      } else if (activeTab.value === "wechat") {
        return LoginByWx;
      }
    };
    const getTabLabel = (tab) => {
      return t(`tab_${tab}`);
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "login-container flex-[1] lg:flex-[0.6] flex justify-center animate-slideInRight",
        "data-aos": "slide-right",
        "data-aos-duration": "1000"
      }, _attrs))} data-v-c855b1f1><div class="login-box w-full !max-h-fit max-w-md bg-gradient-to-br from-white to-gray-50 backdrop-blur-md rounded-3xl p-6 shadow-lg flex flex-col gap-1.5" data-v-c855b1f1><div class="login-header text-center mb-2" data-v-c855b1f1><h1 class="brand-title text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent" data-v-c855b1f1>${ssrInterpolate(("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME"))}</h1></div><div class="login-content" data-v-c855b1f1><div class="login-tabs flex justify-around mb-6" data-v-c855b1f1><!--[-->`);
      ssrRenderList([
        { key: "account", icon: unref(account) },
        { key: "phone", icon: unref(code) },
        { key: "wechat", icon: unref(wx) }
      ], (tab) => {
        _push(`<div class="${ssrRenderClass([{ "text-blue-600": activeTab.value === tab.key }, "tab-item relative flex flex-col items-center gap-1.5 p-3 cursor-pointer transition-all duration-300"])}" data-v-c855b1f1><img class="w-7"${ssrRenderAttr("src", tab.icon)} alt="" data-v-c855b1f1><span class="text-xs md:text-sm" data-v-c855b1f1>${ssrInterpolate(getTabLabel(tab.key))}</span><div class="${ssrRenderClass([activeTab.value === tab.key ? "w-5" : "w-0", "tab-line absolute bottom-0 left-1/2 transform -translate-x-1/2 h-1 bg-blue-600 rounded-lg"])}" data-v-c855b1f1></div></div>`);
      });
      _push(`<!--]--></div>`);
      ssrRenderVNode(_push, createVNode(resolveDynamicComponent(getTabComponent()), null, null), _parent);
      _push(`</div><div class="login-footer mt-3 text-center" data-v-c855b1f1><p class="text-sm text-gray-500" data-v-c855b1f1>${ssrInterpolate(_ctx.$t("no_account"))} <span class="cursor-pointer register-link text-blue-600 hover:underline" data-v-c855b1f1>${ssrInterpolate(_ctx.$t("register_now"))}</span></p></div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/login/template/template1-module/login-form.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const LoginForm = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-c855b1f1"]]);

export { LoginForm as default };
//# sourceMappingURL=login-form-Gp1mD0fv.mjs.map
