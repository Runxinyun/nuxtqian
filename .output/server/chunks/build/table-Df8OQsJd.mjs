import { K as _export_sfc, P as useApiFetch, _ as __nuxt_component_1, O as ElDivider } from './server.mjs';
import { E as ElInput } from './el-input-P0VW8b29.mjs';
import { E as ElTable, a as ElTableColumn } from './el-table-column-BDhzkfhJ.mjs';
import { E as ElPagination } from './el-pagination-BG96-KAY.mjs';
import { v as vLoading } from './el-loading-Bp6PaQIz.mjs';
import { useSSRContext, defineComponent, reactive, mergeProps, unref, withCtx, createVNode } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrGetDirectiveProps } from 'vue/server-renderer';
import { u as useDebounceFn, a as useDateFormat } from './index-BX8I2q4p.mjs';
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
import './typescript-D6L75muK.mjs';
import './event-BZTOGHfp.mjs';
import './index-DCTrhFOz.mjs';
import './index-BiEK2N6p.mjs';
import './index-DkhcRogv.mjs';
import './_Uint8Array-C7FRi0l3.mjs';
import './_initCloneObject-VMQKJv05.mjs';
import './_baseIteratee-CYvBussD.mjs';
import './isEqual-Chh7Ecs0.mjs';
import './debounce-B3ndU3Ve.mjs';
import './el-checkbox-COXGXPYE.mjs';
import './index-BznHALL9.mjs';
import './el-select-F_8TRCGe.mjs';
import './index-D9ANNrrG.mjs';
import './strings-DNtGygIW.mjs';
import './castArray-Dfo_ADyP.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "table",
  __ssrInlineRender: true,
  setup(__props) {
    const pageData = reactive({
      currentPage: 1,
      pageSize: 12,
      searchKey: "",
      data: [],
      loading: false,
      total: 0
    });
    const initRechargeRecords = async () => {
      pageData.loading = true;
      const { data: res } = await useApiFetch("/member/pay/page", {
        params: {
          current: pageData.currentPage,
          size: pageData.pageSize,
          ...pageData.searchKey ? { searchKey: pageData.searchKey } : {}
        }
      });
      pageData.loading = false;
      if (res.code === 200) {
        console.log(res, "res");
        pageData.total = res.data.total;
        const formatNumber = (value) => {
          const num = Number(value);
          return isNaN(num) ? "0.00" : num.toFixed(2);
        };
        pageData.data = res.data.records.map((item) => {
          return {
            id: item.id,
            orderNo: item.orderNo,
            tradeNo: item.tradeNo,
            payAmount: formatNumber(item.payAmount),
            createTime: useDateFormat(item.createTime, "YYYY-MM-DD HH:mm:ss").value,
            payTime: useDateFormat(item.payTime, "YYYY-MM-DD HH:mm:ss").value,
            payType: (() => {
              switch (item.payType) {
                case 1:
                  return "\u5FAE\u4FE1";
                case 2:
                  return "\u652F\u4ED8\u5B9D";
                case 3:
                  return "\u79EF\u5206";
                case 4:
                  return "\u4F59\u989D";
                case 5:
                  return "\u5176\u4ED6";
                case 6:
                  return "\u7BA1\u7406\u5458\u589E\u52A0\u4F59\u989D";
                case 7:
                  return "\u7BA1\u7406\u5458\u6263\u51CF\u4F59\u989D";
                default:
                  return "\u672A\u77E5";
              }
            })(),
            // 注意这里是立即执行函数
            businessType: item.businessType,
            remark: item.remark
          };
        });
      }
    };
    initRechargeRecords();
    const debouncedFn = useDebounceFn(() => {
      initRechargeRecords();
    }, 1e3);
    const inputH = () => {
      debouncedFn();
    };
    const handleSizeChange = (val) => {
      console.log(`${val} items per page`);
      pageData.pageSize = val;
      initRechargeRecords();
    };
    const handleCurrentChange = (val) => {
      console.log(`current page: ${val}`);
      pageData.currentPage = val;
      initRechargeRecords();
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_1;
      const _component_el_input = ElInput;
      const _component_el_table = ElTable;
      const _component_el_table_column = ElTableColumn;
      const _component_el_divider = ElDivider;
      const _component_el_pagination = ElPagination;
      const _directive_loading = vLoading;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex flex-col gap-5" }, _attrs))} data-v-5429531c><div class="rounded-xl p-2" data-v-5429531c><div class="flex items-center mb-4" data-v-5429531c><h2 class="text-xl md:text-2xl font-semibold text-gray-800 flex items-center" data-v-5429531c>`);
      _push(ssrRenderComponent(_component_Icon, {
        name: "mdi:magnify",
        class: "w-8 h-8 mr-3 text-indigo-500 drop-shadow-md"
      }, null, _parent));
      _push(`<span class="relative" data-v-5429531c>${ssrInterpolate(_ctx.$t("payment.search_income_expense_details"))}</span></h2></div>`);
      _push(ssrRenderComponent(_component_el_input, {
        modelValue: unref(pageData).searchKey,
        "onUpdate:modelValue": ($event) => unref(pageData).searchKey = $event,
        placeholder: _ctx.$t("payment.please_search"),
        class: "!w-full md:!w-[40%]",
        clearable: "",
        onInput: inputH
      }, {
        prepend: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "mdi:filter-outline",
              class: "w-5 h-5 text-indigo-500"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_Icon, {
                name: "mdi:filter-outline",
                class: "w-5 h-5 text-indigo-500"
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="bg-white rounded-xl py-2 md:px-3" data-v-5429531c>`);
      _push(ssrRenderComponent(_component_el_table, mergeProps({
        data: unref(pageData).data,
        stripe: "",
        border: "",
        class: "w-full rounded-lg !max-w-[88vw] md:!max-w-[80vw]"
      }, ssrGetDirectiveProps(_ctx, _directive_loading, unref(pageData).loading)), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "id",
              label: _ctx.$t("ID")
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "orderNo",
              label: _ctx.$t("\u8BA2\u5355\u53F7")
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "tradeNo",
              label: _ctx.$t("\u4EA4\u6613\u6D41\u6C34\u53F7")
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "payAmount",
              label: _ctx.$t("\u4EA4\u6613\u91D1\u989D")
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "createTime",
              label: _ctx.$t("\u521B\u5EFA\u65F6\u95F4")
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "payTime",
              label: _ctx.$t("\u652F\u4ED8\u65F6\u95F4")
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "payType",
              label: _ctx.$t("\u652F\u4ED8\u65B9\u5F0F")
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "businessType",
              label: _ctx.$t("\u4E1A\u52A1\u7C7B\u578B")
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "remark",
              label: _ctx.$t("\u5907\u6CE8")
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_el_table_column, {
                prop: "id",
                label: _ctx.$t("ID")
              }, null, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "orderNo",
                label: _ctx.$t("\u8BA2\u5355\u53F7")
              }, null, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "tradeNo",
                label: _ctx.$t("\u4EA4\u6613\u6D41\u6C34\u53F7")
              }, null, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "payAmount",
                label: _ctx.$t("\u4EA4\u6613\u91D1\u989D")
              }, null, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "createTime",
                label: _ctx.$t("\u521B\u5EFA\u65F6\u95F4")
              }, null, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "payTime",
                label: _ctx.$t("\u652F\u4ED8\u65F6\u95F4")
              }, null, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "payType",
                label: _ctx.$t("\u652F\u4ED8\u65B9\u5F0F")
              }, null, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "businessType",
                label: _ctx.$t("\u4E1A\u52A1\u7C7B\u578B")
              }, null, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "remark",
                label: _ctx.$t("\u5907\u6CE8")
              }, null, 8, ["label"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_el_divider, { class: "!my-4" }, null, _parent));
      _push(ssrRenderComponent(_component_el_pagination, {
        "current-page": unref(pageData).currentPage,
        "onUpdate:currentPage": ($event) => unref(pageData).currentPage = $event,
        "page-size": unref(pageData).pageSize,
        "onUpdate:pageSize": ($event) => unref(pageData).pageSize = $event,
        "page-sizes": [12, 24, 36, 48],
        layout: "total, sizes, prev, pager, next",
        total: unref(pageData).total,
        onSizeChange: handleSizeChange,
        onCurrentChange: handleCurrentChange
      }, null, _parent));
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/money-template/template1-modules/table.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const MyTable = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-5429531c"]]);

export { MyTable as default };
//# sourceMappingURL=table-Df8OQsJd.mjs.map
