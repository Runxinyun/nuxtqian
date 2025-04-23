import { E as ElCard } from './el-card-DzSmXEvp.mjs';
import { E as ElForm, a as ElFormItem } from './el-form-item-QT6sCr7_.mjs';
import { E as ElSelect, a as ElOption } from './el-select-BPQlIxTt.mjs';
import { E as ElInput } from './el-input-BNDntKw0.mjs';
import { _ as _export_sfc, aC as useApiFetch } from './server.mjs';
import { useSSRContext, defineComponent, reactive, computed, ref, mergeProps, withCtx, openBlock, createBlock, Fragment, renderList, createVNode, createCommentVNode } from 'vue';
import { ssrRenderComponent, ssrRenderList } from 'vue/server-renderer';
import './plugin-vue_export-helper-BqDg8bah.mjs';
import './constants-BXBCHRH4.mjs';
import './castArray-B4NqdzRs.mjs';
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

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Workorder",
  __ssrInlineRender: true,
  setup(__props, { expose: __expose }) {
    const form = reactive({
      consultType: "",
      consultTypeOption: [],
      productCategory: "\u4E91\u670D\u52A1\u5668",
      product: "",
      title: "",
      content: "",
      products: []
    });
    const isRelevance = computed(() => {
      if (form.consultTypeOption.length === 0)
        return false;
      const matchedItem = form.consultTypeOption.find((item) => item.id === form.consultType);
      return matchedItem ? matchedItem.isRelevance : false;
    });
    const getServerListH = async () => {
      const { data: res } = await useApiFetch("/member/cloud/server/page", {
        params: {
          current: 1,
          size: 99,
          businessStatus: "1"
        }
      });
      if (res.code == 200) {
        console.log(res, "KKKKKK");
        form.products = res.data.records.map((item) => ({ label: item.publicIp, value: item.id }));
        console.log(form.products, " form.products form.products");
      }
    };
    getServerListH();
    const getWorkorderTypeH = async () => {
      const { data: res } = await useApiFetch("/member/workorder/type/list");
      if (res.code == 200) {
        console.log(res, "NNNNNN");
        form.consultTypeOption = res.data;
      }
    };
    getWorkorderTypeH();
    const workorderForm = ref();
    const rules = ref({
      consultType: [{ required: true, message: "\u8BF7\u9009\u62E9\u54A8\u8BE2\u7C7B\u578B", trigger: "change" }],
      product: [{ required: true, message: "\u8BF7\u9009\u62E9\u5177\u4F53\u4EA7\u54C1", trigger: "change" }]
    });
    const productCategories = ref([{ label: "\u4E91\u670D\u52A1\u5668", value: "\u4E91\u670D\u52A1\u5668" }]);
    const handleCategoryChange = () => {
      form.product = "";
    };
    __expose({
      workorderForm,
      form
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_card = ElCard;
      const _component_el_form = ElForm;
      const _component_el_form_item = ElFormItem;
      const _component_el_select = ElSelect;
      const _component_el_option = ElOption;
      const _component_el_input = ElInput;
      _push(ssrRenderComponent(_component_el_card, mergeProps({ shadow: "never" }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_form, {
              model: form,
              rules: rules.value,
              ref_key: "workorderForm",
              ref: workorderForm,
              "label-position": "top",
              class: "workorder-form w-[500px]"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="grid grid-cols-2 gap-4" data-v-acdda5a3${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_el_form_item, {
                    label: "\u54A8\u8BE2\u7C7B\u578B",
                    prop: "consultType"
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(ssrRenderComponent(_component_el_select, {
                          modelValue: form.consultType,
                          "onUpdate:modelValue": ($event) => form.consultType = $event,
                          placeholder: "\u8BF7\u9009\u62E9\u54A8\u8BE2\u7C7B\u578B",
                          class: "w-full"
                        }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(`<!--[-->`);
                              ssrRenderList(form.consultTypeOption, (item) => {
                                _push5(ssrRenderComponent(_component_el_option, {
                                  key: item.id,
                                  label: item.typeName,
                                  value: item.id
                                }, null, _parent5, _scopeId4));
                              });
                              _push5(`<!--]-->`);
                            } else {
                              return [
                                (openBlock(true), createBlock(Fragment, null, renderList(form.consultTypeOption, (item) => {
                                  return openBlock(), createBlock(_component_el_option, {
                                    key: item.id,
                                    label: item.typeName,
                                    value: item.id
                                  }, null, 8, ["label", "value"]);
                                }), 128))
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                      } else {
                        return [
                          createVNode(_component_el_select, {
                            modelValue: form.consultType,
                            "onUpdate:modelValue": ($event) => form.consultType = $event,
                            placeholder: "\u8BF7\u9009\u62E9\u54A8\u8BE2\u7C7B\u578B",
                            class: "w-full"
                          }, {
                            default: withCtx(() => [
                              (openBlock(true), createBlock(Fragment, null, renderList(form.consultTypeOption, (item) => {
                                return openBlock(), createBlock(_component_el_option, {
                                  key: item.id,
                                  label: item.typeName,
                                  value: item.id
                                }, null, 8, ["label", "value"]);
                              }), 128))
                            ]),
                            _: 1
                          }, 8, ["modelValue", "onUpdate:modelValue"])
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(`</div>`);
                  if (isRelevance.value !== 0) {
                    _push3(ssrRenderComponent(_component_el_form_item, {
                      label: "\u4EA7\u54C1\u9009\u62E9",
                      prop: "product",
                      class: "flex flex-col"
                    }, {
                      default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(`<div class="flex space-x-10 w-full" data-v-acdda5a3${_scopeId3}>`);
                          _push4(ssrRenderComponent(_component_el_select, {
                            modelValue: form.productCategory,
                            "onUpdate:modelValue": ($event) => form.productCategory = $event,
                            placeholder: "\u9009\u62E9\u4EA7\u54C1\u7C7B\u522B",
                            class: "flex-1",
                            onChange: handleCategoryChange,
                            style: { "width": "50%" }
                          }, {
                            default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                              if (_push5) {
                                _push5(`<!--[-->`);
                                ssrRenderList(productCategories.value, (category) => {
                                  _push5(ssrRenderComponent(_component_el_option, {
                                    key: category.value,
                                    label: category.label,
                                    value: category.value
                                  }, null, _parent5, _scopeId4));
                                });
                                _push5(`<!--]-->`);
                              } else {
                                return [
                                  (openBlock(true), createBlock(Fragment, null, renderList(productCategories.value, (category) => {
                                    return openBlock(), createBlock(_component_el_option, {
                                      key: category.value,
                                      label: category.label,
                                      value: category.value
                                    }, null, 8, ["label", "value"]);
                                  }), 128))
                                ];
                              }
                            }),
                            _: 1
                          }, _parent4, _scopeId3));
                          _push4(ssrRenderComponent(_component_el_select, {
                            modelValue: form.product,
                            "onUpdate:modelValue": ($event) => form.product = $event,
                            placeholder: "\u9009\u62E9\u5177\u4F53\u4EA7\u54C1",
                            class: "flex-1",
                            style: { "width": "50%" }
                          }, {
                            default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                              if (_push5) {
                                _push5(`<!--[-->`);
                                ssrRenderList(form.products, (item) => {
                                  _push5(ssrRenderComponent(_component_el_option, {
                                    key: item.value,
                                    label: item.label,
                                    value: item.label
                                  }, null, _parent5, _scopeId4));
                                });
                                _push5(`<!--]-->`);
                              } else {
                                return [
                                  (openBlock(true), createBlock(Fragment, null, renderList(form.products, (item) => {
                                    return openBlock(), createBlock(_component_el_option, {
                                      key: item.value,
                                      label: item.label,
                                      value: item.label
                                    }, null, 8, ["label", "value"]);
                                  }), 128))
                                ];
                              }
                            }),
                            _: 1
                          }, _parent4, _scopeId3));
                          _push4(`</div>`);
                        } else {
                          return [
                            createVNode("div", { class: "flex space-x-10 w-full" }, [
                              createVNode(_component_el_select, {
                                modelValue: form.productCategory,
                                "onUpdate:modelValue": ($event) => form.productCategory = $event,
                                placeholder: "\u9009\u62E9\u4EA7\u54C1\u7C7B\u522B",
                                class: "flex-1",
                                onChange: handleCategoryChange,
                                style: { "width": "50%" }
                              }, {
                                default: withCtx(() => [
                                  (openBlock(true), createBlock(Fragment, null, renderList(productCategories.value, (category) => {
                                    return openBlock(), createBlock(_component_el_option, {
                                      key: category.value,
                                      label: category.label,
                                      value: category.value
                                    }, null, 8, ["label", "value"]);
                                  }), 128))
                                ]),
                                _: 1
                              }, 8, ["modelValue", "onUpdate:modelValue"]),
                              createVNode(_component_el_select, {
                                modelValue: form.product,
                                "onUpdate:modelValue": ($event) => form.product = $event,
                                placeholder: "\u9009\u62E9\u5177\u4F53\u4EA7\u54C1",
                                class: "flex-1",
                                style: { "width": "50%" }
                              }, {
                                default: withCtx(() => [
                                  (openBlock(true), createBlock(Fragment, null, renderList(form.products, (item) => {
                                    return openBlock(), createBlock(_component_el_option, {
                                      key: item.value,
                                      label: item.label,
                                      value: item.label
                                    }, null, 8, ["label", "value"]);
                                  }), 128))
                                ]),
                                _: 1
                              }, 8, ["modelValue", "onUpdate:modelValue"])
                            ])
                          ];
                        }
                      }),
                      _: 1
                    }, _parent3, _scopeId2));
                  } else {
                    _push3(`<!---->`);
                  }
                  _push3(ssrRenderComponent(_component_el_form_item, {
                    label: "\u5DE5\u5355\u6807\u9898",
                    prop: "title"
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(ssrRenderComponent(_component_el_input, {
                          modelValue: form.title,
                          "onUpdate:modelValue": ($event) => form.title = $event,
                          placeholder: "\u8BF7\u8F93\u5165\u5DE5\u5355\u6807\u9898",
                          clearable: ""
                        }, null, _parent4, _scopeId3));
                      } else {
                        return [
                          createVNode(_component_el_input, {
                            modelValue: form.title,
                            "onUpdate:modelValue": ($event) => form.title = $event,
                            placeholder: "\u8BF7\u8F93\u5165\u5DE5\u5355\u6807\u9898",
                            clearable: ""
                          }, null, 8, ["modelValue", "onUpdate:modelValue"])
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_el_form_item, {
                    label: "\u5DE5\u5355\u5185\u5BB9",
                    prop: "content"
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(ssrRenderComponent(_component_el_input, {
                          modelValue: form.content,
                          "onUpdate:modelValue": ($event) => form.content = $event,
                          type: "textarea",
                          rows: 4,
                          placeholder: "\u8BF7\u8F93\u5165\u5DE5\u5355\u8BE6\u7EC6\u5185\u5BB9",
                          resize: "vertical"
                        }, null, _parent4, _scopeId3));
                      } else {
                        return [
                          createVNode(_component_el_input, {
                            modelValue: form.content,
                            "onUpdate:modelValue": ($event) => form.content = $event,
                            type: "textarea",
                            rows: 4,
                            placeholder: "\u8BF7\u8F93\u5165\u5DE5\u5355\u8BE6\u7EC6\u5185\u5BB9",
                            resize: "vertical"
                          }, null, 8, ["modelValue", "onUpdate:modelValue"])
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode("div", { class: "grid grid-cols-2 gap-4" }, [
                      createVNode(_component_el_form_item, {
                        label: "\u54A8\u8BE2\u7C7B\u578B",
                        prop: "consultType"
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_select, {
                            modelValue: form.consultType,
                            "onUpdate:modelValue": ($event) => form.consultType = $event,
                            placeholder: "\u8BF7\u9009\u62E9\u54A8\u8BE2\u7C7B\u578B",
                            class: "w-full"
                          }, {
                            default: withCtx(() => [
                              (openBlock(true), createBlock(Fragment, null, renderList(form.consultTypeOption, (item) => {
                                return openBlock(), createBlock(_component_el_option, {
                                  key: item.id,
                                  label: item.typeName,
                                  value: item.id
                                }, null, 8, ["label", "value"]);
                              }), 128))
                            ]),
                            _: 1
                          }, 8, ["modelValue", "onUpdate:modelValue"])
                        ]),
                        _: 1
                      })
                    ]),
                    isRelevance.value !== 0 ? (openBlock(), createBlock(_component_el_form_item, {
                      key: 0,
                      label: "\u4EA7\u54C1\u9009\u62E9",
                      prop: "product",
                      class: "flex flex-col"
                    }, {
                      default: withCtx(() => [
                        createVNode("div", { class: "flex space-x-10 w-full" }, [
                          createVNode(_component_el_select, {
                            modelValue: form.productCategory,
                            "onUpdate:modelValue": ($event) => form.productCategory = $event,
                            placeholder: "\u9009\u62E9\u4EA7\u54C1\u7C7B\u522B",
                            class: "flex-1",
                            onChange: handleCategoryChange,
                            style: { "width": "50%" }
                          }, {
                            default: withCtx(() => [
                              (openBlock(true), createBlock(Fragment, null, renderList(productCategories.value, (category) => {
                                return openBlock(), createBlock(_component_el_option, {
                                  key: category.value,
                                  label: category.label,
                                  value: category.value
                                }, null, 8, ["label", "value"]);
                              }), 128))
                            ]),
                            _: 1
                          }, 8, ["modelValue", "onUpdate:modelValue"]),
                          createVNode(_component_el_select, {
                            modelValue: form.product,
                            "onUpdate:modelValue": ($event) => form.product = $event,
                            placeholder: "\u9009\u62E9\u5177\u4F53\u4EA7\u54C1",
                            class: "flex-1",
                            style: { "width": "50%" }
                          }, {
                            default: withCtx(() => [
                              (openBlock(true), createBlock(Fragment, null, renderList(form.products, (item) => {
                                return openBlock(), createBlock(_component_el_option, {
                                  key: item.value,
                                  label: item.label,
                                  value: item.label
                                }, null, 8, ["label", "value"]);
                              }), 128))
                            ]),
                            _: 1
                          }, 8, ["modelValue", "onUpdate:modelValue"])
                        ])
                      ]),
                      _: 1
                    })) : createCommentVNode("", true),
                    createVNode(_component_el_form_item, {
                      label: "\u5DE5\u5355\u6807\u9898",
                      prop: "title"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_input, {
                          modelValue: form.title,
                          "onUpdate:modelValue": ($event) => form.title = $event,
                          placeholder: "\u8BF7\u8F93\u5165\u5DE5\u5355\u6807\u9898",
                          clearable: ""
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_form_item, {
                      label: "\u5DE5\u5355\u5185\u5BB9",
                      prop: "content"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_input, {
                          modelValue: form.content,
                          "onUpdate:modelValue": ($event) => form.content = $event,
                          type: "textarea",
                          rows: 4,
                          placeholder: "\u8BF7\u8F93\u5165\u5DE5\u5355\u8BE6\u7EC6\u5185\u5BB9",
                          resize: "vertical"
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      _: 1
                    })
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_el_form, {
                model: form,
                rules: rules.value,
                ref_key: "workorderForm",
                ref: workorderForm,
                "label-position": "top",
                class: "workorder-form w-[500px]"
              }, {
                default: withCtx(() => [
                  createVNode("div", { class: "grid grid-cols-2 gap-4" }, [
                    createVNode(_component_el_form_item, {
                      label: "\u54A8\u8BE2\u7C7B\u578B",
                      prop: "consultType"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_select, {
                          modelValue: form.consultType,
                          "onUpdate:modelValue": ($event) => form.consultType = $event,
                          placeholder: "\u8BF7\u9009\u62E9\u54A8\u8BE2\u7C7B\u578B",
                          class: "w-full"
                        }, {
                          default: withCtx(() => [
                            (openBlock(true), createBlock(Fragment, null, renderList(form.consultTypeOption, (item) => {
                              return openBlock(), createBlock(_component_el_option, {
                                key: item.id,
                                label: item.typeName,
                                value: item.id
                              }, null, 8, ["label", "value"]);
                            }), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      _: 1
                    })
                  ]),
                  isRelevance.value !== 0 ? (openBlock(), createBlock(_component_el_form_item, {
                    key: 0,
                    label: "\u4EA7\u54C1\u9009\u62E9",
                    prop: "product",
                    class: "flex flex-col"
                  }, {
                    default: withCtx(() => [
                      createVNode("div", { class: "flex space-x-10 w-full" }, [
                        createVNode(_component_el_select, {
                          modelValue: form.productCategory,
                          "onUpdate:modelValue": ($event) => form.productCategory = $event,
                          placeholder: "\u9009\u62E9\u4EA7\u54C1\u7C7B\u522B",
                          class: "flex-1",
                          onChange: handleCategoryChange,
                          style: { "width": "50%" }
                        }, {
                          default: withCtx(() => [
                            (openBlock(true), createBlock(Fragment, null, renderList(productCategories.value, (category) => {
                              return openBlock(), createBlock(_component_el_option, {
                                key: category.value,
                                label: category.label,
                                value: category.value
                              }, null, 8, ["label", "value"]);
                            }), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue", "onUpdate:modelValue"]),
                        createVNode(_component_el_select, {
                          modelValue: form.product,
                          "onUpdate:modelValue": ($event) => form.product = $event,
                          placeholder: "\u9009\u62E9\u5177\u4F53\u4EA7\u54C1",
                          class: "flex-1",
                          style: { "width": "50%" }
                        }, {
                          default: withCtx(() => [
                            (openBlock(true), createBlock(Fragment, null, renderList(form.products, (item) => {
                              return openBlock(), createBlock(_component_el_option, {
                                key: item.value,
                                label: item.label,
                                value: item.label
                              }, null, 8, ["label", "value"]);
                            }), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue", "onUpdate:modelValue"])
                      ])
                    ]),
                    _: 1
                  })) : createCommentVNode("", true),
                  createVNode(_component_el_form_item, {
                    label: "\u5DE5\u5355\u6807\u9898",
                    prop: "title"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_input, {
                        modelValue: form.title,
                        "onUpdate:modelValue": ($event) => form.title = $event,
                        placeholder: "\u8BF7\u8F93\u5165\u5DE5\u5355\u6807\u9898",
                        clearable: ""
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_form_item, {
                    label: "\u5DE5\u5355\u5185\u5BB9",
                    prop: "content"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_input, {
                        modelValue: form.content,
                        "onUpdate:modelValue": ($event) => form.content = $event,
                        type: "textarea",
                        rows: 4,
                        placeholder: "\u8BF7\u8F93\u5165\u5DE5\u5355\u8BE6\u7EC6\u5185\u5BB9",
                        resize: "vertical"
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["model", "rules"])
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/service-template/template1-modules/module/Workorder.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const Workorder = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-acdda5a3"]]);

export { Workorder as default };
//# sourceMappingURL=Workorder-DIVsJg3d.mjs.map
