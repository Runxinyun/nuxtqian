import { P as useApiFetch, _ as __nuxt_component_1 } from './server.mjs';
import { E as ElPagination } from './el-pagination-BG96-KAY.mjs';
import { defineComponent, ref, watch, useSSRContext } from 'vue';
import { ssrRenderList, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
import { u as useLocaleRouter } from './usePush-D6aSaMm8.mjs';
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
import './el-select-F_8TRCGe.mjs';
import './index-DkhcRogv.mjs';
import './index-D9ANNrrG.mjs';
import './strings-DNtGygIW.mjs';
import './castArray-Dfo_ADyP.mjs';
import './isEqual-Chh7Ecs0.mjs';
import './_Uint8Array-C7FRi0l3.mjs';
import './index-BiEK2N6p.mjs';
import './event-BZTOGHfp.mjs';
import './debounce-B3ndU3Ve.mjs';
import './_baseIteratee-CYvBussD.mjs';
import './index-BznHALL9.mjs';
import './typescript-D6L75muK.mjs';
import './el-input-P0VW8b29.mjs';
import './index-DCTrhFOz.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "list",
  __ssrInlineRender: true,
  props: {
    newsId: {
      type: String,
      default: ""
    }
  },
  setup(__props) {
    useLocaleRouter();
    const props = __props;
    const listData = ref([]);
    const currentPage = ref(1);
    const pageSize = ref(12);
    const total = ref(0);
    const handlePageChange = (page) => {
      currentPage.value = page;
      getNewsList();
    };
    const getNewsList = async () => {
      const { data: res } = await useApiFetch("/member/news/page", {
        params: {
          typeId: props.newsId,
          current: currentPage.value,
          size: pageSize.value
        }
      });
      if (res.code === 200) {
        total.value = res.data.total;
        if (res.data.records.length !== 0) {
          listData.value = res.data.records.map((item) => {
            const date = new Date(item.createTime);
            return {
              id: item.id,
              day: date.getDate().toString().padStart(2, "0"),
              // 提取日期，例如 "31"
              month: `${date.getMonth() + 1}\u6708`,
              // 提取月份，例如 "03月"
              year: date.getFullYear().toString(),
              // 提取年份，例如 "2023"
              title: item.title,
              // 后端返回的标题
              description: item.description,
              // 后端返回的描述
              icon: "mdi:alert"
              // 根据 typeId 设置图标
            };
          });
        } else {
          listData.value = [];
        }
      }
    };
    watch(
      () => props.newsId,
      () => {
        console.log(props.newsId, "props.newsId ");
        if (props.newsId !== "") {
          getNewsList();
        }
      }
    );
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_1;
      const _component_el_pagination = ElPagination;
      _push(`<!--[--><div class="mt-8 grid gap-6"><!--[-->`);
      ssrRenderList(listData.value, (item) => {
        _push(`<div class="bg-gray-50 rounded-xl p-6 transition-all duration-300 border border-gray-100 hover:border-blue-200 flex items-start gap-4"><div class="text-center min-w-[100px] flex items-center gap-2">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "mdi:clock-outline",
          class: "text-blue-500 w-6 h-6"
        }, null, _parent));
        _push(`<div><div class="text-3xl font-bold text-gray-900">${ssrInterpolate(item.day)}</div><div class="text-sm text-gray-500">${ssrInterpolate(item.month)} ${ssrInterpolate(item.year)}</div></div></div><div class="flex-1"><h3 class="text-xl font-semibold text-gray-900 hover:text-blue-600 cursor-pointer transition-colors duration-200 flex items-center gap-2">`);
        _push(ssrRenderComponent(_component_Icon, {
          name: item.icon,
          class: "text-blue-500"
        }, null, _parent));
        _push(` ${ssrInterpolate(item.title)}</h3><p class="mt-2 text-gray-600 line-clamp-2">${ssrInterpolate(item.description)}</p></div></div>`);
      });
      _push(`<!--]--></div><div class="mt-8 flex justify-center">`);
      _push(ssrRenderComponent(_component_el_pagination, {
        "current-page": currentPage.value,
        "onUpdate:currentPage": ($event) => currentPage.value = $event,
        "page-size": pageSize.value,
        total: total.value,
        layout: "total,prev, pager, next",
        background: "",
        onCurrentChange: handlePageChange,
        class: "announcement-pagination"
      }, null, _parent));
      _push(`</div><!--]-->`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/services/announcements-template/template1-modules/list.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=list-BqIit0oV.mjs.map
