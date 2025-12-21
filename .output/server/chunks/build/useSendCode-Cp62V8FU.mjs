import { ref, reactive, h } from 'vue';
import { c as captchaButtonStore, l as loginStore, _ as _sfc_main } from './index-hB_M3Q8p.mjs';
import { u as useI18n, a as useSysBaseConfig } from './server.mjs';

const intervalError = "[nuxt] `setInterval` should not be used on the server. Consider wrapping it with an `onNuxtReady`, `onBeforeMount` or `onMounted` lifecycle hook, or ensure you only call it in the browser by checking `false`.";
const setInterval = () => {
  console.error(intervalError);
};
const CaptchaButton = captchaButtonStore();
function useSendCode(options = { countdownTime: 60 }) {
  const { t } = useI18n();
  const countdown = ref(0);
  const isSending = ref(false);
  const login = loginStore();
  const startCountdown = () => {
    countdown.value = options.countdownTime;
    setInterval();
  };
  const GetPhoneCodeDialogData = reactive({
    validCode: "",
    validCodeReqNo: ""
  });
  const showCaptchaDialog = () => {
    return new Promise((resolve, reject) => {
      (void 0).$messagebox({
        title: t("captcha_title"),
        message: h(_sfc_main),
        // 使用动态组件
        showCancelButton: true,
        confirmButtonText: t("confirm"),
        cancelButtonText: t("cancel"),
        beforeClose: async (action, instance, done) => {
          var _a, _b;
          if (action === "confirm") {
            if (instance.message.component.exposed.ipt.value === "") {
              (_a = (void 0).$message) == null ? void 0 : _a.warning({
                message: t("captcha-required"),
                customClass: "!z-[99999999]"
              });
              return false;
            }
            instance.confirmButtonLoading = true;
            instance.confirmButtonText = t("loading");
            try {
              GetPhoneCodeDialogData.validCode = instance.message.component.exposed.ipt.value;
              GetPhoneCodeDialogData.validCodeReqNo = instance.message.component.exposed.picData.value.validCodeReqNo;
              done();
              resolve(true);
            } catch (error) {
              (_b = (void 0).$message) == null ? void 0 : _b.error(t("captcha_verify_failed") + (error instanceof Error ? `: ${error.message}` : ""));
              instance.confirmButtonLoading = false;
              instance.confirmButtonText = t("confirm");
            }
          } else {
            done();
            reject(new Error("\u7528\u6237\u53D6\u6D88"));
          }
        }
      });
    });
  };
  const sendCode = async (phone, validateFn, flag) => {
    var _a, _b, _c, _d;
    if (useSysBaseConfig("RUNXIN_SYS_DEFAULT_CAPTCHA_TYPE") === "LOCAL") {
      try {
        isSending.value = true;
        if (validateFn) {
          const isValid = await validateFn();
          if (!isValid) {
            (_a = (void 0).$message) == null ? void 0 : _a.error(t("phone_format_error"));
            return;
          }
        }
        if (!/^1[3-9]\d{9}$/.test(phone)) {
          (_b = (void 0).$message) == null ? void 0 : _b.error(t("phone_format_error"));
          return;
        }
        await showCaptchaDialog();
        const { data: res } = await login.sendPhoneCode(
          {
            phone,
            validCode: GetPhoneCodeDialogData.validCode,
            validCodeReqNo: GetPhoneCodeDialogData.validCodeReqNo
          },
          flag
        );
        if (res.code === 200) {
          (_c = (void 0).$message) == null ? void 0 : _c.success(t("code_sent_success"));
          startCountdown();
          return {
            data: res.data
          };
        } else {
          return false;
        }
      } catch (error) {
        if (error.message !== "\u7528\u6237\u53D6\u6D88") {
          (_d = (void 0).$message) == null ? void 0 : _d.error(t("send_code_failed") + (error instanceof Error ? `: ${error.message}` : ""));
        }
        return false;
      } finally {
        isSending.value = false;
      }
    } else if (useSysBaseConfig("RUNXIN_SYS_DEFAULT_CAPTCHA_TYPE") === "TENCENT") {
      return new Promise(async (resolve) => {
        var _a2;
        try {
          const res2 = await CaptchaButton.showCaptcha();
          isSending.value = true;
          const { data: res } = await login.sendPhoneCode(
            {
              phone,
              validCode: res2.ticket,
              validCodeReqNo: res2.randstr
            },
            flag
          );
          if (res.code === 200) {
            (_a2 = (void 0).$message) == null ? void 0 : _a2.success(t("code_sent_success"));
            startCountdown();
            console.log(res, ">>>>>>>>>>>");
            resolve({
              data: res.data,
              validCodeReqNo: res2.ticket
              // ✅ 加上这一行
            });
          } else {
            resolve(false);
          }
        } catch (error) {
          resolve(false);
        } finally {
          isSending.value = false;
        }
      });
    }
  };
  return { countdown, isSending, sendCode };
}

export { useSendCode as u };
//# sourceMappingURL=useSendCode-Cp62V8FU.mjs.map
