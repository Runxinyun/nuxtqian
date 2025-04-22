import { ref, reactive, h } from 'vue';
import { l as loginStore, _ as _sfc_main } from './index-BjIRpHlI.mjs';
import { aH as useI18n } from './server.mjs';

const intervalError = "[nuxt] `setInterval` should not be used on the server. Consider wrapping it with an `onNuxtReady`, `onBeforeMount` or `onMounted` lifecycle hook, or ensure you only call it in the browser by checking `false`.";
const setInterval = () => {
  console.error(intervalError);
};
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
  const sendCode = async (phone, validateFn) => {
    var _a, _b, _c, _d;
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
      console.log("\u53D1\u9001\u9A8C\u8BC1\u7801\u903B\u8F91", phone, GetPhoneCodeDialogData.validCode, GetPhoneCodeDialogData.validCodeReqNo);
      const { data: res } = await login.sendPhoneCode({
        phone,
        validCode: GetPhoneCodeDialogData.validCode,
        validCodeReqNo: GetPhoneCodeDialogData.validCodeReqNo
      });
      if (res.code === 200) {
        (_c = (void 0).$message) == null ? void 0 : _c.success(t("code_sent_success"));
        startCountdown();
        console.log(res.data, "MMMMM");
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
  };
  return { countdown, isSending, sendCode };
}

export { useSendCode as u };
//# sourceMappingURL=useSendCode-kUH4iF0L.mjs.map
