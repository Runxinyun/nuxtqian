import { E as ElTable, a as ElTableColumn } from './el-table-column-BP4p7NMc.mjs';
import { y as _export_sfc, z as useState, Q as useApiFetch, D as ElButton, F as ElDivider } from './server.mjs';
import { E as ElPagination } from './el-pagination-O7G2oQ_K.mjs';
import { v as vLoading } from './el-loading-DZ4KT6jH.mjs';
import { useSSRContext, defineComponent, computed, reactive, mergeProps, withCtx, createVNode, toDisplayString, createTextVNode } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrGetDirectiveProps, ssrInterpolate, ssrRenderClass } from 'vue/server-renderer';
import { u as useSM2Encrypt } from './useSM2Encrypt-Q0Lfle1K.mjs';
import { f as useDateFormat } from './index-BX8I2q4p.mjs';
import './index-CR_4ooXs.mjs';
import './_Uint8Array-9OQ_FCfF.mjs';
import './_initCloneObject-M93z6wyh.mjs';
import './_baseIteratee-C7vAfVX4.mjs';
import './isEqual-Doakmqur.mjs';
import './debounce-BfhlLB9G.mjs';
import './el-checkbox-IE9_LrHL.mjs';
import './event-BZTOGHfp.mjs';
import './index-KDfpkI7s.mjs';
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
import './el-select-CXfjs7l_.mjs';
import './index-OKUqUaE7.mjs';
import './strings-By01yGM7.mjs';
import './castArray-Dfo_ADyP.mjs';
import './index-BiEK2N6p.mjs';
import './typescript-D6L75muK.mjs';
import './el-input-BDawRh-5.mjs';
import './index-DC2extKb.mjs';
import 'sm-crypto';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "transferList",
  __ssrInlineRender: true,
  setup(__props) {
    computed(() => useState("userInfo").value);
    const workorderData = reactive({
      current: 1,
      // 当前页码，分页查询时的当前页码
      size: 12,
      // 每页条数，分页查询时每页显示的条数
      keyWord: "",
      // 关键字 (工单id 或 标题)，用于搜索的关键字
      tableData: [],
      statusOut: null,
      // 工单状态 0:未解决 1:已解决（需确认是否描述有误）
      total: 0,
      loading: false
    });
    const initPageData = async () => {
      const { data: res } = await useApiFetch("/cloud/server/transfer/page", {
        params: { current: workorderData.current, size: workorderData.size }
      });
      if (res.code === 200) {
        console.log(res, "res");
        workorderData.total = res.data.total;
        workorderData.tableData = res.data.records.map((item) => {
          console.log(item.status, "item.statusitem.statusitem.statusitem.status");
          return {
            id: item.id,
            hostName: item.hostName,
            memberNo: item.memberNo,
            targetMemberNo: item.targetMemberNo,
            payAmount: item.payAmount ? item.payAmount.toFixed(2) : "0.00",
            operateTime: useDateFormat(item.operateTime, "YYYY-MM-DD HH:mm:ss").value,
            createTime: useDateFormat(item.createTime, "YYYY-MM-DD HH:mm:ss").value,
            // 转让云服务器操作状态, 默认为0转让中, 1是成功, 2是失败
            status: item.status === 0 ? "\u8F6C\u8BA9\u4E2D" : item.status === 1 ? "\u6210\u529F" : "\u5931\u8D25",
            // <!-- // 默认为0转让中, 1是成功, 2是失败 -->
            textColor: item.status === 0 ? "text-warning-500" : item.status === 1 ? "text-success-500" : "text-error-500"
          };
        });
      }
    };
    initPageData();
    const handleSizeChange = (val) => {
      workorderData.size = val;
      initPageData();
    };
    const handleCurrentChange = (val) => {
      workorderData.current = val;
      initPageData();
    };
    const detailClick = (row, index) => {
      const { encryptMessage } = useSM2Encrypt();
      if (index === 1) {
        (void 0).$messagebox({
          title: `\u63D0\u793A`,
          message: "\u662F\u5426\u901A\u8FC7\u8BE5\u8BB0\u5F55\uFF1F",
          showCancelButton: true,
          showConfirmButton: true,
          beforeClose: async (action, instance, done) => {
            if (action === "confirm") {
              instance.confirmButtonLoading = true;
              instance.confirmButtonText = "Loading...";
              const { data: res } = await useApiFetch("/cloud/server/updateStatus", {
                method: "post",
                body: {
                  id: row.id,
                  status: 1,
                  memberPassword: encryptMessage("123456")
                }
              });
              if (res.code === 200) {
                (void 0).$message.success("\u64CD\u4F5C\u6210\u529F");
                initPageData();
                done();
              } else {
                instance.confirmButtonText = "\u786E\u8BA4";
                instance.confirmButtonLoading = false;
                return false;
              }
            } else {
              done();
            }
          }
        });
      } else {
        (void 0).$messagebox({
          title: `\u63D0\u793A`,
          message: "\u662F\u5426\u62D2\u7EDD\u8BE5\u8BB0\u5F55\uFF1F",
          showCancelButton: true,
          showConfirmButton: true,
          beforeClose: async (action, instance, done) => {
            if (action === "confirm") {
              instance.confirmButtonLoading = true;
              instance.confirmButtonText = "Loading...";
              const { data: res } = await useApiFetch("/cloud/server/updateStatus", {
                method: "post",
                body: {
                  id: row.id,
                  status: 2,
                  memberPassword: encryptMessage("123456")
                }
              });
              if (res.code === 200) {
                (void 0).$message.success("\u64CD\u4F5C\u6210\u529F");
                initPageData();
                done();
              } else {
                instance.confirmButtonText = "\u786E\u8BA4";
                instance.confirmButtonLoading = false;
                return false;
              }
            } else {
              done();
            }
          }
        });
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_table = ElTable;
      const _component_el_table_column = ElTableColumn;
      const _component_el_button = ElButton;
      const _component_el_divider = ElDivider;
      const _component_el_pagination = ElPagination;
      const _directive_loading = vLoading;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "mainBox py-4" }, _attrs))} data-v-d5f573c6>`);
      _push(ssrRenderComponent(_component_el_table, mergeProps({
        data: workorderData.tableData,
        stripe: "",
        class: "order-table !max-w-[88vw] md:!max-w-[99%]",
        fit: ""
      }, ssrGetDirectiveProps(_ctx, _directive_loading, workorderData.loading)), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "id",
              label: "ID",
              "min-width": "200px"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="flex items-center gap-x-1" data-v-d5f573c6${_scopeId2}><span data-v-d5f573c6${_scopeId2}>${ssrInterpolate(row.id)}</span></div>`);
                } else {
                  return [
                    createVNode("div", { class: "flex items-center gap-x-1" }, [
                      createVNode("span", null, toDisplayString(row.id), 1)
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "hostName",
              label: "\u4E91\u670D\u52A1\u5668\u4E3B\u673A\u540D",
              "min-width": "200px"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="flex items-center gap-x-1" data-v-d5f573c6${_scopeId2}><span data-v-d5f573c6${_scopeId2}>${ssrInterpolate(row.hostName)}</span></div>`);
                } else {
                  return [
                    createVNode("div", { class: "flex items-center gap-x-1" }, [
                      createVNode("span", null, toDisplayString(row.hostName), 1)
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "memberNo",
              label: "\u53D1\u9001\u65B9",
              "min-width": "200px"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="flex items-center gap-x-1" data-v-d5f573c6${_scopeId2}><span data-v-d5f573c6${_scopeId2}>${ssrInterpolate(row.memberNo)}</span></div>`);
                } else {
                  return [
                    createVNode("div", { class: "flex items-center gap-x-1" }, [
                      createVNode("span", null, toDisplayString(row.memberNo), 1)
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "targetMemberNo",
              label: "\u63A5\u6536\u65B9",
              "min-width": "200px"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="flex items-center gap-x-1" data-v-d5f573c6${_scopeId2}><span data-v-d5f573c6${_scopeId2}>${ssrInterpolate(row.targetMemberNo)}</span></div>`);
                } else {
                  return [
                    createVNode("div", { class: "flex items-center gap-x-1" }, [
                      createVNode("span", null, toDisplayString(row.targetMemberNo), 1)
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "payAmount",
              label: "\u91D1\u989D",
              "min-width": "200px"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="flex items-center gap-x-1" data-v-d5f573c6${_scopeId2}><span data-v-d5f573c6${_scopeId2}>${ssrInterpolate(row.payAmount)}</span></div>`);
                } else {
                  return [
                    createVNode("div", { class: "flex items-center gap-x-1" }, [
                      createVNode("span", null, toDisplayString(row.payAmount), 1)
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "operateTime",
              label: "\u53D1\u9001\u65F6\u95F4",
              "min-width": "200px"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="flex items-center gap-x-1" data-v-d5f573c6${_scopeId2}><span data-v-d5f573c6${_scopeId2}>${ssrInterpolate(row.operateTime)}</span></div>`);
                } else {
                  return [
                    createVNode("div", { class: "flex items-center gap-x-1" }, [
                      createVNode("span", null, toDisplayString(row.operateTime), 1)
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "createTime",
              label: "\u64CD\u4F5C\u65F6\u95F4",
              "min-width": "200px"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="flex items-center gap-x-1" data-v-d5f573c6${_scopeId2}><span data-v-d5f573c6${_scopeId2}>${ssrInterpolate(row.createTime)}</span></div>`);
                } else {
                  return [
                    createVNode("div", { class: "flex items-center gap-x-1" }, [
                      createVNode("span", null, toDisplayString(row.createTime), 1)
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              label: "\u72B6\u6001",
              width: "110"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="${ssrRenderClass([row.textColor, "flex items-center gap-x-1"])}" data-v-d5f573c6${_scopeId2}>${ssrInterpolate(row.status)}</div>`);
                } else {
                  return [
                    createVNode("div", {
                      class: ["flex items-center gap-x-1", row.textColor]
                    }, toDisplayString(row.status), 3)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              label: "\u64CD\u4F5C",
              width: "160",
              fixed: "right"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="flex items-center gap-x-3" data-v-d5f573c6${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_el_button, {
                    disabled: row.status !== "\u8F6C\u8BA9\u4E2D",
                    type: "success",
                    onClick: ($event) => detailClick(row, 1)
                  }, {
                    default: withCtx((_2, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(` \u901A\u8FC7 `);
                      } else {
                        return [
                          createTextVNode(" \u901A\u8FC7 ")
                        ];
                      }
                    }),
                    _: 2
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_el_button, {
                    disabled: row.status !== "\u8F6C\u8BA9\u4E2D",
                    type: "danger",
                    onClick: ($event) => detailClick(row, 0)
                  }, {
                    default: withCtx((_2, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(` \u62D2\u7EDD `);
                      } else {
                        return [
                          createTextVNode(" \u62D2\u7EDD ")
                        ];
                      }
                    }),
                    _: 2
                  }, _parent3, _scopeId2));
                  _push3(`</div>`);
                } else {
                  return [
                    createVNode("div", { class: "flex items-center gap-x-3" }, [
                      createVNode(_component_el_button, {
                        disabled: row.status !== "\u8F6C\u8BA9\u4E2D",
                        type: "success",
                        onClick: ($event) => detailClick(row, 1)
                      }, {
                        default: withCtx(() => [
                          createTextVNode(" \u901A\u8FC7 ")
                        ]),
                        _: 2
                      }, 1032, ["disabled", "onClick"]),
                      createVNode(_component_el_button, {
                        disabled: row.status !== "\u8F6C\u8BA9\u4E2D",
                        type: "danger",
                        onClick: ($event) => detailClick(row, 0)
                      }, {
                        default: withCtx(() => [
                          createTextVNode(" \u62D2\u7EDD ")
                        ]),
                        _: 2
                      }, 1032, ["disabled", "onClick"])
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_el_table_column, {
                prop: "id",
                label: "ID",
                "min-width": "200px"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("div", { class: "flex items-center gap-x-1" }, [
                    createVNode("span", null, toDisplayString(row.id), 1)
                  ])
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "hostName",
                label: "\u4E91\u670D\u52A1\u5668\u4E3B\u673A\u540D",
                "min-width": "200px"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("div", { class: "flex items-center gap-x-1" }, [
                    createVNode("span", null, toDisplayString(row.hostName), 1)
                  ])
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "memberNo",
                label: "\u53D1\u9001\u65B9",
                "min-width": "200px"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("div", { class: "flex items-center gap-x-1" }, [
                    createVNode("span", null, toDisplayString(row.memberNo), 1)
                  ])
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "targetMemberNo",
                label: "\u63A5\u6536\u65B9",
                "min-width": "200px"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("div", { class: "flex items-center gap-x-1" }, [
                    createVNode("span", null, toDisplayString(row.targetMemberNo), 1)
                  ])
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "payAmount",
                label: "\u91D1\u989D",
                "min-width": "200px"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("div", { class: "flex items-center gap-x-1" }, [
                    createVNode("span", null, toDisplayString(row.payAmount), 1)
                  ])
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "operateTime",
                label: "\u53D1\u9001\u65F6\u95F4",
                "min-width": "200px"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("div", { class: "flex items-center gap-x-1" }, [
                    createVNode("span", null, toDisplayString(row.operateTime), 1)
                  ])
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "createTime",
                label: "\u64CD\u4F5C\u65F6\u95F4",
                "min-width": "200px"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("div", { class: "flex items-center gap-x-1" }, [
                    createVNode("span", null, toDisplayString(row.createTime), 1)
                  ])
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "\u72B6\u6001",
                width: "110"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("div", {
                    class: ["flex items-center gap-x-1", row.textColor]
                  }, toDisplayString(row.status), 3)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "\u64CD\u4F5C",
                width: "160",
                fixed: "right"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("div", { class: "flex items-center gap-x-3" }, [
                    createVNode(_component_el_button, {
                      disabled: row.status !== "\u8F6C\u8BA9\u4E2D",
                      type: "success",
                      onClick: ($event) => detailClick(row, 1)
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" \u901A\u8FC7 ")
                      ]),
                      _: 2
                    }, 1032, ["disabled", "onClick"]),
                    createVNode(_component_el_button, {
                      disabled: row.status !== "\u8F6C\u8BA9\u4E2D",
                      type: "danger",
                      onClick: ($event) => detailClick(row, 0)
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" \u62D2\u7EDD ")
                      ]),
                      _: 2
                    }, 1032, ["disabled", "onClick"])
                  ])
                ]),
                _: 1
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_el_divider, null, null, _parent));
      _push(ssrRenderComponent(_component_el_pagination, {
        "current-page": workorderData.current,
        "onUpdate:currentPage": ($event) => workorderData.current = $event,
        "page-size": workorderData.size,
        "onUpdate:pageSize": ($event) => workorderData.size = $event,
        "page-sizes": [12, 24, 36, 48],
        layout: "total, sizes, prev, pager, next",
        total: workorderData.total,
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/supportService-template/template1-modules/transferList.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const transferList = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-d5f573c6"]]);

export { transferList as default };
//# sourceMappingURL=transferList-6guuyOyG.mjs.map
