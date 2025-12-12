import { E as ElForm, a as ElFormItem } from './el-form-item-p0IUjTQA.mjs';
import { E as ElInput } from './el-input-BDawRh-5.mjs';
import { y as _export_sfc } from './server.mjs';
import { useSSRContext, defineComponent, ref, reactive, mergeProps, withCtx, createVNode } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';
import './castArray-Dfo_ADyP.mjs';
import './_baseClone-iKitIS8B.mjs';
import './_Uint8Array-9OQ_FCfF.mjs';
import './_initCloneObject-M93z6wyh.mjs';
import './typescript-D6L75muK.mjs';
import './event-BZTOGHfp.mjs';
import './index-DC2extKb.mjs';
import './index-BiEK2N6p.mjs';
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

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "addRemarkDialog",
  __ssrInlineRender: true,
  props: {
    remark: {}
  },
  setup(__props, { expose: __expose }) {
    const formRef = ref(null);
    const model = reactive({
      remark: ""
    });
    const rules = {
      remark: [
        {
          required: true,
          message: "\u8BF7\u8F93\u5165\u5907\u6CE8",
          trigger: ["blur", "change"]
        }
      ]
    };
    __expose({
      model,
      formRef
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_form = ElForm;
      const _component_el_form_item = ElFormItem;
      const _component_el_input = ElInput;
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "box2",
        style: { "width": "100%" }
      }, _attrs))} data-v-fdc31de1>`);
      _push(ssrRenderComponent(_component_el_form, {
        style: { "width": "100% !important" },
        ref_key: "formRef",
        ref: formRef,
        model,
        rules,
        "label-position": "top"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_form_item, {
              label: "\u5907\u6CE8",
              prop: "remark"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_input, {
                    style: { "width": "100%" },
                    modelValue: model.remark,
                    "onUpdate:modelValue": ($event) => model.remark = $event,
                    placeholder: "\u8BF7\u8F93\u5165\u5907\u6CE8"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_input, {
                      style: { "width": "100%" },
                      modelValue: model.remark,
                      "onUpdate:modelValue": ($event) => model.remark = $event,
                      placeholder: "\u8BF7\u8F93\u5165\u5907\u6CE8"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_el_form_item, {
                label: "\u5907\u6CE8",
                prop: "remark"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    style: { "width": "100%" },
                    modelValue: model.remark,
                    "onUpdate:modelValue": ($event) => model.remark = $event,
                    placeholder: "\u8BF7\u8F93\u5165\u5907\u6CE8"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/dedcloudServer-template/template1-modules/dialog/addRemarkDialog.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const AddRemarkDialog = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-fdc31de1"]]);

export { AddRemarkDialog as default };
//# sourceMappingURL=addRemarkDialog-DBFgECZ4.mjs.map
