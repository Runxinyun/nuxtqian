import { E as ElSkeleton } from './el-skeleton-item-BR-sps0Z.mjs';
import { K as _export_sfc, P as useApiFetch, N as ElButton } from './server.mjs';
import { E as ElSlider } from './el-slider-CyliZBRz.mjs';
import { useSSRContext, defineComponent, ref, watchEffect, unref, mergeProps, withCtx, createTextVNode, toDisplayString } from 'vue';
import { ssrRenderComponent, ssrRenderAttrs, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import { s as serverBuyStore } from './index-ZSynlZM9.mjs';
import { g as generateRandomPassword } from './useGenerateRandomStr-DU-XT1fi.mjs';
import { b as useTimeoutFn } from './index-BX8I2q4p.mjs';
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
import './el-input-number-CrYp_QVz.mjs';
import './el-input-P0VW8b29.mjs';
import './typescript-D6L75muK.mjs';
import './event-BZTOGHfp.mjs';
import './index-DCTrhFOz.mjs';
import './index-BiEK2N6p.mjs';
import './debounce-B3ndU3Ve.mjs';
import './usePush-D6aSaMm8.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "config copy",
  __ssrInlineRender: true,
  setup(__props) {
    const { isPending, start, stop } = useTimeoutFn(() => {
    }, 1e3);
    const serverBuy = serverBuyStore();
    const dataDisk = ref(0);
    const bandwidth = ref(0);
    const cpus = ref([]);
    const memories = ref([]);
    const defenses = ref([]);
    const setActive = async (selectedIndex, arr, type) => {
      console.log(arr, "OOOOOOOO");
      if (type === "cpu") {
        await getLineCpu(arr[selectedIndex]);
        memories.value[0].active = true;
        console.log(memories.value, "EEEEEEEEEEEEEE");
        serverBuy.collectConfig.ram = memories.value[0].v;
        serverBuy.userServerConf.ram = memories.value[0].v;
        cpus.value.forEach((item, index) => {
          item.active = index === selectedIndex;
          if (item.active) {
            serverBuy.collectConfig.cpu = item.v;
            serverBuy.userServerConf.cpu = item.v;
          }
        });
      } else if (type === "memory") {
        memories.value.forEach((item, index) => {
          item.active = index === selectedIndex;
          if (item.active) {
            serverBuy.collectConfig.ram = item.v;
            serverBuy.userServerConf.ram = item.v;
          }
        });
      } else if (type === "defense") {
        defenses.value.forEach((item, index) => {
          item.active = index === selectedIndex;
          if (item.active) {
            serverBuy.collectConfig.defense = item.v;
          }
        });
      }
    };
    const getLineCpu = async (item) => {
      var _a;
      console.log(item);
      if (serverBuy.lineDetail) {
        const { data: res } = await useApiFetch("/member/line/sku/cpu", {
          params: {
            lineId: (_a = serverBuy.lineDetail) == null ? void 0 : _a.id,
            cpu: item.v
          }
        });
        console.log(res, "\u67E5\u8BE2\u7EBF\u8DEF\u4E0B\u7684cpu");
        if (res.code === 200) {
          memories.value = res.data.map((item2, index) => {
            return { name: item2.ram + "G", active: false, id: item2.id, v: item2.ram };
          });
        }
      }
    };
    const initData = async () => {
      var _a, _b;
      const uniqueCpus = /* @__PURE__ */ new Map();
      (_a = serverBuy.lineDetail) == null ? void 0 : _a.serverLineSkuList.forEach((item) => {
        if (!uniqueCpus.has(item.cpu)) {
          uniqueCpus.set(item.cpu, { name: item.cpu + "\u6838", active: false, id: item.id, v: item.cpu });
        }
      });
      cpus.value = Array.from(uniqueCpus.values());
      if (cpus.value.length > 0) {
        await getLineCpu(cpus.value[0]);
        memories.value[0].active = true;
        if (serverBuy.lineDetail) {
          defenses.value = (_b = serverBuy.lineDetail) == null ? void 0 : _b.defenseSize.split(",").map((item) => ({ name: item + "G", active: false, v: Number(item) }));
          defenses.value[0].active = true;
          cpus.value[0].active = true;
          dataDisk.value = serverBuy.lineDetail.hardDiskMinSize;
          bandwidth.value = serverBuy.lineDetail.bandwidthFreeSize;
        }
        cpus.value.forEach((item) => {
          if (item.active) {
            serverBuy.collectConfig.cpu = item.v;
            serverBuy.userServerConf.cpu = item.v;
          }
        });
      }
      if (memories.value.length > 0) {
        memories.value.forEach((item) => {
          if (item.active) {
            serverBuy.collectConfig.ram = item.v;
            serverBuy.userServerConf.ram = item.v;
          }
        });
      }
      if (defenses.value.length > 0) {
        defenses.value.forEach((item) => {
          if (item.active) {
            console.log(item.v, "\u5BFB\u627E\u9632\u5FA1\u5CF0\u503C");
            serverBuy.collectConfig.defense = item.v;
          }
        });
      }
      let n = generateRandomPassword();
      serverBuy.collectConfig.loginPassword = n;
      serverBuy.collectConfig.loginPassword2 = n;
    };
    watchEffect(() => {
      initData();
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d, _e;
      const _component_el_skeleton = ElSkeleton;
      const _component_el_button = ElButton;
      const _component_el_slider = ElSlider;
      if (unref(isPending)) {
        _push(ssrRenderComponent(_component_el_skeleton, mergeProps({
          rows: 5,
          class: "p-6 bg-white rounded-xl shadow-sm min-h-[300px] mb-6 w-full",
          loading: "",
          animated: ""
        }, _attrs), null, _parent));
      } else {
        _push(`<section${ssrRenderAttrs(mergeProps({ class: "config-select p-6 bg-white rounded-xl shadow-sm" }, _attrs))} data-v-7e2f3d8b><h2 class="section-title text-2xl font-bold text-[#1e293b] mb-6 animate-fade-in-up" data-v-7e2f3d8b>\u9009\u62E9\u914D\u7F6E</h2><div class="config-row flex mb-6 items-center" data-v-7e2f3d8b><div class="row-label w-[80px] md:w-[100px] text-sm text-[#1e293b]" data-v-7e2f3d8b>I/O\u4F18\u5316</div><div class="row-content flex-1" data-v-7e2f3d8b><div class="io-option" data-v-7e2f3d8b><span class="io-text px-3 py-1.5 text-sm text-[#0066ff] bg-[#f0f7ff] rounded font-medium" data-v-7e2f3d8b>\u514D\u8D39\u5F00\u542F</span></div></div></div><div class="config-row flex mb-6 items-center" data-v-7e2f3d8b><div class="row-label w-[80px] md:w-[100px] text-sm text-[#1e293b]" data-v-7e2f3d8b>CPU\uFF1A</div><div class="row-content flex-1" data-v-7e2f3d8b><div class="grid grid-cols-2 md:grid-cols-10 gap-3 w-full" data-v-7e2f3d8b>`);
        if (unref(serverBuy).lineDetail) {
          _push(`<!--[-->`);
          ssrRenderList(cpus.value, (cpu, index) => {
            _push(ssrRenderComponent(_component_el_button, {
              key: index,
              onClick: ($event) => setActive(index, cpus.value, "cpu"),
              class: [
                cpu.active ? "isactive" : "",
                "option-btn min-h-[39px] px-5 py-2 text-sm border border-[#e2e8f0]/80 bg-gradient-to-b from-white to-[#f8fafc] text-[#64748b] rounded-lg transition-all",
                "hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#0066ff]/10"
              ],
              plain: true
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(cpu.name)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(cpu.name), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
          });
          _push(`<!--]-->`);
        } else {
          _push(ssrRenderComponent(_component_el_button, {
            class: [
              "option-btn min-h-[39px] px-5 py-2 text-sm border border-[#e2e8f0]/80 bg-gradient-to-b from-white to-[#f8fafc] text-[#64748b] rounded-lg transition-all",
              "hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#0066ff]/10"
            ],
            plain: true
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(` \u6682\u65E0\u6570\u636E `);
              } else {
                return [
                  createTextVNode(" \u6682\u65E0\u6570\u636E ")
                ];
              }
            }),
            _: 1
          }, _parent));
        }
        _push(`</div></div></div><div class="config-row flex mb-6 items-center" data-v-7e2f3d8b><div class="row-label w-[80px] md:w-[100px] text-sm text-[#1e293b]" data-v-7e2f3d8b>\u5185\u5B58\uFF1A</div><div class="row-content flex-1" data-v-7e2f3d8b><div class="grid grid-cols-2 md:grid-cols-10 gap-3 w-full" data-v-7e2f3d8b>`);
        if (unref(serverBuy).lineDetail) {
          _push(`<!--[-->`);
          ssrRenderList(memories.value, (memory, index) => {
            _push(ssrRenderComponent(_component_el_button, {
              key: index,
              onClick: ($event) => setActive(index, memories.value, "memory"),
              class: [
                memory.active ? "isactive" : "",
                "min-h-[39px] px-5 py-2 text-sm border border-[#e2e8f0]/80 bg-gradient-to-b from-white to-[#f8fafc] text-[#64748b] rounded-lg transition-all",
                "hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#0066ff]/10"
              ],
              plain: true
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(memory.name)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(memory.name), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
          });
          _push(`<!--]-->`);
        } else {
          _push(ssrRenderComponent(_component_el_button, {
            class: [
              "option-btn min-h-[39px] px-5 py-2 text-sm border border-[#e2e8f0]/80 bg-gradient-to-b from-white to-[#f8fafc] text-[#64748b] rounded-lg transition-all",
              "hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#0066ff]/10"
            ],
            plain: true
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(` \u6682\u65E0\u6570\u636E `);
              } else {
                return [
                  createTextVNode(" \u6682\u65E0\u6570\u636E ")
                ];
              }
            }),
            _: 1
          }, _parent));
        }
        _push(`</div></div></div><div class="config-row flex mb-6 items-center" data-v-7e2f3d8b><div class="row-label w-[80px] md:w-[100px] text-sm text-[#1e293b]" data-v-7e2f3d8b>\u7CFB\u7EDF\u76D8\uFF1A</div><div class="row-content flex-1" data-v-7e2f3d8b><div class="grid grid-cols-2 md:grid-cols-10 gap-3 w-full" data-v-7e2f3d8b>`);
        _push(ssrRenderComponent(_component_el_button, {
          type: "primary",
          class: "option-btn min-h-[39px] px-5 py-2 text-sm border border-[#e2e8f0]/80 rounded-lg transition-all",
          plain: true
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` \u514D\u8D39\u5F00\u542F `);
            } else {
              return [
                createTextVNode(" \u514D\u8D39\u5F00\u542F ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></div></div><div class="config-row flex mb-6 items-center" data-v-7e2f3d8b><div class="row-label w-[80px] md:w-[100px] text-sm text-[#1e293b]" data-v-7e2f3d8b>\u9632\u5FA1\u5CF0\u503C\uFF1A</div><div class="row-content flex-1" data-v-7e2f3d8b><div class="grid grid-cols-2 md:grid-cols-10 gap-3 w-full" data-v-7e2f3d8b>`);
        if (unref(serverBuy).lineDetail) {
          _push(`<!--[-->`);
          ssrRenderList(defenses.value, (defense, index) => {
            _push(ssrRenderComponent(_component_el_button, {
              key: index,
              onClick: ($event) => setActive(index, defenses.value, "defense"),
              class: [
                defense.active ? "isactive" : "",
                "option-btn min-h-[39px] px-5 py-2 text-sm border border-[#e2e8f0]/80 bg-gradient-to-b from-white to-[#f8fafc] text-[#64748b] rounded-lg transition-all",
                "hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#0066ff]/10"
              ],
              plain: true
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(defense.name)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(defense.name), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
          });
          _push(`<!--]-->`);
        } else {
          _push(ssrRenderComponent(_component_el_button, {
            class: [
              "option-btn min-h-[39px] px-5 py-2 text-sm border border-[#e2e8f0]/80 bg-gradient-to-b from-white to-[#f8fafc] text-[#64748b] rounded-lg transition-all",
              "hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#0066ff]/10"
            ],
            plain: true
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(` \u6682\u65E0\u6570\u636E `);
              } else {
                return [
                  createTextVNode(" \u6682\u65E0\u6570\u636E ")
                ];
              }
            }),
            _: 1
          }, _parent));
        }
        _push(`</div></div></div><div class="config-row flex mb-6 items-center" data-v-7e2f3d8b><div class="row-label w-[80px] md:w-[100px] text-sm text-[#1e293b]" data-v-7e2f3d8b>\u6570\u636E\u76D8\uFF1A</div><div class="row-content flex-1" data-v-7e2f3d8b><div class="slider-container flex items-center gap-4" data-v-7e2f3d8b><div class="flex flex-col gap-6 w-full" data-v-7e2f3d8b>`);
        _push(ssrRenderComponent(_component_el_slider, {
          modelValue: unref(serverBuy).collectConfig.harddisks,
          "onUpdate:modelValue": ($event) => unref(serverBuy).collectConfig.harddisks = $event,
          min: (_a = unref(serverBuy).lineDetail) == null ? void 0 : _a.hardDiskMinSize,
          max: (_b = unref(serverBuy).lineDetail) == null ? void 0 : _b.hardDiskMaxSize,
          "show-input": "",
          step: (_c = unref(serverBuy).lineDetail) == null ? void 0 : _c.hardDiskStep,
          disabled: unref(serverBuy).lineDetail ? false : true
        }, null, _parent));
        _push(`<p class="bg-[#f8fafc] text-[#1e293b] text-sm" data-v-7e2f3d8b> \u5DF2\u9009\u62E9\uFF1A `);
        _push(ssrRenderComponent(_component_el_button, {
          type: "primary",
          text: "",
          size: "small"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(serverBuy).collectConfig.harddisks)}G`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(serverBuy).collectConfig.harddisks) + "G", 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(` \u6700\u5927\u53EF\u9009\u62E9 `);
        _push(ssrRenderComponent(_component_el_button, {
          type: "primary",
          text: "",
          size: "small"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            var _a2, _b2;
            if (_push2) {
              _push2(`${ssrInterpolate(((_a2 = unref(serverBuy).lineDetail) == null ? void 0 : _a2.hardDiskMaxSize) || 0)}G`);
            } else {
              return [
                createTextVNode(toDisplayString(((_b2 = unref(serverBuy).lineDetail) == null ? void 0 : _b2.hardDiskMaxSize) || 0) + "G", 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</p></div></div></div></div><div class="config-row flex mb-6 items-center" data-v-7e2f3d8b><div class="row-label w-[80px] md:w-[100px] text-sm text-[#1e293b]" data-v-7e2f3d8b>\u516C\u7F51\u5E26\u5BBD\uFF1A</div><div class="row-content flex-1" data-v-7e2f3d8b><div class="slider-container flex items-center gap-4" data-v-7e2f3d8b><div class="flex flex-col gap-6 w-full" data-v-7e2f3d8b>`);
        _push(ssrRenderComponent(_component_el_slider, {
          modelValue: unref(serverBuy).collectConfig.bandwidth,
          "onUpdate:modelValue": ($event) => unref(serverBuy).collectConfig.bandwidth = $event,
          min: (_d = unref(serverBuy).lineDetail) == null ? void 0 : _d.bandwidthMinSize,
          max: (_e = unref(serverBuy).lineDetail) == null ? void 0 : _e.bandwidthMaxSize,
          "show-input": "",
          disabled: unref(serverBuy).lineDetail ? false : true
        }, null, _parent));
        _push(`<p class="bg-[#f8fafc] text-[#1e293b] text-sm" data-v-7e2f3d8b> \u5DF2\u9009\u62E9\uFF1A `);
        _push(ssrRenderComponent(_component_el_button, {
          type: "primary",
          text: "",
          size: "small"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(serverBuy).collectConfig.bandwidth)}Mbps`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(serverBuy).collectConfig.bandwidth) + "Mbps", 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(` \u6700\u5927\u53EF\u9009\u62E9 `);
        _push(ssrRenderComponent(_component_el_button, {
          type: "primary",
          text: "",
          size: "small"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            var _a2, _b2;
            if (_push2) {
              _push2(`${ssrInterpolate(((_a2 = unref(serverBuy).lineDetail) == null ? void 0 : _a2.bandwidthMaxSize) || 0)}Mbps`);
            } else {
              return [
                createTextVNode(toDisplayString(((_b2 = unref(serverBuy).lineDetail) == null ? void 0 : _b2.bandwidthMaxSize) || 0) + "Mbps", 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</p></div></div></div></div></section>`);
      }
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/cloud-server-buy-template/template1-modules/config copy.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const config_copy = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-7e2f3d8b"]]);

export { config_copy as default };
//# sourceMappingURL=config copy-CUdxdPH2.mjs.map
