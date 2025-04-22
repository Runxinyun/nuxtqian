import { defineStore } from 'pinia';
import { useSSRContext, ref, defineComponent, mergeProps, unref, h } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr } from 'vue/server-renderer';
import { aH as useI18n, aL as useCookie, b as navigateTo, aC as useApiFetch, m as useState } from './server.mjs';
import smCrypto from 'sm-crypto';
import { u as useDevice } from './useDevice-B8_3wjUn.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "getPhoneCodeDialog",
  __ssrInlineRender: true,
  setup(__props, { expose: __expose }) {
    loginStore();
    const captcha = ref(null);
    const loading = ref(false);
    useDevice();
    let ipt = ref("");
    let picData = ref(null);
    __expose({ picData, ipt });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "!w-[300px] !md:w-[440px] p-4 rounded-lg text-white flex items-center gap-2 animate-fade-in" }, _attrs))}><input${ssrRenderAttr("value", unref(ipt))} placeholder="\u9A8C\u8BC1\u7801" id="captcha-input" class="flex-1 p-2 border border-gray-600 rounded-md text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300">`);
      if (captcha.value && !loading.value) {
        _push(`<img${ssrRenderAttr("src", captcha.value)} class="w-24 h-[38.6px] object-contain rounded-md cursor-pointer transition-all duration-300 hover:opacity-80 border border-gray-300">`);
      } else {
        _push(`<div class="w-20 h-10 flex items-center justify-center bg-gray-700 rounded-md text-xs">\u52A0\u8F7D\u4E2D...</div>`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/login/getPhoneCodeDialog.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const PUBLICKEY = `04298364ec840088475eae92a591e01284d1abefcda348b47eb324bb521bb03b0b2a5bc393f6b71dabb8f15c99a0050818b56b23f31743b93df9cf8948f15ddb54`;
const sm2 = smCrypto.sm2;
const cipherMode = 1;
function useSM2Encrypt() {
  const encryptMessage = (message) => {
    try {
      return sm2.doEncrypt(message, PUBLICKEY, cipherMode);
    } catch (error) {
      console.error("Encryption failed:", error);
      return "";
    }
  };
  return {
    encryptMessage
  };
}
const loginStore = defineStore("login", () => {
  const { t } = useI18n();
  let wxUser = ref(null);
  const logout = () => {
    var _a;
    const token = useCookie("token");
    token.value = "";
    navigateTo("/");
    (_a = (void 0).$message) == null ? void 0 : _a.success("\u9000\u51FA\u767B\u5F55\u6210\u529F\uFF01");
  };
  const getPhoneCode = async () => {
    const { data: res } = await useApiFetch("/member/auth/c/getPicCaptcha");
    if (res.code === 200) {
      return res.data;
    }
  };
  const sendPhoneCode = async (params) => {
    return await useApiFetch("/member/auth/c/getPhoneValidCode", {
      params
    });
  };
  const handleLogin = (data) => {
    (void 0).$messagebox({
      title: t("captcha_title"),
      message: h(_sfc_main),
      // 使用动态组件
      showCancelButton: true,
      confirmButtonText: t("confirm"),
      cancelButtonText: t("cancel"),
      beforeClose: async (action, instance, done) => {
        if (action === "confirm") {
          console.log(instance.message.component.exposed);
          instance.confirmButtonLoading = true;
          instance.confirmButtonText = t("loading");
          const { encryptMessage } = useSM2Encrypt();
          const { data: res } = await useApiFetch("/member/auth/c/doLogin", {
            method: "post",
            body: {
              account: data.account,
              password: encryptMessage(data.password),
              validCode: instance.message.component.exposed.ipt.value,
              validCodeReqNo: instance.message.component.exposed.picData.value.validCodeReqNo
            }
          });
          if (res.code === 200) {
            console.log(res);
            const token = useCookie("token");
            token.value = res.data;
            const { data: res2 } = await useApiFetch(`/member/auth/c/getLoginUser`, {
              headers: {
                token: token.value
                // 手动添加 token 到请求头
              }
            });
            console.log(res2, "userInfouserInfouserInfouserInfouserInfo");
            const userInfo = res2.data;
            const userInfo2 = useState("userInfo");
            userInfo2.value = res2.data;
            (void 0).$notification({
              title: t("welcomeBack"),
              message: h("div", { class: "flex items-center gap-3" }, [
                // 用户信息
                h("div", { class: "flex flex-col" }, [
                  h("span", { class: "text-sm font-semibold" }, `${t("username")}: ${userInfo.name}`),
                  h("span", { class: "text-xs text-gray-500" }, `${t("account")}: ${userInfo.account}`)
                ])
              ]),
              type: "success",
              // 设置为成功类型
              duration: 3e3,
              // 持续 3 秒
              position: "top-left"
            });
            navigateTo("/");
            done();
          } else {
            done();
            instance.confirmButtonLoading = false;
            instance.confirmButtonText = t("confirm");
          }
        } else {
          done();
        }
      }
    });
  };
  const handleLoginByPhone = async (data) => {
    const { data: res } = await useApiFetch("/member/auth/c/doLoginByPhone", {
      method: "post",
      body: {
        phone: data.phone,
        validCode: data.validCode,
        validCodeReqNo: data.validCodeReqNo,
        ...wxUser.value ? { authUser: wxUser.value } : {}
      }
    });
    if (res.code === 200) {
      console.log("\u624B\u673A\u53F7\u767B\u5F55\u6210\u529F");
      console.log(res);
      const token = useCookie("token");
      token.value = res.data;
      const { data: res2 } = await useApiFetch(`/member/auth/c/getLoginUser`, {
        headers: {
          token: token.value
          // 手动添加 token 到请求头
        }
      });
      console.log(res2, "userInfouserInfouserInfouserInfouserInfo");
      const userInfo = res2.data;
      const userInfo2 = useState("userInfo");
      userInfo2.value = res2.data;
      (void 0).$notification({
        title: t("welcomeBack"),
        message: h("div", { class: "flex items-center gap-3" }, [
          // 用户信息
          h("div", { class: "flex flex-col" }, [
            h("span", { class: "text-sm font-semibold" }, `${t("username")}: ${userInfo.name}`),
            h("span", { class: "text-xs text-gray-500" }, `${t("account")}: ${userInfo.account}`)
          ])
        ]),
        type: "success",
        // 设置为成功类型
        duration: 3e3,
        // 持续 3 秒
        position: "top-left"
      });
      navigateTo("/");
    }
  };
  const getUserInfo = async () => {
    const { data: res2 } = await useApiFetch(`/member/auth/c/getLoginUser`);
    console.log(res2, "userInfouserInfouserInfouserInfouserInfo");
    const userInfo2 = useState("userInfo");
    userInfo2.value = res2.data;
  };
  return { getPhoneCode, handleLogin, logout, sendPhoneCode, handleLoginByPhone, wxUser, getUserInfo };
});

export { _sfc_main as _, loginStore as l };
//# sourceMappingURL=index-BjIRpHlI.mjs.map
