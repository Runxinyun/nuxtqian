import { E as ElForm, a as ElFormItem, b as ElInput } from './el-input-I0rpyrt0.mjs';
import { E as ElButton } from './useDevice-DK90McwM.mjs';
import { useSSRContext, defineComponent, ref, computed, mergeProps, withCtx, createVNode, unref, toDisplayString, openBlock, createBlock, createCommentVNode, h } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderClass, ssrIncludeBooleanAttr, ssrInterpolate } from 'vue/server-renderer';
import { _ as _sfc_main$1 } from './index-9nBjzf9i.mjs';
import { P as useI18n } from './server.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
import './base-BNSExibW.mjs';
import './index-BPDe9DVV.mjs';
import './_baseSet-mdMs_7_L.mjs';
import './index-BEZTp0SJ.mjs';
import 'pinia';
import 'sm-crypto';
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

const intervalError = "[nuxt] `setInterval` should not be used on the server. Consider wrapping it with an `onNuxtReady`, `onBeforeMount` or `onMounted` lifecycle hook, or ensure you only call it in the browser by checking `false`.";
const setInterval = () => {
  console.error(intervalError);
};
function useSendCode(options = { countdownTime: 60 }) {
  const { t } = useI18n();
  const countdown = ref(0);
  const isSending = ref(false);
  const startCountdown = () => {
    countdown.value = options.countdownTime;
    setInterval();
  };
  const showCaptchaDialog = () => {
    return new Promise((resolve, reject) => {
      (void 0).$messagebox({
        title: t("captcha_title"),
        message: h(_sfc_main$1),
        // 使用动态组件
        showCancelButton: true,
        confirmButtonText: t("confirm"),
        cancelButtonText: t("cancel"),
        beforeClose: async (action, instance, done) => {
          var _a, _b;
          if (action === "confirm") {
            instance.confirmButtonLoading = true;
            instance.confirmButtonText = t("loading");
            try {
              const captchaInput = (_a = (void 0).getElementById("captcha-input")) == null ? void 0 : _a.value;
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
      console.log("\u53D1\u9001\u9A8C\u8BC1\u7801\u5230\uFF1A", phone);
      await new Promise((resolve) => setTimeout(resolve, 500));
      (_c = (void 0).$message) == null ? void 0 : _c.success(t("code_sent_success"));
      startCountdown();
    } catch (error) {
      if (error.message !== "\u7528\u6237\u53D6\u6D88") {
        (_d = (void 0).$message) == null ? void 0 : _d.error(t("send_code_failed") + (error instanceof Error ? `: ${error.message}` : ""));
      }
    } finally {
      isSending.value = false;
    }
  };
  return { countdown, isSending, sendCode };
}
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "login-by-phone",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    const phoneFormRef = ref(null);
    const phoneForm = ref({
      phone: "",
      code: ""
    });
    const { countdown, isSending, sendCode } = useSendCode({ countdownTime: 60 });
    const isValidPhone = computed(() => /^1[3-9]\d{9}$/.test(phoneForm.value.phone));
    const phoneRules = {
      phone: [
        { required: true, message: t("placeholder_phone"), trigger: "blur" },
        { pattern: /^1[3-9]\d{9}$/, message: t("phone_format_error"), trigger: "blur" }
      ],
      code: [
        { required: true, message: t("placeholder_code"), trigger: "blur" },
        { len: 6, message: t("code_length_error"), trigger: "blur" }
      ]
    };
    const handleSendCode = () => {
      sendCode(phoneForm.value.phone, async () => {
        return new Promise((resolve) => {
          var _a;
          (_a = phoneFormRef.value) == null ? void 0 : _a.validateField("phone", (valid) => {
            resolve(valid);
          });
        });
      });
    };
    const handleLogin = () => {
      var _a;
      (_a = phoneFormRef.value) == null ? void 0 : _a.validate((valid) => {
        var _a2;
        if (valid) {
          console.log("\u63D0\u4EA4\u767B\u5F55\u6570\u636E\uFF1A", phoneForm.value);
          simulateLogin().then(() => {
            var _a3;
            (_a3 = (void 0).$message) == null ? void 0 : _a3.success(t("login_success"));
          }).catch((error) => {
            var _a3;
            (_a3 = (void 0).$message) == null ? void 0 : _a3.error(t("login_failed") + ": " + error.message);
          });
        } else {
          (_a2 = (void 0).$message) == null ? void 0 : _a2.warning(t("form_validation_failed"));
        }
      });
    };
    const simulateLogin = () => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          if (phoneForm.value.code === "123456") {
            resolve(true);
          } else {
            reject(new Error(t("code_invalid")));
          }
        }, 1e3);
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_form = ElForm;
      const _component_el_form_item = ElFormItem;
      const _component_el_input = ElInput;
      const _component_el_button = ElButton;
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "login-form",
        "data-aos": "fade-up"
      }, _attrs))} data-v-8e7c1bb1>`);
      _push(ssrRenderComponent(_component_el_form, {
        model: phoneForm.value,
        ref_key: "phoneFormRef",
        ref: phoneFormRef,
        rules: phoneRules
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_form_item, {
              prop: "phone",
              class: "mb-5"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_input, {
                    modelValue: phoneForm.value.phone,
                    "onUpdate:modelValue": ($event) => phoneForm.value.phone = $event,
                    placeholder: _ctx.$t("placeholder_phone"),
                    class: "w-full",
                    maxlength: "11",
                    clearable: ""
                  }, {
                    prefix: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<i class="text-xl text-gray-500" data-v-8e7c1bb1${_scopeId3}>\u{1F4F1}</i>`);
                      } else {
                        return [
                          createVNode("i", { class: "text-xl text-gray-500" }, "\u{1F4F1}")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_input, {
                      modelValue: phoneForm.value.phone,
                      "onUpdate:modelValue": ($event) => phoneForm.value.phone = $event,
                      placeholder: _ctx.$t("placeholder_phone"),
                      class: "w-full",
                      maxlength: "11",
                      clearable: ""
                    }, {
                      prefix: withCtx(() => [
                        createVNode("i", { class: "text-xl text-gray-500" }, "\u{1F4F1}")
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_form_item, {
              prop: "code",
              class: "mb-5"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="input-wrapper code-wrapper flex items-center" data-v-8e7c1bb1${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_el_input, {
                    modelValue: phoneForm.value.code,
                    "onUpdate:modelValue": ($event) => phoneForm.value.code = $event,
                    placeholder: _ctx.$t("placeholder_code"),
                    class: "flex-1",
                    maxlength: "6",
                    clearable: ""
                  }, {
                    prefix: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<i class="text-xl text-gray-500" data-v-8e7c1bb1${_scopeId3}>\u{1F511}</i>`);
                      } else {
                        return [
                          createVNode("i", { class: "text-xl text-gray-500" }, "\u{1F511}")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(`<button type="button" class="${ssrRenderClass([{ "bg-gray-200 cursor-not-allowed": unref(countdown) > 0 || !isValidPhone.value || unref(isSending) }, "verify-btn h-12 px-4 bg-blue-600 text-white border-none rounded-xl transition-all duration-300 flex items-center ml-2"])}"${ssrIncludeBooleanAttr(unref(countdown) > 0 || !isValidPhone.value || unref(isSending)) ? " disabled" : ""} data-v-8e7c1bb1${_scopeId2}><span class="btn-text relative z-10" data-v-8e7c1bb1${_scopeId2}>${ssrInterpolate(unref(countdown) > 0 ? `${unref(countdown)}s` : _ctx.$t("get_code"))}</span>`);
                  if (unref(countdown) > 0) {
                    _push3(`<div class="btn-loading absolute inset-0 flex items-center justify-center" data-v-8e7c1bb1${_scopeId2}><svg class="loading-circle w-5 h-5 animate-rotate" viewBox="0 0 50 50" data-v-8e7c1bb1${_scopeId2}><circle cx="25" cy="25" r="20" fill="none" stroke="white" stroke-width="5" class="animate-dash" data-v-8e7c1bb1${_scopeId2}></circle></svg></div>`);
                  } else {
                    _push3(`<!---->`);
                  }
                  _push3(`</button></div>`);
                } else {
                  return [
                    createVNode("div", { class: "input-wrapper code-wrapper flex items-center" }, [
                      createVNode(_component_el_input, {
                        modelValue: phoneForm.value.code,
                        "onUpdate:modelValue": ($event) => phoneForm.value.code = $event,
                        placeholder: _ctx.$t("placeholder_code"),
                        class: "flex-1",
                        maxlength: "6",
                        clearable: ""
                      }, {
                        prefix: withCtx(() => [
                          createVNode("i", { class: "text-xl text-gray-500" }, "\u{1F511}")
                        ]),
                        _: 1
                      }, 8, ["modelValue", "onUpdate:modelValue", "placeholder"]),
                      createVNode("button", {
                        type: "button",
                        class: ["verify-btn h-12 px-4 bg-blue-600 text-white border-none rounded-xl transition-all duration-300 flex items-center ml-2", { "bg-gray-200 cursor-not-allowed": unref(countdown) > 0 || !isValidPhone.value || unref(isSending) }],
                        disabled: unref(countdown) > 0 || !isValidPhone.value || unref(isSending),
                        onClick: handleSendCode
                      }, [
                        createVNode("span", { class: "btn-text relative z-10" }, toDisplayString(unref(countdown) > 0 ? `${unref(countdown)}s` : _ctx.$t("get_code")), 1),
                        unref(countdown) > 0 ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "btn-loading absolute inset-0 flex items-center justify-center"
                        }, [
                          (openBlock(), createBlock("svg", {
                            class: "loading-circle w-5 h-5 animate-rotate",
                            viewBox: "0 0 50 50"
                          }, [
                            createVNode("circle", {
                              cx: "25",
                              cy: "25",
                              r: "20",
                              fill: "none",
                              stroke: "white",
                              "stroke-width": "5",
                              class: "animate-dash"
                            })
                          ]))
                        ])) : createCommentVNode("", true)
                      ], 10, ["disabled"])
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_button, {
              class: "!login-btn !w-full !h-12 !bg-gradient-to-br !from-blue-600 !to-[#0052cc] !text-white !border-none !rounded-xl !text-base !font-semibold !transition-all !duration-300 !flex !items-center !justify-center !gap-2",
              onClick: handleLogin
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span class="!btn-text" data-v-8e7c1bb1${_scopeId2}>${ssrInterpolate(_ctx.$t("login"))}</span><div class="!btn-arrow !transition-transform !duration-300 !group-hover:transform !group-hover:translate-x-1" data-v-8e7c1bb1${_scopeId2}> \u2192 </div>`);
                } else {
                  return [
                    createVNode("span", { class: "!btn-text" }, toDisplayString(_ctx.$t("login")), 1),
                    createVNode("div", { class: "!btn-arrow !transition-transform !duration-300 !group-hover:transform !group-hover:translate-x-1" }, " \u2192 ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_el_form_item, {
                prop: "phone",
                class: "mb-5"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: phoneForm.value.phone,
                    "onUpdate:modelValue": ($event) => phoneForm.value.phone = $event,
                    placeholder: _ctx.$t("placeholder_phone"),
                    class: "w-full",
                    maxlength: "11",
                    clearable: ""
                  }, {
                    prefix: withCtx(() => [
                      createVNode("i", { class: "text-xl text-gray-500" }, "\u{1F4F1}")
                    ]),
                    _: 1
                  }, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, {
                prop: "code",
                class: "mb-5"
              }, {
                default: withCtx(() => [
                  createVNode("div", { class: "input-wrapper code-wrapper flex items-center" }, [
                    createVNode(_component_el_input, {
                      modelValue: phoneForm.value.code,
                      "onUpdate:modelValue": ($event) => phoneForm.value.code = $event,
                      placeholder: _ctx.$t("placeholder_code"),
                      class: "flex-1",
                      maxlength: "6",
                      clearable: ""
                    }, {
                      prefix: withCtx(() => [
                        createVNode("i", { class: "text-xl text-gray-500" }, "\u{1F511}")
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue", "placeholder"]),
                    createVNode("button", {
                      type: "button",
                      class: ["verify-btn h-12 px-4 bg-blue-600 text-white border-none rounded-xl transition-all duration-300 flex items-center ml-2", { "bg-gray-200 cursor-not-allowed": unref(countdown) > 0 || !isValidPhone.value || unref(isSending) }],
                      disabled: unref(countdown) > 0 || !isValidPhone.value || unref(isSending),
                      onClick: handleSendCode
                    }, [
                      createVNode("span", { class: "btn-text relative z-10" }, toDisplayString(unref(countdown) > 0 ? `${unref(countdown)}s` : _ctx.$t("get_code")), 1),
                      unref(countdown) > 0 ? (openBlock(), createBlock("div", {
                        key: 0,
                        class: "btn-loading absolute inset-0 flex items-center justify-center"
                      }, [
                        (openBlock(), createBlock("svg", {
                          class: "loading-circle w-5 h-5 animate-rotate",
                          viewBox: "0 0 50 50"
                        }, [
                          createVNode("circle", {
                            cx: "25",
                            cy: "25",
                            r: "20",
                            fill: "none",
                            stroke: "white",
                            "stroke-width": "5",
                            class: "animate-dash"
                          })
                        ]))
                      ])) : createCommentVNode("", true)
                    ], 10, ["disabled"])
                  ])
                ]),
                _: 1
              }),
              createVNode(_component_el_button, {
                class: "!login-btn !w-full !h-12 !bg-gradient-to-br !from-blue-600 !to-[#0052cc] !text-white !border-none !rounded-xl !text-base !font-semibold !transition-all !duration-300 !flex !items-center !justify-center !gap-2",
                onClick: handleLogin
              }, {
                default: withCtx(() => [
                  createVNode("span", { class: "!btn-text" }, toDisplayString(_ctx.$t("login")), 1),
                  createVNode("div", { class: "!btn-arrow !transition-transform !duration-300 !group-hover:transform !group-hover:translate-x-1" }, " \u2192 ")
                ]),
                _: 1
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/login/template/template1-module/login-form-module/login-by-phone.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const LoginByPhone = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-8e7c1bb1"]]);

export { LoginByPhone as default };
//# sourceMappingURL=login-by-phone-CoIHjV6Z.mjs.map
