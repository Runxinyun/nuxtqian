import { E as ElAlert } from './el-alert-Da1D364f.mjs';
import { E as ElDivider } from './el-divider-rqPm_q6D.mjs';
import { E as ElTable, a as ElTableColumn } from './el-table-column-BRoFh65m.mjs';
import { E as ElPagination } from './el-pagination-BaEql8Eh.mjs';
import { _ as _export_sfc } from './server.mjs';
import { ref, reactive, useSSRContext, defineComponent, mergeProps, unref, withCtx, createVNode } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';
import { defineStore } from 'pinia';
import './index-dSYMWh-4.mjs';
import './plugin-vue_export-helper-BqDg8bah.mjs';
import './icon-DoeDBwWE.mjs';
import './index-BfM4eD_2.mjs';
import './index-Bsw34X3V.mjs';
import './el-popper-UPN36dDp.mjs';
import './aria-DJRDfGoO.mjs';
import './constants-BXBCHRH4.mjs';
import './_Uint8Array-CxafHmq4.mjs';
import './_initCloneObject-B9cAjTKq.mjs';
import './el-tag-vYF2MPYm.mjs';
import './isEqual-qD6b9msF.mjs';
import './debounce-D9AigEKf.mjs';
import './el-checkbox-R6CjLTlN.mjs';
import './event-BZTOGHfp.mjs';
import './use-form-common-props-CxP3g5hW.mjs';
import './index-DoDd4e0d.mjs';
import './index-Dm_qHIsL.mjs';
import './el-select-C9Zu0mw9.mjs';
import './strings-d2KAfGq4.mjs';
import './castArray-CQ4bESEE.mjs';
import './index-ClO4LGYP.mjs';
import './typescript-D6L75muK.mjs';
import './el-input-hM2Q5bPN.mjs';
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

const logStore = defineStore("log", () => {
  const tableData = ref([]);
  let pageObj = reactive({
    currentPage: 1,
    pageSize: 100,
    total: 50
  });
  return { pageObj, tableData };
});
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "m8",
  __ssrInlineRender: true,
  setup(__props) {
    const log = logStore();
    const handleSizeChange = (val) => {
      console.log(`${val} items per page`);
    };
    const handleCurrentChange = (val) => {
      console.log(`current page: ${val}`);
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_alert = ElAlert;
      const _component_el_divider = ElDivider;
      const _component_el_table = ElTable;
      const _component_el_table_column = ElTableColumn;
      const _component_el_pagination = ElPagination;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "m7box" }, _attrs))} data-v-295af854><div class="m7t flex" data-v-295af854>`);
      _push(ssrRenderComponent(_component_el_alert, {
        title: _ctx.$t("m8.operation_log_notice"),
        type: "success",
        closable: false,
        "show-icon": ""
      }, null, _parent));
      _push(`</div>`);
      _push(ssrRenderComponent(_component_el_divider, null, null, _parent));
      _push(ssrRenderComponent(_component_el_table, {
        data: unref(log).tableData,
        border: "",
        style: { "width": "100%" }
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "v0",
              label: _ctx.$t("m8.operation_time")
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "v1",
              label: _ctx.$t("m8.operation")
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "v2",
              label: _ctx.$t("m8.operation_result")
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "v3",
              label: _ctx.$t("m8.operator")
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_el_table_column, {
                prop: "v0",
                label: _ctx.$t("m8.operation_time")
              }, null, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "v1",
                label: _ctx.$t("m8.operation")
              }, null, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "v2",
                label: _ctx.$t("m8.operation_result")
              }, null, 8, ["label"]),
              createVNode(_component_el_table_column, {
                prop: "v3",
                label: _ctx.$t("m8.operator")
              }, null, 8, ["label"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_el_divider, null, null, _parent));
      _push(ssrRenderComponent(_component_el_pagination, {
        "current-page": unref(log).pageObj.currentPage,
        "onUpdate:currentPage": ($event) => unref(log).pageObj.currentPage = $event,
        "page-size": unref(log).pageObj.pageSize,
        "onUpdate:pageSize": ($event) => unref(log).pageObj.pageSize = $event,
        "page-sizes": [12, 24, 36, 48],
        layout: "total, sizes, prev, pager, next, jumper",
        total: unref(log).pageObj.total,
        onSizeChange: handleSizeChange,
        onCurrentChange: handleCurrentChange
      }, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/server-admin-template/template1-modules/server-admin-index-modules/m8.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const m8 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-295af854"]]);

export { m8 as default };
//# sourceMappingURL=m8-BhSaDwPL.mjs.map
