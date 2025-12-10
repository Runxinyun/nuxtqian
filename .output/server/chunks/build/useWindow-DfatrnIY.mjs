import { b as buildAssetsURL } from '../routes/renderer.mjs';
import { y as _export_sfc, C as ElButton } from './server.mjs';
import { useSSRContext, ref, computed, defineComponent, resolveComponent, mergeProps, unref, withCtx, createTextVNode } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr } from 'vue/server-renderer';
import { Vue3NextQrcode } from 'vue3-next-qrcode';

const ewm = "" + buildAssetsURL("wxTips.D_Y4mqwz.png");
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "wxCode",
  __ssrInlineRender: true,
  props: {
    link: {
      type: String,
      default: ""
    }
  },
  setup(__props) {
    const props = __props;
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_button = ElButton;
      const _component_my_svg = resolveComponent("my-svg");
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "admin" }, _attrs))} data-v-b2fb9a52><div class="textbox" data-v-b2fb9a52><div class="rpay" data-v-b2fb9a52><div class="pl" data-v-b2fb9a52>`);
      _push(ssrRenderComponent(unref(Vue3NextQrcode), {
        text: props.link
      }, null, _parent));
      _push(ssrRenderComponent(_component_el_button, {
        type: "success",
        class: "plbottom"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`\u8BF7\u6253\u5F00\u624B\u673A\u5FAE\u4FE1\uFF0C\u626B\u4E00\u626B\u5B8C\u6210\u652F\u4ED8`);
          } else {
            return [
              createTextVNode("\u8BF7\u6253\u5F00\u624B\u673A\u5FAE\u4FE1\uFF0C\u626B\u4E00\u626B\u5B8C\u6210\u652F\u4ED8")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><img class="pr"${ssrRenderAttr("src", unref(ewm))} alt="" data-v-b2fb9a52></div><div class="h1" data-v-b2fb9a52><span data-v-b2fb9a52>`);
      _push(ssrRenderComponent(_component_my_svg, { name: "notice" }, null, _parent));
      _push(`</span> \u62B5\u5236\u4E00\u5207\u6D17\u94B1\u3001\u8BC8\u9A97\u3001\u5957\u73B0\u7B49\u975E\u6CD5\u884C\u4E3A\uFF01\u5426\u5219\u5C06\u8FFD\u7A76\u76F8\u5E94\u6CD5\u5F8B\u8D23\u4EFB\uFF01 </div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("store/modules/order-detail/modules/wxCode.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const wxCode = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-b2fb9a52"]]);
const Environment = {
  OA: "OA",
  // 微信公众号
  PC: "PC",
  // 电脑端
  H5: "H5",
  // 手机浏览器
  MP: "MP",
  // 小程序
  APP: "APP"
  // APP
};
function useEnvironment(appIdentifier = "MyApp") {
  const env = ref(Environment.PC);
  const isIOS = ref(false);
  const checkEnvironment = () => {
    {
      console.log("Window \u672A\u5B9A\u4E49\uFF0C\u9ED8\u8BA4\u8FD4\u56DE PC");
      return Environment.PC;
    }
  };
  const checkIOS = () => {
    {
      console.log("Window \u672A\u5B9A\u4E49\uFF0C\u9ED8\u8BA4\u975E iOS");
      return false;
    }
  };
  env.value = checkEnvironment();
  isIOS.value = checkIOS();
  console.log("\u521D\u59CB\u5316 - env:", env.value);
  console.log("\u521D\u59CB\u5316 - isIOS:", isIOS.value);
  const isPC = computed(() => env.value === Environment.PC);
  const isMobile = computed(() => env.value === Environment.H5);
  const isWeChatOfficial = computed(() => env.value === Environment.OA);
  const isMiniProgramEnv = computed(() => env.value === Environment.MP);
  const isApp = computed(() => env.value === Environment.APP);
  const isIOSComputed = computed(() => isIOS.value);
  return {
    env,
    // 当前环境
    isPC,
    // 是否为 PC
    isMobile,
    // 是否为移动浏览器
    isWeChatOfficial,
    // 是否为微信公众号
    isMiniProgram: isMiniProgramEnv,
    // 是否为小程序
    isApp,
    // 是否为 APP
    isIOS: isIOSComputed,
    // 是否为 iOS
    Environment
    // 环境枚举
  };
}
function useFormPage() {
  const pageUrl = ref(null);
  const generateFormPageUrl = (formHtml) => {
    if (pageUrl.value) {
      URL.revokeObjectURL(pageUrl.value);
    }
    const fullHtml = `
      <!DOCTYPE html>
      <html lang="zh">
      <head>
        <meta charset="UTF-8">
        <title>\u52A8\u6001\u8868\u5355</title>
      </head>
      <body>
        ${formHtml}
      </body>
      </html>
    `;
    const blob = new Blob([fullHtml], { type: "text/html" });
    pageUrl.value = URL.createObjectURL(blob);
    return pageUrl.value;
  };
  return { generateFormPageUrl };
}
const isAppleDevice = /iPhone|iPad|Macintosh/.test((void 0).userAgent);
function useExternalWindow() {
  const isWindowOpened = ref(false);
  const openExternalWindow = async (htmlContent, title = "\u65B0\u7A97\u53E3", url) => {
    let externalWindow = null;
    if (isAppleDevice) {
      externalWindow = (void 0).open("", "_blank");
      if (!externalWindow) {
        console.error("\u65E0\u6CD5\u6253\u5F00\u65B0\u7A97\u53E3\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u662F\u5426\u963B\u6B62\u5F39\u51FA\u7A97\u53E3\u3002");
        isWindowOpened.value = false;
        return;
      }
      isWindowOpened.value = true;
      try {
        if (url) {
          externalWindow.location.href = url;
        } else {
          externalWindow.document.open();
          externalWindow.document.write(`
            <html>
              <head><title>${title}</title></head>
              <body>${htmlContent}</body>
            </html>
          `);
          externalWindow.document.close();
        }
      } catch (error) {
        console.error("\u66F4\u65B0\u7A97\u53E3\u5185\u5BB9\u65F6\u51FA\u9519:", error);
        externalWindow.close();
        isWindowOpened.value = false;
      }
    } else {
      externalWindow = (void 0).open("", "_blank");
      if (externalWindow) {
        isWindowOpened.value = true;
        if (url) {
          externalWindow.location.href = url;
        } else {
          externalWindow.document.open();
          externalWindow.document.write(`
            <html>
              <head><title>${title}</title></head>
              <body>${htmlContent}</body>
            </html>
          `);
          externalWindow.document.close();
        }
      } else {
        console.error("\u65E0\u6CD5\u6253\u5F00\u65B0\u7A97\u53E3\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u662F\u5426\u963B\u6B62\u5F39\u51FA\u7A97\u53E3\u3002");
        isWindowOpened.value = false;
      }
    }
  };
  return {
    openExternalWindow,
    isWindowOpened: isWindowOpened.value
  };
}

export { useFormPage as a, useExternalWindow as b, useEnvironment as u, wxCode as w };
//# sourceMappingURL=useWindow-DfatrnIY.mjs.map
