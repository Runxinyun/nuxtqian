import { E as ElSkeleton } from './el-skeleton-item-BR-sps0Z.mjs';
import { K as _export_sfc, P as useApiFetch, O as ElDivider, N as ElButton, _ as __nuxt_component_1 } from './server.mjs';
import { useSSRContext, defineComponent, ref, computed, watch, watchEffect, unref, withCtx, createTextVNode, createVNode, toDisplayString } from 'vue';
import { ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderClass } from 'vue/server-renderer';
import _sfc_main$1 from './genarate-pwd-DlupprXW.mjs';
import { s as serverBuyStore } from './index-ZSynlZM9.mjs';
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
import './el-form-item-BL7sXyDO.mjs';
import './castArray-Dfo_ADyP.mjs';
import './_baseClone-CkAo-7x7.mjs';
import './_Uint8Array-C7FRi0l3.mjs';
import './_initCloneObject-VMQKJv05.mjs';
import './el-input-P0VW8b29.mjs';
import './typescript-D6L75muK.mjs';
import './event-BZTOGHfp.mjs';
import './index-DCTrhFOz.mjs';
import './index-BiEK2N6p.mjs';
import './useGenerateRandomStr-DU-XT1fi.mjs';
import './usePush-D6aSaMm8.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "system",
  __ssrInlineRender: true,
  setup(__props) {
    const serverBuy = serverBuyStore();
    const { isPending, start, stop } = useTimeoutFn(() => {
    }, 1e3);
    const iconMap = {
      windows: "devicon:windows8",
      // Windows
      macos: "logos:apple",
      // macOS
      ubuntu: "logos:ubuntu",
      // Ubuntu
      debian: "logos:debian",
      // Debian
      fedora: "logos:fedora",
      // Fedora
      redhat: "logos:redhat",
      // Red Hat
      centos: "logos:centos-icon",
      // CentOS
      arch: "logos:archlinux",
      // Arch Linux
      android: "devicon:android",
      // Android
      ios: "logos:apple",
      // iOS
      chromeos: "simple-icons:googlechrome",
      // Chrome OS
      opensuse: "logos:opensuse",
      // openSUSE
      manjaro: "logos:manjaro",
      // Manjaro
      linuxmint: "logos:linux-mint",
      // Linux Mint
      kali: "simple-icons:kalilinux",
      // Kali Linux
      alpine: "simple-icons:alpinelinux",
      // Alpine Linux
      oraclelinux: "logos:oracle",
      // Oracle Linux
      raspbian: "logos:raspberry-pi",
      // Raspbian
      solaris: "logos:solarwinds",
      // Solaris (尝试使用 logos 库中的 sun 图标)
      freebsd: "logos:freebsd"
      // FreeBSD
    };
    const osTypes = ref([]);
    const osVersions = ref([]);
    const setActive = async (selectedIndex, arr, type) => {
      console.log(type);
      {
        osTypes.value.forEach((item, index) => {
          item.active = index === selectedIndex;
          serverBuy.userServerConf.os = item.name;
        });
        await getOsVersion(osTypes.value[selectedIndex].id);
        if (osVersions.value.length !== 0) {
          osVersions.value[0].active = true;
        }
        console.log(osTypes.value, "MM");
        serverBuy.collectConfig.systemVersionId = osTypes.value[selectedIndex].id;
        serverBuy.userServerConf.os = osTypes.value[selectedIndex].name;
        console.log(serverBuy.userServerConf, "zxzxzx");
      }
    };
    const getOsPage = async () => {
      const { data: res } = await useApiFetch("/member/os/class/page", {
        params: {
          current: 1,
          size: 999999
        }
      });
      if (res.code === 200) {
        if (res.data.records.length === 0) {
          osTypes.value = [];
        } else {
          osTypes.value = res.data.records.map((item) => {
            return { name: item.osClassName, icon: iconMap[item.osClassName], active: false, id: item.id };
          });
          console.log(osTypes.value, "osTypes.value");
        }
      }
    };
    const getOsVersion = async (id) => {
      const { data: res } = await useApiFetch("/member/os/version/page", {
        params: {
          osClassId: id,
          current: 1,
          size: 999999,
          availableId: serverBuy.collectConfig.availableId
        }
      });
      if (res.code === 200) {
        console.log(res, "UUUUUUUUUUUUUUUUUUUUUUUUUUUUUU");
        if (res.data.records.length === 0) {
          osVersions.value = [];
        } else {
          osVersions.value = res.data.records.map((item) => {
            return { name: item.osName, active: false, id: item.id };
          });
        }
      }
    };
    const getIcon = computed(() => {
      if (osTypes.value.length !== 0) {
        const rs = osTypes.value.find((item) => item.active);
        console.log(rs);
        return rs == null ? void 0 : rs.icon;
      } else {
        return "";
      }
    });
    const init = async () => {
      await getOsPage();
      if (osTypes.value.length !== 0) {
        osTypes.value[0].active = true;
        osTypes.value.forEach((item) => {
          if (item.active) {
            serverBuy.collectConfig.systemVersionId = item.id;
            serverBuy.userServerConf.os = item.name;
          }
        });
        await getOsVersion(osTypes.value[0].id);
        if (osVersions.value.length !== 0) {
          osVersions.value[0].active = true;
          console.log("\u9009\u62E9\u64CD\u4F5C\u7CFB\u7EDF\u7248\u672CKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK", osVersions.value);
          osVersions.value.forEach((item) => {
            if (item.active) {
              serverBuy.collectConfig.systemClassId = item.id;
              serverBuy.userServerConf.version = item.name;
            }
          });
        } else {
          osVersions.value = [];
        }
      }
    };
    watch(
      () => osVersions.value,
      () => {
        osVersions.value.forEach((item) => {
          if (item.active) {
            serverBuy.collectConfig.systemClassId = item.id;
            serverBuy.userServerConf.version = item.name;
            console.log("PPPPPPPPPPPPPPPPPPPPPPPPPP");
          }
        });
      },
      { deep: true }
    );
    watchEffect(() => {
      init();
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_skeleton = ElSkeleton;
      const _component_el_divider = ElDivider;
      const _component_el_button = ElButton;
      const _component_Icon = __nuxt_component_1;
      _push(`<!--[-->`);
      if (unref(isPending)) {
        _push(ssrRenderComponent(_component_el_skeleton, {
          rows: 5,
          class: "p-6 bg-white rounded-xl shadow-sm min-h-[300px] mb-6 w-full",
          loading: "",
          animated: ""
        }, null, _parent));
      } else {
        _push(`<section class="os-select p-6 bg-white rounded-xl shadow-sm" data-v-8f918123><h2 class="section-title text-2xl font-bold text-[#1e293b] mb-6 animate-fade-in-up" data-v-8f918123>\u9009\u62E9\u64CD\u4F5C\u7CFB\u7EDF</h2><div class="os-container mt-5" data-v-8f918123>`);
        _push(ssrRenderComponent(_component_el_divider, { "content-position": "left" }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`\u64CD\u4F5C\u7CFB\u7EDF`);
            } else {
              return [
                createTextVNode("\u64CD\u4F5C\u7CFB\u7EDF")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<div class="os-types flex flex-col sm:flex-row gap-4 mb-6 pb-5 border-b border-[#e2e8f0]" data-v-8f918123><!--[-->`);
        ssrRenderList(osTypes.value, (osType, index) => {
          _push(ssrRenderComponent(_component_el_button, {
            key: index,
            onClick: ($event) => setActive(index, osTypes.value, "os"),
            class: [
              osType.active ? "isactive" : "",
              "min-h-[39px]",
              "os-type-btn flex items-center gap-3 px-6 py-3 border border-[#e2e8f0] bg-white text-[#64748b] rounded-lg transition-all"
            ],
            plain: true
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<span class="flex items-center gap-x-1" data-v-8f918123${_scopeId}>`);
                _push2(ssrRenderComponent(_component_Icon, {
                  name: osType.icon,
                  alt: "",
                  class: "os-type-icon w-6 h-6"
                }, null, _parent2, _scopeId));
                _push2(`<span data-v-8f918123${_scopeId}>${ssrInterpolate(osType.name)}</span></span>`);
              } else {
                return [
                  createVNode("span", { class: "flex items-center gap-x-1" }, [
                    createVNode(_component_Icon, {
                      name: osType.icon,
                      alt: "",
                      class: "os-type-icon w-6 h-6"
                    }, null, 8, ["name"]),
                    createVNode("span", null, toDisplayString(osType.name), 1)
                  ])
                ];
              }
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]--></div>`);
        _push(ssrRenderComponent(_component_el_divider, { "content-position": "left" }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`\u64CD\u4F5C\u7CFB\u7EDF\u7248\u672C`);
            } else {
              return [
                createTextVNode("\u64CD\u4F5C\u7CFB\u7EDF\u7248\u672C")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<div class="os-versions grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" data-v-8f918123><!--[-->`);
        ssrRenderList(osVersions.value, (version, index) => {
          _push(`<div class="${ssrRenderClass([
            version.active ? "isactive" : "",
            "version-card flex items-center gap-4 p-4 border border-[#e2e8f0] bg-white rounded-lg cursor-pointer transition-all",
            "hover:-translate-y-0.5 hover:border-[#0066ff] hover:shadow-md"
          ])}" data-v-8f918123>`);
          _push(ssrRenderComponent(_component_Icon, {
            name: unref(getIcon),
            alt: "",
            class: "version-icon w-9 h-9"
          }, null, _parent));
          _push(`<div class="version-info flex flex-col gap-1" data-v-8f918123><span class="version-name text-sm font-medium text-[#1e293b]" data-v-8f918123>${ssrInterpolate(version.name)}</span><span class="version-arch text-xs text-[#64748b]" data-v-8f918123>${ssrInterpolate(version.arch)}</span></div></div>`);
        });
        _push(`<!--]--></div></div></section>`);
      }
      _push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
      _push(`<!--]-->`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/cloud-server-buy-template/template1-modules/system.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const System = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-8f918123"]]);

export { System as default };
//# sourceMappingURL=system-CD0pRljX.mjs.map
