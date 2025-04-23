import { E as ElForm, a as ElFormItem } from './el-form-item-QT6sCr7_.mjs';
import { E as ElSelect, a as ElOption } from './el-select-BPQlIxTt.mjs';
import { E as ElInput } from './el-input-BNDntKw0.mjs';
import { E as ElButton } from './index-PNCOgS_o.mjs';
import { _ as _export_sfc, a as useRouter, aC as useApiFetch } from './server.mjs';
import { useSSRContext, defineComponent, ref, reactive, mergeProps, withCtx, createVNode, createTextVNode, h } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';
import { l as loginStore } from './index-BjIRpHlI.mjs';
import authDialog from './auth-dialog-CaZn2nc8.mjs';
import { c as useIntervalFn } from './index-BLFCOvlJ.mjs';
import './constants-BXBCHRH4.mjs';
import './castArray-B4NqdzRs.mjs';
import './plugin-vue_export-helper-BqDg8bah.mjs';
import './use-form-common-props-CC3LSvq9.mjs';
import './index-5xE9ffd3.mjs';
import './index-BHfNRVO3.mjs';
import './_baseClone--WFQqzi1.mjs';
import './_Uint8Array-Dgs1Eo5m.mjs';
import './_initCloneObject-DE465wtn.mjs';
import './el-popper-CQsfiySM.mjs';
import './aria-DJRDfGoO.mjs';
import './index-Czm_4dsy.mjs';
import './index-CC9P-XPQ.mjs';
import './strings-BM6rn5bN.mjs';
import './isEqual-CLX_Tx8i.mjs';
import './index-DIc9CGeI.mjs';
import './icon-CuxPGMYe.mjs';
import './event-BZTOGHfp.mjs';
import './debounce-C3sYCFTN.mjs';
import './_baseIteratee-BGwjWxGZ.mjs';
import './index-Ljao8dGX.mjs';
import './typescript-D6L75muK.mjs';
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
import './el-link-BDESPKGu.mjs';
import 'vue3-next-qrcode';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "personal",
  __ssrInlineRender: true,
  setup(__props) {
    const login = loginStore();
    const router = useRouter();
    const ruleFormRef = ref();
    const ruleForm = reactive({
      value0: null,
      value1: "",
      value2: null,
      value3: "",
      value4: ""
    });
    const rules = reactive({
      value0: [
        {
          required: true,
          message: "\u8BF7\u9009\u62E9\u8BA4\u8BC1\u65B9\u5F0F",
          trigger: "change"
        }
      ],
      value1: [
        {
          required: true,
          message: "\u8BF7\u8F93\u5165\u771F\u5B9E\u59D3\u540D",
          trigger: "blur"
        }
      ],
      value2: [
        {
          required: true,
          message: "\u8BF7\u9009\u62E9\u8BC1\u4EF6\u7C7B\u578B",
          trigger: "change"
        }
      ],
      value3: [
        {
          required: true,
          message: "\u8BF7\u8F93\u5165\u60A8\u7684\u624B\u673A\u53F7\u7801",
          trigger: "change"
        }
      ],
      value4: [
        {
          required: true,
          message: "\u8BF7\u8F93\u5165\u8BC1\u4EF6\u53F7\u7801",
          trigger: "blur"
        },
        {
          pattern: /(^\d{15}$)|(^\d{17}(\d|X)$)/,
          message: "\u8BF7\u8F93\u5165\u6B63\u786E\u7684\u8EAB\u4EFD\u8BC1\u53F7\u7801",
          trigger: "blur"
        }
      ]
    });
    const submitForm = async (formEl) => {
      if (!formEl)
        return;
      await formEl.validate(async (valid, fields) => {
        if (valid) {
          console.log("submit!");
          const messageRef = ref();
          (void 0).$messagebox({
            title: "\u63D0\u793A!",
            message: h(authDialog, {
              ref: messageRef.value
            }),
            showCancelButton: true,
            showConfirmButton: true,
            cancelButtonText: "\u53D6\u6D88",
            confirmButtonText: "\u786E\u8BA4",
            customClass: "message-box-custom-class0",
            beforeClose: async (action, instance, done) => {
              if (action === "confirm") {
                instance.confirmButtonLoading = true;
                instance.confirmButtonText = "Loading...";
                const { data: res0 } = await useApiFetch("/member/real/personal/add", {
                  method: "post",
                  body: {
                    name: ruleForm.value1,
                    authType: ruleForm.value0,
                    certType: ruleForm.value2,
                    certNumber: ruleForm.value4,
                    ...ruleForm.value3 ? { phoneNumber: ruleForm.value3 } : {}
                  }
                });
                instance.confirmButtonLoading = false;
                if (res0.code === 200) {
                  let formData0 = new FormData();
                  formData0.append("certifyId", res0.data);
                  const { data: res1 } = await useApiFetch("/alipay/face-verification/certify", {
                    method: "post",
                    body: formData0
                  });
                  if (res1.code === 200) {
                    console.log(instance, "instance.message.component.exposed");
                    instance.message.component.exposed.link.value = res1.data;
                    instance.showCancelButton = false;
                    instance.showConfirmButton = false;
                    instance.title = "\u8BF7\u5148\u7528\u60A8\u7684\u652F\u4ED8\u5B9D\uFF0C\u8FDB\u884C\u626B\u7801\u9A8C\u8BC1";
                    const { pause, resume, isActive } = useIntervalFn(async () => {
                      console.log(instance, "res2CCCCCCCCCCCCCCCCCCCCC");
                      if (instance.action === "cancel") {
                        pause();
                      } else {
                        const { data: res2 } = await useApiFetch("/alipay/face-verification/query", {
                          method: "post",
                          params: {
                            certifyId: res0.data
                          },
                          headers: {
                            "Content-Type": "application/x-www-form-urlencoded"
                          }
                        });
                        if (res2.code === 200) {
                          instance.message.component.exposed.isAuth.value = true;
                          pause();
                          (void 0).$message.success("\u8BA4\u8BC1\u6210\u529F");
                          login.getUserInfo();
                          done();
                          router.back();
                        } else {
                          instance.message.component.exposed.isAuth.value = false;
                        }
                      }
                    }, 3e3);
                  }
                } else {
                  done();
                }
              } else {
                instance.message.component.exposed.link.value = "1";
                instance.message.component.exposed.isAuth.value = false;
                done();
              }
            }
          });
        } else {
          (void 0).$message.error("\u586B\u5199\u4E0D\u7B26\u5408\u683C\u5F0F\uFF0C\u8BF7\u68C0\u67E5");
        }
      });
    };
    const resetForm = (formEl) => {
      if (!formEl)
        return;
      formEl.resetFields();
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_form = ElForm;
      const _component_el_form_item = ElFormItem;
      const _component_el_select = ElSelect;
      const _component_el_option = ElOption;
      const _component_el_input = ElInput;
      const _component_el_button = ElButton;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "my-8 flex justify-center w-full" }, _attrs))} data-v-a30a958d>`);
      _push(ssrRenderComponent(_component_el_form, {
        ref_key: "ruleFormRef",
        ref: ruleFormRef,
        model: ruleForm,
        rules,
        "label-width": "auto",
        style: { "width": "80%" },
        size: "large",
        "status-icon": ""
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_form_item, {
              label: "\u8BA4\u8BC1\u65B9\u5F0F",
              prop: "value0"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_select, {
                    modelValue: ruleForm.value0,
                    "onUpdate:modelValue": ($event) => ruleForm.value0 = $event,
                    placeholder: "\u8BF7\u9009\u62E9\u8BA4\u8BC1\u65B9\u5F0F"
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(ssrRenderComponent(_component_el_option, {
                          label: "\u829D\u9EBB\u4FE1\u7528",
                          value: "ALIPAY"
                        }, null, _parent4, _scopeId3));
                      } else {
                        return [
                          createVNode(_component_el_option, {
                            label: "\u829D\u9EBB\u4FE1\u7528",
                            value: "ALIPAY"
                          })
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_select, {
                      modelValue: ruleForm.value0,
                      "onUpdate:modelValue": ($event) => ruleForm.value0 = $event,
                      placeholder: "\u8BF7\u9009\u62E9\u8BA4\u8BC1\u65B9\u5F0F"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_option, {
                          label: "\u829D\u9EBB\u4FE1\u7528",
                          value: "ALIPAY"
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_form_item, {
              label: "\u771F\u5B9E\u59D3\u540D",
              prop: "value1"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_input, {
                    modelValue: ruleForm.value1,
                    "onUpdate:modelValue": ($event) => ruleForm.value1 = $event,
                    placeholder: "\u8BF7\u8F93\u5165\u771F\u5B9E\u59D3\u540D"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_input, {
                      modelValue: ruleForm.value1,
                      "onUpdate:modelValue": ($event) => ruleForm.value1 = $event,
                      placeholder: "\u8BF7\u8F93\u5165\u771F\u5B9E\u59D3\u540D"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_form_item, {
              label: "\u8BC1\u4EF6\u7C7B\u578B",
              prop: "value2"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_select, {
                    modelValue: ruleForm.value2,
                    "onUpdate:modelValue": ($event) => ruleForm.value2 = $event,
                    placeholder: "\u8BF7\u9009\u62E9\u8BC1\u4EF6\u7C7B\u578B"
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(ssrRenderComponent(_component_el_option, {
                          label: "\u5C45\u6C11\u8EAB\u4EFD\u8BC1",
                          value: "IDENTITY_CARD"
                        }, null, _parent4, _scopeId3));
                      } else {
                        return [
                          createVNode(_component_el_option, {
                            label: "\u5C45\u6C11\u8EAB\u4EFD\u8BC1",
                            value: "IDENTITY_CARD"
                          })
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_select, {
                      modelValue: ruleForm.value2,
                      "onUpdate:modelValue": ($event) => ruleForm.value2 = $event,
                      placeholder: "\u8BF7\u9009\u62E9\u8BC1\u4EF6\u7C7B\u578B"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_option, {
                          label: "\u5C45\u6C11\u8EAB\u4EFD\u8BC1",
                          value: "IDENTITY_CARD"
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_form_item, {
              label: "\u8BC1\u4EF6\u53F7\u7801",
              prop: "value4"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_input, {
                    modelValue: ruleForm.value4,
                    "onUpdate:modelValue": ($event) => ruleForm.value4 = $event,
                    placeholder: "\u8BF7\u8F93\u5165\u8BC1\u4EF6\u53F7\u7801"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_input, {
                      modelValue: ruleForm.value4,
                      "onUpdate:modelValue": ($event) => ruleForm.value4 = $event,
                      placeholder: "\u8BF7\u8F93\u5165\u8BC1\u4EF6\u53F7\u7801"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_form_item, {
              label: "\u624B\u673A\u53F7\u7801",
              prop: "value3"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_input, {
                    modelValue: ruleForm.value3,
                    "onUpdate:modelValue": ($event) => ruleForm.value3 = $event,
                    placeholder: "\u8BF7\u8F93\u5165\u624B\u673A\u53F7\u7801"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_input, {
                      modelValue: ruleForm.value3,
                      "onUpdate:modelValue": ($event) => ruleForm.value3 = $event,
                      placeholder: "\u8BF7\u8F93\u5165\u624B\u673A\u53F7\u7801"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_form_item, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_button, {
                    type: "primary",
                    onClick: ($event) => submitForm(ruleFormRef.value)
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(` \u7ACB\u5373\u8BA4\u8BC1 `);
                      } else {
                        return [
                          createTextVNode(" \u7ACB\u5373\u8BA4\u8BC1 ")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_el_button, {
                    onClick: ($event) => resetForm(ruleFormRef.value)
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`\u91CD\u7F6E\u8F93\u5165`);
                      } else {
                        return [
                          createTextVNode("\u91CD\u7F6E\u8F93\u5165")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_button, {
                      type: "primary",
                      onClick: ($event) => submitForm(ruleFormRef.value)
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" \u7ACB\u5373\u8BA4\u8BC1 ")
                      ]),
                      _: 1
                    }, 8, ["onClick"]),
                    createVNode(_component_el_button, {
                      onClick: ($event) => resetForm(ruleFormRef.value)
                    }, {
                      default: withCtx(() => [
                        createTextVNode("\u91CD\u7F6E\u8F93\u5165")
                      ]),
                      _: 1
                    }, 8, ["onClick"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_el_form_item, {
                label: "\u8BA4\u8BC1\u65B9\u5F0F",
                prop: "value0"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_select, {
                    modelValue: ruleForm.value0,
                    "onUpdate:modelValue": ($event) => ruleForm.value0 = $event,
                    placeholder: "\u8BF7\u9009\u62E9\u8BA4\u8BC1\u65B9\u5F0F"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_option, {
                        label: "\u829D\u9EBB\u4FE1\u7528",
                        value: "ALIPAY"
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, {
                label: "\u771F\u5B9E\u59D3\u540D",
                prop: "value1"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: ruleForm.value1,
                    "onUpdate:modelValue": ($event) => ruleForm.value1 = $event,
                    placeholder: "\u8BF7\u8F93\u5165\u771F\u5B9E\u59D3\u540D"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, {
                label: "\u8BC1\u4EF6\u7C7B\u578B",
                prop: "value2"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_select, {
                    modelValue: ruleForm.value2,
                    "onUpdate:modelValue": ($event) => ruleForm.value2 = $event,
                    placeholder: "\u8BF7\u9009\u62E9\u8BC1\u4EF6\u7C7B\u578B"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_option, {
                        label: "\u5C45\u6C11\u8EAB\u4EFD\u8BC1",
                        value: "IDENTITY_CARD"
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, {
                label: "\u8BC1\u4EF6\u53F7\u7801",
                prop: "value4"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: ruleForm.value4,
                    "onUpdate:modelValue": ($event) => ruleForm.value4 = $event,
                    placeholder: "\u8BF7\u8F93\u5165\u8BC1\u4EF6\u53F7\u7801"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, {
                label: "\u624B\u673A\u53F7\u7801",
                prop: "value3"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: ruleForm.value3,
                    "onUpdate:modelValue": ($event) => ruleForm.value3 = $event,
                    placeholder: "\u8BF7\u8F93\u5165\u624B\u673A\u53F7\u7801"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, null, {
                default: withCtx(() => [
                  createVNode(_component_el_button, {
                    type: "primary",
                    onClick: ($event) => submitForm(ruleFormRef.value)
                  }, {
                    default: withCtx(() => [
                      createTextVNode(" \u7ACB\u5373\u8BA4\u8BC1 ")
                    ]),
                    _: 1
                  }, 8, ["onClick"]),
                  createVNode(_component_el_button, {
                    onClick: ($event) => resetForm(ruleFormRef.value)
                  }, {
                    default: withCtx(() => [
                      createTextVNode("\u91CD\u7F6E\u8F93\u5165")
                    ]),
                    _: 1
                  }, 8, ["onClick"])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/verified-template/template1-modules/personal.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const Personal = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-a30a958d"]]);

export { Personal as default };
//# sourceMappingURL=personal-B2JBkbXJ.mjs.map
