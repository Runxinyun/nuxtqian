import { E as ElSkeleton } from './el-skeleton-item-BR-sps0Z.mjs';
import { E as ElForm, a as ElFormItem } from './el-form-item-BL7sXyDO.mjs';
import { E as ElInput } from './el-input-P0VW8b29.mjs';
import { defineComponent, ref, reactive, watch, unref, mergeProps, withCtx, createVNode, openBlock, createBlock, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderAttrs } from 'vue/server-renderer';
import { s as serverBuyStore } from './index-ZSynlZM9.mjs';
import { g as generateRandomPassword } from './useGenerateRandomStr-DU-XT1fi.mjs';
import { b as useTimeoutFn } from './index-BX8I2q4p.mjs';
import './server.mjs';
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
import './castArray-Dfo_ADyP.mjs';
import './_baseClone-CkAo-7x7.mjs';
import './_Uint8Array-C7FRi0l3.mjs';
import './_initCloneObject-VMQKJv05.mjs';
import './typescript-D6L75muK.mjs';
import './event-BZTOGHfp.mjs';
import './index-DCTrhFOz.mjs';
import './index-BiEK2N6p.mjs';
import './usePush-D6aSaMm8.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "genarate-pwd",
  __ssrInlineRender: true,
  setup(__props) {
    const serverBuy = serverBuyStore();
    const { isPending, start, stop } = useTimeoutFn(() => {
    }, 1e3);
    const passwordMode = ref("auto");
    const formRef = ref();
    const form = reactive({
      password: "",
      confirmPassword: ""
    });
    const rules = {
      password: [
        { required: true, message: "\u8BF7\u8F93\u5165\u5BC6\u7801", trigger: "blur" },
        {
          validator: (_, value, callback) => {
            if (value.length < 12) {
              callback(new Error("\u5BC6\u7801\u957F\u5EA6\u4E0D\u80FD\u5C11\u4E8E12\u4F4D"));
            } else if (!/[A-Z]/.test(value) || // 没有大写字母
            !/[a-z]/.test(value) || // 没有小写字母
            !/[0-9]/.test(value)) {
              callback(new Error("\u5BC6\u7801\u5FC5\u987B\u5305\u542B\u5927\u5C0F\u5199\u5B57\u6BCD\u548C\u6570\u5B57"));
            } else {
              callback();
            }
          },
          trigger: "blur"
        }
      ],
      confirmPassword: [
        { required: true, message: "\u8BF7\u518D\u6B21\u8F93\u5165\u5BC6\u7801", trigger: "blur" },
        {
          validator: (_, value, callback) => {
            if (value !== form.password) {
              callback(new Error("\u4E24\u6B21\u5BC6\u7801\u8F93\u5165\u4E0D\u4E00\u81F4"));
            } else {
              callback();
            }
          },
          trigger: "blur"
        }
      ]
    };
    watch(
      () => [form.password, form.confirmPassword],
      async () => {
        var _a;
        if (passwordMode.value === "custom" && form.password.length > 0 && form.confirmPassword.length > 0) {
          try {
            await ((_a = formRef.value) == null ? void 0 : _a.validateField(["password", "confirmPassword"]));
            console.log("\u2705 \u6821\u9A8C\u901A\u8FC7\uFF0C\u53EF\u4EE5\u6267\u884C\u540E\u7EED\u903B\u8F91");
            serverBuy.collectConfig.loginPassword = form.password;
            serverBuy.collectConfig.loginPassword2 = form.confirmPassword;
            console.log(serverBuy.collectConfig.loginPassword, " serverBuy.collectConfig.loginPassword");
          } catch (e) {
            serverBuy.collectConfig.loginPassword = "";
            serverBuy.collectConfig.loginPassword2 = "";
          }
        }
      },
      { immediate: true }
    );
    const switchToAuto = () => {
      passwordMode.value = "auto";
      form.password = "";
      form.confirmPassword = "";
      let n = generateRandomPassword();
      serverBuy.collectConfig.loginPassword = n;
      serverBuy.collectConfig.loginPassword2 = n;
    };
    const switchToCustom = () => {
      passwordMode.value = "custom";
      serverBuy.collectConfig.loginPassword = "";
      serverBuy.collectConfig.loginPassword2 = "";
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_skeleton = ElSkeleton;
      const _component_el_form = ElForm;
      const _component_el_form_item = ElFormItem;
      const _component_el_input = ElInput;
      if (unref(isPending)) {
        _push(ssrRenderComponent(_component_el_skeleton, mergeProps({
          rows: 5,
          class: "p-6 bg-white rounded-xl shadow-sm min-h-[300px] mb-6 w-full",
          loading: "",
          animated: ""
        }, _attrs), null, _parent));
      } else {
        _push(`<section${ssrRenderAttrs(mergeProps({ class: "login-select p-6 bg-white rounded-xl shadow-sm" }, _attrs))}><h2 class="section-title text-2xl font-bold text-[#1e293b] mb-6 animate-fade-in-up">\u767B\u5F55\u65B9\u5F0F</h2>`);
        _push(ssrRenderComponent(_component_el_form, {
          ref_key: "formRef",
          ref: formRef,
          model: form,
          rules,
          "label-width": "0",
          class: "login-container mt-6"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<div class="login-row flex flex-col md:flex-row gap-10"${_scopeId}><div class="row-label min-w-[80px] text-sm text-[#475569] font-medium pt-6"${_scopeId}>\u5BC6\u7801\u8BBE\u7F6E</div><div class="login-content flex-1 space-y-4"${_scopeId}>`);
              if (passwordMode.value === "auto") {
                _push2(`<div class="password-card p-6 bg-gradient-to-br from-[#f8fafc] to-white border border-[#0066ff]/20 rounded-xl shadow-md cursor-pointer transition-all"${_scopeId}><div class="flex items-center gap-3 mb-3"${_scopeId}><div class="w-2 h-2 rounded-full bg-[#0066ff] shadow-[0_0_0_4px_rgba(0,102,255,0.1)]"${_scopeId}></div><span class="text-sm font-medium text-[#1e293b]"${_scopeId}>\u5DF2\u542F\u7528\u81EA\u52A8\u751F\u6210\u5BC6\u7801 (\u70B9\u51FB\u81EA\u5B9A\u4E49\u5BC6\u7801)</span></div><p class="pl-5 text-sm text-[#64748b] relative before:absolute before:left-0.5 before:top-2 before:w-0.5 before:h-[calc(100%-1rem)] before:bg-gradient-to-b before:from-[#0066ff] before:to-[rgba(0,102,255,0.1)] before:rounded"${_scopeId}> \u7CFB\u7EDF\u5C06\u751F\u6210\u7B26\u5408\u5B89\u5168\u6807\u51C6\u7684\u5F3A\u5BC6\u7801\uFF0C\u5E76\u901A\u8FC7\u7AD9\u5185\u4FE1\u53D1\u9001 </p></div>`);
              } else {
                _push2(`<div class="password-card p-6 bg-gradient-to-br from-[#f8fafc] to-white border border-[#0066ff]/20 rounded-xl shadow-md transition-all"${_scopeId}><div class="flex items-center justify-between mb-3"${_scopeId}><div class="flex items-center gap-3"${_scopeId}><div class="w-2 h-2 rounded-full bg-[#0066ff] shadow-[0_0_0_4px_rgba(0,102,255,0.1)]"${_scopeId}></div><span class="text-sm font-medium text-[#1e293b]"${_scopeId}>\u81EA\u5B9A\u4E49\u5BC6\u7801</span></div><button class="text-sm text-[#2563eb] hover:underline"${_scopeId}>\u8FD4\u56DE\u81EA\u52A8\u751F\u6210</button></div><div class="mt-2 pl-5 space-y-4"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_el_form_item, { prop: "password" }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`<label class="block text-sm text-[#475569] mb-1"${_scopeId2}>\u767B\u5F55\u5BC6\u7801</label>`);
                      _push3(ssrRenderComponent(_component_el_input, {
                        type: "password",
                        "show-password": "",
                        modelValue: form.password,
                        "onUpdate:modelValue": ($event) => form.password = $event,
                        placeholder: "\u8BF7\u8F93\u516512\u4F4D\u5BC6\u7801",
                        class: "w-full"
                      }, null, _parent3, _scopeId2));
                      _push3(`<small class="text-xs text-gray-500 mt-1 block"${_scopeId2}> \u5BC6\u7801\u5FC5\u987B\u4E3A 12 \u4F4D\u5B57\u6BCD\u548C\u6570\u5B57\u7EC4\u5408\uFF08\u4E0D\u542B\u7B26\u53F7\uFF09 </small>`);
                    } else {
                      return [
                        createVNode("label", { class: "block text-sm text-[#475569] mb-1" }, "\u767B\u5F55\u5BC6\u7801"),
                        createVNode(_component_el_input, {
                          type: "password",
                          "show-password": "",
                          modelValue: form.password,
                          "onUpdate:modelValue": ($event) => form.password = $event,
                          placeholder: "\u8BF7\u8F93\u516512\u4F4D\u5BC6\u7801",
                          class: "w-full"
                        }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                        createVNode("small", { class: "text-xs text-gray-500 mt-1 block" }, " \u5BC6\u7801\u5FC5\u987B\u4E3A 12 \u4F4D\u5B57\u6BCD\u548C\u6570\u5B57\u7EC4\u5408\uFF08\u4E0D\u542B\u7B26\u53F7\uFF09 ")
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
                _push2(ssrRenderComponent(_component_el_form_item, { prop: "confirmPassword" }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`<label class="block text-sm text-[#475569] mb-1"${_scopeId2}>\u786E\u8BA4\u5BC6\u7801</label>`);
                      _push3(ssrRenderComponent(_component_el_input, {
                        type: "password",
                        "show-password": "",
                        modelValue: form.confirmPassword,
                        "onUpdate:modelValue": ($event) => form.confirmPassword = $event,
                        placeholder: "\u8BF7\u518D\u6B21\u8F93\u5165\u5BC6\u7801",
                        class: "w-full"
                      }, null, _parent3, _scopeId2));
                    } else {
                      return [
                        createVNode("label", { class: "block text-sm text-[#475569] mb-1" }, "\u786E\u8BA4\u5BC6\u7801"),
                        createVNode(_component_el_input, {
                          type: "password",
                          "show-password": "",
                          modelValue: form.confirmPassword,
                          "onUpdate:modelValue": ($event) => form.confirmPassword = $event,
                          placeholder: "\u8BF7\u518D\u6B21\u8F93\u5165\u5BC6\u7801",
                          class: "w-full"
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
                _push2(`</div></div>`);
              }
              _push2(`</div></div>`);
            } else {
              return [
                createVNode("div", { class: "login-row flex flex-col md:flex-row gap-10" }, [
                  createVNode("div", { class: "row-label min-w-[80px] text-sm text-[#475569] font-medium pt-6" }, "\u5BC6\u7801\u8BBE\u7F6E"),
                  createVNode("div", { class: "login-content flex-1 space-y-4" }, [
                    passwordMode.value === "auto" ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "password-card p-6 bg-gradient-to-br from-[#f8fafc] to-white border border-[#0066ff]/20 rounded-xl shadow-md cursor-pointer transition-all",
                      onClick: switchToCustom
                    }, [
                      createVNode("div", { class: "flex items-center gap-3 mb-3" }, [
                        createVNode("div", { class: "w-2 h-2 rounded-full bg-[#0066ff] shadow-[0_0_0_4px_rgba(0,102,255,0.1)]" }),
                        createVNode("span", { class: "text-sm font-medium text-[#1e293b]" }, "\u5DF2\u542F\u7528\u81EA\u52A8\u751F\u6210\u5BC6\u7801 (\u70B9\u51FB\u81EA\u5B9A\u4E49\u5BC6\u7801)")
                      ]),
                      createVNode("p", { class: "pl-5 text-sm text-[#64748b] relative before:absolute before:left-0.5 before:top-2 before:w-0.5 before:h-[calc(100%-1rem)] before:bg-gradient-to-b before:from-[#0066ff] before:to-[rgba(0,102,255,0.1)] before:rounded" }, " \u7CFB\u7EDF\u5C06\u751F\u6210\u7B26\u5408\u5B89\u5168\u6807\u51C6\u7684\u5F3A\u5BC6\u7801\uFF0C\u5E76\u901A\u8FC7\u7AD9\u5185\u4FE1\u53D1\u9001 ")
                    ])) : (openBlock(), createBlock("div", {
                      key: 1,
                      class: "password-card p-6 bg-gradient-to-br from-[#f8fafc] to-white border border-[#0066ff]/20 rounded-xl shadow-md transition-all"
                    }, [
                      createVNode("div", { class: "flex items-center justify-between mb-3" }, [
                        createVNode("div", { class: "flex items-center gap-3" }, [
                          createVNode("div", { class: "w-2 h-2 rounded-full bg-[#0066ff] shadow-[0_0_0_4px_rgba(0,102,255,0.1)]" }),
                          createVNode("span", { class: "text-sm font-medium text-[#1e293b]" }, "\u81EA\u5B9A\u4E49\u5BC6\u7801")
                        ]),
                        createVNode("button", {
                          class: "text-sm text-[#2563eb] hover:underline",
                          onClick: switchToAuto
                        }, "\u8FD4\u56DE\u81EA\u52A8\u751F\u6210")
                      ]),
                      createVNode("div", { class: "mt-2 pl-5 space-y-4" }, [
                        createVNode(_component_el_form_item, { prop: "password" }, {
                          default: withCtx(() => [
                            createVNode("label", { class: "block text-sm text-[#475569] mb-1" }, "\u767B\u5F55\u5BC6\u7801"),
                            createVNode(_component_el_input, {
                              type: "password",
                              "show-password": "",
                              modelValue: form.password,
                              "onUpdate:modelValue": ($event) => form.password = $event,
                              placeholder: "\u8BF7\u8F93\u516512\u4F4D\u5BC6\u7801",
                              class: "w-full"
                            }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                            createVNode("small", { class: "text-xs text-gray-500 mt-1 block" }, " \u5BC6\u7801\u5FC5\u987B\u4E3A 12 \u4F4D\u5B57\u6BCD\u548C\u6570\u5B57\u7EC4\u5408\uFF08\u4E0D\u542B\u7B26\u53F7\uFF09 ")
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_form_item, { prop: "confirmPassword" }, {
                          default: withCtx(() => [
                            createVNode("label", { class: "block text-sm text-[#475569] mb-1" }, "\u786E\u8BA4\u5BC6\u7801"),
                            createVNode(_component_el_input, {
                              type: "password",
                              "show-password": "",
                              modelValue: form.confirmPassword,
                              "onUpdate:modelValue": ($event) => form.confirmPassword = $event,
                              placeholder: "\u8BF7\u518D\u6B21\u8F93\u5165\u5BC6\u7801",
                              class: "w-full"
                            }, null, 8, ["modelValue", "onUpdate:modelValue"])
                          ]),
                          _: 1
                        })
                      ])
                    ]))
                  ])
                ])
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</section>`);
      }
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/cloud-server-buy-template/template1-modules/genarate-pwd.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=genarate-pwd-DlupprXW.mjs.map
