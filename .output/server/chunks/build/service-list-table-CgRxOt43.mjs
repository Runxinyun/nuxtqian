import { E as ElInput } from './el-input-BNDntKw0.mjs';
import { E as ElSelect, a as ElOption } from './el-select-BPQlIxTt.mjs';
import { E as ElButton } from './index-PNCOgS_o.mjs';
import __nuxt_component_1 from './index-DWIXlG0p.mjs';
import { E as ElDivider } from './el-divider-rqPm_q6D.mjs';
import { E as ElTable, a as ElTableColumn } from './el-table-column-BT-N5X0Q.mjs';
import { E as ElPagination } from './el-pagination-kqJD0a1s.mjs';
import { v as vLoading } from './el-loading-Z5t0Cbst.mjs';
import { _ as _export_sfc, m as useState, aC as useApiFetch } from './server.mjs';
import { useSSRContext, defineComponent, computed, reactive, mergeProps, withCtx, createVNode, toDisplayString, createTextVNode, h } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrGetDirectiveProps, ssrInterpolate, ssrRenderStyle } from 'vue/server-renderer';
import MsgDialog from './msg-dialog-ChF8UIoL.mjs';
import Workorder from './Workorder-BoZA0sys.mjs';
import { u as useDateFormat } from './index-BLFCOvlJ.mjs';
import './index-5xE9ffd3.mjs';
import './index-BHfNRVO3.mjs';
import './plugin-vue_export-helper-BqDg8bah.mjs';
import './icon-CuxPGMYe.mjs';
import './typescript-D6L75muK.mjs';
import './event-BZTOGHfp.mjs';
import './use-form-common-props-CC3LSvq9.mjs';
import './constants-BXBCHRH4.mjs';
import './index-DIc9CGeI.mjs';
import './el-popper-CQsfiySM.mjs';
import './aria-DJRDfGoO.mjs';
import './index-Czm_4dsy.mjs';
import './index-CC9P-XPQ.mjs';
import './strings-BM6rn5bN.mjs';
import './castArray-B4NqdzRs.mjs';
import './isEqual-CLX_Tx8i.mjs';
import './_Uint8Array-Dgs1Eo5m.mjs';
import './debounce-C3sYCFTN.mjs';
import './_baseIteratee-BGwjWxGZ.mjs';
import './index-Ljao8dGX.mjs';
import './index-dH96lBgG.mjs';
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
import './_initCloneObject-DE465wtn.mjs';
import './el-checkbox-eQDujLsw.mjs';
import './el-card-DzSmXEvp.mjs';
import './vnode-DLeWvgzf.mjs';
import './el-progress-BdXG9IFM.mjs';
import './_baseClone--WFQqzi1.mjs';
import './el-form-item-QT6sCr7_.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "service-list-table",
  __ssrInlineRender: true,
  setup(__props) {
    const userInfo = computed(() => useState("userInfo").value);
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
    const getWorkorderPageH = async () => {
      var _a;
      workorderData.loading = true;
      const { data: res } = await useApiFetch("/member/workorder/page", {
        params: {
          current: workorderData.current,
          // 当前页码，分页查询时的当前页码
          size: workorderData.size,
          // 每页条数，分页查询时每页显示的条数
          keyWord: workorderData.keyWord,
          // 关键字 (工单id 或 标题)，用于搜索的关键字
          statusOut: workorderData.statusOut,
          // 工单状态 0:未解决 1:已解决（需确认是否描述有误）
          clientId: (_a = userInfo.value) == null ? void 0 : _a.id
        }
      });
      workorderData.loading = false;
      if (res.code === 200) {
        console.log(res, "\u83B7\u53D6\u5DE5\u5355\u5217\u8868\u6570\u636E");
        workorderData.tableData = res.data.records.map((item) => {
          return {
            id: item.id || "\u6682\u65E0\u6570\u636E",
            // 工单ID
            title: item.title || "\u6682\u65E0\u6570\u636E",
            // 工单标题
            typeId: item.typeId || "\u6682\u65E0\u6570\u636E",
            // 工单类型ID
            typeName: item.typeName || "\u6682\u65E0\u6570\u636E",
            // 工单类型名
            clientId: item.clientId || "\u6682\u65E0\u6570\u636E",
            // 会员ID
            clientNickName: item.clientNickName || "\u6682\u65E0\u6570\u636E",
            // 会员账号
            statusReply: item.statusReply || "\u6682\u65E0\u6570\u636E",
            // 回复状态 (0: 未回复, 1: 已回复)
            statusOut: item.statusOut,
            // 工单状态 (0: 已解决, 1: 未解决)
            orderCreateTime: item.orderCreateTime ? useDateFormat(item.orderCreateTime, "YYYY-MM-DD HH:mm:ss") : "------",
            // 工单创建时间
            orderEndTime: item.orderEndTime ? useDateFormat(item.orderEndTime, "YYYY-MM-DD HH:mm:ss") : "------",
            // 工单结束时间，可能为空
            orderAnswerTime: item.orderAnswerTime ? useDateFormat(item.orderAnswerTime, "YYYY-MM-DD HH:mm:ss") : "------",
            // 工单回复时间，可能为空
            productName: item.productName || "\u6682\u65E0\u6570\u636E",
            // 关联产品分类名
            productIp: item.productIp || "\u6682\u65E0\u6570\u636E"
            // 关联产品IP
          };
        });
      }
    };
    getWorkorderPageH();
    const handleSizeChange = (val) => {
      workorderData.size = val;
      getWorkorderPageH();
    };
    const handleCurrentChange = (val) => {
      workorderData.current = val;
      getWorkorderPageH();
    };
    const detailClick = (row) => {
      (void 0).$messagebox({
        title: `\u5DE5\u5355\u6807\u9898\uFF1A${row.title}`,
        message: () => h(MsgDialog, { row }),
        showCancelButton: false,
        showConfirmButton: false,
        beforeClose: async (action, instance, done) => {
          if (action === "confirm") {
            instance.confirmButtonLoading = true;
            instance.confirmButtonText = "Loading...";
            await new Promise((resolve) => {
              setTimeout(() => {
                resolve(true);
                instance.confirmButtonLoading = false;
                done();
              }, 300);
            });
          } else {
            done();
          }
        }
      });
    };
    const openDialog = () => {
      (void 0).$messagebox({
        title: "\u63D0\u4EA4\u65B0\u5DE5\u5355",
        message: h(Workorder, {
          link: "1"
        }),
        showCancelButton: true,
        showConfirmButton: true,
        cancelButtonText: "\u53D6\u6D88",
        confirmButtonText: "\u786E\u8BA4",
        customClass: "message-box-custom-class0",
        beforeClose: async (action, instance, done) => {
          var _a, _b;
          if (action === "confirm") {
            const rs = await new Promise((resolve, reject) => {
              instance.message.component.exposed.workorderForm.value.validate((valid, fields) => {
                var _a2;
                if (valid) {
                  resolve(true);
                } else {
                  (_a2 = (void 0).$message) == null ? void 0 : _a2.error("\u8BF7\u68C0\u67E5\u8868\u5355\u662F\u5426\u586B\u5199\u6B63\u786E");
                  resolve(false);
                }
              });
            });
            console.log(rs);
            if (rs) {
              instance.confirmButtonLoading = true;
              instance.confirmButtonText = "Loading...";
              console.log(instance.message.component.exposed.form);
              const { data: res } = await useApiFetch("/member/workorder/save", {
                method: "post",
                body: {
                  typeId: instance.message.component.exposed.form.consultType,
                  clientId: (_a = userInfo.value) == null ? void 0 : _a.id,
                  title: instance.message.component.exposed.form.title,
                  content: instance.message.component.exposed.form.content,
                  productName: instance.message.component.exposed.form.productCategory,
                  productIp: instance.message.component.exposed.form.product
                }
              });
              if (res.code === 200) {
                (_b = (void 0).$message) == null ? void 0 : _b.success("\u63D0\u4EA4\u6210\u529F");
                getWorkorderPageH();
              } else {
                instance.confirmButtonLoading = false;
                instance.confirmButtonText = "\u786E\u8BA4";
                return false;
              }
              done();
            } else {
              return false;
            }
          } else {
            done();
          }
        }
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_input = ElInput;
      const _component_el_select = ElSelect;
      const _component_el_option = ElOption;
      const _component_el_button = ElButton;
      const _component_Icon = __nuxt_component_1;
      const _component_el_divider = ElDivider;
      const _component_el_table = ElTable;
      const _component_el_table_column = ElTableColumn;
      const _component_el_pagination = ElPagination;
      const _directive_loading = vLoading;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "mainBox py-4" }, _attrs))} data-v-0dbdc712><div class="flex justify-between" data-v-0dbdc712>`);
      _push(ssrRenderComponent(_component_el_input, {
        class: "!w-[40%]",
        modelValue: workorderData.keyWord,
        "onUpdate:modelValue": ($event) => workorderData.keyWord = $event,
        placeholder: "\u8BF7\u8F93\u5165\u5DE5\u5355id \u6216 \u6807\u9898\u5173\u952E\u8BCD\u8FDB\u884C\u641C\u7D22..."
      }, {
        prepend: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_select, {
              onChange: getWorkorderPageH,
              modelValue: workorderData.statusOut,
              "onUpdate:modelValue": ($event) => workorderData.statusOut = $event,
              placeholder: "\u8BF7\u9009\u62E9",
              style: { "width": "115px" }
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_option, {
                    label: "\u672A\u89E3\u51B3\u7684\u5DE5\u5355",
                    value: "1"
                  }, null, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_el_option, {
                    label: "\u5DF2\u89E3\u51B3\u7684\u5DE5\u5355",
                    value: "0"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_option, {
                      label: "\u672A\u89E3\u51B3\u7684\u5DE5\u5355",
                      value: "1"
                    }),
                    createVNode(_component_el_option, {
                      label: "\u5DF2\u89E3\u51B3\u7684\u5DE5\u5355",
                      value: "0"
                    })
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_el_select, {
                onChange: getWorkorderPageH,
                modelValue: workorderData.statusOut,
                "onUpdate:modelValue": ($event) => workorderData.statusOut = $event,
                placeholder: "\u8BF7\u9009\u62E9",
                style: { "width": "115px" }
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_option, {
                    label: "\u672A\u89E3\u51B3\u7684\u5DE5\u5355",
                    value: "1"
                  }),
                  createVNode(_component_el_option, {
                    label: "\u5DF2\u89E3\u51B3\u7684\u5DE5\u5355",
                    value: "0"
                  })
                ]),
                _: 1
              }, 8, ["modelValue", "onUpdate:modelValue"])
            ];
          }
        }),
        append: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_button, {
              onClick: getWorkorderPageH,
              type: "primary"
            }, {
              icon: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_Icon, { name: "mdi:search" }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_Icon, { name: "mdi:search" })
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_el_button, {
                onClick: getWorkorderPageH,
                type: "primary"
              }, {
                icon: withCtx(() => [
                  createVNode(_component_Icon, { name: "mdi:search" })
                ]),
                _: 1
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_el_button, {
        class: "!bg-gradient-to-br !min-h-[36px] !from-[#409eff] !to-[#67c23a] !border-none !transition-all !duration-300 hover:!translate-y-0.5 hover:!shadow-[0_4px_12px_rgba(0,0,0,0.15)] !text-white !rounded-full !px-4 !py-2 !flex !items-center",
        onClick: openDialog
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="!flex !items-center" data-v-0dbdc712${_scopeId}>`);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "mdi:plus",
              class: "!mr-1 !text-xl"
            }, null, _parent2, _scopeId));
            _push2(`<span class="hidden md:!block" data-v-0dbdc712${_scopeId}>\u63D0\u4EA4\u5DE5\u5355</span></div>`);
          } else {
            return [
              createVNode("div", { class: "!flex !items-center" }, [
                createVNode(_component_Icon, {
                  name: "mdi:plus",
                  class: "!mr-1 !text-xl"
                }),
                createVNode("span", { class: "hidden md:!block" }, "\u63D0\u4EA4\u5DE5\u5355")
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
      _push(ssrRenderComponent(_component_el_divider, null, null, _parent));
      _push(ssrRenderComponent(_component_el_table, mergeProps({
        data: workorderData.tableData,
        stripe: "",
        class: "order-table !max-w-[88vw] md:!max-w-[80vw]",
        fit: ""
      }, ssrGetDirectiveProps(_ctx, _directive_loading, workorderData.loading)), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "id",
              label: "\u7F16\u53F7",
              "min-width": "200px"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="flex items-center gap-x-1" data-v-0dbdc712${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "mdi:identifier",
                    class: "text-[18px] text-gray-500"
                  }, null, _parent3, _scopeId2));
                  _push3(`<span data-v-0dbdc712${_scopeId2}>${ssrInterpolate(row.id)}</span></div>`);
                } else {
                  return [
                    createVNode("div", { class: "flex items-center gap-x-1" }, [
                      createVNode(_component_Icon, {
                        name: "mdi:identifier",
                        class: "text-[18px] text-gray-500"
                      }),
                      createVNode("span", null, toDisplayString(row.id), 1)
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "title",
              label: "\u6807\u9898",
              "min-width": "200px"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="flex items-center gap-x-1" data-v-0dbdc712${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "mdi:format-title",
                    class: "text-[18px] text-blue-500"
                  }, null, _parent3, _scopeId2));
                  _push3(`<span data-v-0dbdc712${_scopeId2}>${ssrInterpolate(row.title)}</span></div>`);
                } else {
                  return [
                    createVNode("div", { class: "flex items-center gap-x-1" }, [
                      createVNode(_component_Icon, {
                        name: "mdi:format-title",
                        class: "text-[18px] text-blue-500"
                      }),
                      createVNode("span", null, toDisplayString(row.title), 1)
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "typeName",
              label: "\u54A8\u8BE2\u7C7B\u578B",
              "min-width": "200px"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="flex items-center gap-x-1" data-v-0dbdc712${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "mdi:help-circle-outline",
                    class: "text-[18px] text-purple-500"
                  }, null, _parent3, _scopeId2));
                  _push3(`<span data-v-0dbdc712${_scopeId2}>${ssrInterpolate(row.typeName)}</span></div>`);
                } else {
                  return [
                    createVNode("div", { class: "flex items-center gap-x-1" }, [
                      createVNode(_component_Icon, {
                        name: "mdi:help-circle-outline",
                        class: "text-[18px] text-purple-500"
                      }),
                      createVNode("span", null, toDisplayString(row.typeName), 1)
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "productName",
              label: "\u4EA7\u54C1\u7C7B\u578B",
              "min-width": "200px"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="flex items-center gap-x-1" data-v-0dbdc712${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "mdi:package-variant",
                    class: "text-[18px] text-orange-500"
                  }, null, _parent3, _scopeId2));
                  _push3(`<span data-v-0dbdc712${_scopeId2}>${ssrInterpolate(row.productName)}</span></div>`);
                } else {
                  return [
                    createVNode("div", { class: "flex items-center gap-x-1" }, [
                      createVNode(_component_Icon, {
                        name: "mdi:package-variant",
                        class: "text-[18px] text-orange-500"
                      }),
                      createVNode("span", null, toDisplayString(row.productName), 1)
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "orderCreateTime",
              label: "\u521B\u5EFA\u65F6\u95F4",
              "min-width": "200px"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="flex items-center gap-x-1" data-v-0dbdc712${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "mdi:calendar-plus",
                    class: "text-[18px] text-teal-500"
                  }, null, _parent3, _scopeId2));
                  _push3(`<span data-v-0dbdc712${_scopeId2}>${ssrInterpolate(row.orderCreateTime)}</span></div>`);
                } else {
                  return [
                    createVNode("div", { class: "flex items-center gap-x-1" }, [
                      createVNode(_component_Icon, {
                        name: "mdi:calendar-plus",
                        class: "text-[18px] text-teal-500"
                      }),
                      createVNode("span", null, toDisplayString(row.orderCreateTime), 1)
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "productIp",
              label: "\u4EA7\u54C1IP",
              "min-width": "200px"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="flex items-center gap-x-1" data-v-0dbdc712${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "mdi:ip-network",
                    class: "text-[18px] text-cyan-500"
                  }, null, _parent3, _scopeId2));
                  _push3(`<span data-v-0dbdc712${_scopeId2}>${ssrInterpolate(row.productIp)}</span></div>`);
                } else {
                  return [
                    createVNode("div", { class: "flex items-center gap-x-1" }, [
                      createVNode(_component_Icon, {
                        name: "mdi:ip-network",
                        class: "text-[18px] text-cyan-500"
                      }),
                      createVNode("span", null, toDisplayString(row.productIp), 1)
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              prop: "orderAnswerTime",
              label: "\u6700\u540E\u56DE\u590D",
              "min-width": "200px"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="flex items-center gap-x-1" data-v-0dbdc712${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "mdi:clock-time-eight-outline",
                    class: "text-[18px] text-indigo-500"
                  }, null, _parent3, _scopeId2));
                  _push3(`<span data-v-0dbdc712${_scopeId2}>${ssrInterpolate(row.orderAnswerTime || "\u672A\u56DE\u590D")}</span></div>`);
                } else {
                  return [
                    createVNode("div", { class: "flex items-center gap-x-1" }, [
                      createVNode(_component_Icon, {
                        name: "mdi:clock-time-eight-outline",
                        class: "text-[18px] text-indigo-500"
                      }),
                      createVNode("span", null, toDisplayString(row.orderAnswerTime || "\u672A\u56DE\u590D"), 1)
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              label: "\u56DE\u590D\u72B6\u6001",
              width: "110",
              fixed: "right"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="flex items-center gap-x-1" data-v-0dbdc712${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: row.statusReply === 1 ? "mdi:comment-check-outline" : "mdi:comment-alert-outline",
                    class: "text-[20px]",
                    style: { color: row.statusReply === 1 ? "var(--el-color-success)" : "var(--el-color-error)" }
                  }, null, _parent3, _scopeId2));
                  _push3(`<span style="${ssrRenderStyle({ color: row.statusReply === 1 ? "var(--el-color-success)" : "var(--el-color-error)" })}" data-v-0dbdc712${_scopeId2}>${ssrInterpolate(row.statusReply === 1 ? "\u5DF2\u56DE\u590D" : "\u672A\u56DE\u590D")}</span></div>`);
                } else {
                  return [
                    createVNode("div", { class: "flex items-center gap-x-1" }, [
                      createVNode(_component_Icon, {
                        name: row.statusReply === 1 ? "mdi:comment-check-outline" : "mdi:comment-alert-outline",
                        class: "text-[20px]",
                        style: { color: row.statusReply === 1 ? "var(--el-color-success)" : "var(--el-color-error)" }
                      }, null, 8, ["name", "style"]),
                      createVNode("span", {
                        style: { color: row.statusReply === 1 ? "var(--el-color-success)" : "var(--el-color-error)" }
                      }, toDisplayString(row.statusReply === 1 ? "\u5DF2\u56DE\u590D" : "\u672A\u56DE\u590D"), 5)
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              label: "\u5DE5\u5355\u72B6\u6001",
              width: "120",
              fixed: "right"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="flex items-center gap-x-1" data-v-0dbdc712${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: row.statusOut !== 0 ? "mdi:check-circle-outline" : "mdi:alert-circle-outline",
                    class: "text-[20px]",
                    style: { color: row.statusOut !== 0 ? "var(--el-color-success)" : "var(--el-color-warning)" }
                  }, null, _parent3, _scopeId2));
                  _push3(`<span style="${ssrRenderStyle({ color: row.statusOut !== 0 ? "var(--el-color-success)" : "var(--el-color-warning)" })}" data-v-0dbdc712${_scopeId2}>${ssrInterpolate(row.statusOut !== 0 ? "\u5DF2\u89E3\u51B3" : "\u672A\u89E3\u51B3")}</span></div>`);
                } else {
                  return [
                    createVNode("div", { class: "flex items-center gap-x-1" }, [
                      createVNode(_component_Icon, {
                        name: row.statusOut !== 0 ? "mdi:check-circle-outline" : "mdi:alert-circle-outline",
                        class: "text-[20px]",
                        style: { color: row.statusOut !== 0 ? "var(--el-color-success)" : "var(--el-color-warning)" }
                      }, null, 8, ["name", "style"]),
                      createVNode("span", {
                        style: { color: row.statusOut !== 0 ? "var(--el-color-success)" : "var(--el-color-warning)" }
                      }, toDisplayString(row.statusOut !== 0 ? "\u5DF2\u89E3\u51B3" : "\u672A\u89E3\u51B3"), 5)
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_el_table_column, {
              label: "\u64CD\u4F5C",
              width: "100",
              fixed: "right"
            }, {
              default: withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="flex items-center gap-x-3" data-v-0dbdc712${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_el_button, {
                    type: "primary",
                    size: "small",
                    onClick: ($event) => detailClick(row)
                  }, {
                    default: withCtx((_2, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(ssrRenderComponent(_component_Icon, {
                          name: "mdi:eye-outline",
                          class: "text-[16px] mr-1"
                        }, null, _parent4, _scopeId3));
                        _push4(` \u67E5\u770B `);
                      } else {
                        return [
                          createVNode(_component_Icon, {
                            name: "mdi:eye-outline",
                            class: "text-[16px] mr-1"
                          }),
                          createTextVNode(" \u67E5\u770B ")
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
                        type: "primary",
                        size: "small",
                        onClick: ($event) => detailClick(row)
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_Icon, {
                            name: "mdi:eye-outline",
                            class: "text-[16px] mr-1"
                          }),
                          createTextVNode(" \u67E5\u770B ")
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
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
                label: "\u7F16\u53F7",
                "min-width": "200px"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("div", { class: "flex items-center gap-x-1" }, [
                    createVNode(_component_Icon, {
                      name: "mdi:identifier",
                      class: "text-[18px] text-gray-500"
                    }),
                    createVNode("span", null, toDisplayString(row.id), 1)
                  ])
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "title",
                label: "\u6807\u9898",
                "min-width": "200px"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("div", { class: "flex items-center gap-x-1" }, [
                    createVNode(_component_Icon, {
                      name: "mdi:format-title",
                      class: "text-[18px] text-blue-500"
                    }),
                    createVNode("span", null, toDisplayString(row.title), 1)
                  ])
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "typeName",
                label: "\u54A8\u8BE2\u7C7B\u578B",
                "min-width": "200px"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("div", { class: "flex items-center gap-x-1" }, [
                    createVNode(_component_Icon, {
                      name: "mdi:help-circle-outline",
                      class: "text-[18px] text-purple-500"
                    }),
                    createVNode("span", null, toDisplayString(row.typeName), 1)
                  ])
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "productName",
                label: "\u4EA7\u54C1\u7C7B\u578B",
                "min-width": "200px"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("div", { class: "flex items-center gap-x-1" }, [
                    createVNode(_component_Icon, {
                      name: "mdi:package-variant",
                      class: "text-[18px] text-orange-500"
                    }),
                    createVNode("span", null, toDisplayString(row.productName), 1)
                  ])
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "orderCreateTime",
                label: "\u521B\u5EFA\u65F6\u95F4",
                "min-width": "200px"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("div", { class: "flex items-center gap-x-1" }, [
                    createVNode(_component_Icon, {
                      name: "mdi:calendar-plus",
                      class: "text-[18px] text-teal-500"
                    }),
                    createVNode("span", null, toDisplayString(row.orderCreateTime), 1)
                  ])
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "productIp",
                label: "\u4EA7\u54C1IP",
                "min-width": "200px"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("div", { class: "flex items-center gap-x-1" }, [
                    createVNode(_component_Icon, {
                      name: "mdi:ip-network",
                      class: "text-[18px] text-cyan-500"
                    }),
                    createVNode("span", null, toDisplayString(row.productIp), 1)
                  ])
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "orderAnswerTime",
                label: "\u6700\u540E\u56DE\u590D",
                "min-width": "200px"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("div", { class: "flex items-center gap-x-1" }, [
                    createVNode(_component_Icon, {
                      name: "mdi:clock-time-eight-outline",
                      class: "text-[18px] text-indigo-500"
                    }),
                    createVNode("span", null, toDisplayString(row.orderAnswerTime || "\u672A\u56DE\u590D"), 1)
                  ])
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "\u56DE\u590D\u72B6\u6001",
                width: "110",
                fixed: "right"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("div", { class: "flex items-center gap-x-1" }, [
                    createVNode(_component_Icon, {
                      name: row.statusReply === 1 ? "mdi:comment-check-outline" : "mdi:comment-alert-outline",
                      class: "text-[20px]",
                      style: { color: row.statusReply === 1 ? "var(--el-color-success)" : "var(--el-color-error)" }
                    }, null, 8, ["name", "style"]),
                    createVNode("span", {
                      style: { color: row.statusReply === 1 ? "var(--el-color-success)" : "var(--el-color-error)" }
                    }, toDisplayString(row.statusReply === 1 ? "\u5DF2\u56DE\u590D" : "\u672A\u56DE\u590D"), 5)
                  ])
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "\u5DE5\u5355\u72B6\u6001",
                width: "120",
                fixed: "right"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("div", { class: "flex items-center gap-x-1" }, [
                    createVNode(_component_Icon, {
                      name: row.statusOut !== 0 ? "mdi:check-circle-outline" : "mdi:alert-circle-outline",
                      class: "text-[20px]",
                      style: { color: row.statusOut !== 0 ? "var(--el-color-success)" : "var(--el-color-warning)" }
                    }, null, 8, ["name", "style"]),
                    createVNode("span", {
                      style: { color: row.statusOut !== 0 ? "var(--el-color-success)" : "var(--el-color-warning)" }
                    }, toDisplayString(row.statusOut !== 0 ? "\u5DF2\u89E3\u51B3" : "\u672A\u89E3\u51B3"), 5)
                  ])
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "\u64CD\u4F5C",
                width: "100",
                fixed: "right"
              }, {
                default: withCtx(({ row }) => [
                  createVNode("div", { class: "flex items-center gap-x-3" }, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      size: "small",
                      onClick: ($event) => detailClick(row)
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_Icon, {
                          name: "mdi:eye-outline",
                          class: "text-[16px] mr-1"
                        }),
                        createTextVNode(" \u67E5\u770B ")
                      ]),
                      _: 2
                    }, 1032, ["onClick"])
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
        "page-sizes": [100, 200, 300, 400],
        layout: "total, sizes, prev, pager, next, jumper",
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/console/service-template/template1-modules/service-list-table.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const serviceListTable = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-0dbdc712"]]);

export { serviceListTable as default };
//# sourceMappingURL=service-list-table-CgRxOt43.mjs.map
