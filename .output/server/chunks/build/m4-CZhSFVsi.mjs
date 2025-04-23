import __nuxt_component_1 from './index-DWIXlG0p.mjs';
import { E as ElCard } from './el-card-DzSmXEvp.mjs';
import { E as ElSelect, a as ElOption } from './el-select-BPQlIxTt.mjs';
import { E as ElDivider } from './el-divider-rqPm_q6D.mjs';
import { E as ElButton } from './index-PNCOgS_o.mjs';
import { _ as _export_sfc, aH as useI18n } from './server.mjs';
import { useSSRContext, defineComponent, ref, h, mergeProps, unref, withCtx, createVNode, resolveDynamicComponent, openBlock, createBlock, createTextVNode, toDisplayString, Fragment, renderList } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrRenderComponent, ssrRenderVNode, ssrInterpolate } from 'vue/server-renderer';
import '@iconify/utils/lib/css/icon';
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
import './plugin-vue_export-helper-BqDg8bah.mjs';
import './el-popper-CQsfiySM.mjs';
import './index-5xE9ffd3.mjs';
import './aria-DJRDfGoO.mjs';
import './constants-BXBCHRH4.mjs';
import './index-Czm_4dsy.mjs';
import './index-BHfNRVO3.mjs';
import './index-CC9P-XPQ.mjs';
import './use-form-common-props-CC3LSvq9.mjs';
import './strings-BM6rn5bN.mjs';
import './castArray-B4NqdzRs.mjs';
import './isEqual-CLX_Tx8i.mjs';
import './_Uint8Array-Dgs1Eo5m.mjs';
import './index-DIc9CGeI.mjs';
import './icon-CuxPGMYe.mjs';
import './event-BZTOGHfp.mjs';
import './debounce-C3sYCFTN.mjs';
import './_baseIteratee-BGwjWxGZ.mjs';
import './index-Ljao8dGX.mjs';
import './index-dH96lBgG.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  ...{ name: "ServerLog" },
  __name: "m4",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    const Icon = __nuxt_component_1;
    const cardTitle = ref([
      {
        render: h("span", { class: "flex items-center gapX" }, [
          h(Icon, { name: "ion-disc-outline", fontSize: 21 }),
          "IOS",
          ,
        ]),
        footer: t("m4.boot_from_cd_after_mount"),
        btns: [t("m4.mount_iso"), t("m4.unmount_iso")],
        value: null,
        placeholder: t("m4.select_iso_file_1"),
        options: [
          {
            label: "Everybody's Got Something to Hide Except Me and My Monkey",
            value: "song0"
          },
          {
            label: "Drive My Car",
            value: "song1"
          }
        ],
        click: () => {
          var _a;
          if (cardTitle.value[0].value) {
            console.log(cardTitle.value[0].value);
          } else {
            (_a = (void 0).$message) == null ? void 0 : _a.warning(t("m4.select_iso_file_2"));
          }
        }
      },
      {
        render: h("span", { class: "flex items-center gapX" }, [
          h(Icon, { name: "ion-play-circle-outline", fontSize: 21 }),
          t("m4.boot_item"),
          ,
        ]),
        footer: t("m4.auto_reboot_after_boot_selection"),
        btns: [t("m4.settings")],
        value: null,
        placeholder: t("m4.select_boot_operation_1"),
        options: [
          {
            label: "IDE",
            value: "IDE"
          },
          {
            label: "CD",
            value: "CD"
          }
        ],
        click: () => {
          var _a;
          if (cardTitle.value[1].value) {
            console.log(cardTitle.value[1].value);
          } else {
            (_a = (void 0).$message) == null ? void 0 : _a.warning(t("m4.select_boot_operation_2"));
          }
        }
      }
    ]);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_card = ElCard;
      const _component_el_select = ElSelect;
      const _component_el_option = ElOption;
      const _component_el_divider = ElDivider;
      const _component_ElButton = ElButton;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "w-full grid grid-cols-1 md:grid-cols-2 gap-4" }, _attrs))} data-v-fed2e6e3><!--[-->`);
      ssrRenderList(unref(cardTitle), (item, index) => {
        _push(ssrRenderComponent(_component_el_card, {
          class: "h-full sm:grid-cols-1",
          key: index
        }, {
          header: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              ssrRenderVNode(_push2, createVNode(resolveDynamicComponent(item.render), null, null), _parent2, _scopeId);
            } else {
              return [
                (openBlock(), createBlock(resolveDynamicComponent(item.render)))
              ];
            }
          }),
          footer: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(item.footer)}`);
            } else {
              return [
                createTextVNode(toDisplayString(item.footer), 1)
              ];
            }
          }),
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_el_select, {
                modelValue: item.value,
                "onUpdate:modelValue": ($event) => item.value = $event,
                placeholder: item.placeholder,
                size: "large"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<!--[-->`);
                    ssrRenderList(item.options, (o, index2) => {
                      _push3(ssrRenderComponent(_component_el_option, {
                        key: index2,
                        label: o.label,
                        value: o.value
                      }, null, _parent3, _scopeId2));
                    });
                    _push3(`<!--]-->`);
                  } else {
                    return [
                      (openBlock(true), createBlock(Fragment, null, renderList(item.options, (o, index2) => {
                        return openBlock(), createBlock(_component_el_option, {
                          key: index2,
                          label: o.label,
                          value: o.value
                        }, null, 8, ["label", "value"]);
                      }), 128))
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
              _push2(ssrRenderComponent(_component_el_divider, null, null, _parent2, _scopeId));
              _push2(`<div class="flex gap-x-4" data-v-fed2e6e3${_scopeId}><!--[-->`);
              ssrRenderList(item.btns, (btn) => {
                _push2(ssrRenderComponent(_component_ElButton, {
                  type: "primary",
                  onClick: item.click,
                  key: btn
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(btn)}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(btn), 1)
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
              });
              _push2(`<!--]--></div>`);
            } else {
              return [
                createVNode(_component_el_select, {
                  modelValue: item.value,
                  "onUpdate:modelValue": ($event) => item.value = $event,
                  placeholder: item.placeholder,
                  size: "large"
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createBlock(Fragment, null, renderList(item.options, (o, index2) => {
                      return openBlock(), createBlock(_component_el_option, {
                        key: index2,
                        label: o.label,
                        value: o.value
                      }, null, 8, ["label", "value"]);
                    }), 128))
                  ]),
                  _: 2
                }, 1032, ["modelValue", "onUpdate:modelValue", "placeholder"]),
                createVNode(_component_el_divider),
                createVNode("div", { class: "flex gap-x-4" }, [
                  (openBlock(true), createBlock(Fragment, null, renderList(item.btns, (btn) => {
                    return openBlock(), createBlock(_component_ElButton, {
                      type: "primary",
                      onClick: item.click,
                      key: btn
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(btn), 1)
                      ]),
                      _: 2
                    }, 1032, ["onClick"]);
                  }), 128))
                ])
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/server-admin-template/template1-modules/server-admin-index-modules/m4.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const m4 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-fed2e6e3"]]);

export { m4 as default };
//# sourceMappingURL=m4-CZhSFVsi.mjs.map
