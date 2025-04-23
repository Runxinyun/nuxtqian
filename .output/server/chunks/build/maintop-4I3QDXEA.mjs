import { E as ElEmpty } from './el-empty-Cu62GLto.mjs';
import { E as ElButton } from './index-PNCOgS_o.mjs';
import { E as ElLink } from './el-link-BDESPKGu.mjs';
import { _ as _export_sfc } from './server.mjs';
import { useSSRContext, defineComponent, ref, mergeProps, unref, withCtx, createTextVNode, toDisplayString } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent } from 'vue/server-renderer';
import { CountTo } from 'vue3-count-to';
import { u as useEcharts } from './echarts-C1U7oX8X.mjs';
import './plugin-vue_export-helper-BqDg8bah.mjs';
import './index-BHfNRVO3.mjs';
import './index-dH96lBgG.mjs';
import './use-form-common-props-CC3LSvq9.mjs';
import './constants-BXBCHRH4.mjs';
import './icon-CuxPGMYe.mjs';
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
import './index-CoPf0aiV.mjs';
import './index-BLFCOvlJ.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "maintop",
  __ssrInlineRender: true,
  setup(__props) {
    let balance = ref(0);
    const { domRef, updateOptions } = useEcharts(() => ({
      backgroundColor: "#fff",
      title: [
        {
          text: "\u672C\u6708\u6D88\u8D39",
          x: "24%",
          y: "60%",
          textAlign: "center",
          textStyle: {
            fontSize: 12,
            fontWeight: "100",
            color: "#fff",
            lineHeight: 16,
            textAlign: "center"
          }
        },
        {
          text: "\u672C\u6708\u6536\u5165",
          x: "74%",
          y: "60%",
          textAlign: "center",
          textStyle: {
            fontSize: 12,
            fontWeight: "100",
            color: "#fff",
            lineHeight: 16,
            textAlign: "center"
          }
        }
      ],
      series: [
        {
          type: "liquidFill",
          radius: "80%",
          center: ["25%", "45%"],
          color: [
            {
              type: "linear",
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                {
                  offset: 0,
                  color: "#446bf5"
                },
                {
                  offset: 1,
                  color: "#2ca3e2"
                }
              ],
              globalCoord: false
            }
          ],
          data: [],
          // data个数代表波浪数
          backgroundStyle: {
            borderWidth: 1,
            color: "RGBA(51, 66, 127, 0.7)"
          },
          label: {
            normal: {
              textStyle: {
                fontSize: 30,
                color: "#fff"
              }
            }
          },
          outline: {
            // show: false
            borderDistance: 0,
            itemStyle: {
              borderWidth: 2,
              borderColor: "#409EFF"
            }
          }
        },
        {
          //第二个球的填充
          type: "liquidFill",
          radius: "80%",
          center: ["75%", "45%"],
          color: [
            {
              type: "linear",
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                {
                  offset: 0,
                  color: "#2aa1e3"
                },
                {
                  offset: 1,
                  color: "#08bbc9"
                }
              ],
              globalCoord: false
            }
          ],
          data: [],
          // data个数代表波浪数
          backgroundStyle: {
            borderWidth: 1,
            color: "RGBA(51, 66, 127, 0.7)"
          },
          label: {
            normal: {
              textStyle: {
                fontSize: 30,
                color: "#fff"
              }
            }
          },
          outline: {
            // show: false
            borderDistance: 0,
            itemStyle: {
              borderWidth: 2,
              borderColor: "#409EFF"
            }
          }
        }
      ]
    }));
    async function mockData() {
      await new Promise((resolve) => {
        setTimeout(resolve, 1e3);
      });
      updateOptions((opts) => {
        opts.series[0].data = [0.45, 0.45];
        opts.series[1].data = [0.75, 0.75];
        return opts;
      });
    }
    async function init() {
      mockData();
    }
    init();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_empty = ElEmpty;
      const _component_el_button = ElButton;
      const _component_el_link = ElLink;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "main1 grid grid-cols-1 sm:grid-cols-2 gap-5" }, _attrs))} data-v-44aa62f6><div class="m1item" data-v-44aa62f6><div class="m1T" data-v-44aa62f6>${ssrInterpolate(_ctx.$t("console_index.accountOverview"))}</div><div class="m1M" data-v-44aa62f6><div class="m1M-l" data-v-44aa62f6><span class="st" data-v-44aa62f6>${ssrInterpolate(_ctx.$t("console_index.accountBalance"))}</span><span class="sb sb2" data-v-44aa62f6>`);
      _push(ssrRenderComponent(unref(CountTo), {
        startVal: 0,
        endVal: unref(balance),
        decimals: 2,
        duration: 5e3
      }, null, _parent));
      _push(`</span></div><div class="m1M-r" data-v-44aa62f6>`);
      _push(ssrRenderComponent(_component_el_empty, {
        class: "empty0",
        description: _ctx.$t("console_index.noData")
      }, null, _parent));
      _push(`</div></div><div class="m1B" data-v-44aa62f6>`);
      _push(ssrRenderComponent(_component_el_button, {
        class: "m1btn",
        type: "primary"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("console_index.recharge"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("console_index.recharge")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_el_link, {
        class: "link",
        type: "primary"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("console_index.invoiceRequest"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("console_index.invoiceRequest")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_el_link, {
        class: "link",
        type: "primary"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("console_index.contractRequest"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("console_index.contractRequest")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div class="m1item" data-v-44aa62f6><div class="m1T" data-v-44aa62f6>${ssrInterpolate(_ctx.$t("console_index.spendingTrend"))}</div><div class="m2B" data-v-44aa62f6></div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/template/template1-modules/main/maintop.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const maintop = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-44aa62f6"]]);

export { maintop as default };
//# sourceMappingURL=maintop-4I3QDXEA.mjs.map
