import { K as _export_sfc, b as useI18n, P as useApiFetch, _ as __nuxt_component_1, az as ElLink } from './server.mjs';
import { E as ElScrollbar } from './index-DkhcRogv.mjs';
import { E as ElSkeleton } from './el-skeleton-item-BR-sps0Z.mjs';
import { useSSRContext, defineComponent, ref, mergeProps, unref, withCtx, createTextVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, createVNode } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrRenderComponent } from 'vue/server-renderer';
import { u as useLocaleRouter } from './usePush-D6aSaMm8.mjs';
import { f as useDateFormat } from './index-BX8I2q4p.mjs';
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
  __name: "mainB",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    const { myPush } = useLocaleRouter();
    let cardData = ref([
      {
        list: [
          {
            icon1: "mdi:cloud-upload",
            title: t("console_index.cloudServer"),
            text: t("console_index.cloudServerDesc"),
            icon2: "mdi:chevron-down",
            close: false,
            h: () => {
              myPush("/console/cloud-console");
            }
          },
          {
            icon1: "mdi:server-security",
            title: t("console_index.dedicatedServer"),
            text: t("console_index.dedicatedServerDesc"),
            icon2: "mdi:chevron-right",
            close: false,
            h: () => {
              myPush("/console/dedcloudServer");
            }
          },
          {
            icon1: "mdi:cloud-braces",
            title: t("console_index.virtualHost"),
            text: t("console_index.virtualHostDesc"),
            icon2: "mdi:chevron-right",
            close: true,
            h: () => {
            }
          }
        ]
      },
      {
        list: [
          {
            icon1: "mdi:server-plus",
            title: t("console_index.managedServer"),
            text: t("console_index.managedServerDesc"),
            icon2: "mdi:chevron-right",
            close: true,
            h: () => {
            }
          },
          {
            icon1: "mdi:certificate",
            title: t("console_index.sslCertificate"),
            text: t("console_index.sslCertificateDesc"),
            icon2: "mdi:chevron-right",
            close: true,
            h: () => {
            }
          },
          {
            icon1: "mdi:domain",
            title: t("console_index.domainRegistration"),
            text: t("console_index.domainRegistrationDesc"),
            icon2: "mdi:chevron-right",
            close: true,
            h: () => {
            }
          }
        ]
      },
      {
        list: [
          {
            icon1: "mdi:database-settings",
            title: t("console_index.cloudDatabase"),
            text: t("console_index.cloudDatabaseDesc"),
            icon2: "mdi:chevron-right",
            close: true,
            h: () => {
            }
          },
          {
            icon1: "mdi:shield-check",
            title: t("console_index.trademarkService"),
            text: t("console_index.trademarkServiceDesc"),
            icon2: "mdi:chevron-right",
            close: true,
            h: () => {
            }
          },
          {
            icon1: "mdi:chat-processing",
            title: t("console_index.smsService"),
            text: t("console_index.smsServiceDesc"),
            icon2: "mdi:chevron-right",
            close: true,
            h: () => {
            }
          }
        ]
      }
    ]);
    let newsData = ref([]);
    const initNewsData = async () => {
      const { data: res } = await useApiFetch("/member/news/noticePage", {
        params: {
          current: 1,
          size: 999999
        }
      });
      if (res.code === 200) {
        console.log(res, "\u83B7\u53D6\u65B0\u95FB\u5217\u8868\u6570\u636E");
        newsData.value = res.data.records.map((item) => {
          return {
            id: item.id,
            icon: "hugeicons:news",
            time: useDateFormat(item.createTime, "YYYY-MM-DD HH:mm:ss"),
            t: item.title
          };
        });
      }
    };
    initNewsData();
    const toNewsDetail = (item) => {
      console.log(item);
      myPush(`/newsDetail?id=${item.id}`);
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_1;
      const _component_el_link = ElLink;
      const _component_el_scrollbar = ElScrollbar;
      const _component_el_skeleton = ElSkeleton;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "mainM grid grid-cols-1 2xl:grid-cols-[850.66px_1fr] gap-5" }, _attrs))} data-v-d0fff820><div class="mainM-l" data-v-d0fff820><div class="m1T" data-v-d0fff820>${ssrInterpolate(_ctx.$t("console_index.activatedProducts"))}</div><div class="itembox grid grid-cols-1 md:grid-cols-3" data-v-d0fff820><!--[-->`);
      ssrRenderList(unref(cardData), (item, index) => {
        _push(`<div class="item" data-v-d0fff820><!--[-->`);
        ssrRenderList(item.list, (item1, index1) => {
          _push(`<div class="${ssrRenderClass([item1.close ? "close" : "", "li"])}" data-v-d0fff820><div class="l1" data-v-d0fff820>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: item1.icon1,
            class: "text-[32px]"
          }, null, _parent));
          _push(`</div><div class="l2" data-v-d0fff820><div class="l2title" data-v-d0fff820>${ssrInterpolate(item1.title)}</div><div class="l2text" data-v-d0fff820>${ssrInterpolate(item1.text)}</div></div></div>`);
        });
        _push(`<!--]--></div>`);
      });
      _push(`<!--]--></div></div><div class="mainM-r" data-v-d0fff820><div class="m1T" data-v-d0fff820>${ssrInterpolate(_ctx.$t("console_index.newsNotices"))}</div>`);
      _push(ssrRenderComponent(_component_el_link, { class: "position" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("console_index.viewAll"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("console_index.viewAll")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_el_scrollbar, {
        class: "ritembox",
        height: "345px"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (unref(newsData).length <= 0) {
              _push2(ssrRenderComponent(_component_el_skeleton, {
                rows: 5,
                class: "p-6 bg-white rounded-xl shadow-sm min-h-[300px] mb-6",
                loading: "",
                animated: ""
              }, null, _parent2, _scopeId));
            } else {
              _push2(`<!--[-->`);
              ssrRenderList(unref(newsData), (item, index) => {
                _push2(`<div class="rli" data-v-d0fff820${_scopeId}><span class="span0" data-v-d0fff820${_scopeId}>`);
                _push2(ssrRenderComponent(_component_Icon, {
                  name: item.icon
                }, null, _parent2, _scopeId));
                _push2(`</span><span class="span1" data-v-d0fff820${_scopeId}>[${ssrInterpolate(item.time)}]</span>${ssrInterpolate(item.t)}</div>`);
              });
              _push2(`<!--]-->`);
            }
          } else {
            return [
              unref(newsData).length <= 0 ? (openBlock(), createBlock(_component_el_skeleton, {
                key: 0,
                rows: 5,
                class: "p-6 bg-white rounded-xl shadow-sm min-h-[300px] mb-6",
                loading: "",
                animated: ""
              })) : (openBlock(true), createBlock(Fragment, { key: 1 }, renderList(unref(newsData), (item, index) => {
                return openBlock(), createBlock("div", {
                  class: "rli",
                  key: index,
                  onClick: ($event) => toNewsDetail(item)
                }, [
                  createVNode("span", { class: "span0" }, [
                    createVNode(_component_Icon, {
                      name: item.icon
                    }, null, 8, ["name"])
                  ]),
                  createVNode("span", { class: "span1" }, "[" + toDisplayString(item.time) + "]", 1),
                  createTextVNode(toDisplayString(item.t), 1)
                ], 8, ["onClick"]);
              }), 128))
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/template/template1-modules/main/mainB.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const mainB = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-d0fff820"]]);

export { mainB as default };
//# sourceMappingURL=mainB-Qpn0R8fH.mjs.map
