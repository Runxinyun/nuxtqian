import { E as ElForm, a as ElFormItem } from './el-form-item-QT6sCr7_.mjs';
import { E as ElInput } from './el-input-BNDntKw0.mjs';
import { E as ElButton } from './index-PNCOgS_o.mjs';
import { _ as _export_sfc, aH as useI18n, aC as useApiFetch, b as navigateTo } from './server.mjs';
import { useSSRContext, defineComponent, ref, computed, mergeProps, withCtx, createVNode, unref, toDisplayString } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderClass, ssrIncludeBooleanAttr, ssrInterpolate } from 'vue/server-renderer';
import { l as loginStore } from './index-BjIRpHlI.mjs';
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
import 'vue-router';
import 'dayjs';
import 'dayjs/plugin/updateLocale.js';
import 'dayjs/plugin/relativeTime.js';
import 'dayjs/plugin/utc.js';
import 'pinia';
import 'sm-crypto';
import './useDevice-B8_3wjUn.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "wx-register",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    const login = loginStore();
    const formRef = ref(null);
    const formData = ref({
      username: "",
      phone: "",
      code: "",
      password: "",
      confirmPassword: "",
      validCodeReqNo: "",
      loading: false
    });
    const { countdown, isSending, sendCode } = useSendCode({ countdownTime: 60 });
    const isValidPhone = computed(() => /^1[3-9]\d{9}$/.test(formData.value.phone));
    const formRules = {
      username: [
        { required: true, message: t("username_placeholder"), trigger: "blur" },
        { min: 3, max: 20, message: t("username_length_validation"), trigger: "blur" }
      ],
      phone: [
        { required: true, message: t("phone_placeholder"), trigger: "blur" },
        { pattern: /^1[3-9]\d{9}$/, message: t("phone_format_validation"), trigger: "blur" }
      ],
      code: [
        { required: true, message: t("code_placeholder"), trigger: "blur" },
        { len: 6, message: t("code_length_validation"), trigger: "blur" }
      ],
      password: [
        { required: true, message: t("password_placeholder"), trigger: "blur" },
        { min: 6, max: 20, message: t("password_length_validation"), trigger: "blur" },
        {
          pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{6,20}$/,
          message: t("password_format_validation"),
          trigger: "blur"
        }
      ],
      confirmPassword: [
        { required: true, message: t("confirm_password_placeholder"), trigger: "blur" },
        {
          validator: (rule, value, callback) => {
            if (value !== formData.value.password) {
              callback(new Error(t("confirm_password_validation")));
            } else {
              callback();
            }
          },
          trigger: "blur"
        }
      ]
    };
    const handleSendCode = async () => {
      const rs = await sendCode(formData.value.phone, async () => {
        return new Promise((resolve) => {
          var _a;
          (_a = formRef.value) == null ? void 0 : _a.validateField("phone", (valid) => {
            resolve(valid);
          });
        });
      });
      if (rs) {
        formData.value.validCodeReqNo = rs.data;
      }
    };
    const handleLogin = () => {
      var _a;
      (_a = formRef.value) == null ? void 0 : _a.validate(async (valid) => {
        var _a2, _b;
        if (valid) {
          formData.value.loading = true;
          console.log("\u63D0\u4EA4\u767B\u5F55\u6570\u636E\uFF1A", formData.value);
          const { data: res } = await useApiFetch("/member/auth/c/register", {
            method: "POST",
            body: {
              account: formData.value.username,
              phone: formData.value.phone,
              validCode: formData.value.code,
              validCodeReqNo: formData.value.validCodeReqNo,
              password: formData.value.password,
              passwordConfirm: formData.value.confirmPassword,
              ...login.wxUser ? { authUser: login.wxUser } : {}
            }
          });
          if (res.code === 200) {
            console.log(res, "\u6CE8\u518C\u6210\u529F\uFF0C\u8BF7\u767B\u5F55\uFF01");
            (_a2 = (void 0).$message) == null ? void 0 : _a2.success("\u6CE8\u518C\u6210\u529F\uFF0C\u8BF7\u767B\u5F55\uFF01");
            navigateTo("/login");
          }
          formData.value.loading = false;
        } else {
          (_b = (void 0).$message) == null ? void 0 : _b.warning(t("form_validation_error"));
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
      }, _attrs))} data-v-e6e8f94e>`);
      _push(ssrRenderComponent(_component_el_form, {
        model: formData.value,
        ref_key: "formRef",
        ref: formRef,
        rules: formRules
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_form_item, {
              prop: "username",
              class: "mb-5"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_input, {
                    modelValue: formData.value.username,
                    "onUpdate:modelValue": ($event) => formData.value.username = $event,
                    placeholder: _ctx.$t("username_placeholder"),
                    class: "w-full",
                    maxlength: "20",
                    clearable: ""
                  }, {
                    prefix: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<i class="text-xl text-gray-500" data-v-e6e8f94e${_scopeId3}>\u{1F464}</i>`);
                      } else {
                        return [
                          createVNode("i", { class: "text-xl text-gray-500" }, "\u{1F464}")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_input, {
                      modelValue: formData.value.username,
                      "onUpdate:modelValue": ($event) => formData.value.username = $event,
                      placeholder: _ctx.$t("username_placeholder"),
                      class: "w-full",
                      maxlength: "20",
                      clearable: ""
                    }, {
                      prefix: withCtx(() => [
                        createVNode("i", { class: "text-xl text-gray-500" }, "\u{1F464}")
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_form_item, {
              prop: "phone",
              class: "mb-5"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_input, {
                    modelValue: formData.value.phone,
                    "onUpdate:modelValue": ($event) => formData.value.phone = $event,
                    placeholder: _ctx.$t("phone_placeholder"),
                    class: "w-full",
                    maxlength: "11",
                    clearable: ""
                  }, {
                    prefix: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<i class="text-xl text-gray-500" data-v-e6e8f94e${_scopeId3}>\u{1F4DE}</i>`);
                      } else {
                        return [
                          createVNode("i", { class: "text-xl text-gray-500" }, "\u{1F4DE}")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_input, {
                      modelValue: formData.value.phone,
                      "onUpdate:modelValue": ($event) => formData.value.phone = $event,
                      placeholder: _ctx.$t("phone_placeholder"),
                      class: "w-full",
                      maxlength: "11",
                      clearable: ""
                    }, {
                      prefix: withCtx(() => [
                        createVNode("i", { class: "text-xl text-gray-500" }, "\u{1F4DE}")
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
                  _push3(`<div class="input-wrapper code-wrapper flex items-center" data-v-e6e8f94e${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_el_input, {
                    modelValue: formData.value.code,
                    "onUpdate:modelValue": ($event) => formData.value.code = $event,
                    placeholder: _ctx.$t("code_placeholder"),
                    class: "flex-1",
                    maxlength: "6",
                    clearable: ""
                  }, {
                    prefix: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<i class="text-xl text-gray-500" data-v-e6e8f94e${_scopeId3}>\u{1F510}</i>`);
                      } else {
                        return [
                          createVNode("i", { class: "text-xl text-gray-500" }, "\u{1F510}")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(`<button type="button" class="${ssrRenderClass([{ "bg-gray-200 cursor-not-allowed": unref(countdown) > 0 || !isValidPhone.value || unref(isSending) }, "verify-btn h-12 px-4 bg-blue-600 text-white border-none rounded-xl transition-all duration-300 flex items-center ml-2"])}"${ssrIncludeBooleanAttr(unref(countdown) > 0 || !isValidPhone.value || unref(isSending)) ? " disabled" : ""} data-v-e6e8f94e${_scopeId2}><span class="btn-text relative z-10" data-v-e6e8f94e${_scopeId2}>${ssrInterpolate(unref(countdown) > 0 ? `${unref(countdown)}s` : _ctx.$t("get_verification_code"))}</span></button></div>`);
                } else {
                  return [
                    createVNode("div", { class: "input-wrapper code-wrapper flex items-center" }, [
                      createVNode(_component_el_input, {
                        modelValue: formData.value.code,
                        "onUpdate:modelValue": ($event) => formData.value.code = $event,
                        placeholder: _ctx.$t("code_placeholder"),
                        class: "flex-1",
                        maxlength: "6",
                        clearable: ""
                      }, {
                        prefix: withCtx(() => [
                          createVNode("i", { class: "text-xl text-gray-500" }, "\u{1F510}")
                        ]),
                        _: 1
                      }, 8, ["modelValue", "onUpdate:modelValue", "placeholder"]),
                      createVNode("button", {
                        type: "button",
                        class: ["verify-btn h-12 px-4 bg-blue-600 text-white border-none rounded-xl transition-all duration-300 flex items-center ml-2", { "bg-gray-200 cursor-not-allowed": unref(countdown) > 0 || !isValidPhone.value || unref(isSending) }],
                        disabled: unref(countdown) > 0 || !isValidPhone.value || unref(isSending),
                        onClick: handleSendCode
                      }, [
                        createVNode("span", { class: "btn-text relative z-10" }, toDisplayString(unref(countdown) > 0 ? `${unref(countdown)}s` : _ctx.$t("get_verification_code")), 1)
                      ], 10, ["disabled"])
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_form_item, {
              prop: "password",
              class: "mb-5"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_input, {
                    modelValue: formData.value.password,
                    "onUpdate:modelValue": ($event) => formData.value.password = $event,
                    placeholder: _ctx.$t("password_placeholder"),
                    class: "w-full",
                    maxlength: "20",
                    "show-password": "",
                    clearable: ""
                  }, {
                    prefix: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<i class="text-xl text-gray-500" data-v-e6e8f94e${_scopeId3}>\u{1F511}</i>`);
                      } else {
                        return [
                          createVNode("i", { class: "text-xl text-gray-500" }, "\u{1F511}")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_input, {
                      modelValue: formData.value.password,
                      "onUpdate:modelValue": ($event) => formData.value.password = $event,
                      placeholder: _ctx.$t("password_placeholder"),
                      class: "w-full",
                      maxlength: "20",
                      "show-password": "",
                      clearable: ""
                    }, {
                      prefix: withCtx(() => [
                        createVNode("i", { class: "text-xl text-gray-500" }, "\u{1F511}")
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_form_item, {
              prop: "confirmPassword",
              class: "mb-5"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_input, {
                    modelValue: formData.value.confirmPassword,
                    "onUpdate:modelValue": ($event) => formData.value.confirmPassword = $event,
                    placeholder: _ctx.$t("confirm_password_placeholder"),
                    class: "w-full",
                    maxlength: "20",
                    "show-password": "",
                    clearable: ""
                  }, {
                    prefix: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<i class="text-xl text-gray-500" data-v-e6e8f94e${_scopeId3}>\u{1F511}</i>`);
                      } else {
                        return [
                          createVNode("i", { class: "text-xl text-gray-500" }, "\u{1F511}")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_input, {
                      modelValue: formData.value.confirmPassword,
                      "onUpdate:modelValue": ($event) => formData.value.confirmPassword = $event,
                      placeholder: _ctx.$t("confirm_password_placeholder"),
                      class: "w-full",
                      maxlength: "20",
                      "show-password": "",
                      clearable: ""
                    }, {
                      prefix: withCtx(() => [
                        createVNode("i", { class: "text-xl text-gray-500" }, "\u{1F511}")
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_button, {
              loading: formData.value.loading,
              disabled: formData.value.loading,
              class: "!login-btn !w-full !h-12 !bg-gradient-to-br !from-blue-600 !to-[#0052cc] !text-white !border-none !rounded-xl !text-base !font-semibold !transition-all !duration-300 !flex !items-center !justify-center !gap-2 hover:!from-blue-700 hover:!to-[#003d99] hover:!shadow-lg",
              onClick: handleLogin
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span class="!btn-text" data-v-e6e8f94e${_scopeId2}>${ssrInterpolate(_ctx.$t("register_button"))}</span><div class="!btn-arrow !transition-transform !duration-300 group-hover:!translate-x-1" data-v-e6e8f94e${_scopeId2}>\u2192</div>`);
                } else {
                  return [
                    createVNode("span", { class: "!btn-text" }, toDisplayString(_ctx.$t("register_button")), 1),
                    createVNode("div", { class: "!btn-arrow !transition-transform !duration-300 group-hover:!translate-x-1" }, "\u2192")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_el_form_item, {
                prop: "username",
                class: "mb-5"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: formData.value.username,
                    "onUpdate:modelValue": ($event) => formData.value.username = $event,
                    placeholder: _ctx.$t("username_placeholder"),
                    class: "w-full",
                    maxlength: "20",
                    clearable: ""
                  }, {
                    prefix: withCtx(() => [
                      createVNode("i", { class: "text-xl text-gray-500" }, "\u{1F464}")
                    ]),
                    _: 1
                  }, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, {
                prop: "phone",
                class: "mb-5"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: formData.value.phone,
                    "onUpdate:modelValue": ($event) => formData.value.phone = $event,
                    placeholder: _ctx.$t("phone_placeholder"),
                    class: "w-full",
                    maxlength: "11",
                    clearable: ""
                  }, {
                    prefix: withCtx(() => [
                      createVNode("i", { class: "text-xl text-gray-500" }, "\u{1F4DE}")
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
                      modelValue: formData.value.code,
                      "onUpdate:modelValue": ($event) => formData.value.code = $event,
                      placeholder: _ctx.$t("code_placeholder"),
                      class: "flex-1",
                      maxlength: "6",
                      clearable: ""
                    }, {
                      prefix: withCtx(() => [
                        createVNode("i", { class: "text-xl text-gray-500" }, "\u{1F510}")
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue", "placeholder"]),
                    createVNode("button", {
                      type: "button",
                      class: ["verify-btn h-12 px-4 bg-blue-600 text-white border-none rounded-xl transition-all duration-300 flex items-center ml-2", { "bg-gray-200 cursor-not-allowed": unref(countdown) > 0 || !isValidPhone.value || unref(isSending) }],
                      disabled: unref(countdown) > 0 || !isValidPhone.value || unref(isSending),
                      onClick: handleSendCode
                    }, [
                      createVNode("span", { class: "btn-text relative z-10" }, toDisplayString(unref(countdown) > 0 ? `${unref(countdown)}s` : _ctx.$t("get_verification_code")), 1)
                    ], 10, ["disabled"])
                  ])
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, {
                prop: "password",
                class: "mb-5"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: formData.value.password,
                    "onUpdate:modelValue": ($event) => formData.value.password = $event,
                    placeholder: _ctx.$t("password_placeholder"),
                    class: "w-full",
                    maxlength: "20",
                    "show-password": "",
                    clearable: ""
                  }, {
                    prefix: withCtx(() => [
                      createVNode("i", { class: "text-xl text-gray-500" }, "\u{1F511}")
                    ]),
                    _: 1
                  }, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, {
                prop: "confirmPassword",
                class: "mb-5"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: formData.value.confirmPassword,
                    "onUpdate:modelValue": ($event) => formData.value.confirmPassword = $event,
                    placeholder: _ctx.$t("confirm_password_placeholder"),
                    class: "w-full",
                    maxlength: "20",
                    "show-password": "",
                    clearable: ""
                  }, {
                    prefix: withCtx(() => [
                      createVNode("i", { class: "text-xl text-gray-500" }, "\u{1F511}")
                    ]),
                    _: 1
                  }, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                ]),
                _: 1
              }),
              createVNode(_component_el_button, {
                loading: formData.value.loading,
                disabled: formData.value.loading,
                class: "!login-btn !w-full !h-12 !bg-gradient-to-br !from-blue-600 !to-[#0052cc] !text-white !border-none !rounded-xl !text-base !font-semibold !transition-all !duration-300 !flex !items-center !justify-center !gap-2 hover:!from-blue-700 hover:!to-[#003d99] hover:!shadow-lg",
                onClick: handleLogin
              }, {
                default: withCtx(() => [
                  createVNode("span", { class: "!btn-text" }, toDisplayString(_ctx.$t("register_button")), 1),
                  createVNode("div", { class: "!btn-arrow !transition-transform !duration-300 group-hover:!translate-x-1" }, "\u2192")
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/wxloginbackup/template/template1-modules/wx-register.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const WxRegister = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-e6e8f94e"]]);

export { WxRegister as default };
//# sourceMappingURL=wx-register-apd9K1pk.mjs.map
