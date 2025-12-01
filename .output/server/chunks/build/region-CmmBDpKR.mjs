import { E as ElSkeleton } from './el-skeleton-item-BR-sps0Z.mjs';
import { K as _export_sfc, P as useApiFetch } from './server.mjs';
import { useSSRContext, defineComponent, ref, watchEffect, unref, mergeProps } from 'vue';
import { ssrRenderComponent, ssrRenderAttrs, ssrRenderList, ssrRenderClass, ssrInterpolate } from 'vue/server-renderer';
import { s as serverBuyStore } from './index-DHzEID3G.mjs';
import { u as useTimeoutFn, f as useDateFormat } from './index-BX8I2q4p.mjs';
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
import './usePush-D6aSaMm8.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "region",
  __ssrInlineRender: true,
  setup(__props) {
    const serverBuy = serverBuyStore();
    const { isPending, start, stop } = useTimeoutFn(() => {
    }, 1e3);
    const regions = ref([]);
    const zones = ref([]);
    const lines = ref([]);
    const getRegion = async () => {
      const { data: res } = await useApiFetch("/member/region/page", {
        params: {
          current: 1,
          size: 999999
        }
      });
      console.log(res, "\u83B7\u53D6\u5730\u57DF\u6570\u636E");
      if (res.code === 200) {
        if (res.data.records.length === 0) {
          serverBuy.lineDetail = null;
          serverBuy.collectConfig.regionId = null;
          serverBuy.collectConfig.availableId = null;
          serverBuy.collectConfig.lineId = null;
        } else {
          regions.value = res.data.records.map((item) => {
            return { name: item.regionName, active: false, id: item.id };
          });
        }
      }
      console.log(res, "LLLLLLL");
    };
    const getRightRegion = async (regionId) => {
      var _a;
      const { data: res } = await useApiFetch("/member/available/region", {
        params: {
          regionId
        }
      });
      if (res.code === 200) {
        if (res.data.length === 0) {
          (_a = (void 0).$message) == null ? void 0 : _a.warning("\u9ED8\u8BA4\u5730\u57DF\u4E0B\u6CA1\u6709\u53EF\u7528\u533A");
          serverBuy.lineDetail = null;
          serverBuy.collectConfig.availableId = null;
          serverBuy.collectConfig.lineId = null;
          serverBuy.collectConfig.harddisks = 0;
          serverBuy.collectConfig.bandwidth = 0;
          serverBuy.userServerConf.ssd = 0;
          serverBuy.userServerConf.cpu = "0";
          serverBuy.userServerConf.ram = "0";
          serverBuy.userServerConf.available = "";
          serverBuy.priceData = null;
          serverBuy.collectConfig.lineName = "--";
          serverBuy.collectConfig.systemDiskSize = 0;
          serverBuy.collectConfig.dataDiskFreeSize = 0;
          zones.value = [];
          lines.value = [];
        } else {
          zones.value = res.data.map((item) => {
            return {
              name: item.availableName,
              desc: useDateFormat(item.createTime, "YYYY-MM-DD"),
              active: false,
              id: item.id
            };
          });
        }
      }
    };
    const getLine = async (availableId) => {
      var _a;
      const { data: res } = await useApiFetch("/member/line/available", {
        params: {
          availableId
        }
      });
      if (res.code === 200) {
        if (res.data.length === 0) {
          (_a = (void 0).$message) == null ? void 0 : _a.warning("\u9ED8\u8BA4\u53EF\u7528\u533A\u4E0B\u6CA1\u6709\u7EBF\u8DEF");
          serverBuy.lineDetail = null;
          serverBuy.collectConfig.lineId = null;
          lines.value = [];
        } else {
          lines.value = res.data.map((item) => {
            return { name: item.line_name, active: false, id: item.id };
          });
        }
      }
    };
    const getLineDetail = async (id) => {
      const { data: res } = await useApiFetch("/member/line/detail", {
        params: {
          id
        }
      });
      if (res.code === 200) {
        serverBuy.lineDetail = res.data;
      }
    };
    const initData = async () => {
      var _a, _b, _c;
      await getRegion();
      if (regions.value.length > 0) {
        await getRightRegion((_a = regions.value[0]) == null ? void 0 : _a.id);
        regions.value[0].active = true;
        regions.value.forEach((item) => {
          if (item.active) {
            serverBuy.collectConfig.regionId = item.id;
            serverBuy.userServerConf.region = item.name;
          }
        });
      }
      if (zones.value.length > 0) {
        await getLine((_b = zones.value[0]) == null ? void 0 : _b.id);
        zones.value[0].active = true;
        zones.value.forEach((item) => {
          if (item.active) {
            serverBuy.collectConfig.availableId = item.id;
            serverBuy.userServerConf.available = item.name;
          }
        });
      }
      if (lines.value.length > 0) {
        await getLineDetail((_c = lines.value[0]) == null ? void 0 : _c.id);
        lines.value[0].active = true;
        lines.value.forEach((item) => {
          if (item.active) {
            serverBuy.collectConfig.lineId = item.id;
            serverBuy.collectConfig.lineName = item.name;
          }
        });
        serverBuy.collectConfig.dataDiskFreeSize = serverBuy.lineDetail.dataDiskMinSize;
        serverBuy.collectConfig.systemDiskSize = serverBuy.lineDetail.systemDiskMinSize;
      }
      console.log(lines.value, "lines.value");
    };
    watchEffect(() => {
      initData();
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_skeleton = ElSkeleton;
      if (unref(isPending)) {
        _push(ssrRenderComponent(_component_el_skeleton, mergeProps({
          rows: 5,
          class: "p-6 bg-white rounded-xl shadow-sm min-h-[300px] mb-6 w-full",
          loading: "",
          animated: ""
        }, _attrs), null, _parent));
      } else {
        _push(`<section${ssrRenderAttrs(mergeProps({ class: "region-select p-6 bg-white rounded-xl shadow-sm" }, _attrs))} data-v-9d8ed72c><h2 class="section-title text-2xl font-bold text-[#1e293b] mb-6 animate-fade-in-up" data-v-9d8ed72c>\u9009\u62E9\u533A\u57DF</h2><div class="select-group mb-6" data-v-9d8ed72c><div class="select-options flex flex-col md:flex-row gap-4" data-v-9d8ed72c><div class="option-label min-w-[70px] text-sm text-[#64748b] pt-4" data-v-9d8ed72c>\u5730\u57DF\uFF1A</div><div class="option-items grid grid-cols-2 md:grid-cols-8 gap-3 w-full" data-v-9d8ed72c><!--[-->`);
        ssrRenderList(regions.value, (region, index) => {
          _push(`<div class="${ssrRenderClass([
            region.active ? "isactive" : "",
            "select-item flex-1 p-4 rounded-lg border border-[#e2e8f0]/80 bg-gradient-to-br from-white to-[#f8fafc] shadow-sm cursor-pointer transition-all",
            "hover:-translate-y-1 hover:shadow-lg hover:shadow-[#0066ff]/10"
          ])}" data-v-9d8ed72c><div class="item-content flex items-center gap-3" data-v-9d8ed72c><div class="item-main flex items-center gap-3 flex-1" data-v-9d8ed72c><div class="item-info w-full flex flex-col gap-1 justify-center items-center w-full" data-v-9d8ed72c><span class="item-name w-full text-center text-sm font-medium text-[#1e293b]" data-v-9d8ed72c>${ssrInterpolate(region.name)}</span>`);
          if (region.tag) {
            _push(`<span class="item-tag px-2 py-1 text-xs text-white bg-[#0066ff] rounded" data-v-9d8ed72c>${ssrInterpolate(region.tag)}</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div></div></div></div>`);
        });
        _push(`<!--]--></div></div></div>`);
        if (zones.value.length !== 0) {
          _push(`<div class="select-group mb-6" data-v-9d8ed72c><div class="select-options flex flex-col md:flex-row gap-4" data-v-9d8ed72c><div class="option-label min-w-[70px] text-sm text-[#64748b] pt-4" data-v-9d8ed72c>\u53EF\u7528\u533A\uFF1A</div><div class="grid grid-cols-2 md:grid-cols-8 gap-3 w-full" data-v-9d8ed72c><!--[-->`);
          ssrRenderList(zones.value, (zone, index) => {
            _push(`<div class="${ssrRenderClass([
              zone.active ? "isactive" : "",
              "select-item flex-1  p-4 rounded-lg border border-[#e2e8f0]/80 bg-gradient-to-br from-white to-[#f8fafc] shadow-sm cursor-pointer transition-all",
              "hover:-translate-y-1 hover:shadow-lg hover:shadow-[#0066ff]/10"
            ])}" data-v-9d8ed72c><div class="item-content" data-v-9d8ed72c><div class="item-main" data-v-9d8ed72c><div class="item-info flex flex-col gap-1 justify-center items-center w-full" data-v-9d8ed72c><span class="item-name text-sm font-medium text-[#1e293b]" data-v-9d8ed72c>${ssrInterpolate(zone.name)}</span></div></div></div></div>`);
          });
          _push(`<!--]--></div></div></div>`);
        } else {
          _push(`<!---->`);
        }
        if (lines.value.length !== 0) {
          _push(`<div class="select-group mb-6" data-v-9d8ed72c><div class="select-options flex flex-col md:flex-row gap-4" data-v-9d8ed72c><div class="option-label min-w-[70px] text-sm text-[#64748b] pt-4" data-v-9d8ed72c>\u7EBF\u8DEF\uFF1A</div><div class="grid grid-cols-2 md:grid-cols-8 gap-3 w-full" data-v-9d8ed72c><!--[-->`);
          ssrRenderList(lines.value, (line, index) => {
            _push(`<div class="${ssrRenderClass([
              line.active ? "isactive" : "",
              "select-item flex-1  p-4 rounded-lg border border-[#e2e8f0]/80 bg-gradient-to-br from-white to-[#f8fafc] shadow-sm cursor-pointer transition-all",
              "hover:-translate-y-1 hover:shadow-lg hover:shadow-[#0066ff]/10"
            ])}" data-v-9d8ed72c><div class="item-content" data-v-9d8ed72c><div class="item-main" data-v-9d8ed72c><div class="item-info flex flex-col gap-1 justify-center items-center w-full" data-v-9d8ed72c><span class="item-name text-sm font-medium text-[#1e293b]" data-v-9d8ed72c>${ssrInterpolate(line.name)}</span><span class="item-desc text-xs text-[#64748b]" data-v-9d8ed72c>${ssrInterpolate(line.desc)}</span></div></div></div></div>`);
          });
          _push(`<!--]--></div></div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</section>`);
      }
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/cloud-server-buy-template/template1-modules/region.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const Region = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-9d8ed72c"]]);

export { Region as default };
//# sourceMappingURL=region-CmmBDpKR.mjs.map
