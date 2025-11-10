import { K as _export_sfc, P as useApiFetch, O as ElDivider, N as ElButton, _ as __nuxt_component_1 } from './server.mjs';
import { useSSRContext, defineComponent, computed, watch, withCtx, createTextVNode, unref, createVNode, toDisplayString } from 'vue';
import { ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderClass } from 'vue/server-renderer';
import { i as independentStore } from './index-Uiw4gWPH.mjs';
import _sfc_main$1 from './genarate-pwd-tsHwRSPS.mjs';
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
import './index-ZSynlZM9.mjs';
import './usePush-D6aSaMm8.mjs';
import './index-BX8I2q4p.mjs';
import './el-skeleton-item-BR-sps0Z.mjs';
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

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "system",
  __ssrInlineRender: true,
  setup(__props) {
    const independent = independentStore();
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
    const setActive = async (selectedIndex, arr, type) => {
      var _a;
      {
        console.log("\u6839\u636E\u64CD\u4F5C\u7CFB\u7EDF\u7C7B\u578B\u83B7\u53D6\u64CD\u4F5C\u7CFB\u7EDF\u7248\u672C\u6570\u636E");
        const firstActiveId = (_a = independent.selectGroups[1].options.find((item) => item.active === true)) == null ? void 0 : _a.id;
        console.log(firstActiveId, "activeIds666666");
        getOsVersion(arr[selectedIndex].id, firstActiveId);
      }
      arr.forEach((item, index) => {
        item.active = index === selectedIndex;
      });
    };
    const getIcon = computed(() => {
      const activeType = independent.osTypes.find((item) => item.active);
      return (activeType == null ? void 0 : activeType.icon) || "";
    });
    const init = async () => {
      const { data: res } = await useApiFetch(`/member/independent/os/class/osTypeList`, {
        params: { current: 1, size: 999 }
      });
      if (res.code === 200) {
        console.log(res, "\u521D\u59CB\u5316\u64CD\u4F5C\u7CFB\u7EDF");
        if (res.data.length === 0) {
          independent.osTypes = [];
        } else {
          independent.osTypes = res.data.map((item, index) => {
            var _a;
            if (index === 0) {
              if (independent.selectGroups[1].options.length > 0) {
                const firstActiveId = (_a = independent.selectGroups[1].options.find((item2) => item2.active === true)) == null ? void 0 : _a.id;
                getOsVersion(item.id, firstActiveId);
                return { name: item.osClassName, icon: iconMap[item.osClassName], active: true, id: item.id };
              }
            } else {
              return { name: item.osClassName, icon: iconMap[item.osClassName], active: false, id: item.id };
            }
          });
        }
      }
    };
    watch(
      () => independent.selectGroups[1].options,
      (newValue) => {
        if (newValue.length > 0) {
          init();
        }
      },
      { immediate: true }
    );
    const getOsVersion = async (id, lineId) => {
      const { data: res } = await useApiFetch(`/member/independent/os/version/osList/${id}/${lineId}`);
      if (res.code === 200) {
        console.log(res, "\u521D\u59CB\u5316\u64CD\u4F5C\u7CFB\u7EDF\u7248\u672C8888888888888888", res.data);
        if (res.data.length === 0) {
          independent.osVersions = [];
        } else {
          independent.osVersions = res.data.map((item, index) => {
            if (index === 0) {
              return { name: item.osName, active: true, id: item.id };
            } else {
              return { name: item.osName, active: false, id: item.id };
            }
          });
          console.log(independent.osVersions, "CCCCCCCCCCCCCCCCCCCCCCCC");
        }
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_divider = ElDivider;
      const _component_el_button = ElButton;
      const _component_Icon = __nuxt_component_1;
      _push(`<!--[--><section class="os-select p-6 bg-white rounded-xl shadow-sm" data-v-af392440><h2 class="section-title text-2xl font-bold text-[#1e293b] mb-6 animate-fade-in-up" data-v-af392440>\u9009\u62E9\u64CD\u4F5C\u7CFB\u7EDF</h2><div class="os-container mt-5" data-v-af392440>`);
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
      _push(`<div class="os-types flex flex-col sm:flex-row gap-4 mb-6 pb-5 border-b border-[#e2e8f0]" data-v-af392440><!--[-->`);
      ssrRenderList(unref(independent).osTypes, (osType, index) => {
        _push(ssrRenderComponent(_component_el_button, {
          key: index,
          onClick: ($event) => setActive(index, unref(independent).osTypes),
          class: [
            osType.active ? "isactive" : "",
            "min-h-[39px]",
            "os-type-btn flex items-center gap-3 px-6 py-3 border border-[#e2e8f0] bg-white text-[#64748b] rounded-lg transition-all"
          ],
          plain: true
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<span class="flex items-center gap-x-1" data-v-af392440${_scopeId}>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: osType.icon,
                alt: "",
                class: "os-type-icon w-6 h-6"
              }, null, _parent2, _scopeId));
              _push2(`<span data-v-af392440${_scopeId}>${ssrInterpolate(osType.name)}</span></span>`);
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
      _push(`<div class="os-versions grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" data-v-af392440><!--[-->`);
      ssrRenderList(unref(independent).osVersions, (version, index) => {
        _push(`<div class="${ssrRenderClass([
          version.active ? "isactive" : "",
          "version-card flex items-center gap-4 p-4 border border-[#e2e8f0] bg-white rounded-lg cursor-pointer transition-all",
          "hover:-translate-y-0.5 hover:border-[#0066ff] hover:shadow-md"
        ])}" data-v-af392440>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: getIcon.value,
          alt: "",
          class: "version-icon w-9 h-9"
        }, null, _parent));
        _push(`<div class="version-info flex flex-col gap-1" data-v-af392440><span class="version-name text-sm font-medium text-[#1e293b]" data-v-af392440>${ssrInterpolate(version.name)}</span><span class="version-arch text-xs text-[#64748b]" data-v-af392440>${ssrInterpolate(version.arch)}</span></div></div>`);
      });
      _push(`<!--]--></div></div></section>`);
      _push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
      _push(`<!--]-->`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/dedicatedCloudServer-buy-template/template1-modules/system.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const MySystem = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-af392440"]]);

export { MySystem as default };
//# sourceMappingURL=system-DlDk7qUt.mjs.map
