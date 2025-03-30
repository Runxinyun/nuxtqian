import { E as ElLink } from './el-link-BknoTfcl.mjs';
import { E as ElScrollbar } from './el-scrollbar-BPUhkpTf.mjs';
import { E as ElEmpty } from './el-empty-B6G6ZxiM.mjs';
import { useSSRContext, defineComponent, ref, mergeProps, unref, withCtx, createTextVNode, openBlock, createBlock, Fragment, renderList } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrRenderClass, ssrInterpolate, ssrRenderComponent } from 'vue/server-renderer';
import { _ as _export_sfc } from './server.mjs';
import './index-CPOvDPCB.mjs';
import './icon-DSUce3XI.mjs';
import './index-DvpH2c-v.mjs';
import './index-Dxxd-xz4.mjs';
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
  __name: "mainB",
  __ssrInlineRender: true,
  setup(__props) {
    let cardData = ref([
      {
        list: [
          { icon1: "all", title: "\u4E91\u670D\u52A1\u5668", text: "\u6781\u901F\u7A33\u5B9A\u9AD8\u5F39\u6027\u7684\u8BA1\u7B97\u670D\u52A1", icon2: "all", close: false },
          { icon1: "all", title: "\u4E91\u865A\u62DF\u4E3B\u673A", text: "\u57FA\u4E8E\u4E91\u8BA1\u7B97\u7684\u865A\u62DF\u4E3B\u673A\u670D\u52A1", icon2: "all", close: true },
          { icon1: "all", title: "\u72EC\u7ACB\u670D\u52A1\u5668", text: "\u9AD8\u6027\u80FD\u5B89\u5168\u9694\u79BB\u7269\u7406\u96C6\u7FA4\u670D\u52A1", icon2: "all", close: true }
        ]
      },
      {
        list: [
          { icon1: "all", title: "\u6258\u7BA1\u670D\u52A1\u5668", text: "\u5B89\u5168\u8D34\u5FC3\u9AD8\u54C1\u8D28\u7684\u6258\u7BA1\u670D\u52A1", icon2: "all", close: true },
          { icon1: "all", title: "SSL\u8BC1\u4E66", text: "\u63D0\u4F9B\u4E00\u7AD9\u5F0F\u7684\u8BC1\u4E66\u90E8\u7F72\u670D\u52A1", icon2: "all", close: true },
          { icon1: "all", title: "\u57DF\u540D\u6CE8\u518C", text: "\u63D0\u4F9B\u4E94\u661F\u7EA7\u7684\u57DF\u540D\u6CE8\u518C\u670D\u52A1", icon2: "all", close: true }
        ]
      },
      {
        list: [
          {
            icon1: "all",
            title: "\u4E91\u6570\u636E\u5E93",
            text: "\u5B89\u5168\u3001\u7A33\u5B9A\u53EF\u9760\u3001\u53EF\u5F39\u6027\u4F38\u7F29\u7684\u9AD8\u6027\u80FD\u4E91\u6570\u636E\u5E93\u670D\u52A1",
            icon2: "all",
            close: true
          },
          { icon1: "all", title: "\u5546\u6807\u670D\u52A1", text: "\u54C1\u724C\u4FDD\u62A4\uFF0C\u4ECE\u5546\u6807\u6CE8\u518C\u5F00\u59CB", icon2: "all", close: true },
          { icon1: "all", title: "\u77ED\u4FE1\u670D\u52A1", text: "\u4E13\u4E1A\u3001\u7A33\u5B9A\u3001\u5B89\u5168\u7684\u901A\u4FE1\u4EA7\u54C1", icon2: "all", close: true }
        ]
      }
    ]);
    let newsData = ref([
      // { icon: 'news', time: '2024-07-30', t: '洛杉矶大带宽云IP更换公告' },
      // { icon: 'news', time: '2024-07-30', t: '洛杉矶大带宽云IP更换公告' },
      // { icon: 'news', time: '2024-07-30', t: '洛杉矶大带宽云IP更换公告' },
      // { icon: 'news', time: '2024-07-30', t: '洛杉矶大带宽云IP更换公告' },
      // { icon: 'news', time: '2024-07-30', t: '洛杉矶大带宽云IP更换公告' },
      // { icon: 'news', time: '2024-07-30', t: '洛杉矶大带宽云IP更换公告' },
      // { icon: 'news', time: '2024-07-30', t: '洛杉矶大带宽云IP更换公告' },
      // { icon: 'news', time: '2024-07-30', t: '洛杉矶大带宽云IP更换公告' },
      // { icon: 'news', time: '2024-07-30', t: '洛杉矶大带宽云IP更换公告' },
      // { icon: 'news', time: '2024-07-30', t: '洛杉矶大带宽云IP更换公告' },
      // { icon: 'news', time: '2024-07-30', t: '洛杉矶大带宽云IP更换公告' },
      // { icon: 'news', time: '2024-07-30', t: '洛杉矶大带宽云IP更换公告' },
      // { icon: 'news', time: '2024-07-30', t: '洛杉矶大带宽云IP更换公告' },
      // { icon: 'news', time: '2024-07-30', t: '洛杉矶大带宽云IP更换公告' },
      // { icon: 'news', time: '2024-07-30', t: '洛杉矶大带宽云IP更换公告' },
    ]);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_link = ElLink;
      const _component_el_scrollbar = ElScrollbar;
      const _component_el_empty = ElEmpty;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "mainM grid grid-cols-1 2xl:grid-cols-[850.66px_1fr] gap-5" }, _attrs))} data-v-364cda3a><div class="mainM-l" data-v-364cda3a><div class="m1T" data-v-364cda3a>\u5DF2\u5F00\u901A\u4EA7\u54C1</div><div class="itembox grid grid-cols-1 md:grid-cols-3" data-v-364cda3a><!--[-->`);
      ssrRenderList(unref(cardData), (item, index) => {
        _push(`<div class="item" data-v-364cda3a><!--[-->`);
        ssrRenderList(item.list, (item1, index1) => {
          _push(`<div class="${ssrRenderClass([item1.close ? "close" : "", "li"])}" data-v-364cda3a><div class="l1" data-v-364cda3a></div><div class="l2" data-v-364cda3a><div class="l2title" data-v-364cda3a>${ssrInterpolate(item1.title)}</div><div class="l2text" data-v-364cda3a>${ssrInterpolate(item1.text)}</div></div></div>`);
        });
        _push(`<!--]--></div>`);
      });
      _push(`<!--]--></div></div><div class="mainM-r" data-v-364cda3a><div class="m1T" data-v-364cda3a>\u65B0\u95FB\u516C\u544A</div>`);
      _push(ssrRenderComponent(_component_el_link, { class: "position" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`\u67E5\u770B\u5168\u90E8`);
          } else {
            return [
              createTextVNode("\u67E5\u770B\u5168\u90E8")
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
            if (unref(newsData).length > 0) {
              _push2(`<!--[-->`);
              ssrRenderList(unref(newsData), (item, index) => {
                _push2(`<div class="rli" data-v-364cda3a${_scopeId}></div>`);
              });
              _push2(`<!--]-->`);
            } else {
              _push2(ssrRenderComponent(_component_el_empty, { description: "\u6682\u65E0\u6570\u636E" }, null, _parent2, _scopeId));
            }
          } else {
            return [
              unref(newsData).length > 0 ? (openBlock(true), createBlock(Fragment, { key: 0 }, renderList(unref(newsData), (item, index) => {
                return openBlock(), createBlock("div", {
                  class: "rli",
                  key: index
                });
              }), 128)) : (openBlock(), createBlock(_component_el_empty, {
                key: 1,
                description: "\u6682\u65E0\u6570\u636E"
              }))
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
const mainB = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-364cda3a"]]);

export { mainB as default };
//# sourceMappingURL=mainB-DGqrNQ3B.mjs.map
