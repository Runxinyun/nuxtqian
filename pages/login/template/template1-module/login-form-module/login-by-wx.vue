<template>
  <div v-loading="!ready" class="containerx w-full">
    <div id="wxLoginContainer" ref="wxLoginContainer" style="height: 270px" class="wx-login-container"></div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, ref, watch } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useTimeout } from '@vueuse/core'; // 注意这里从 @vueuse/core 导入

const router = useRouter();
const { ready } = useTimeout(2000, { controls: true });

let wxLoginContainer = ref();
/**
 * 从微信 OAuth URL 中提取参数
 * @param {string} url - 微信登录URL
 * @returns {Object} 包含所有参数的对象
 */
function parseWechatAuthUrl(url: any) {
  try {
    // 创建 URL 对象解析
    const urlObj = new URL(url);
    const params = urlObj.searchParams;

    // 核心字段提取
    return {
      response_type: params.get('response_type'),
      appid: params.get('appid'),
      redirect_uri: decodeURIComponent(params.get('redirect_uri')), // 解码重要参数
      scope: params.get('scope'),
      state: params.get('state'),
      // 提取其他可能存在的参数
      others: Object.fromEntries(
        Array.from(params.entries()).filter(
          ([key]) => !['response_type', 'appid', 'redirect_uri', 'scope', 'state'].includes(key)
        )
      ),
    };
  } catch (error) {
    console.error('URL 解析失败:', error);
    return null;
  }
}
// global.d.ts
declare class WxLogin {
  constructor(config: {
    self_redirect?: boolean;
    id: string;
    appid: string;
    scope: string;
    redirect_uri: string;
    state: string;
    href?: string;
  });
}
let ax = null;

// 动态加载脚本的函数
const loadScript = (src: any, callback: any) => {
  // 检查脚本是否已存在
  if (document.querySelector(`script[src="${src}"]`)) {
    callback();
    return;
  }

  const script = document.createElement('script');
  script.src = src;
  script.async = true;
  script.onload = callback;
  script.onerror = () => console.error(`Failed to load script: ${src}`);
  document.head.appendChild(script);
};

onMounted(async () => {
  await loadScript('https://res.wx.qq.com/connect/zh_CN/htmledition/js/wxLogin.js', async () => {
    console.log('微信登录脚本已加载');
    if (window.WxLogin) {
      const { data: res } = await useApiFetch(`/member/auth/third/render`, {
        params: {
          platform: 'WECHAT',
        },
      });
      if (res.code === 200) {
        console.log(res, 'resres');
        const result: any = parseWechatAuthUrl(res.data.authorizeUrl);
        //
        console.log(`${useSysBaseConfig('RUNXIN_SYS_HOME_URL')}wxloginbackup`, 222222222222);
        console.log(result, '///////');
        ax = new WxLogin({
          self_redirect: false,
          id: 'wxLoginContainer',
          appid: result.appid,
          scope: 'snsapi_login',
          redirect_uri: `${useSysBaseConfig('RUNXIN_SYS_HOME_URL')}wxloginbackup`,
          state: result.state,
          href: 'https://template.runxinyun.com/code.css',
        });
      }
    }
  });
});
</script>

<style lang="scss" scoped>
:deep(.ray-qrcode) {
  width: 100%;
  height: 100%;

  img {
    width: 210px;
    height: 100%;
  }
}
.containerx {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;

  .line1 {
    margin-bottom: 14px;
  }

  .line2 {
    display: flex;
    align-items: center;
    height: 32px;
    margin-bottom: 20px;

    .span2 {
      width: 25px;
      height: 25px;
      margin-right: 9px;
    }

    .span3 {
      color: #666;
      font-size: 12px;
    }
  }

  .line3 {
    width: 100%;
    border-top: 1px solid rgb(228, 224, 224);
    line-height: 36px;
    font-size: 12px;

    .span5 {
      color: #00aaff;

      &:hover {
        cursor: pointer;
      }
    }
  }
}
</style>
