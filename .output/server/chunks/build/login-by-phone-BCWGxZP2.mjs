import { E as ElForm, a as ElFormItem } from './el-form-item-QT6sCr7_.mjs';
import { E as ElInput } from './el-input-BNDntKw0.mjs';
import { E as ElButton } from './index-PNCOgS_o.mjs';
import { _ as _export_sfc, aH as useI18n, aC as useApiFetch } from './server.mjs';
import { useSSRContext, defineComponent, ref, computed, mergeProps, withCtx, createVNode, unref, toDisplayString } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderClass, ssrIncludeBooleanAttr, ssrInterpolate } from 'vue/server-renderer';
import { l as loginStore } from './index-BjIRpHlI.mjs';
import { useRouter, useRoute } from 'vue-router';
import { u as useSendCode } from './useSendCode-kUH4iF0L.mjs';
import './constants-BXBCHRH4.mjs';
import './castArray-B4NqdzRs.mjs';
import './plugin-vue_export-helper-BqDg8bah.mjs';
import './use-form-common-props-CC3LSvq9.mjs';
import './index-5xE9ffd3.mjs';
import './index-BHfNRVO3.mjs';
import './_baseClone--WFQqzi1.mjs';
import './_Uint8Array-Dgs1Eo5m.mjs';
import './_initCloneObject-DE465wtn.mjs';
import './icon-CuxPGMYe.mjs';
import './typescript-D6L75muK.mjs';
import './event-BZTOGHfp.mjs';
import './index-DIc9CGeI.mjs';
import './index-dH96lBgG.mjs';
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
import 'pinia';
import 'sm-crypto';
import './useDevice-B8_3wjUn.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "login-by-phone",
  __ssrInlineRender: true,
  setup(__props) {
    const router = useRouter();
    useRoute();
    const { t } = useI18n();
    loginStore();
    const phoneFormRef = ref(null);
    const phoneForm = ref({
      phone: "",
      code: "",
      validCodeReqNo: "",
      loading: false,
      pwd: "",
      okPwd: ""
    });
    const { countdown, isSending, sendCode } = useSendCode({ countdownTime: 60 });
    const isValidPhone = computed(() => /^1[3-9]\d{9}$/.test(phoneForm.value.phone));
    const showPassword = ref(false);
    const phoneRules = {
      phone: [
        { required: true, message: t("placeholder_phone"), trigger: "blur" },
        { pattern: /^1[3-9]\d{9}$/, message: t("phone_format_error"), trigger: "blur" }
      ],
      code: [
        { required: true, message: t("placeholder_code"), trigger: "blur" },
        { len: 6, message: t("code_length_error"), trigger: "blur" }
      ],
      pwd: [
        { required: true, message: t("placeholder_password"), trigger: "blur" },
        {
          min: 8,
          message: t("password_length_error"),
          trigger: "blur"
        },
        {
          pattern: /^(?=.*[a-z])(?=.*[A-Z]).+$/,
          message: t("password_format_error"),
          trigger: "blur"
        }
      ],
      okPwd: [
        { required: true, message: t("password_not_match"), trigger: "blur" },
        {
          validator: (rule, value, callback) => {
            if (value !== phoneForm.value.pwd) {
              callback(new Error(t("password_not_match")));
            } else {
              callback();
            }
          },
          trigger: "blur"
        }
      ]
    };
    const handleSendCode = async () => {
      const rs = await sendCode(phoneForm.value.phone, async () => {
        return new Promise((resolve) => {
          var _a;
          (_a = phoneFormRef.value) == null ? void 0 : _a.validateField("phone", (valid) => {
            resolve(valid);
          });
        });
      });
      if (rs) {
        phoneForm.value.validCodeReqNo = rs.data;
      }
    };
    const handleLogin = () => {
      var _a;
      (_a = phoneFormRef.value) == null ? void 0 : _a.validate(async (valid) => {
        var _a2, _b;
        if (valid) {
          phoneForm.value.loading = true;
          console.log("\u63D0\u4EA4\u767B\u5F55\u6570\u636E\uFF1A", phoneForm.value);
          const { data: res } = await useApiFetch("/member/auth/c/resetPassword", {
            method: "POST",
            body: {
              phone: phoneForm.value.phone,
              validCode: phoneForm.value.code,
              validCodeReqNo: phoneForm.value.validCodeReqNo,
              newPassword: phoneForm.value.pwd,
              passwordConfirm: phoneForm.value.okPwd
            }
          });
          console.log(res, ">>>>>>>>>>>");
          if (res.code === 200) {
            (_a2 = (void 0).$message) == null ? void 0 : _a2.success(t("password_reset_success"));
            router.push({ path: "login" });
          }
          phoneForm.value.loading = false;
        } else {
          (_b = (void 0).$message) == null ? void 0 : _b.warning(t("form_validation_failed"));
        }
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
      }, _attrs))} data-v-b19b0682>`);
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
                        _push4(`<i class="text-xl text-gray-500" data-v-b19b0682${_scopeId3}>\u{1F4F1}</i>`);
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
                  _push3(`<div class="input-wrapper code-wrapper flex items-center" data-v-b19b0682${_scopeId2}>`);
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
                        _push4(`<i class="text-xl text-gray-500" data-v-b19b0682${_scopeId3}>\u{1F511}</i>`);
                      } else {
                        return [
                          createVNode("i", { class: "text-xl text-gray-500" }, "\u{1F511}")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(`<button type="button" class="${ssrRenderClass([{ "bg-gray-200 cursor-not-allowed": unref(countdown) > 0 || !isValidPhone.value || unref(isSending) }, "verify-btn h-12 px-4 bg-blue-600 text-white border-none rounded-xl transition-all duration-300 flex items-center ml-2"])}"${ssrIncludeBooleanAttr(unref(countdown) > 0 || !isValidPhone.value || unref(isSending)) ? " disabled" : ""} data-v-b19b0682${_scopeId2}><span class="btn-text relative z-10" data-v-b19b0682${_scopeId2}>${ssrInterpolate(unref(countdown) > 0 ? `${unref(countdown)}s` : _ctx.$t("get_code"))}</span></button></div>`);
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
                        createVNode("span", { class: "btn-text relative z-10" }, toDisplayString(unref(countdown) > 0 ? `${unref(countdown)}s` : _ctx.$t("get_code")), 1)
                      ], 10, ["disabled"])
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_form_item, {
              prop: "pwd",
              class: "mb-5"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_input, {
                    modelValue: phoneForm.value.pwd,
                    "onUpdate:modelValue": ($event) => phoneForm.value.pwd = $event,
                    type: showPassword.value ? "text" : "password",
                    placeholder: _ctx.$t("placeholder_password"),
                    class: "w-full",
                    clearable: ""
                  }, {
                    prefix: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<i class="text-xl text-gray-500" data-v-b19b0682${_scopeId3}>\u{1F512}</i>`);
                      } else {
                        return [
                          createVNode("i", { class: "text-xl text-gray-500" }, "\u{1F512}")
                        ];
                      }
                    }),
                    suffix: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<i class="text-xl text-gray-500 cursor-pointer" data-v-b19b0682${_scopeId3}>${ssrInterpolate(showPassword.value ? "\u{1F441}\uFE0F" : "\u{1F441}\uFE0F\u200D\u{1F5E8}\uFE0F")}</i>`);
                      } else {
                        return [
                          createVNode("i", {
                            class: "text-xl text-gray-500 cursor-pointer",
                            onClick: ($event) => showPassword.value = !showPassword.value
                          }, toDisplayString(showPassword.value ? "\u{1F441}\uFE0F" : "\u{1F441}\uFE0F\u200D\u{1F5E8}\uFE0F"), 9, ["onClick"])
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_input, {
                      modelValue: phoneForm.value.pwd,
                      "onUpdate:modelValue": ($event) => phoneForm.value.pwd = $event,
                      type: showPassword.value ? "text" : "password",
                      placeholder: _ctx.$t("placeholder_password"),
                      class: "w-full",
                      clearable: ""
                    }, {
                      prefix: withCtx(() => [
                        createVNode("i", { class: "text-xl text-gray-500" }, "\u{1F512}")
                      ]),
                      suffix: withCtx(() => [
                        createVNode("i", {
                          class: "text-xl text-gray-500 cursor-pointer",
                          onClick: ($event) => showPassword.value = !showPassword.value
                        }, toDisplayString(showPassword.value ? "\u{1F441}\uFE0F" : "\u{1F441}\uFE0F\u200D\u{1F5E8}\uFE0F"), 9, ["onClick"])
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue", "type", "placeholder"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_form_item, {
              prop: "okPwd",
              class: "mb-5"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_input, {
                    modelValue: phoneForm.value.okPwd,
                    "onUpdate:modelValue": ($event) => phoneForm.value.okPwd = $event,
                    type: showPassword.value ? "text" : "password",
                    placeholder: unref(t)("confirm_password"),
                    class: "w-full",
                    clearable: ""
                  }, {
                    prefix: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<i class="text-xl text-gray-500" data-v-b19b0682${_scopeId3}>\u{1F512}</i>`);
                      } else {
                        return [
                          createVNode("i", { class: "text-xl text-gray-500" }, "\u{1F512}")
                        ];
                      }
                    }),
                    suffix: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<i class="text-xl text-gray-500 cursor-pointer" data-v-b19b0682${_scopeId3}>${ssrInterpolate(showPassword.value ? "\u{1F441}\uFE0F" : "\u{1F441}\uFE0F\u200D\u{1F5E8}\uFE0F")}</i>`);
                      } else {
                        return [
                          createVNode("i", {
                            class: "text-xl text-gray-500 cursor-pointer",
                            onClick: ($event) => showPassword.value = !showPassword.value
                          }, toDisplayString(showPassword.value ? "\u{1F441}\uFE0F" : "\u{1F441}\uFE0F\u200D\u{1F5E8}\uFE0F"), 9, ["onClick"])
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_input, {
                      modelValue: phoneForm.value.okPwd,
                      "onUpdate:modelValue": ($event) => phoneForm.value.okPwd = $event,
                      type: showPassword.value ? "text" : "password",
                      placeholder: unref(t)("confirm_password"),
                      class: "w-full",
                      clearable: ""
                    }, {
                      prefix: withCtx(() => [
                        createVNode("i", { class: "text-xl text-gray-500" }, "\u{1F512}")
                      ]),
                      suffix: withCtx(() => [
                        createVNode("i", {
                          class: "text-xl text-gray-500 cursor-pointer",
                          onClick: ($event) => showPassword.value = !showPassword.value
                        }, toDisplayString(showPassword.value ? "\u{1F441}\uFE0F" : "\u{1F441}\uFE0F\u200D\u{1F5E8}\uFE0F"), 9, ["onClick"])
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue", "type", "placeholder"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_button, {
              loading: phoneForm.value.loading,
              disabled: phoneForm.value.loading,
              class: "!login-btn !w-full !h-12 !bg-gradient-to-br !from-blue-600 !to-[#0052cc] !text-white !border-none !rounded-xl !text-base hover:!from-blue-700 hover:!to-[#003d99] hover:!shadow-lg !font-semibold !transition-all !duration-300 !flex !items-center !justify-center !gap-2",
              onClick: handleLogin
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span class="!btn-text" data-v-b19b0682${_scopeId2}>${ssrInterpolate(_ctx.$t("reset_password"))}</span><div class="!btn-arrow !transition-transform !duration-300 !group-hover:transform !group-hover:translate-x-1" data-v-b19b0682${_scopeId2}> \u2192 </div>`);
                } else {
                  return [
                    createVNode("span", { class: "!btn-text" }, toDisplayString(_ctx.$t("reset_password")), 1),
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
                      createVNode("span", { class: "btn-text relative z-10" }, toDisplayString(unref(countdown) > 0 ? `${unref(countdown)}s` : _ctx.$t("get_code")), 1)
                    ], 10, ["disabled"])
                  ])
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, {
                prop: "pwd",
                class: "mb-5"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: phoneForm.value.pwd,
                    "onUpdate:modelValue": ($event) => phoneForm.value.pwd = $event,
                    type: showPassword.value ? "text" : "password",
                    placeholder: _ctx.$t("placeholder_password"),
                    class: "w-full",
                    clearable: ""
                  }, {
                    prefix: withCtx(() => [
                      createVNode("i", { class: "text-xl text-gray-500" }, "\u{1F512}")
                    ]),
                    suffix: withCtx(() => [
                      createVNode("i", {
                        class: "text-xl text-gray-500 cursor-pointer",
                        onClick: ($event) => showPassword.value = !showPassword.value
                      }, toDisplayString(showPassword.value ? "\u{1F441}\uFE0F" : "\u{1F441}\uFE0F\u200D\u{1F5E8}\uFE0F"), 9, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["modelValue", "onUpdate:modelValue", "type", "placeholder"])
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, {
                prop: "okPwd",
                class: "mb-5"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: phoneForm.value.okPwd,
                    "onUpdate:modelValue": ($event) => phoneForm.value.okPwd = $event,
                    type: showPassword.value ? "text" : "password",
                    placeholder: unref(t)("confirm_password"),
                    class: "w-full",
                    clearable: ""
                  }, {
                    prefix: withCtx(() => [
                      createVNode("i", { class: "text-xl text-gray-500" }, "\u{1F512}")
                    ]),
                    suffix: withCtx(() => [
                      createVNode("i", {
                        class: "text-xl text-gray-500 cursor-pointer",
                        onClick: ($event) => showPassword.value = !showPassword.value
                      }, toDisplayString(showPassword.value ? "\u{1F441}\uFE0F" : "\u{1F441}\uFE0F\u200D\u{1F5E8}\uFE0F"), 9, ["onClick"])
                    ]),
                    _: 1
                  }, 8, ["modelValue", "onUpdate:modelValue", "type", "placeholder"])
                ]),
                _: 1
              }),
              createVNode(_component_el_button, {
                loading: phoneForm.value.loading,
                disabled: phoneForm.value.loading,
                class: "!login-btn !w-full !h-12 !bg-gradient-to-br !from-blue-600 !to-[#0052cc] !text-white !border-none !rounded-xl !text-base hover:!from-blue-700 hover:!to-[#003d99] hover:!shadow-lg !font-semibold !transition-all !duration-300 !flex !items-center !justify-center !gap-2",
                onClick: handleLogin
              }, {
                default: withCtx(() => [
                  createVNode("span", { class: "!btn-text" }, toDisplayString(_ctx.$t("reset_password")), 1),
                  createVNode("div", { class: "!btn-arrow !transition-transform !duration-300 !group-hover:transform !group-hover:translate-x-1" }, " \u2192 ")
                ]),
                _: 1
              }, 8, ["loading", "disabled"])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/forget-login/template/template1-module/login-form-module/login-by-phone.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const LoginByPhone = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-b19b0682"]]);

export { LoginByPhone as default };
//# sourceMappingURL=login-by-phone-BCWGxZP2.mjs.map
