import { _ as __nuxt_component_1$1 } from './nuxt-link-BhX21Mxf.mjs';
import { b as useNamespace, e as buildProps, i as iconPropType, t as throwError, f as arrow_down_default, g as arrow_right_default, E as ElIcon, j as isString_1, k as ElTooltip, m as definePropType, n as more_default, o as useResizeObserver, w as withInstall, v as withNoopInstall, d as addClass, r as removeClass, h as hasClass, c as _export_sfc$1, l as useTimeoutFn, p as isObject_1, q as isNil, s as isArray_1, x as useLocalePath, z as useState, u as useI18n, A as useSwitchLocalePath, a as useSysBaseConfig, B as useCookie, y as _export_sfc, T as TinyColor, C as navigateTo, _ as __nuxt_component_1$2, D as ElButton, F as ElDivider } from './server.mjs';
import { E as ElScrollbar } from './index-CR_4ooXs.mjs';
import { E as ElDropdown, a as ElDropdownMenu, b as ElDropdownItem } from './el-dropdown-item-GUFTe4Qg.mjs';
import { E as ElAvatar } from './el-avatar-DqtYHqc9.mjs';
import { defineComponent, openBlock, createBlock, Transition, mergeProps, unref, withCtx, renderSlot, getCurrentInstance, computed, inject, ref, reactive, watch, provide, h, Fragment, withDirectives, vShow, watchEffect, toRef, createElementBlock, normalizeClass, createElementVNode, createTextVNode, toDisplayString, useSSRContext, createVNode, resolveDynamicComponent, renderList, nextTick } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderList, ssrRenderStyle, ssrRenderComponent, ssrRenderAttr, ssrRenderVNode, ssrIncludeBooleanAttr, ssrLooseContain, ssrRenderClass } from 'vue/server-renderer';
import { useRouter, useRoute } from 'vue-router';
import { u as useLocaleRouter } from './usePush-CgyVZNpp.mjs';
import { l as loginStore } from './index-BIh7mZmZ.mjs';
import { E as ElCollapseTransition } from './index-BzKa0WWZ.mjs';
import { C as ClickOutside } from './index-KDfpkI7s.mjs';
import { m as mutable } from './typescript-D6L75muK.mjs';
import { f as flattedChildren } from './vnode-ASOoNfKD.mjs';
import { _ as __nuxt_component_0$1 } from './client-only-Bwxzq3Sq.mjs';

