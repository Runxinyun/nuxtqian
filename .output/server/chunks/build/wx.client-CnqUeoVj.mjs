import { bS as defineNuxtRouteMiddleware, bT as executeAsync, M as useCookie, P as useApiFetch, L as useState } from './server.mjs';
import { h } from 'vue';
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
import 'vue/server-renderer';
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

const wx_client = defineNuxtRouteMiddleware(async (to, from) => {
  let __temp, __restore;
  const { myPush } = useLocaleRouter();
  if (to.path.includes("wxloginbackup") && false) {
    const params = new URLSearchParams((void 0).location.search);
    console.log("\u5FAE\u4FE1\u56DE\u8C03\u9274\u6743");
    if (params.size > 0) {
      const res = ([__temp, __restore] = executeAsync(() => $fetch("https://template.reckonkvm.com/member-api/member/auth/third/callback", {
        method: "GET",
        params: {
          code: params.get("code"),
          state: params.get("state"),
          platform: "WECHAT"
        }
      })), __temp = await __temp, __restore(), __temp);
      console.log(res, "888888888888888888888888888888888888888888888888888");
      if (res.code === 200) {
        console.log("\u624B\u673A\u53F7\u767B\u5F55\u6210\u529F");
        console.log(res);
        const token = useCookie("token");
        token.value = res.data;
        const { data: res2 } = ([__temp, __restore] = executeAsync(() => useApiFetch(`/member/auth/c/getLoginUser`, {
          headers: {
            token: token.value
            // 手动添加 token 到请求头
          }
        })), __temp = await __temp, __restore(), __temp);
        console.log(res2, "userInfouserInfouserInfouserInfouserInfo");
        const userInfo = res2.data;
        const userInfo2 = useState("userInfo");
        userInfo2.value = res2.data;
        (void 0).$notification({
          title: "\u6B22\u8FCE\u56DE\u6765",
          message: h("div", { class: "flex items-center gap-3" }, [
            // 用户信息
            h("div", { class: "flex flex-col" }, [
              h("span", { class: "text-sm font-semibold" }, `\u7528\u6237\u540D: ${userInfo.name}`),
              h("span", { class: "text-xs text-gray-500" }, `account: ${userInfo.account}`)
            ])
          ]),
          type: "success",
          // 设置为成功类型
          duration: 3e3,
          // 持续 3 秒
          position: "top-left"
        });
        (void 0).location.reload();
        myPush("/console");
      } else {
        const wxUser = useState("wxUser");
        wxUser.value = res.data;
      }
    }
  }
});

export { wx_client as default };
//# sourceMappingURL=wx.client-CnqUeoVj.mjs.map
