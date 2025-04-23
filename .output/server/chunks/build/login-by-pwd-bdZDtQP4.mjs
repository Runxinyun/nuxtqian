import { E as ElForm, a as ElFormItem } from './el-form-item-QT6sCr7_.mjs';
import { E as ElInput } from './el-input-BNDntKw0.mjs';
import { E as ElCheckbox } from './el-checkbox-eQDujLsw.mjs';
import { E as ElButton } from './index-PNCOgS_o.mjs';
import { _ as _export_sfc, aH as useI18n, a as useRouter } from './server.mjs';
import { useSSRContext, defineComponent, ref, mergeProps, withCtx, createVNode, toDisplayString, withModifiers, unref } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
import { l as loginStore } from './index-BjIRpHlI.mjs';
import { u as useLocaleRouter } from './usePush-DCu1BBaX.mjs';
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
import './isEqual-CLX_Tx8i.mjs';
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
  __name: "login-by-pwd",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    const login = loginStore();
    useRouter();
    const { myPush } = useLocaleRouter();
    login.getPhoneCode();
    const loginFormRef = ref();
    const accountForm = ref({
      username: "",
      password: ""
    });
    const rememberMe = ref(false);
    const showPassword = ref(false);
    const rules = {
      username: [{ required: true, message: t("placeholder_username"), trigger: "blur" }],
      password: [
        {
          required: true,
          pattern: /^(?=.*[a-z])(?=.*[A-Z]).{8,}$/,
          message: t("password_rule_message"),
          trigger: "blur"
        }
      ]
    };
    const handleLogin = () => {
      var _a;
      (_a = loginFormRef.value) == null ? void 0 : _a.validate((valid) => {
        if (valid) {
          console.log("\u767B\u5F55\u8868\u5355\u9A8C\u8BC1\u901A\u8FC7");
          login.handleLogin({
            account: accountForm.value.username,
            password: accountForm.value.password
          });
        }
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_form = ElForm;
      const _component_el_form_item = ElFormItem;
      const _component_el_input = ElInput;
      const _component_el_checkbox = ElCheckbox;
      const _component_el_button = ElButton;
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "login-form",
        "data-aos": "fade-up"
      }, _attrs))} data-v-1de9f85a>`);
      _push(ssrRenderComponent(_component_el_form, {
        model: accountForm.value,
        ref_key: "loginFormRef",
        ref: loginFormRef,
        rules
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
                    modelValue: accountForm.value.username,
                    "onUpdate:modelValue": ($event) => accountForm.value.username = $event,
                    placeholder: _ctx.$t("placeholder_username"),
                    class: "w-full",
                    clearable: ""
                  }, {
                    prefix: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<i class="text-xl text-gray-500" data-v-1de9f85a${_scopeId3}>\u{1F464}</i>`);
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
                      modelValue: accountForm.value.username,
                      "onUpdate:modelValue": ($event) => accountForm.value.username = $event,
                      placeholder: _ctx.$t("placeholder_username"),
                      class: "w-full",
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
              prop: "password",
              class: "mb-5"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_input, {
                    modelValue: accountForm.value.password,
                    "onUpdate:modelValue": ($event) => accountForm.value.password = $event,
                    type: showPassword.value ? "text" : "password",
                    placeholder: _ctx.$t("placeholder_password"),
                    class: "w-full",
                    clearable: ""
                  }, {
                    prefix: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<i class="text-xl text-gray-500" data-v-1de9f85a${_scopeId3}>\u{1F512}</i>`);
                      } else {
                        return [
                          createVNode("i", { class: "text-xl text-gray-500" }, "\u{1F512}")
                        ];
                      }
                    }),
                    suffix: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<i class="text-xl text-gray-500 cursor-pointer" data-v-1de9f85a${_scopeId3}>${ssrInterpolate(showPassword.value ? "\u{1F441}\uFE0F" : "\u{1F441}\uFE0F\u200D\u{1F5E8}\uFE0F")}</i>`);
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
                      modelValue: accountForm.value.password,
                      "onUpdate:modelValue": ($event) => accountForm.value.password = $event,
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
            _push2(`<div class="form-options flex justify-between items-center mb-5" data-v-1de9f85a${_scopeId}>`);
            _push2(ssrRenderComponent(_component_el_checkbox, {
              modelValue: rememberMe.value,
              "onUpdate:modelValue": ($event) => rememberMe.value = $event,
              class: "remember-me"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span class="text-sm text-gray-500" data-v-1de9f85a${_scopeId2}>${ssrInterpolate(_ctx.$t("remember_me"))}</span>`);
                } else {
                  return [
                    createVNode("span", { class: "text-sm text-gray-500" }, toDisplayString(_ctx.$t("remember_me")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<a class="forget-pwd text-sm text-blue-600 hover:underline cursor-pointer" data-v-1de9f85a${_scopeId}>${ssrInterpolate(_ctx.$t("forget_password"))}</a></div>`);
            _push2(ssrRenderComponent(_component_el_button, {
              class: "!login-btn !w-full !h-12 !bg-gradient-to-br !from-blue-600 !to-[#0052cc] !text-white !border-none !rounded-xl hover:!from-blue-700 hover:!to-[#003d99] hover:!shadow-lg !text-base !font-semibold !transition-all !duration-300 !flex !items-center !justify-center !gap-2",
              onClick: handleLogin
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span class="!btn-text" data-v-1de9f85a${_scopeId2}>${ssrInterpolate(_ctx.$t("login"))}</span><div class="!btn-arrow !transition-transform !duration-300 !group-hover:transform !group-hover:translate-x-1" data-v-1de9f85a${_scopeId2}> \u2192 </div>`);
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
                prop: "username",
                class: "mb-5"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: accountForm.value.username,
                    "onUpdate:modelValue": ($event) => accountForm.value.username = $event,
                    placeholder: _ctx.$t("placeholder_username"),
                    class: "w-full",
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
                prop: "password",
                class: "mb-5"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: accountForm.value.password,
                    "onUpdate:modelValue": ($event) => accountForm.value.password = $event,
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
              createVNode("div", { class: "form-options flex justify-between items-center mb-5" }, [
                createVNode(_component_el_checkbox, {
                  modelValue: rememberMe.value,
                  "onUpdate:modelValue": ($event) => rememberMe.value = $event,
                  class: "remember-me"
                }, {
                  default: withCtx(() => [
                    createVNode("span", { class: "text-sm text-gray-500" }, toDisplayString(_ctx.$t("remember_me")), 1)
                  ]),
                  _: 1
                }, 8, ["modelValue", "onUpdate:modelValue"]),
                createVNode("a", {
                  onClick: withModifiers(($event) => unref(myPush)("/forget-login"), ["prevent"]),
                  class: "forget-pwd text-sm text-blue-600 hover:underline cursor-pointer"
                }, toDisplayString(_ctx.$t("forget_password")), 9, ["onClick"])
              ]),
              createVNode(_component_el_button, {
                class: "!login-btn !w-full !h-12 !bg-gradient-to-br !from-blue-600 !to-[#0052cc] !text-white !border-none !rounded-xl hover:!from-blue-700 hover:!to-[#003d99] hover:!shadow-lg !text-base !font-semibold !transition-all !duration-300 !flex !items-center !justify-center !gap-2",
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/login/template/template1-module/login-form-module/login-by-pwd.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const LoginByPwd = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-1de9f85a"]]);

export { LoginByPwd as default };
//# sourceMappingURL=login-by-pwd-bdZDtQP4.mjs.map