const __default__$2 = defineComponent({
  name: "ElMenuCollapseTransition"
});
const _sfc_main$b = /* @__PURE__ */ defineComponent({
  ...__default__$2,
  setup(__props) {
    const ns = useNamespace("menu");
    const listeners = {
      onBeforeEnter: (el) => el.style.opacity = "0.2",
      onEnter(el, done) {
        addClass(el, `${ns.namespace.value}-opacity-transition`);
        el.style.opacity = "1";
        done();
      },
      onAfterEnter(el) {
        removeClass(el, `${ns.namespace.value}-opacity-transition`);
        el.style.opacity = "";
      },
      onBeforeLeave(el) {
        if (!el.dataset)
          el.dataset = {};
        if (hasClass(el, ns.m("collapse"))) {
          removeClass(el, ns.m("collapse"));
          el.dataset.oldOverflow = el.style.overflow;
          el.dataset.scrollWidth = el.clientWidth.toString();
          addClass(el, ns.m("collapse"));
        } else {
          addClass(el, ns.m("collapse"));
          el.dataset.oldOverflow = el.style.overflow;
          el.dataset.scrollWidth = el.clientWidth.toString();
          removeClass(el, ns.m("collapse"));
        }
        el.style.width = `${el.scrollWidth}px`;
        el.style.overflow = "hidden";
      },
      onLeave(el) {
        addClass(el, "horizontal-collapse-transition");
        el.style.width = `${el.dataset.scrollWidth}px`;
      }
    };
    return (_ctx, _cache) => {
      return openBlock(), createBlock(Transition, mergeProps({ mode: "out-in" }, unref(listeners)), {
        default: withCtx(() => [
          renderSlot(_ctx.$slots, "default")
        ]),
        _: 3
      }, 16);
    };
  }
});
var ElMenuCollapseTransition = /* @__PURE__ */ _export_sfc$1(_sfc_main$b, [["__file", "menu-collapse-transition.vue"]]);
function useMenu(instance, currentIndex) {
  const indexPath = computed(() => {
    let parent = instance.parent;
    const path = [currentIndex.value];
    while (parent.type.name !== "ElMenu") {
      if (parent.props.index) {
        path.unshift(parent.props.index);
      }
      parent = parent.parent;
    }
    return path;
  });
  const parentMenu = computed(() => {
    let parent = instance.parent;
    while (parent && !["ElMenu", "ElSubMenu"].includes(parent.type.name)) {
      parent = parent.parent;
    }
    return parent;
  });
  return {
    parentMenu,
    indexPath
  };
}
function useMenuColor(props) {
  const menuBarColor = computed(() => {
    const color = props.backgroundColor;
    return color ? new TinyColor(color).shade(20).toString() : "";
  });
  return menuBarColor;
}
const useMenuCssVar = (props, level) => {
  const ns = useNamespace("menu");
  return computed(() => ns.cssVarBlock({
    "text-color": props.textColor || "",
    "hover-text-color": props.textColor || "",
    "bg-color": props.backgroundColor || "",
    "hover-bg-color": useMenuColor(props).value || "",
    "active-color": props.activeTextColor || "",
    level: `${level}`
  }));
};
const subMenuProps = buildProps({
  index: {
    type: String,
    required: true
  },
  showTimeout: Number,
  hideTimeout: Number,
  popperClass: String,
  disabled: Boolean,
  teleported: {
    type: Boolean,
    default: void 0
  },
  popperOffset: Number,
  expandCloseIcon: {
    type: iconPropType
  },
  expandOpenIcon: {
    type: iconPropType
  },
  collapseCloseIcon: {
    type: iconPropType
  },
  collapseOpenIcon: {
    type: iconPropType
  }
});
const COMPONENT_NAME$1 = "ElSubMenu";
var SubMenu = defineComponent({
  name: COMPONENT_NAME$1,
  props: subMenuProps,
  setup(props, { slots, expose }) {
    const instance = getCurrentInstance();
    const { indexPath, parentMenu } = useMenu(instance, computed(() => props.index));
    const nsMenu = useNamespace("menu");
    const nsSubMenu = useNamespace("sub-menu");
    const rootMenu = inject("rootMenu");
    if (!rootMenu)
      throwError(COMPONENT_NAME$1, "can not inject root menu");
    const subMenu = inject(`subMenu:${parentMenu.value.uid}`);
    if (!subMenu)
      throwError(COMPONENT_NAME$1, "can not inject sub menu");
    const items = ref({});
    const subMenus = ref({});
    let timeout;
    const mouseInChild = ref(false);
    const verticalTitleRef = ref();
    const vPopper = ref();
    const currentPlacement = computed(() => mode.value === "horizontal" && isFirstLevel.value ? "bottom-start" : "right-start");
    const subMenuTitleIcon = computed(() => {
      return mode.value === "horizontal" && isFirstLevel.value || mode.value === "vertical" && !rootMenu.props.collapse ? props.expandCloseIcon && props.expandOpenIcon ? opened.value ? props.expandOpenIcon : props.expandCloseIcon : arrow_down_default : props.collapseCloseIcon && props.collapseOpenIcon ? opened.value ? props.collapseOpenIcon : props.collapseCloseIcon : arrow_right_default;
    });
    const isFirstLevel = computed(() => subMenu.level === 0);
    const appendToBody = computed(() => {
      const value = props.teleported;
      return value === void 0 ? isFirstLevel.value : value;
    });
    const menuTransitionName = computed(() => rootMenu.props.collapse ? `${nsMenu.namespace.value}-zoom-in-left` : `${nsMenu.namespace.value}-zoom-in-top`);
    const fallbackPlacements = computed(() => mode.value === "horizontal" && isFirstLevel.value ? [
      "bottom-start",
      "bottom-end",
      "top-start",
      "top-end",
      "right-start",
      "left-start"
    ] : [
      "right-start",
      "right",
      "right-end",
      "left-start",
      "bottom-start",
      "bottom-end",
      "top-start",
      "top-end"
    ]);
    const opened = computed(() => rootMenu.openedMenus.includes(props.index));
    const active = computed(() => [...Object.values(items.value), ...Object.values(subMenus.value)].some(({ active: active2 }) => active2));
    const mode = computed(() => rootMenu.props.mode);
    const persistent = computed(() => rootMenu.props.persistent);
    reactive({
      index: props.index,
      indexPath,
      active
    });
    const ulStyle = useMenuCssVar(rootMenu.props, subMenu.level + 1);
    const subMenuPopperOffset = computed(() => {
      var _a;
      return (_a = props.popperOffset) != null ? _a : rootMenu.props.popperOffset;
    });
    const subMenuPopperClass = computed(() => {
      var _a;
      return (_a = props.popperClass) != null ? _a : rootMenu.props.popperClass;
    });
    const subMenuShowTimeout = computed(() => {
      var _a;
      return (_a = props.showTimeout) != null ? _a : rootMenu.props.showTimeout;
    });
    const subMenuHideTimeout = computed(() => {
      var _a;
      return (_a = props.hideTimeout) != null ? _a : rootMenu.props.hideTimeout;
    });
    const doDestroy = () => {
      var _a, _b, _c;
      return (_c = (_b = (_a = vPopper.value) == null ? void 0 : _a.popperRef) == null ? void 0 : _b.popperInstanceRef) == null ? void 0 : _c.destroy();
    };
    const handleCollapseToggle = (value) => {
      if (!value) {
        doDestroy();
      }
    };
    const handleClick = () => {
      if (rootMenu.props.menuTrigger === "hover" && rootMenu.props.mode === "horizontal" || rootMenu.props.collapse && rootMenu.props.mode === "vertical" || props.disabled)
        return;
      rootMenu.handleSubMenuClick({
        index: props.index,
        indexPath: indexPath.value,
        active: active.value
      });
    };
    const handleMouseenter = (event, showTimeout = subMenuShowTimeout.value) => {
      var _a;
      if (event.type === "focus")
        return;
      if (rootMenu.props.menuTrigger === "click" && rootMenu.props.mode === "horizontal" || !rootMenu.props.collapse && rootMenu.props.mode === "vertical" || props.disabled) {
        subMenu.mouseInChild.value = true;
        return;
      }
      subMenu.mouseInChild.value = true;
      timeout == null ? void 0 : timeout();
      ({ stop: timeout } = useTimeoutFn(() => {
        rootMenu.openMenu(props.index, indexPath.value);
      }, showTimeout));
      if (appendToBody.value) {
        (_a = parentMenu.value.vnode.el) == null ? void 0 : _a.dispatchEvent(new MouseEvent("mouseenter"));
      }
    };
    const handleMouseleave = (deepDispatch = false) => {
      var _a;
      if (rootMenu.props.menuTrigger === "click" && rootMenu.props.mode === "horizontal" || !rootMenu.props.collapse && rootMenu.props.mode === "vertical") {
        subMenu.mouseInChild.value = false;
        return;
      }
      timeout == null ? void 0 : timeout();
      subMenu.mouseInChild.value = false;
      ({ stop: timeout } = useTimeoutFn(() => !mouseInChild.value && rootMenu.closeMenu(props.index, indexPath.value), subMenuHideTimeout.value));
      if (appendToBody.value && deepDispatch) {
        (_a = subMenu.handleMouseleave) == null ? void 0 : _a.call(subMenu, true);
      }
    };
    watch(() => rootMenu.props.collapse, (value) => handleCollapseToggle(Boolean(value)));
    {
      const addSubMenu = (item2) => {
        subMenus.value[item2.index] = item2;
      };
      const removeSubMenu = (item2) => {
        delete subMenus.value[item2.index];
      };
      provide(`subMenu:${instance.uid}`, {
        addSubMenu,
        removeSubMenu,
        handleMouseleave,
        mouseInChild,
        level: subMenu.level + 1
      });
    }
    expose({
      opened
    });
    return () => {
      var _a;
      const titleTag = [
        (_a = slots.title) == null ? void 0 : _a.call(slots),
        h(ElIcon, {
          class: nsSubMenu.e("icon-arrow"),
          style: {
            transform: opened.value ? props.expandCloseIcon && props.expandOpenIcon || props.collapseCloseIcon && props.collapseOpenIcon && rootMenu.props.collapse ? "none" : "rotateZ(180deg)" : "none"
          }
        }, {
          default: () => isString_1(subMenuTitleIcon.value) ? h(instance.appContext.components[subMenuTitleIcon.value]) : h(subMenuTitleIcon.value)
        })
      ];
      const child = rootMenu.isMenuPopup ? h(ElTooltip, {
        ref: vPopper,
        visible: opened.value,
        effect: "light",
        pure: true,
        offset: subMenuPopperOffset.value,
        showArrow: false,
        persistent: persistent.value,
        popperClass: subMenuPopperClass.value,
        placement: currentPlacement.value,
        teleported: appendToBody.value,
        fallbackPlacements: fallbackPlacements.value,
        transition: menuTransitionName.value,
        gpuAcceleration: false
      }, {
        content: () => {
          var _a2;
          return h("div", {
            class: [
              nsMenu.m(mode.value),
              nsMenu.m("popup-container"),
              subMenuPopperClass.value
            ],
            onMouseenter: (evt) => handleMouseenter(evt, 100),
            onMouseleave: () => handleMouseleave(true),
            onFocus: (evt) => handleMouseenter(evt, 100)
          }, [
            h("ul", {
              class: [
                nsMenu.b(),
                nsMenu.m("popup"),
                nsMenu.m(`popup-${currentPlacement.value}`)
              ],
              style: ulStyle.value
            }, [(_a2 = slots.default) == null ? void 0 : _a2.call(slots)])
          ]);
        },
        default: () => h("div", {
          class: nsSubMenu.e("title"),
          onClick: handleClick
        }, titleTag)
      }) : h(Fragment, {}, [
        h("div", {
          class: nsSubMenu.e("title"),
          ref: verticalTitleRef,
          onClick: handleClick
        }, titleTag),
        h(ElCollapseTransition, {}, {
          default: () => {
            var _a2;
            return withDirectives(h("ul", {
              role: "menu",
              class: [nsMenu.b(), nsMenu.m("inline")],
              style: ulStyle.value
            }, [(_a2 = slots.default) == null ? void 0 : _a2.call(slots)]), [[vShow, opened.value]]);
          }
        })
      ]);
      return h("li", {
        class: [
          nsSubMenu.b(),
          nsSubMenu.is("active", active.value),
          nsSubMenu.is("opened", opened.value),
          nsSubMenu.is("disabled", props.disabled)
        ],
        role: "menuitem",
        ariaHaspopup: true,
        ariaExpanded: opened.value,
        onMouseenter: handleMouseenter,
        onMouseleave: () => handleMouseleave(),
        onFocus: handleMouseenter
      }, [child]);
    };
  }
});
const menuProps = buildProps({
  mode: {
    type: String,
    values: ["horizontal", "vertical"],
    default: "vertical"
  },
  defaultActive: {
    type: String,
    default: ""
  },
  defaultOpeneds: {
    type: definePropType(Array),
    default: () => mutable([])
  },
  uniqueOpened: Boolean,
  router: Boolean,
  menuTrigger: {
    type: String,
    values: ["hover", "click"],
    default: "hover"
  },
  collapse: Boolean,
  backgroundColor: String,
  textColor: String,
  activeTextColor: String,
  closeOnClickOutside: Boolean,
  collapseTransition: {
    type: Boolean,
    default: true
  },
  ellipsis: {
    type: Boolean,
    default: true
  },
  popperOffset: {
    type: Number,
    default: 6
  },
  ellipsisIcon: {
    type: iconPropType,
    default: () => more_default
  },
  popperEffect: {
    type: definePropType(String),
    default: "dark"
  },
  popperClass: String,
  showTimeout: {
    type: Number,
    default: 300
  },
  hideTimeout: {
    type: Number,
    default: 300
  },
  persistent: {
    type: Boolean,
    default: true
  }
});
const checkIndexPath = (indexPath) => isArray_1(indexPath) && indexPath.every((path) => isString_1(path));
const menuEmits = {
  close: (index, indexPath) => isString_1(index) && checkIndexPath(indexPath),
  open: (index, indexPath) => isString_1(index) && checkIndexPath(indexPath),
  select: (index, indexPath, item, routerResult) => isString_1(index) && checkIndexPath(indexPath) && isObject_1(item) && (routerResult === void 0 || routerResult instanceof Promise)
};
var Menu = defineComponent({
  name: "ElMenu",
  props: menuProps,
  emits: menuEmits,
  setup(props, { emit, slots, expose }) {
    const instance = getCurrentInstance();
    const router = instance.appContext.config.globalProperties.$router;
    const menu = ref();
    const nsMenu = useNamespace("menu");
    const nsSubMenu = useNamespace("sub-menu");
    const sliceIndex = ref(-1);
    const openedMenus = ref(props.defaultOpeneds && !props.collapse ? props.defaultOpeneds.slice(0) : []);
    const activeIndex = ref(props.defaultActive);
    const items = ref({});
    const subMenus = ref({});
    const isMenuPopup = computed(() => props.mode === "horizontal" || props.mode === "vertical" && props.collapse);
    const initMenu = () => {
      const activeItem = activeIndex.value && items.value[activeIndex.value];
      if (!activeItem || props.mode === "horizontal" || props.collapse)
        return;
      const indexPath = activeItem.indexPath;
      indexPath.forEach((index) => {
        const subMenu = subMenus.value[index];
        subMenu && openMenu(index, subMenu.indexPath);
      });
    };
    const openMenu = (index, indexPath) => {
      if (openedMenus.value.includes(index))
        return;
      if (props.uniqueOpened) {
        openedMenus.value = openedMenus.value.filter((index2) => indexPath.includes(index2));
      }
      openedMenus.value.push(index);
      emit("open", index, indexPath);
    };
    const close = (index) => {
      const i = openedMenus.value.indexOf(index);
      if (i !== -1) {
        openedMenus.value.splice(i, 1);
      }
    };
    const closeMenu = (index, indexPath) => {
      close(index);
      emit("close", index, indexPath);
    };
    const handleSubMenuClick = ({
      index,
      indexPath
    }) => {
      const isOpened = openedMenus.value.includes(index);
      isOpened ? closeMenu(index, indexPath) : openMenu(index, indexPath);
    };
    const handleMenuItemClick = (menuItem) => {
      if (props.mode === "horizontal" || props.collapse) {
        openedMenus.value = [];
      }
      const { index, indexPath } = menuItem;
      if (isNil(index) || isNil(indexPath))
        return;
      if (props.router && router) {
        const route = menuItem.route || index;
        const routerResult = router.push(route).then((res) => {
          if (!res)
            activeIndex.value = index;
          return res;
        });
        emit("select", index, indexPath, { index, indexPath, route }, routerResult);
      } else {
        activeIndex.value = index;
        emit("select", index, indexPath, { index, indexPath });
      }
    };
    const updateActiveIndex = (val) => {
      var _a;
      const itemsInData = items.value;
      const item = itemsInData[val] || activeIndex.value && itemsInData[activeIndex.value] || itemsInData[props.defaultActive];
      activeIndex.value = (_a = item == null ? void 0 : item.index) != null ? _a : val;
    };
    const calcMenuItemWidth = (menuItem) => {
      const computedStyle = getComputedStyle(menuItem);
      const marginLeft = Number.parseInt(computedStyle.marginLeft, 10);
      const marginRight = Number.parseInt(computedStyle.marginRight, 10);
      return menuItem.offsetWidth + marginLeft + marginRight || 0;
    };
    const calcSliceIndex = () => {
      var _a, _b;
      if (!menu.value)
        return -1;
      const items2 = Array.from((_b = (_a = menu.value) == null ? void 0 : _a.childNodes) != null ? _b : []).filter((item) => item.nodeName !== "#text" || item.nodeValue);
      const moreItemWidth = 64;
      const computedMenuStyle = getComputedStyle(menu.value);
      const paddingLeft = Number.parseInt(computedMenuStyle.paddingLeft, 10);
      const paddingRight = Number.parseInt(computedMenuStyle.paddingRight, 10);
      const menuWidth = menu.value.clientWidth - paddingLeft - paddingRight;
      let calcWidth = 0;
      let sliceIndex2 = 0;
      items2.forEach((item, index) => {
        if (item.nodeName === "#comment")
          return;
        calcWidth += calcMenuItemWidth(item);
        if (calcWidth <= menuWidth - moreItemWidth) {
          sliceIndex2 = index + 1;
        }
      });
      return sliceIndex2 === items2.length ? -1 : sliceIndex2;
    };
    const getIndexPath = (index) => subMenus.value[index].indexPath;
    const debounce = (fn, wait = 33.34) => {
      let timmer;
      return () => {
        timmer && clearTimeout(timmer);
        timmer = setTimeout(() => {
          fn();
        }, wait);
      };
    };
    let isFirstTimeRender = true;
    const handleResize = () => {
      if (sliceIndex.value === calcSliceIndex())
        return;
      const callback = () => {
        sliceIndex.value = -1;
        nextTick(() => {
          sliceIndex.value = calcSliceIndex();
        });
      };
      isFirstTimeRender ? callback() : debounce(callback)();
      isFirstTimeRender = false;
    };
    watch(() => props.defaultActive, (currentActive) => {
      if (!items.value[currentActive]) {
        activeIndex.value = "";
      }
      updateActiveIndex(currentActive);
    });
    watch(() => props.collapse, (value) => {
      if (value)
        openedMenus.value = [];
    });
    watch(items.value, initMenu);
    let resizeStopper;
    watchEffect(() => {
      if (props.mode === "horizontal" && props.ellipsis)
        resizeStopper = useResizeObserver(menu, handleResize).stop;
      else
        resizeStopper == null ? void 0 : resizeStopper();
    });
    const mouseInChild = ref(false);
    {
      const addSubMenu = (item) => {
        subMenus.value[item.index] = item;
      };
      const removeSubMenu = (item) => {
        delete subMenus.value[item.index];
      };
      const addMenuItem = (item) => {
        items.value[item.index] = item;
      };
      const removeMenuItem = (item) => {
        delete items.value[item.index];
      };
      provide("rootMenu", reactive({
        props,
        openedMenus,
        items,
        subMenus,
        activeIndex,
        isMenuPopup,
        addMenuItem,
        removeMenuItem,
        addSubMenu,
        removeSubMenu,
        openMenu,
        closeMenu,
        handleMenuItemClick,
        handleSubMenuClick
      }));
      provide(`subMenu:${instance.uid}`, {
        addSubMenu,
        removeSubMenu,
        mouseInChild,
        level: 0
      });
    }
    {
      const open = (index) => {
        const { indexPath } = subMenus.value[index];
        indexPath.forEach((i) => openMenu(i, indexPath));
      };
      expose({
        open,
        close,
        handleResize
      });
    }
    const ulStyle = useMenuCssVar(props, 0);
    return () => {
      var _a, _b;
      let slot = (_b = (_a = slots.default) == null ? void 0 : _a.call(slots)) != null ? _b : [];
      const vShowMore = [];
      if (props.mode === "horizontal" && menu.value) {
        const originalSlot = flattedChildren(slot);
        const slotDefault = sliceIndex.value === -1 ? originalSlot : originalSlot.slice(0, sliceIndex.value);
        const slotMore = sliceIndex.value === -1 ? [] : originalSlot.slice(sliceIndex.value);
        if ((slotMore == null ? void 0 : slotMore.length) && props.ellipsis) {
          slot = slotDefault;
          vShowMore.push(h(SubMenu, {
            index: "sub-menu-more",
            class: nsSubMenu.e("hide-arrow"),
            popperOffset: props.popperOffset
          }, {
            title: () => h(ElIcon, {
              class: nsSubMenu.e("icon-more")
            }, {
              default: () => h(props.ellipsisIcon)
            }),
            default: () => slotMore
          }));
        }
      }
      const directives = props.closeOnClickOutside ? [
        [
          ClickOutside,
          () => {
            if (!openedMenus.value.length)
              return;
            if (!mouseInChild.value) {
              openedMenus.value.forEach((openedMenu) => emit("close", openedMenu, getIndexPath(openedMenu)));
              openedMenus.value = [];
            }
          }
        ]
      ] : [];
      const vMenu = withDirectives(h("ul", {
        key: String(props.collapse),
        role: "menubar",
        ref: menu,
        style: ulStyle.value,
        class: {
          [nsMenu.b()]: true,
          [nsMenu.m(props.mode)]: true,
          [nsMenu.m("collapse")]: props.collapse
        }
      }, [...slot, ...vShowMore]), directives);
      if (props.collapseTransition && props.mode === "vertical") {
        return h(ElMenuCollapseTransition, () => vMenu);
      }
      return vMenu;
    };
  }
});
const menuItemProps = buildProps({
  index: {
    type: definePropType([String, null]),
    default: null
  },
  route: {
    type: definePropType([String, Object])
  },
  disabled: Boolean
});
const menuItemEmits = {
  click: (item) => isString_1(item.index) && isArray_1(item.indexPath)
};
const COMPONENT_NAME = "ElMenuItem";
const __default__$1 = defineComponent({
  name: COMPONENT_NAME
});
const _sfc_main$a = /* @__PURE__ */ defineComponent({
  ...__default__$1,
  props: menuItemProps,
  emits: menuItemEmits,
  setup(__props, { expose, emit }) {
    const props = __props;
    const instance = getCurrentInstance();
    const rootMenu = inject("rootMenu");
    const nsMenu = useNamespace("menu");
    const nsMenuItem = useNamespace("menu-item");
    if (!rootMenu)
      throwError(COMPONENT_NAME, "can not inject root menu");
    const { parentMenu, indexPath } = useMenu(instance, toRef(props, "index"));
    const subMenu = inject(`subMenu:${parentMenu.value.uid}`);
    if (!subMenu)
      throwError(COMPONENT_NAME, "can not inject sub menu");
    const active = computed(() => props.index === rootMenu.activeIndex);
    const item = reactive({
      index: props.index,
      indexPath,
      active
    });
    const handleClick = () => {
      if (!props.disabled) {
        rootMenu.handleMenuItemClick({
          index: props.index,
          indexPath: indexPath.value,
          route: props.route
        });
        emit("click", item);
      }
    };
    expose({
      parentMenu,
      rootMenu,
      active,
      nsMenu,
      nsMenuItem,
      handleClick
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("li", {
        class: normalizeClass([
          unref(nsMenuItem).b(),
          unref(nsMenuItem).is("active", unref(active)),
          unref(nsMenuItem).is("disabled", _ctx.disabled)
        ]),
        role: "menuitem",
        tabindex: "-1",
        onClick: handleClick
      }, [
        unref(parentMenu).type.name === "ElMenu" && unref(rootMenu).props.collapse && _ctx.$slots.title ? (openBlock(), createBlock(unref(ElTooltip), {
          key: 0,
          effect: unref(rootMenu).props.popperEffect,
          placement: "right",
          "fallback-placements": ["left"],
          persistent: unref(rootMenu).props.persistent
        }, {
          content: withCtx(() => [
            renderSlot(_ctx.$slots, "title")
          ]),
          default: withCtx(() => [
            createElementVNode("div", {
              class: normalizeClass(unref(nsMenu).be("tooltip", "trigger"))
            }, [
              renderSlot(_ctx.$slots, "default")
            ], 2)
          ]),
          _: 3
        }, 8, ["effect", "persistent"])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
          renderSlot(_ctx.$slots, "default"),
          renderSlot(_ctx.$slots, "title")
        ], 64))
      ], 2);
    };
  }
});
var MenuItem = /* @__PURE__ */ _export_sfc$1(_sfc_main$a, [["__file", "menu-item.vue"]]);
const menuItemGroupProps = {
  title: String
};
const __default__ = defineComponent({
  name: "ElMenuItemGroup"
});
const _sfc_main$9 = /* @__PURE__ */ defineComponent({
  ...__default__,
  props: menuItemGroupProps,
  setup(__props) {
    const ns = useNamespace("menu-item-group");
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("li", {
        class: normalizeClass(unref(ns).b())
      }, [
        createElementVNode("div", {
          class: normalizeClass(unref(ns).e("title"))
        }, [
          !_ctx.$slots.title ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
            createTextVNode(toDisplayString(_ctx.title), 1)
          ], 64)) : renderSlot(_ctx.$slots, "title", { key: 1 })
        ], 2),
        createElementVNode("ul", null, [
          renderSlot(_ctx.$slots, "default")
        ])
      ], 2);
    };
  }
});
var MenuItemGroup = /* @__PURE__ */ _export_sfc$1(_sfc_main$9, [["__file", "menu-item-group.vue"]]);
const ElMenu = withInstall(Menu, {
  MenuItem,
  MenuItemGroup,
  SubMenu
});
const ElMenuItem = withNoopInstall(MenuItem);
withNoopInstall(MenuItemGroup);
const ElSubMenu = withNoopInstall(SubMenu);
const menuData = [
  {
    name: "home",
    // 翻译键
    path: "/",
    description: "home_description"
    // 翻译键
  },
  {
    name: "products",
    // 翻译键
    path: "/products",
    description: "products_description",
    // 翻译键
    children: [
      {
        name: "cloud_server",
        path: "/products/cloud-server",
        description: "cloud_server_description"
        // 翻译键
      },
      {
        name: "dedicatedCloudServer",
        path: "/products/dedicatedCloudServer",
        description: "bare_metal_server_description"
        // 翻译键
      }
    ]
  },
  {
    name: "solutions",
    path: "/solutions",
    description: "solutions_description",
    // 翻译键
    children: [
      {
        name: "web_solutions",
        path: "/solutions/web",
        description: "web_solutions_description"
        // 翻译键
      },
      {
        name: "finance_solutions",
        path: "/solutions/finance",
        description: "finance_solutions_description"
        // 翻译键
      },
      {
        name: "ecommerce_solutions",
        path: "/solutions/ecommerce",
        description: "ecommerce_solutions_description"
        // 翻译键
      },
      {
        name: "mobile_solutions",
        path: "/solutions/mobile",
        description: "mobile_solutions_description"
        // 翻译键
      },
      {
        name: "gaming_solutions",
        path: "/solutions/gaming",
        description: "gaming_solutions_description"
        // 翻译键
      }
    ]
  },
  {
    name: "services",
    path: "/services",
    description: "services_description",
    // 翻译键
    children: [
      {
        name: "support",
        path: "/services/support",
        description: "support_description"
        // 翻译键
      },
      // {
      //   name: 'docs',
      //   path: '/services/docs',
      //   description: 'docs_description', // 翻译键
      // },
      // {
      //   name: 'tickets',
      //   path: '/services/tickets',
      //   description: 'tickets_description', // 翻译键
      // },
      {
        name: "announcements",
        path: "/services/announcements",
        description: "announcements_description"
        // 翻译键
      }
    ]
  },
  {
    name: "partnerships",
    path: "/partnerships",
    description: "partnerships_description",
    // 翻译键
    children: [
      {
        name: "cps",
        path: "/partnerships/cps",
        description: "cps_description"
        // 翻译键
      },
      {
        name: "agents",
        path: "/partnerships/agent",
        description: "agents_description"
        // 翻译键
      }
    ]
  },
  {
    name: "about",
    path: "/about",
    description: "about_description",
    // 翻译键
    children: [
      {
        name: "intro",
        path: "/about/intro",
        description: "intro_description"
        // 翻译键
      },
      {
        name: "contact",
        path: "/about/contact",
        description: "contact_description"
        // 翻译键
      },
      {
        name: "links",
        path: "/about/links",
        description: "links_description"
        // 翻译键
      }
    ]
  }
];
const _sfc_main$8 = /* @__PURE__ */ defineComponent({
  __name: "products",
  __ssrInlineRender: true,
  props: {
    data: {
      type: Object,
      default: {}
    }
  },
  setup(__props) {
    const localePath = useLocalePath();
    useRouter();
    useRoute();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_1$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex gap-x-8 h-[226px] p-6 bg-gradient-to-r from-blue-100 to-indigo-100" }, _attrs))} data-v-7e8d3dc6><div class="left w-[300px] h-full bg-gradient-to-br from-blue-600/30 to-indigo-500/30 backdrop-blur-md shadow-xl rounded-lg p-6 flex flex-col justify-center items-start relative overflow-hidden transform transition-all duration-500 ease-in-out hover:scale-105 hover:shadow-2xl" data-v-7e8d3dc6><div class="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 to-indigo-500 animate-pulse" data-v-7e8d3dc6></div><h2 class="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-500 text-transparent bg-clip-text mb-4 relative z-10 animate-fade-in-down" data-v-7e8d3dc6>${ssrInterpolate(_ctx.$t(__props.data.name))}</h2><p class="text-gray-100 text-base relative z-10 animate-fade-in-up delay-200" data-v-7e8d3dc6>${ssrInterpolate(_ctx.$t(__props.data.description) || _ctx.$t("default_parent_description"))}</p></div><div class="right flex-[5] overflow-y-auto grid grid-cols-2 gap-6 p-4" data-v-7e8d3dc6><!--[-->`);
      ssrRenderList(__props.data.children, (child, index) => {
        _push(`<div class="card bg-white/80 backdrop-blur-sm border border-blue-200/50 shadow-md rounded-lg p-4 relative transform transition-all duration-500 ease-in-out hover:shadow-2xl hover:-translate-y-2 hover:bg-gradient-to-br from-blue-100/50 to-indigo-100/50 animate-slide-in-right cursor-pointer" style="${ssrRenderStyle({ animationDelay: `${index * 150}ms` })}" data-v-7e8d3dc6>`);
        if (index === 0) {
          _push(`<div class="absolute -top-3 left-4 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs px-2 py-1 rounded-full shadow-md z-10" data-v-7e8d3dc6>${ssrInterpolate(_ctx.$t("hot_recommendation"))}</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<h3 class="text-lg font-semibold text-gray-800 mb-2" data-v-7e8d3dc6>${ssrInterpolate(_ctx.$t(child.name))}</h3><p class="text-gray-600 text-sm mb-4" data-v-7e8d3dc6>${ssrInterpolate(_ctx.$t(child.description) || _ctx.$t("default_child_description"))}</p><div class="flex flex-col sm:flex-row gap-2" data-v-7e8d3dc6>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)(child.path),
          class: "bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-indigo-600 transition-colors duration-300 text-sm text-center"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`\u7ACB\u5373\u8D2D\u4E70 `);
            } else {
              return [
                createTextVNode("\u7ACB\u5373\u8D2D\u4E70 ")
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(`</div></div>`);
      });
      _push(`<!--]--></div></div>`);
    };
  }
});
const _sfc_setup$8 = _sfc_main$8.setup;
_sfc_main$8.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/PcMenuModule/products.vue");
  return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
const Products = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["__scopeId", "data-v-7e8d3dc6"]]);
const _sfc_main$7 = /* @__PURE__ */ defineComponent({
  __name: "solutions",
  __ssrInlineRender: true,
  props: {
    data: {
      type: Object,
      default: () => {
      }
    }
  },
  setup(__props) {
    const localePath = useLocalePath();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_1$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex gap-x-8 h-[360px] p-6 bg-gradient-to-r from-blue-100 to-indigo-100" }, _attrs))} data-v-55f3c89a><div class="left w-[300px] h-full bg-gradient-to-br from-blue-600/30 to-indigo-500/30 backdrop-blur-md shadow-xl rounded-lg p-6 flex flex-col justify-center items-start relative overflow-hidden transform transition-all duration-500 ease-in-out hover:scale-105 hover:shadow-2xl" data-v-55f3c89a><div class="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 to-indigo-500 animate-pulse" data-v-55f3c89a></div><h2 class="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-500 text-transparent bg-clip-text mb-4 relative z-10 animate-fade-in-down" data-v-55f3c89a>${ssrInterpolate(_ctx.$t(__props.data.name))}</h2><p class="text-gray-100 text-base relative z-10 animate-fade-in-up delay-200" data-v-55f3c89a>${ssrInterpolate(_ctx.$t(__props.data.description) || "Explore our innovative services and solutions.")}</p></div><div class="right flex-[5] overflow-y-auto grid grid-cols-2 gap-6 p-4" data-v-55f3c89a><!--[-->`);
      ssrRenderList(__props.data.children, (child, index) => {
        _push(`<div class="card bg-white/80 backdrop-blur-sm border border-blue-200/50 shadow-md rounded-lg p-4 relative transform transition-all duration-500 ease-in-out hover:shadow-2xl hover:-translate-y-2 hover:bg-gradient-to-br from-blue-100/50 to-indigo-100/50 animate-slide-in-right" style="${ssrRenderStyle({ animationDelay: `${index * 150}ms` })}" data-v-55f3c89a>`);
        if (index === 0) {
          _push(`<div class="absolute -top-3 left-4 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs px-2 py-1 rounded-full shadow-md z-10" data-v-55f3c89a>${ssrInterpolate(_ctx.$t("hot_recommendation"))}</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<h3 class="text-lg font-semibold text-gray-800 mb-2" data-v-55f3c89a>${ssrInterpolate(_ctx.$t(child.name))}</h3><p class="text-gray-600 text-sm mb-4" data-v-55f3c89a>${ssrInterpolate(_ctx.$t(child.description) || "Stable and efficient cloud services.")}</p><div class="flex flex-col sm:flex-row gap-2" data-v-55f3c89a>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)(child.path),
          class: "text-blue-600 font-semibold hover:text-indigo-600 transition-colors duration-300 text-sm"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("product_details"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("product_details")), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)(child.path),
          class: "text-blue-600 font-semibold hover:text-indigo-600 transition-colors duration-300 text-sm"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("help_docs"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("help_docs")), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)(child.path),
          class: "bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-indigo-600 transition-colors duration-300 text-sm text-center"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("console"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("console")), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(`</div></div>`);
      });
      _push(`<!--]--></div></div>`);
    };
  }
});
const _sfc_setup$7 = _sfc_main$7.setup;
_sfc_main$7.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/PcMenuModule/solutions.vue");
  return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
const Solutions = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["__scopeId", "data-v-55f3c89a"]]);
const _sfc_main$6 = /* @__PURE__ */ defineComponent({
  __name: "services",
  __ssrInlineRender: true,
  props: {
    data: {
      type: Object,
      default: {}
    }
  },
  setup(__props) {
    const localePath = useLocalePath();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_1$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex gap-x-8 h-[240px] p-6 bg-gradient-to-r from-blue-100 to-indigo-100" }, _attrs))} data-v-07420f97><div class="left w-[300px] h-full bg-gradient-to-br from-blue-600/30 to-indigo-500/30 backdrop-blur-md shadow-xl rounded-lg p-6 flex flex-col justify-center items-start relative overflow-hidden transform transition-all duration-500 ease-in-out hover:scale-105 hover:shadow-2xl" data-v-07420f97><div class="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 to-indigo-500 animate-pulse" data-v-07420f97></div><h2 class="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-500 text-transparent bg-clip-text mb-4 relative z-10 animate-fade-in-down" data-v-07420f97>${ssrInterpolate(_ctx.$t(__props.data.name))}</h2><p class="text-gray-100 text-base relative z-10 animate-fade-in-up delay-200" data-v-07420f97>${ssrInterpolate(_ctx.$t(__props.data.description) || _ctx.$t("default_parent_description"))}</p></div><div class="right flex-[5] overflow-y-auto grid grid-cols-2 gap-6 p-4" data-v-07420f97><!--[-->`);
      ssrRenderList(__props.data.children, (child, index) => {
        _push(`<div class="card bg-white/80 backdrop-blur-sm border border-blue-200/50 shadow-md rounded-lg p-4 relative transform transition-all duration-500 ease-in-out hover:shadow-2xl hover:-translate-y-2 hover:bg-gradient-to-br from-blue-100/50 to-indigo-100/50 animate-slide-in-right" style="${ssrRenderStyle({ animationDelay: `${index * 150}ms` })}" data-v-07420f97>`);
        if (index === 0) {
          _push(`<div class="absolute -top-3 left-4 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs px-2 py-1 rounded-full shadow-md z-10" data-v-07420f97>${ssrInterpolate(_ctx.$t("hot_recommendation"))}</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<h3 class="text-lg font-semibold text-gray-800 mb-2" data-v-07420f97>${ssrInterpolate(_ctx.$t(child.name))}</h3><p class="text-gray-600 text-sm mb-4" data-v-07420f97>${ssrInterpolate(_ctx.$t(child.description) || _ctx.$t("default_child_description"))}</p><div class="flex flex-col sm:flex-row gap-2" data-v-07420f97>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)(child.path),
          class: "text-blue-600 font-semibold hover:text-indigo-600 transition-colors duration-300 text-sm"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("product_details"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("product_details")), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)(child.path),
          class: "text-blue-600 font-semibold hover:text-indigo-600 transition-colors duration-300 text-sm"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("help_docs"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("help_docs")), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)(child.path),
          class: "bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-indigo-600 transition-colors duration-300 text-sm text-center"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("console"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("console")), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(`</div></div>`);
      });
      _push(`<!--]--></div></div>`);
    };
  }
});
const _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/PcMenuModule/services.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
const Services = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["__scopeId", "data-v-07420f97"]]);
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  __name: "partnerships",
  __ssrInlineRender: true,
  props: {
    data: {
      type: Object,
      default: () => {
      }
    }
  },
  setup(__props) {
    useLocaleRouter();
    const localePath = useLocalePath();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_1$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex gap-x-8 h-[230px] p-6 bg-gradient-to-r from-blue-100 to-indigo-100" }, _attrs))} data-v-734813ac><div class="left w-[300px] h-full bg-gradient-to-br from-blue-600/30 to-indigo-500/30 backdrop-blur-md shadow-xl rounded-lg p-6 flex flex-col justify-center items-start relative overflow-hidden transform transition-all duration-500 ease-in-out hover:scale-105 hover:shadow-2xl" data-v-734813ac><div class="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 to-indigo-500 animate-pulse" data-v-734813ac></div><h2 class="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-500 text-transparent bg-clip-text mb-4 relative z-10 animate-fade-in-down" data-v-734813ac>${ssrInterpolate(_ctx.$t(__props.data.name))}</h2><p class="text-gray-100 text-base relative z-10 animate-fade-in-up delay-200" data-v-734813ac>${ssrInterpolate(_ctx.$t(__props.data.description) || _ctx.$t("default_parent_description"))}</p></div><div class="right flex-[5] overflow-y-auto grid grid-cols-2 gap-6 p-4" data-v-734813ac><!--[-->`);
      ssrRenderList(__props.data.children, (child, index) => {
        _push(`<div class="card bg-white/80 backdrop-blur-sm border border-blue-200/50 shadow-md rounded-lg p-4 relative transform transition-all duration-500 ease-in-out hover:shadow-2xl hover:-translate-y-2 hover:bg-gradient-to-br from-blue-100/50 to-indigo-100/50 animate-slide-in-right" style="${ssrRenderStyle({ animationDelay: `${index * 150}ms` })}" data-v-734813ac>`);
        if (index === 0) {
          _push(`<div class="absolute -top-3 left-4 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs px-2 py-1 rounded-full shadow-md z-10" data-v-734813ac>${ssrInterpolate(_ctx.$t("hot_recommendation"))}</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<h3 class="text-lg font-semibold text-gray-800 mb-2" data-v-734813ac>${ssrInterpolate(_ctx.$t(child.name))}</h3><p class="text-gray-600 text-sm mb-4" data-v-734813ac>${ssrInterpolate(_ctx.$t(child.description) || _ctx.$t("default_child_description"))}</p><div class="flex flex-col sm:flex-row gap-2" data-v-734813ac>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)(child.path),
          class: "text-blue-600 font-semibold hover:text-indigo-600 transition-colors duration-300 text-sm"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("product_details"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("product_details")), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)(child.path),
          class: "text-blue-600 font-semibold hover:text-indigo-600 transition-colors duration-300 text-sm"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("help_docs"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("help_docs")), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)(child.path),
          class: "bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-indigo-600 transition-colors duration-300 text-sm text-center"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("console"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("console")), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(`</div></div>`);
      });
      _push(`<!--]--></div></div>`);
    };
  }
});
const _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/PcMenuModule/partnerships.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
const Partnerships = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["__scopeId", "data-v-734813ac"]]);
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "about",
  __ssrInlineRender: true,
  props: {
    data: {
      type: Object,
      default: {}
    }
  },
  setup(__props) {
    useLocaleRouter();
    const localePath = useLocalePath();
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_1$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex gap-x-8 h-[360px] p-6 bg-gradient-to-r from-blue-100 to-indigo-100" }, _attrs))} data-v-8e378248><div class="left w-[300px] h-full bg-gradient-to-br from-blue-600/30 to-indigo-500/30 backdrop-blur-md shadow-xl rounded-lg p-6 flex flex-col justify-center items-start relative overflow-hidden transform transition-all duration-500 ease-in-out hover:scale-105 hover:shadow-2xl" data-v-8e378248><div class="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 to-indigo-500 animate-pulse" data-v-8e378248></div><h2 class="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-500 text-transparent bg-clip-text mb-4 relative z-10 animate-fade-in-down" data-v-8e378248>${ssrInterpolate(_ctx.$t(__props.data.name))}</h2><p class="text-gray-100 text-base relative z-10 animate-fade-in-up delay-200" data-v-8e378248>${ssrInterpolate(_ctx.$t(__props.data.description) || _ctx.$t("default_parent_description"))}</p></div><div class="right flex-[5] overflow-y-auto grid grid-cols-2 gap-6 p-4" data-v-8e378248><!--[-->`);
      ssrRenderList(__props.data.children, (child, index) => {
        _push(`<div class="card bg-white/80 backdrop-blur-sm border border-blue-200/50 shadow-md rounded-lg p-4 relative transform transition-all duration-500 ease-in-out hover:shadow-2xl hover:-translate-y-2 hover:bg-gradient-to-br from-blue-100/50 to-indigo-100/50 animate-slide-in-right" style="${ssrRenderStyle({ animationDelay: `${index * 150}ms` })}" data-v-8e378248>`);
        if (index === 0) {
          _push(`<div class="absolute -top-3 left-4 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs px-2 py-1 rounded-full shadow-md z-10" data-v-8e378248>${ssrInterpolate(_ctx.$t("hot_recommendation"))}</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<h3 class="text-lg font-semibold text-gray-800 mb-2" data-v-8e378248>${ssrInterpolate(_ctx.$t(child.name))}</h3><p class="text-gray-600 text-sm mb-4" data-v-8e378248>${ssrInterpolate(_ctx.$t(child.description) || _ctx.$t("default_child_description"))}</p><div class="flex flex-col sm:flex-row gap-2" data-v-8e378248>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)(child.path),
          class: "text-blue-600 font-semibold hover:text-indigo-600 transition-colors duration-300 text-sm"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("product_details"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("product_details")), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)(child.path),
          class: "text-blue-600 font-semibold hover:text-indigo-600 transition-colors duration-300 text-sm"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("help_docs"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("help_docs")), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)(child.path),
          class: "bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-indigo-600 transition-colors duration-300 text-sm text-center"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("console"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("console")), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(`</div></div>`);
      });
      _push(`<!--]--></div></div>`);
    };
  }
});
const _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/PcMenuModule/about.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
const About = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["__scopeId", "data-v-8e378248"]]);
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "PcMenu",
  __ssrInlineRender: true,
  setup(__props) {
    const login = loginStore();
    const localePath = useLocalePath();
    const { myPush } = useLocaleRouter();
    const userInfo = computed(() => useState("userInfo").value);
    useRoute();
    useI18n();
    const switchLocalePath = useSwitchLocalePath();
    useRouter();
    const switchLocale = async (newLocale) => {
      const path = switchLocalePath(newLocale);
      await navigateTo(path);
      console.log(`\u8BED\u8A00\u5207\u6362\u81F3: ${newLocale}, \u8DF3\u8F6C\u8DEF\u5F84: ${path}`);
    };
    const toConsole = () => {
      var _a;
      if (useCookie("token").value === "") {
        (_a = (void 0).$message) == null ? void 0 : _a.warning("\u8BF7\u5148\u767B\u5F55");
        myPush("/login");
      } else {
        myPush("/console");
      }
    };
    const getDom = (item) => {
      console.log(item);
      if (item.name === "products") {
        return h(Products);
      } else if (item.name === "solutions") {
        return h(Solutions);
      } else if (item.name === "services") {
        return h(Services);
      } else if (item.name === "partnerships") {
        return h(Partnerships);
      } else if (item.name === "about") {
        return h(About);
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_1$1;
      const _component_el_scrollbar = ElScrollbar;
      const _component_el_dropdown = ElDropdown;
      const _component_Icon = __nuxt_component_1$2;
      const _component_el_dropdown_menu = ElDropdownMenu;
      const _component_el_dropdown_item = ElDropdownItem;
      const _component_ElButton = ElButton;
      const _component_el_avatar = ElAvatar;
      const _component_el_divider = ElDivider;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex items-center w-full h-full gap-x-16" }, _attrs))} data-v-d916ad44><div class="left flex-[5.4] relative" data-v-d916ad44><ul class="grid grid-cols-6 gap-2" data-v-d916ad44><!--[-->`);
      ssrRenderList(unref(menuData), (item, index) => {
        _push(`<li class="menu-item relative group" data-v-d916ad44>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)("/"),
          class: "menu-link font-bold text-[16px] text-[#000] hover:text-blue-500",
          "aria-label": `${("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME")}\u9996\u9875`
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t(item.name))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t(item.name)), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
        if (item.children && item.children.length > 0) {
          _push(`<div class="dropdown-box cursor-pointer fixed left-0 rounded-b-lg overflow-hidden z-50"${ssrRenderAttr("aria-labelledby", `submenu-${index}`)} data-v-d916ad44><div class="dropdown-content p-4" data-v-d916ad44>`);
          _push(ssrRenderComponent(_component_el_scrollbar, {
            height: "410px",
            class: "px-4 md:px-16"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                ssrRenderVNode(_push2, createVNode(resolveDynamicComponent(getDom(item)), { data: item }, null), _parent2, _scopeId);
              } else {
                return [
                  (openBlock(), createBlock(resolveDynamicComponent(getDom(item)), { data: item }, null, 8, ["data"]))
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`</div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</li>`);
      });
      _push(`<!--]--></ul></div><div class="right flex-[2] flex justify-end gap-x-6 items-center" data-v-d916ad44>`);
      _push(ssrRenderComponent(_component_el_dropdown, {
        trigger: "click",
        class: "relative",
        "aria-label": "\u8BED\u8A00\u9009\u62E9\u83DC\u5355"
      }, {
        dropdown: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_el_dropdown_menu, { class: "mt-2 p-1 bg-white shadow-md rounded-lg border border-gray-100" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_dropdown_item, {
                    onClick: ($event) => switchLocale("zh"),
                    class: "text-sm text-gray-700 hover:bg-blue-50 px-4 py-2 rounded",
                    "aria-label": "\u5207\u6362\u5230\u7B80\u4F53\u4E2D\u6587"
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(` \u7B80\u4F53\u4E2D\u6587 `);
                      } else {
                        return [
                          createTextVNode(" \u7B80\u4F53\u4E2D\u6587 ")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_el_dropdown_item, {
                    onClick: ($event) => switchLocale("zh-TW"),
                    class: "text-sm text-gray-700 hover:bg-blue-50 px-4 py-2 rounded",
                    "aria-label": "\u5207\u6362\u5230\u7E41\u9AD4\u4E2D\u6587"
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(` \u7E41\u9AD4\u4E2D\u6587 `);
                      } else {
                        return [
                          createTextVNode(" \u7E41\u9AD4\u4E2D\u6587 ")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_component_el_dropdown_item, {
                    onClick: ($event) => switchLocale("en"),
                    class: "text-sm text-gray-700 hover:bg-blue-50 px-4 py-2 rounded",
                    "aria-label": "Switch to English"
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(` English `);
                      } else {
                        return [
                          createTextVNode(" English ")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_component_el_dropdown_item, {
                      onClick: ($event) => switchLocale("zh"),
                      class: "text-sm text-gray-700 hover:bg-blue-50 px-4 py-2 rounded",
                      "aria-label": "\u5207\u6362\u5230\u7B80\u4F53\u4E2D\u6587"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" \u7B80\u4F53\u4E2D\u6587 ")
                      ]),
                      _: 1
                    }, 8, ["onClick"]),
                    createVNode(_component_el_dropdown_item, {
                      onClick: ($event) => switchLocale("zh-TW"),
                      class: "text-sm text-gray-700 hover:bg-blue-50 px-4 py-2 rounded",
                      "aria-label": "\u5207\u6362\u5230\u7E41\u9AD4\u4E2D\u6587"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" \u7E41\u9AD4\u4E2D\u6587 ")
                      ]),
                      _: 1
                    }, 8, ["onClick"]),
                    createVNode(_component_el_dropdown_item, {
                      onClick: ($event) => switchLocale("en"),
                      class: "text-sm text-gray-700 hover:bg-blue-50 px-4 py-2 rounded",
                      "aria-label": "Switch to English"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" English ")
                      ]),
                      _: 1
                    }, 8, ["onClick"])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_el_dropdown_menu, { class: "mt-2 p-1 bg-white shadow-md rounded-lg border border-gray-100" }, {
                default: withCtx(() => [
                  createVNode(_component_el_dropdown_item, {
                    onClick: ($event) => switchLocale("zh"),
                    class: "text-sm text-gray-700 hover:bg-blue-50 px-4 py-2 rounded",
                    "aria-label": "\u5207\u6362\u5230\u7B80\u4F53\u4E2D\u6587"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(" \u7B80\u4F53\u4E2D\u6587 ")
                    ]),
                    _: 1
                  }, 8, ["onClick"]),
                  createVNode(_component_el_dropdown_item, {
                    onClick: ($event) => switchLocale("zh-TW"),
                    class: "text-sm text-gray-700 hover:bg-blue-50 px-4 py-2 rounded",
                    "aria-label": "\u5207\u6362\u5230\u7E41\u9AD4\u4E2D\u6587"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(" \u7E41\u9AD4\u4E2D\u6587 ")
                    ]),
                    _: 1
                  }, 8, ["onClick"]),
                  createVNode(_component_el_dropdown_item, {
                    onClick: ($event) => switchLocale("en"),
                    class: "text-sm text-gray-700 hover:bg-blue-50 px-4 py-2 rounded",
                    "aria-label": "Switch to English"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(" English ")
                    ]),
                    _: 1
                  }, 8, ["onClick"])
                ]),
                _: 1
              })
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="el-dropdown-link text-[16px] font-bold text-gray-800 cursor-pointer px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-all duration-300 flex items-center gap-1.5 shadow-sm" data-v-d916ad44${_scopeId}>${ssrInterpolate(_ctx.$t("language"))} `);
            _push2(ssrRenderComponent(_component_Icon, {
              name: "mdi:chevron-down",
              class: "w-4 h-4 text-gray-600"
            }, null, _parent2, _scopeId));
            _push2(`</span>`);
          } else {
            return [
              createVNode("span", { class: "el-dropdown-link text-[16px] font-bold text-gray-800 cursor-pointer px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-all duration-300 flex items-center gap-1.5 shadow-sm" }, [
                createTextVNode(toDisplayString(_ctx.$t("language")) + " ", 1),
                createVNode(_component_Icon, {
                  name: "mdi:chevron-down",
                  class: "w-4 h-4 text-gray-600"
                })
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_ElButton, {
        onClick: toConsole,
        link: "",
        class: "!text-[16px] font-bold !text-[#000] hover:!text-blue-500",
        "aria-label": "\u8BBF\u95EE\u63A7\u5236\u53F0"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("console"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("console")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      if (("useCookie" in _ctx ? _ctx.useCookie : unref(useCookie))("token").value !== "") {
        _push(ssrRenderComponent(_component_el_dropdown, {
          class: "relative",
          trigger: "click",
          "aria-label": "\u7528\u6237\u83DC\u5355"
        }, {
          dropdown: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_el_dropdown_menu, { class: "w-64 p-2 bg-white shadow-lg rounded-md" }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(ssrRenderComponent(_component_el_dropdown_item, {
                      class: "flex items-center gap-2 p-2 hover:bg-gray-50",
                      "aria-label": "\u7528\u6237\u4FE1\u606F"
                    }, {
                      default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                        var _a, _b, _c, _d;
                        if (_push4) {
                          _push4(ssrRenderComponent(_component_el_avatar, {
                            size: 40,
                            src: "https://api.dicebear.com/9.x/pixel-art/svg?seed=John",
                            alt: "\u7528\u6237\u5934\u50CF"
                          }, null, _parent4, _scopeId3));
                          _push4(`<div class="flex flex-col" data-v-d916ad44${_scopeId3}><span class="text-sm font-semibold text-gray-800" data-v-d916ad44${_scopeId3}>${ssrInterpolate((_a = unref(userInfo)) == null ? void 0 : _a.name)}</span><span class="text-xs text-gray-500" data-v-d916ad44${_scopeId3}>\u7535\u8BDD\u53F7\u7801\uFF1A${ssrInterpolate(((_b = unref(userInfo)) == null ? void 0 : _b.phone) || "\u672A\u7ED1\u5B9A")}</span></div>`);
                        } else {
                          return [
                            createVNode(_component_el_avatar, {
                              size: 40,
                              src: "https://api.dicebear.com/9.x/pixel-art/svg?seed=John",
                              alt: "\u7528\u6237\u5934\u50CF"
                            }),
                            createVNode("div", { class: "flex flex-col" }, [
                              createVNode("span", { class: "text-sm font-semibold text-gray-800" }, toDisplayString((_c = unref(userInfo)) == null ? void 0 : _c.name), 1),
                              createVNode("span", { class: "text-xs text-gray-500" }, "\u7535\u8BDD\u53F7\u7801\uFF1A" + toDisplayString(((_d = unref(userInfo)) == null ? void 0 : _d.phone) || "\u672A\u7ED1\u5B9A"), 1)
                            ])
                          ];
                        }
                      }),
                      _: 1
                    }, _parent3, _scopeId2));
                    _push3(ssrRenderComponent(_component_el_divider, { class: "!my-3" }, null, _parent3, _scopeId2));
                    _push3(ssrRenderComponent(_component_el_dropdown_item, { class: "flex items-center gap-2 p-2 hover:bg-gray-50" }, {
                      default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                        var _a, _b;
                        if (_push4) {
                          _push4(ssrRenderComponent(_component_Icon, {
                            name: "mdi:account",
                            class: "text-gray-600"
                          }, null, _parent4, _scopeId3));
                          _push4(`<span class="text-sm text-gray-700" data-v-d916ad44${_scopeId3}> \u8D26\u6237\u4FE1\u606F\uFF1A${ssrInterpolate(((_a = unref(userInfo)) == null ? void 0 : _a.realNameVerified) === "1" ? "\u5DF2\u5B9E\u540D" : "\u672A\u5B9E\u540D")}</span>`);
                        } else {
                          return [
                            createVNode(_component_Icon, {
                              name: "mdi:account",
                              class: "text-gray-600"
                            }),
                            createVNode("span", { class: "text-sm text-gray-700" }, " \u8D26\u6237\u4FE1\u606F\uFF1A" + toDisplayString(((_b = unref(userInfo)) == null ? void 0 : _b.realNameVerified) === "1" ? "\u5DF2\u5B9E\u540D" : "\u672A\u5B9E\u540D"), 1)
                          ];
                        }
                      }),
                      _: 1
                    }, _parent3, _scopeId2));
                    _push3(ssrRenderComponent(_component_el_dropdown_item, {
                      class: "flex items-center gap-2 p-2 hover:bg-gray-50",
                      onClick: unref(login).logout,
                      "aria-label": "\u9000\u51FA\u767B\u5F55"
                    }, {
                      default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(ssrRenderComponent(_component_Icon, {
                            name: "mdi:logout",
                            class: "text-red-500"
                          }, null, _parent4, _scopeId3));
                          _push4(`<span class="text-sm text-red-500" data-v-d916ad44${_scopeId3}>${ssrInterpolate(_ctx.$t("logout"))}</span>`);
                        } else {
                          return [
                            createVNode(_component_Icon, {
                              name: "mdi:logout",
                              class: "text-red-500"
                            }),
                            createVNode("span", { class: "text-sm text-red-500" }, toDisplayString(_ctx.$t("logout")), 1)
                          ];
                        }
                      }),
                      _: 1
                    }, _parent3, _scopeId2));
                  } else {
                    return [
                      createVNode(_component_el_dropdown_item, {
                        class: "flex items-center gap-2 p-2 hover:bg-gray-50",
                        "aria-label": "\u7528\u6237\u4FE1\u606F"
                      }, {
                        default: withCtx(() => {
                          var _a, _b;
                          return [
                            createVNode(_component_el_avatar, {
                              size: 40,
                              src: "https://api.dicebear.com/9.x/pixel-art/svg?seed=John",
                              alt: "\u7528\u6237\u5934\u50CF"
                            }),
                            createVNode("div", { class: "flex flex-col" }, [
                              createVNode("span", { class: "text-sm font-semibold text-gray-800" }, toDisplayString((_a = unref(userInfo)) == null ? void 0 : _a.name), 1),
                              createVNode("span", { class: "text-xs text-gray-500" }, "\u7535\u8BDD\u53F7\u7801\uFF1A" + toDisplayString(((_b = unref(userInfo)) == null ? void 0 : _b.phone) || "\u672A\u7ED1\u5B9A"), 1)
                            ])
                          ];
                        }),
                        _: 1
                      }),
                      createVNode(_component_el_divider, { class: "!my-3" }),
                      createVNode(_component_el_dropdown_item, { class: "flex items-center gap-2 p-2 hover:bg-gray-50" }, {
                        default: withCtx(() => {
                          var _a;
                          return [
                            createVNode(_component_Icon, {
                              name: "mdi:account",
                              class: "text-gray-600"
                            }),
                            createVNode("span", { class: "text-sm text-gray-700" }, " \u8D26\u6237\u4FE1\u606F\uFF1A" + toDisplayString(((_a = unref(userInfo)) == null ? void 0 : _a.realNameVerified) === "1" ? "\u5DF2\u5B9E\u540D" : "\u672A\u5B9E\u540D"), 1)
                          ];
                        }),
                        _: 1
                      }),
                      createVNode(_component_el_dropdown_item, {
                        class: "flex items-center gap-2 p-2 hover:bg-gray-50",
                        onClick: unref(login).logout,
                        "aria-label": "\u9000\u51FA\u767B\u5F55"
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_Icon, {
                            name: "mdi:logout",
                            class: "text-red-500"
                          }),
                          createVNode("span", { class: "text-sm text-red-500" }, toDisplayString(_ctx.$t("logout")), 1)
                        ]),
                        _: 1
                      }, 8, ["onClick"])
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              return [
                createVNode(_component_el_dropdown_menu, { class: "w-64 p-2 bg-white shadow-lg rounded-md" }, {
                  default: withCtx(() => [
                    createVNode(_component_el_dropdown_item, {
                      class: "flex items-center gap-2 p-2 hover:bg-gray-50",
                      "aria-label": "\u7528\u6237\u4FE1\u606F"
                    }, {
                      default: withCtx(() => {
                        var _a, _b;
                        return [
                          createVNode(_component_el_avatar, {
                            size: 40,
                            src: "https://api.dicebear.com/9.x/pixel-art/svg?seed=John",
                            alt: "\u7528\u6237\u5934\u50CF"
                          }),
                          createVNode("div", { class: "flex flex-col" }, [
                            createVNode("span", { class: "text-sm font-semibold text-gray-800" }, toDisplayString((_a = unref(userInfo)) == null ? void 0 : _a.name), 1),
                            createVNode("span", { class: "text-xs text-gray-500" }, "\u7535\u8BDD\u53F7\u7801\uFF1A" + toDisplayString(((_b = unref(userInfo)) == null ? void 0 : _b.phone) || "\u672A\u7ED1\u5B9A"), 1)
                          ])
                        ];
                      }),
                      _: 1
                    }),
                    createVNode(_component_el_divider, { class: "!my-3" }),
                    createVNode(_component_el_dropdown_item, { class: "flex items-center gap-2 p-2 hover:bg-gray-50" }, {
                      default: withCtx(() => {
                        var _a;
                        return [
                          createVNode(_component_Icon, {
                            name: "mdi:account",
                            class: "text-gray-600"
                          }),
                          createVNode("span", { class: "text-sm text-gray-700" }, " \u8D26\u6237\u4FE1\u606F\uFF1A" + toDisplayString(((_a = unref(userInfo)) == null ? void 0 : _a.realNameVerified) === "1" ? "\u5DF2\u5B9E\u540D" : "\u672A\u5B9E\u540D"), 1)
                        ];
                      }),
                      _: 1
                    }),
                    createVNode(_component_el_dropdown_item, {
                      class: "flex items-center gap-2 p-2 hover:bg-gray-50",
                      onClick: unref(login).logout,
                      "aria-label": "\u9000\u51FA\u767B\u5F55"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_Icon, {
                          name: "mdi:logout",
                          class: "text-red-500"
                        }),
                        createVNode("span", { class: "text-sm text-red-500" }, toDisplayString(_ctx.$t("logout")), 1)
                      ]),
                      _: 1
                    }, 8, ["onClick"])
                  ]),
                  _: 1
                })
              ];
            }
          }),
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            var _a, _b;
            if (_push2) {
              _push2(`<div class="flex items-center gap-2 cursor-pointer p-2 hover:bg-gray-100 rounded" data-v-d916ad44${_scopeId}>`);
              _push2(ssrRenderComponent(_component_el_avatar, {
                size: 36,
                src: "https://api.dicebear.com/9.x/pixel-art/svg?seed=John",
                alt: "\u7528\u6237\u5934\u50CF"
              }, null, _parent2, _scopeId));
              _push2(`<span class="text-sm font-medium text-gray-700" data-v-d916ad44${_scopeId}>${ssrInterpolate((_a = unref(userInfo)) == null ? void 0 : _a.account)}</span>`);
              _push2(ssrRenderComponent(_component_Icon, {
                name: "mdi:chevron-down",
                class: "text-gray-500"
              }, null, _parent2, _scopeId));
              _push2(`</div>`);
            } else {
              return [
                createVNode("div", { class: "flex items-center gap-2 cursor-pointer p-2 hover:bg-gray-100 rounded" }, [
                  createVNode(_component_el_avatar, {
                    size: 36,
                    src: "https://api.dicebear.com/9.x/pixel-art/svg?seed=John",
                    alt: "\u7528\u6237\u5934\u50CF"
                  }),
                  createVNode("span", { class: "text-sm font-medium text-gray-700" }, toDisplayString((_b = unref(userInfo)) == null ? void 0 : _b.account), 1),
                  createVNode(_component_Icon, {
                    name: "mdi:chevron-down",
                    class: "text-gray-500"
                  })
                ])
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      if (("useCookie" in _ctx ? _ctx.useCookie : unref(useCookie))("token").value === "") {
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)("/login"),
          class: "inline-block"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_ElButton, {
                link: "",
                type: "primary",
                class: "!text-[16px] font-bold !text-[#000] hover:!text-blue-500 transition-colors",
                "aria-label": "\u767B\u5F55"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(_ctx.$t("login"))}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(_ctx.$t("login")), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              return [
                createVNode(_component_ElButton, {
                  link: "",
                  type: "primary",
                  class: "!text-[16px] font-bold !text-[#000] hover:!text-blue-500 transition-colors",
                  "aria-label": "\u767B\u5F55"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(_ctx.$t("login")), 1)
                  ]),
                  _: 1
                })
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      if (("useCookie" in _ctx ? _ctx.useCookie : unref(useCookie))("token").value === "") {
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)("/regist"),
          class: "inline-block"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_ElButton, {
                type: "primary",
                class: "min-h-[36px]",
                "aria-label": "\u6CE8\u518C"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<span class="!text-[16px] font-bold" data-v-d916ad44${_scopeId2}>${ssrInterpolate(_ctx.$t("register"))}</span>`);
                  } else {
                    return [
                      createVNode("span", { class: "!text-[16px] font-bold" }, toDisplayString(_ctx.$t("register")), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              return [
                createVNode(_component_ElButton, {
                  type: "primary",
                  class: "min-h-[36px]",
                  "aria-label": "\u6CE8\u518C"
                }, {
                  default: withCtx(() => [
                    createVNode("span", { class: "!text-[16px] font-bold" }, toDisplayString(_ctx.$t("register")), 1)
                  ]),
                  _: 1
                })
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/PcMenu.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const __nuxt_component_5 = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-d916ad44"]]);
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "Sidebar",
  __ssrInlineRender: true,
  setup(__props) {
    const { myPush } = useLocaleRouter();
    const getIcon = (name) => {
      const iconMap = {
        home: "uil:home",
        products: "uil:cube",
        cloud_server: "uil:server",
        solutions: "uil:lightbulb-alt",
        web_solutions: "uil:web-grid",
        finance_solutions: "uil:university",
        ecommerce_solutions: "uil:shopping-cart",
        mobile_solutions: "uil:mobile-android",
        gaming_solutions: "fa-solid:gamepad",
        services: "uil:shield-check",
        support: "uil:shield-check",
        docs: "uil:book-open",
        tickets: "uil:clipboard-notes",
        announcements: "uil:megaphone",
        partnerships: "uil:users-alt",
        cps: "uil:money-stack",
        agents: "uil:user-arrows",
        about: "uil:info-circle",
        intro: "uil:building",
        contact: "uil:phone",
        links: "uil:link"
      };
      return iconMap[name] || "uil:circle";
    };
    const handleOpen = (key, keyPath) => {
      console.log("Menu opened:", key, keyPath);
    };
    const handleClose = (key, keyPath) => {
      console.log("Menu closed:", key, keyPath);
    };
    const handleSelect = (item) => {
      console.log(item);
      myPush(item);
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_el_menu = ElMenu;
      const _component_el_menu_item = ElMenuItem;
      const _component_el_icon = ElIcon;
      const _component_Icon = __nuxt_component_1$2;
      const _component_el_sub_menu = ElSubMenu;
      const _component_ClientOnly = __nuxt_component_0$1;
      _push(ssrRenderComponent(_component_el_menu, mergeProps({
        "default-active": _ctx.$route.path,
        class: "el-menu-vertical-demo",
        onOpen: handleOpen,
        onClose: handleClose,
        onSelect: handleSelect
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<!--[-->`);
            ssrRenderList(unref(menuData), (menu, index) => {
              _push2(`<!--[-->`);
              if (!menu.children || menu.children.length === 0) {
                _push2(ssrRenderComponent(_component_el_menu_item, {
                  index: menu.path
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(ssrRenderComponent(_component_el_icon, null, {
                        default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                          if (_push4) {
                            _push4(ssrRenderComponent(_component_Icon, {
                              name: getIcon(menu.name)
                            }, null, _parent4, _scopeId3));
                          } else {
                            return [
                              createVNode(_component_Icon, {
                                name: getIcon(menu.name)
                              }, null, 8, ["name"])
                            ];
                          }
                        }),
                        _: 2
                      }, _parent3, _scopeId2));
                      _push3(`<span data-v-35b57b49${_scopeId2}>${ssrInterpolate(_ctx.$t(menu.name))}</span>`);
                    } else {
                      return [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(_component_Icon, {
                              name: getIcon(menu.name)
                            }, null, 8, ["name"])
                          ]),
                          _: 2
                        }, 1024),
                        createVNode("span", null, toDisplayString(_ctx.$t(menu.name)), 1)
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
              } else {
                _push2(ssrRenderComponent(_component_el_sub_menu, {
                  index: menu.path
                }, {
                  title: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(ssrRenderComponent(_component_el_icon, null, {
                        default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                          if (_push4) {
                            _push4(ssrRenderComponent(_component_Icon, {
                              name: getIcon(menu.name)
                            }, null, _parent4, _scopeId3));
                          } else {
                            return [
                              createVNode(_component_Icon, {
                                name: getIcon(menu.name)
                              }, null, 8, ["name"])
                            ];
                          }
                        }),
                        _: 2
                      }, _parent3, _scopeId2));
                      _push3(`<span data-v-35b57b49${_scopeId2}>${ssrInterpolate(_ctx.$t(menu.name))}</span>`);
                    } else {
                      return [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            createVNode(_component_Icon, {
                              name: getIcon(menu.name)
                            }, null, 8, ["name"])
                          ]),
                          _: 2
                        }, 1024),
                        createVNode("span", null, toDisplayString(_ctx.$t(menu.name)), 1)
                      ];
                    }
                  }),
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`<!--[-->`);
                      ssrRenderList(menu.children, (child, childIndex) => {
                        _push3(ssrRenderComponent(_component_el_menu_item, {
                          key: childIndex,
                          index: child.path
                        }, {
                          default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                            if (_push4) {
                              _push4(ssrRenderComponent(_component_el_icon, null, {
                                default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                                  if (_push5) {
                                    _push5(ssrRenderComponent(_component_Icon, {
                                      name: getIcon(child.name)
                                    }, null, _parent5, _scopeId4));
                                  } else {
                                    return [
                                      createVNode(_component_Icon, {
                                        name: getIcon(child.name)
                                      }, null, 8, ["name"])
                                    ];
                                  }
                                }),
                                _: 2
                              }, _parent4, _scopeId3));
                              _push4(`<span data-v-35b57b49${_scopeId3}>${ssrInterpolate(_ctx.$t(child.name))}</span>`);
                            } else {
                              return [
                                createVNode(_component_el_icon, null, {
                                  default: withCtx(() => [
                                    createVNode(_component_Icon, {
                                      name: getIcon(child.name)
                                    }, null, 8, ["name"])
                                  ]),
                                  _: 2
                                }, 1024),
                                createVNode("span", null, toDisplayString(_ctx.$t(child.name)), 1)
                              ];
                            }
                          }),
                          _: 2
                        }, _parent3, _scopeId2));
                      });
                      _push3(`<!--]-->`);
                    } else {
                      return [
                        (openBlock(true), createBlock(Fragment, null, renderList(menu.children, (child, childIndex) => {
                          return openBlock(), createBlock(_component_el_menu_item, {
                            key: childIndex,
                            index: child.path
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_el_icon, null, {
                                default: withCtx(() => [
                                  createVNode(_component_Icon, {
                                    name: getIcon(child.name)
                                  }, null, 8, ["name"])
                                ]),
                                _: 2
                              }, 1024),
                              createVNode("span", null, toDisplayString(_ctx.$t(child.name)), 1)
                            ]),
                            _: 2
                          }, 1032, ["index"]);
                        }), 128))
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
              }
              _push2(`<!--]-->`);
            });
            _push2(`<!--]-->`);
            _push2(ssrRenderComponent(_component_el_menu_item, { index: "/console" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_el_icon, null, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(ssrRenderComponent(_component_ClientOnly, null, {}, _parent4, _scopeId3));
                      } else {
                        return [
                          createVNode(_component_ClientOnly, null, {
                            default: withCtx(() => [
                              createVNode(_component_Icon, { name: "mdi:console" })
                            ]),
                            _: 1
                          })
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(`<span data-v-35b57b49${_scopeId2}>${ssrInterpolate(_ctx.$t("console"))}</span>`);
                } else {
                  return [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(_component_ClientOnly, null, {
                          default: withCtx(() => [
                            createVNode(_component_Icon, { name: "mdi:console" })
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    createVNode("span", null, toDisplayString(_ctx.$t("console")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              (openBlock(true), createBlock(Fragment, null, renderList(unref(menuData), (menu, index) => {
                return openBlock(), createBlock(Fragment, { key: index }, [
                  !menu.children || menu.children.length === 0 ? (openBlock(), createBlock(_component_el_menu_item, {
                    key: 0,
                    index: menu.path
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_icon, null, {
                        default: withCtx(() => [
                          createVNode(_component_Icon, {
                            name: getIcon(menu.name)
                          }, null, 8, ["name"])
                        ]),
                        _: 2
                      }, 1024),
                      createVNode("span", null, toDisplayString(_ctx.$t(menu.name)), 1)
                    ]),
                    _: 2
                  }, 1032, ["index"])) : (openBlock(), createBlock(_component_el_sub_menu, {
                    key: 1,
                    index: menu.path
                  }, {
                    title: withCtx(() => [
                      createVNode(_component_el_icon, null, {
                        default: withCtx(() => [
                          createVNode(_component_Icon, {
                            name: getIcon(menu.name)
                          }, null, 8, ["name"])
                        ]),
                        _: 2
                      }, 1024),
                      createVNode("span", null, toDisplayString(_ctx.$t(menu.name)), 1)
                    ]),
                    default: withCtx(() => [
                      (openBlock(true), createBlock(Fragment, null, renderList(menu.children, (child, childIndex) => {
                        return openBlock(), createBlock(_component_el_menu_item, {
                          key: childIndex,
                          index: child.path
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_icon, null, {
                              default: withCtx(() => [
                                createVNode(_component_Icon, {
                                  name: getIcon(child.name)
                                }, null, 8, ["name"])
                              ]),
                              _: 2
                            }, 1024),
                            createVNode("span", null, toDisplayString(_ctx.$t(child.name)), 1)
                          ]),
                          _: 2
                        }, 1032, ["index"]);
                      }), 128))
                    ]),
                    _: 2
                  }, 1032, ["index"]))
                ], 64);
              }), 128)),
              createVNode(_component_el_menu_item, { index: "/console" }, {
                default: withCtx(() => [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(_component_ClientOnly, null, {
                        default: withCtx(() => [
                          createVNode(_component_Icon, { name: "mdi:console" })
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }),
                  createVNode("span", null, toDisplayString(_ctx.$t("console")), 1)
                ]),
                _: 1
              })
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/Sidebar.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const Sidebar = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-35b57b49"]]);
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "Header",
  __ssrInlineRender: true,
  setup(__props) {
    loginStore();
    const { locale, setLocale } = useI18n();
    const localePath = useLocalePath();
    const switchLocalePath = useSwitchLocalePath();
    const languages = [
      { code: "zh", name: "\u4E2D\u6587" },
      { code: "zh-TW", name: "\u7E41\u9AD4\u4E2D\u6587" },
      { code: "en", name: "English" }
    ];
    let active = ref(false);
    const switchLocale = async (newLocale) => {
      const path = switchLocalePath(newLocale);
      await navigateTo(path);
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_1$1;
      const _component_ElDivider = ElDivider;
      const _component_ElButton = ElButton;
      const _component_el_icon = ElIcon;
      const _component_Icon = __nuxt_component_1$2;
      const _component_PcMenu = __nuxt_component_5;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "h-[60px] xl:h-[67.8px] flex items-center header w-[100vw] px-4 md:px-16" }, _attrs))} data-v-8f4a995d>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/"),
        class: "w-[126px] h-[42px] flex items-center relative z-[9]",
        "aria-label": "\u8FD4\u56DE\u9996\u9875"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<img class="w-full h-full object-cover"${ssrRenderAttr("src", ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_LOGO"))}${ssrRenderAttr("alt", `${("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME")}LOGO`)} data-v-8f4a995d${_scopeId}>`);
          } else {
            return [
              createVNode("img", {
                class: "w-full h-full object-cover",
                src: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_LOGO"),
                alt: `${("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME")}LOGO`
              }, null, 8, ["src", "alt"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="user flex-1 block xl:hidden" data-v-8f4a995d><div class="flex items-center justify-end w-full h-full" data-v-8f4a995d><label class="hamburger" aria-label="\u83DC\u5355\u5F00\u5173" data-v-8f4a995d><input type="checkbox"${ssrIncludeBooleanAttr(Array.isArray(unref(active)) ? ssrLooseContain(unref(active), null) : unref(active)) ? " checked" : ""} aria-label="\u5207\u6362\u83DC\u5355" data-v-8f4a995d><svg viewBox="0 0 32 32" aria-hidden="true" data-v-8f4a995d><path class="line line-top-bottom" d="M27 10 13 10C10.8 10 9 8.2 9 6 9 3.5 10.8 2 13 2 15.2 2 17 3.8 17 6L17 26C17 28.2 18.8 30 21 30 23.2 30 25 28.2 25 26 25 23.8 23.2 22 21 22L7 22" data-v-8f4a995d></path><path class="line" d="M7 16 27 16" data-v-8f4a995d></path></svg></label></div></div><div class="${ssrRenderClass([unref(active) ? "isactive" : "", "drawer !bg-white"])}" data-v-8f4a995d>`);
      _push(ssrRenderComponent(Sidebar, null, null, _parent));
      _push(ssrRenderComponent(_component_ElDivider, null, null, _parent));
      _push(`<div class="language-switcher p-4 flex flex-col items-center gap-3" data-v-8f4a995d><h3 class="text-gray-700 font-medium text-xl" aria-label="\u8BED\u8A00\u9009\u62E9" data-v-8f4a995d>${ssrInterpolate(_ctx.$t("selectLanguage"))}</h3><div class="flex justify-center gap-2" data-v-8f4a995d><!--[-->`);
      ssrRenderList(languages, (lang, index) => {
        _push(ssrRenderComponent(_component_ElButton, {
          key: index,
          class: [
            "w-24",
            unref(locale) === lang.code ? "bg-blue-500 text-white" : "bg-gray-100 text-gray-700",
            "hover:bg-blue-600 hover:text-white transition-all duration-200"
          ],
          onClick: ($event) => switchLocale(lang.code),
          "aria-label": `\u5207\u6362\u5230 ${lang.name}`
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(lang.name)}`);
            } else {
              return [
                createTextVNode(toDisplayString(lang.name), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></div></div><div class="login-register-buttons p-4 flex justify-center gap-3" data-v-8f4a995d>`);
      if (("useCookie" in _ctx ? _ctx.useCookie : unref(useCookie))("token").value === "") {
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)("/login"),
          class: "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium text-sm py-2 px-4 rounded shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200 flex items-center gap-2",
          "aria-label": "\u767B\u5F55"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<button data-v-8f4a995d${_scopeId}>`);
              _push2(ssrRenderComponent(_component_el_icon, null, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(ssrRenderComponent(_component_Icon, { name: "mdi:login" }, null, _parent3, _scopeId2));
                  } else {
                    return [
                      createVNode(_component_Icon, { name: "mdi:login" })
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`<span data-v-8f4a995d${_scopeId}>${ssrInterpolate(_ctx.$t("login"))}</span></button>`);
            } else {
              return [
                createVNode("button", null, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(_component_Icon, { name: "mdi:login" })
                    ]),
                    _: 1
                  }),
                  createVNode("span", null, toDisplayString(_ctx.$t("login")), 1)
                ])
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      if (("useCookie" in _ctx ? _ctx.useCookie : unref(useCookie))("token").value === "") {
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)("/regist"),
          class: "bg-white hover:bg-gray-100 text-gray-700 font-medium text-sm py-2 px-4 rounded border border-gray-300 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200 flex items-center gap-2",
          "aria-label": "\u6CE8\u518C"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<button data-v-8f4a995d${_scopeId}>`);
              _push2(ssrRenderComponent(_component_el_icon, null, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(ssrRenderComponent(_component_Icon, { name: "mdi:account-plus" }, null, _parent3, _scopeId2));
                  } else {
                    return [
                      createVNode(_component_Icon, { name: "mdi:account-plus" })
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`<span data-v-8f4a995d${_scopeId}>${ssrInterpolate(_ctx.$t("register"))}</span></button>`);
            } else {
              return [
                createVNode("button", null, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(_component_Icon, { name: "mdi:account-plus" })
                    ]),
                    _: 1
                  }),
                  createVNode("span", null, toDisplayString(_ctx.$t("register")), 1)
                ])
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      if (("useCookie" in _ctx ? _ctx.useCookie : unref(useCookie))("token").value !== "") {
        _push(`<button class="bg-white hover:bg-red-50 text-red-600 font-semibold text-sm py-2.5 px-5 rounded-lg border border-red-200 shadow-sm hover:shadow-md hover:scale-105 transform transition-all duration-300 flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-red-300 focus:ring-opacity-50" aria-label="\u9000\u51FA\u767B\u5F55" data-v-8f4a995d>`);
        _push(ssrRenderComponent(_component_el_icon, { class: "text-red-500" }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_Icon, {
                name: "mdi:logout",
                size: "18"
              }, null, _parent2, _scopeId));
            } else {
              return [
                createVNode(_component_Icon, {
                  name: "mdi:logout",
                  size: "18"
                })
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<span data-v-8f4a995d>${ssrInterpolate(_ctx.$t("logout"))}</span></button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div><div class="pc-menu flex-1 hidden xl:block ml-16" data-v-8f4a995d>`);
      _push(ssrRenderComponent(_component_PcMenu, null, null, _parent));
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/Header.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_0 = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-8f4a995d"]]);
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "Footer",
  __ssrInlineRender: true,
  setup(__props) {
    useI18n();
    const localePath = useLocalePath();
    const navigation = computed(() => {
      return [
        {
          title: useSysBaseConfig("RUNXIN_SYS_NAME"),
          links: [
            { icon: "mdi:bullhorn", text: "nav1_link1_text", url: "/services/announcements" },
            { icon: "mdi:information", text: "nav1_link2_text", url: "/about/intro" },
            { icon: "mdi:file-document", text: "nav1_link3_text", url: "/" },
            { icon: "mdi:shield-lock", text: "nav1_link4_text", url: "/" },
            { icon: "mdi:trophy", text: "nav1_link5_text", url: "/" }
          ]
        },
        {
          title: "nav2_title",
          links: [
            { icon: "mdi:account", text: "nav2_link1_text", url: "/services/announcements" },
            { icon: "mdi:book", text: "nav2_link2_text", url: "/services/announcements" },
            { icon: "mdi:help", text: "nav2_link3_text", url: "/services/announcements" },
            { icon: "mdi:web", text: "nav2_link4_text", url: "/services/announcements" },
            { icon: "mdi:wrench", text: "nav2_link5_text", url: "/login" }
          ]
        },
        {
          title: "nav3_title",
          links: [
            { icon: "mdi:handshake", text: "nav3_link1_text", url: "/partnerships/agent" },
            { icon: "mdi:bullseye", text: "nav3_link2_text", url: "/partnerships/cps" },
            { icon: "mdi:bullhorn", text: "nav3_link3_text", url: "/services/announcements" },
            { icon: "mdi:email", text: "nav3_link4_text", url: "/about/contact" }
          ]
        },
        {
          title: "nav4_title",
          links: [
            { icon: "mdi:gamepad", text: "nav4_link1_text", url: "/solutions/gaming" },
            { icon: "mdi:cash", text: "nav4_link2_text", url: "/solutions/finance" },
            { icon: "mdi:cart", text: "nav4_link3_text", url: "/solutions/ecommerce" },
            { icon: "mdi:web", text: "nav4_link4_text", url: "/solutions/web" },
            { icon: "mdi:phone", text: "nav4_link5_text", url: "/solutions/web" }
          ]
        },
        {
          title: "nav5_title",
          links: [
            { icon: "mdi:cog", text: "nav5_link1_text", url: "/console" },
            { icon: "mdi:shield", text: "nav5_link2_text", url: "/console/safesetting" },
            { icon: "mdi:database", text: "nav5_link3_text", url: "/login" },
            { icon: "mdi:cash-100", text: "nav5_link4_text", url: "/console/payment" },
            { icon: "mdi:account", text: "nav5_link5_text", url: "/login" }
          ]
        }
      ];
    });
    const companyInfo = computed(() => {
      return [
        { icon: "mdi:factory", text: "company_info_name" },
        { icon: "mdi:tag", text: "company_info_address" },
        { icon: "mdi:phone", text: "company_info_hotline" }
      ];
    });
    const legalInfo = computed(() => {
      return [
        "legal_info_miit_filing",
        // t('legal_info_public_security', {
        //   an_text: useSysBaseConfig('RUNXIN_SYS_BEIAN'),
        // }),
        useSysBaseConfig("RUNXIN_FOOTER_INFO"),
        useSysBaseConfig("RUNXIN_SYS_COPYRIGHT_URL"),
        "legal_info_copyright_ownership"
      ];
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_1$1;
      const _component_icon = __nuxt_component_1$2;
      _push(`<footer${ssrRenderAttrs(mergeProps({ class: "bg-white px-4 md:px-16 py-6 text-gray-800 animate-fade-in border-t border-gray-200" }, _attrs))} data-v-8c416f80><div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 my-12 mx-auto px-4" data-v-8c416f80><!--[-->`);
      ssrRenderList(unref(navigation), (nav, index) => {
        _push(`<div class="space-y-4" data-v-8c416f80><h4 class="text-lg font-semibold text-primary-500 border-b border-blue-300/30 pb-2 tracking-wide" data-v-8c416f80>${ssrInterpolate(nav.title === ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME") ? nav.title : _ctx.$t(nav.title))}</h4><ul class="space-y-3" data-v-8c416f80><!--[-->`);
        ssrRenderList(nav.links, (link, linkIndex) => {
          _push(ssrRenderComponent(_component_NuxtLink, {
            key: linkIndex,
            class: "flex items-center justify-start md:justify-start gap-3 hover:text-blue-500 hover:scale-105 transition-all duration-300 cursor-pointer group",
            to: unref(localePath)(link.url)
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(_component_icon, {
                  name: link.icon,
                  class: "text-primary-500 group-hover:text-blue-300 transition-colors"
                }, null, _parent2, _scopeId));
                _push2(`<span class="text-sm" data-v-8c416f80${_scopeId}>${ssrInterpolate(_ctx.$t(link.text))}</span>`);
              } else {
                return [
                  createVNode(_component_icon, {
                    name: link.icon,
                    class: "text-primary-500 group-hover:text-blue-300 transition-colors"
                  }, null, 8, ["name"]),
                  createVNode("span", { class: "text-sm" }, toDisplayString(_ctx.$t(link.text)), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]--></ul></div>`);
      });
      _push(`<!--]--></div><div class="border-t border-gray-700 pt-8 pb-6 px-4 text-gray-300" data-v-8c416f80><div class="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 text-sm" data-v-8c416f80><div class="space-y-4" data-v-8c416f80><h5 class="text-base font-semibold text-primary-500 mb-3 text-left" data-v-8c416f80>\u516C\u53F8\u4FE1\u606F</h5><div class="flex flex-col items-start gap-4" data-v-8c416f80><!--[-->`);
      ssrRenderList(unref(companyInfo), (info, index) => {
        _push(`<p class="flex text-black gap-3 transition-colors hover:text-blue-500 w-full items-center md:justify-start" data-v-8c416f80>`);
        _push(ssrRenderComponent(_component_icon, {
          name: info.icon,
          class: "text-primary-500 flex-shrink-0 w-5 h-5"
        }, null, _parent));
        _push(`<span class="text-center md:text-left" data-v-8c416f80>${ssrInterpolate(_ctx.$t(info.text, {
          RUNXIN_COMPANY_NAME: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_COMPANY_NAME"),
          RUNXIN_COMPANY_ADDRESS: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_COMPANY_ADDRESS"),
          RUNXIN_SERVICE_HOTLINE: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SERVICE_HOTLINE")
        }))}</span></p>`);
      });
      _push(`<!--]--></div></div><div class="space-y-4" data-v-8c416f80><h5 class="text-base font-semibold text-primary-500 mb-3 md:text-right" data-v-8c416f80>\u6CD5\u5F8B\u4FE1\u606F</h5><div class="flex flex-col items-center md:items-end gap-4" data-v-8c416f80><!--[-->`);
      ssrRenderList(unref(legalInfo), (legal, index) => {
        _push(`<p class="transition-colors text-black hover:cursor-pointer hover:text-blue-500 md:text-right w-full" data-v-8c416f80>${ssrInterpolate(_ctx.$t(legal, {
          RUNXIN_SYS_BEIAN: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_BEIAN"),
          RUNXIN_SYS_NAME: ("useSysBaseConfig" in _ctx ? _ctx.useSysBaseConfig : unref(useSysBaseConfig))("RUNXIN_SYS_NAME")
        }))}</p>`);
      });
      _push(`<!--]--></div></div></div></div></footer>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/Footer.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_1 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-8c416f80"]]);

export { __nuxt_component_0 as _, __nuxt_component_1 as a };
//# sourceMappingURL=Footer-Bh12UXgK.mjs.map
