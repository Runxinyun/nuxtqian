import { defineStore } from 'pinia';
import { useSSRContext, ref, defineComponent, mergeProps, unref, h } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr } from 'vue/server-renderer';
import { b as useI18n, M as useCookie, d as navigateTo, P as useApiFetch, a as useSysBaseConfig, L as useState } from './server.mjs';
import { u as useSM2Encrypt } from './useSM2Encrypt-Q0Lfle1K.mjs';
import { u as useDevice } from './useDevice-HKbB_D79.mjs';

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
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "!w-[300px] p-4 rounded-lg text-white flex items-center gap-2 animate-fade-in" }, _attrs))}><input${ssrRenderAttr("value", unref(ipt))} placeholder="\u9A8C\u8BC1\u7801" id="captcha-input" class="max-w-[180px] flex-1 p-2 border border-gray-600 rounded-md text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300">`);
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
const captchaButtonStore = defineStore("captchaButton", () => {
  const error = ref(null);
  const showCaptcha = () => {
    return new Promise((resolve, reject) => {
      if (!(void 0).TencentCaptcha) {
        error.value = "\u9A8C\u8BC1\u7801\u811A\u672C\u672A\u52A0\u8F7D";
        reject(new Error("\u9A8C\u8BC1\u7801\u811A\u672C\u672A\u52A0\u8F7D"));
        return;
      }
      try {
        const captcha2 = new (void 0).TencentCaptcha(
          "194629399",
          (res) => {
            if (res.ret === 0) {
              console.log("\u9A8C\u8BC1\u6210\u529F", { ticket: res.ticket, randstr: res.randstr });
              resolve({ ticket: res.ticket, randstr: res.randstr });
            } else if (res.ret === 2) {
              console.log("\u7528\u6237\u5173\u95ED\u9A8C\u8BC1\u7801");
              reject(new Error("\u7528\u6237\u5173\u95ED\u9A8C\u8BC1\u7801"));
            } else {
              console.log("\u9A8C\u8BC1\u5931\u8D25", res);
              reject(new Error("\u9A8C\u8BC1\u7801\u9A8C\u8BC1\u5931\u8D25"));
            }
          },
          {
            userLanguage: "zh-cn"
          }
        );
        captcha2.show();
      } catch (err) {
        console.error("\u9A8C\u8BC1\u7801\u521D\u59CB\u5316\u5931\u8D25", err);
        error.value = "\u9A8C\u8BC1\u7801\u521D\u59CB\u5316\u5931\u8D25";
        reject(err);
      }
    });
  };
  return { showCaptcha };
});
const loginStore = defineStore("login", () => {
  const { t } = useI18n();
  const CaptchaButton = captchaButtonStore();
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
  const sendPhoneCode = async (params, flag) => {
    let flagStr = flag === 0 ? "/member/auth/c/getPhoneValidCode" : flag === 1 ? "/member/auth/c/getLoginValidCode" : "/member/auth/c/getLoginValidCode";
    return await useApiFetch(flagStr, {
      params
    });
  };
  const handleLogin = (data) => {
    console.log(useSysBaseConfig("RUNXIN_SYS_DEFAULT_CAPTCHA_TYPE"), "888888888888");
    if (useSysBaseConfig("RUNXIN_SYS_DEFAULT_CAPTCHA_TYPE") === "LOCAL") {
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
              navigateTo("/console");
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
    } else if (useSysBaseConfig("RUNXIN_SYS_DEFAULT_CAPTCHA_TYPE") === "TENCENT") {
      CaptchaButton.showCaptcha().then(async (res2) => {
        console.log(res2, "fffffffffffffff");
        const { encryptMessage } = useSM2Encrypt();
        const { data: res } = await useApiFetch("/member/auth/c/doLogin", {
          method: "post",
          body: {
            account: data.account,
            password: encryptMessage(data.password),
            validCode: res2.ticket,
            validCodeReqNo: res2.randstr
          }
        });
        if (res.code === 200) {
          console.log(res);
          const token = useCookie("token");
          token.value = res.data;
          const { data: res22 } = await useApiFetch(`/member/auth/c/getLoginUser`, {
            headers: {
              token: token.value
              // 手动添加 token 到请求头
            }
          });
          console.log(res22, "userInfouserInfouserInfouserInfouserInfo");
          const userInfo = res22.data;
          const userInfo2 = useState("userInfo");
          userInfo2.value = res22.data;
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
          navigateTo("/console");
        }
      });
    }
  };
  const handleLoginByPhone = async (data) => {
    const wxUser = useState("wxUser");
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
      navigateTo("/console");
    }
  };
  const getUserInfo = async () => {
    const { data: res2 } = await useApiFetch(`/member/auth/c/getLoginUser`);
    console.log(res2, "userInfouserInfouserInfouserInfouserInfo");
    const userInfo2 = useState("userInfo");
    userInfo2.value = res2.data;
    console.log(userInfo2.value, "userInfo2.valueuserInfo2.value");
  };
  return { getPhoneCode, handleLogin, logout, sendPhoneCode, handleLoginByPhone, getUserInfo };
});

export { _sfc_main as _, captchaButtonStore as c, loginStore as l };
//# sourceMappingURL=index-zk2vs-UE.mjs.map
