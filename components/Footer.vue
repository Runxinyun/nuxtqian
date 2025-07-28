<template>
  <footer class="bg-white px-4 md:px-16 py-6 text-gray-800 animate-fade-in border-t border-gray-200">
    <!-- 第一部分: 服务亮点 -->
    <div class="text-center my-6" v-if="useCookie('token').value === ''">
      <div class="flex flex-col items-center gap-5">
        <h2 class="text-YAML 3xl md:text-4xl font-bold text-blue-600 mb-4 px-4 py-2 rounded inline-block">
          {{ $t('welcome_message_part1') }} {{ useSysBaseConfig('RUNXIN_SYS_NAME') }} {{ $t('welcome_message_part2') }}
        </h2>
        <button
          class="w-[200px] bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-3 rounded-lg shadow-md hover:scale-105 hover:shadow-lg transition-all duration-300 mb-6"
        >
          {{ $t('cooperation_consultation') }}
        </button>
      </div>
      <div class="grid grid-cols-2 md:grid-cols-3 gap-6 mb-4">
        <div v-for="(service, index) in services" :key="index" class="text-center">
          <icon :name="service.icon" class="text-5xl text-blue-400 mb-2" />
          <p class="text-sm font-medium">{{ $t(service.title) }}</p>
          <p class="text-xs">{{ $t(service.desc) }}</p>
        </div>
      </div>
    </div>

    <!-- 第二部分: 导航链接 -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 my-12 mx-auto px-4">
      <div v-for="(nav, index) in navigation" :key="index" class="space-y-4">
        <h4 class="text-lg font-semibold text-blue-300 border-b border-blue-300/30 pb-2 tracking-wide">
          {{ nav.title === useSysBaseConfig('RUNXIN_SYS_NAME') ? nav.title : $t(nav.title as any) }}
        </h4>
        <ul class="space-y-3">
          <li
            v-for="(link, linkIndex) in nav.links"
            :key="linkIndex"
            @click="toNav(link)"
            class="flex items-center justify-center md:justify-start gap-3 hover:text-blue-500 hover:scale-105 transition-all duration-300 cursor-pointer group"
          >
            <icon :name="link.icon" class="text-blue-400 group-hover:text-blue-300 transition-colors" />
            <span class="text-sm">{{ $t(link.text) }}</span>
          </li>
        </ul>
      </div>
    </div>

    <!-- 第三部分: 公司信息与法律 -->
    <div class="border-t border-gray-700 pt-8 pb-6 px-4 text-gray-300">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 text-sm">
        <!-- 公司信息 -->
        <div class="space-y-4">
          <h5 class="text-base font-semibold text-blue-500 mb-3 text-center md:text-left">公司信息</h5>
          <div class="flex flex-col items-center md:items-start gap-4">
            <p
              v-for="(info, index) in companyInfo"
              :key="index"
              class="flex items-center text-black gap-3 transition-colors hover:text-blue-500 w-full justify-center md:justify-start"
            >
              <icon :name="info.icon" class="text-blue-400 flex-shrink-0 w-5 h-5" />
              <span class="text-center md:text-left">{{
                $t(info.text, {
                  RUNXIN_COMPANY_NAME: useSysBaseConfig('RUNXIN_COMPANY_NAME'),
                  RUNXIN_COMPANY_ADDRESS: useSysBaseConfig('RUNXIN_COMPANY_ADDRESS'),
                  RUNXIN_SERVICE_HOTLINE: useSysBaseConfig('RUNXIN_SERVICE_HOTLINE'),
                })
              }}</span>
            </p>
          </div>
        </div>
        <!-- 法律信息 -->
        <div class="space-y-4">
          <h5 class="text-base font-semibold text-blue-300 mb-3 text-center md:text-right">法律信息</h5>
          <div class="flex flex-col items-center md:items-end gap-4">
            <p
              v-for="(legal, index) in legalInfo"
              :key="index"
              @click="openUrl(legal as string)"
              class="transition-colors text-black hover:text-blue-500 text-center md:text-right w-full"
            >
              {{
                $t(legal as string, {
                  RUNXIN_SYS_BEIAN: useSysBaseConfig('RUNXIN_SYS_BEIAN'),
                  RUNXIN_SYS_NAME: useSysBaseConfig('RUNXIN_SYS_NAME'),
                })
              }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
const { t } = useI18n();
const { myPush } = useLocaleRouter();
// 服务亮点数据
const services = [
  { icon: 'mdi:undo', title: 'service_highlight_undo_title', desc: 'service_highlight_undo_desc' },
  { icon: 'mdi:check-circle', title: 'service_highlight_check_title', desc: 'service_highlight_check_desc' },
  { icon: 'mdi:account-group', title: 'service_highlight_group_title', desc: 'service_highlight_group_desc' },
  { icon: 'mdi:comment-text', title: 'service_highlight_comment_title', desc: 'service_highlight_comment_desc' },
  { icon: 'mdi:clock', title: 'service_highlight_clock_title', desc: 'service_highlight_clock_desc' },
  { icon: 'mdi:lightning-bolt', title: 'service_highlight_bolt_title', desc: 'service_highlight_bolt_desc' }, // 新增项
];
// 官网公告：/services/announcements
// 公司介绍：/about/intro
// 服务协议：后期做页面
// 隐私协议：后期做页面
// 荣誉资质：后期做页面

// 账户问题：/services/announcements
// 备案指南：/services/announcements
// 常见问题：/services/announcements
// 网站备案：/services/announcements
// 工单服务：/login

// 合作伙伴：后期做页面
// CPS推广：后期做页面
// 官网公告：/services/announcements
// 联系我们：/about/contact

// 游戏云解决方案：/solutions/gaming
// 金融云解决方案：/solutions/finance
// 电商云解决方案：/solutions/ecommerce
// 网站云解决方案：/solutions/web
// 移动云解决方案：/solutions/web

// 控制中心：/console
// 安全中心：/console/safesetting
// 资源中心：/login
// 财务管理：/console/payment
// 账户管理：/login
// 导航链接数据
// 导航链接数据
const navigation = computed(() => {
  return [
    {
      title: useSysBaseConfig('RUNXIN_SYS_NAME'),
      links: [
        { icon: 'mdi:bullhorn', text: 'nav1_link1_text', url: '/services/announcements' },
        { icon: 'mdi:information', text: 'nav1_link2_text', url: '/about/intro' },
        { icon: 'mdi:file-document', text: 'nav1_link3_text', url: '' },
        { icon: 'mdi:shield-lock', text: 'nav1_link4_text', url: '' },
        { icon: 'mdi:trophy', text: 'nav1_link5_text', url: '' },
      ],
    },
    {
      title: 'nav2_title',
      links: [
        { icon: 'mdi:account', text: 'nav2_link1_text', url: '/services/announcements' },
        { icon: 'mdi:book', text: 'nav2_link2_text', url: '/services/announcements' },
        { icon: 'mdi:help', text: 'nav2_link3_text', url: '/services/announcements' },
        { icon: 'mdi:web', text: 'nav2_link4_text', url: '/services/announcements' },
        { icon: 'mdi:wrench', text: 'nav2_link5_text', url: '/login' },
      ],
    },
    {
      title: 'nav3_title',
      links: [
        { icon: 'mdi:handshake', text: 'nav3_link1_text', url: '/partnerships/agent' },
        { icon: 'mdi:bullseye', text: 'nav3_link2_text', url: '/partnerships/cps' },
        { icon: 'mdi:bullhorn', text: 'nav3_link3_text', url: '/services/announcements' },
        { icon: 'mdi:email', text: 'nav3_link4_text', url: '/about/contact' },
      ],
    },
    {
      title: 'nav4_title',
      links: [
        { icon: 'mdi:gamepad', text: 'nav4_link1_text', url: '/solutions/gaming' },
        { icon: 'mdi:cash', text: 'nav4_link2_text', url: '/solutions/finance' },
        { icon: 'mdi:cart', text: 'nav4_link3_text', url: '/solutions/ecommerce' },
        { icon: 'mdi:web', text: 'nav4_link4_text', url: '/solutions/web' },
        { icon: 'mdi:phone', text: 'nav4_link5_text', url: '/solutions/web' },
      ],
    },
    {
      title: 'nav5_title',
      links: [
        { icon: 'mdi:cog', text: 'nav5_link1_text', url: '/console' },
        { icon: 'mdi:shield', text: 'nav5_link2_text', url: '/console/safesetting' },
        { icon: 'mdi:database', text: 'nav5_link3_text', url: '/login' },
        { icon: 'mdi:cash-100', text: 'nav5_link4_text', url: '/console/payment' },
        { icon: 'mdi:account', text: 'nav5_link5_text', url: '/login' },
      ],
    },
  ];
});

const toNav = (link: any) => {
  if (!link.url) {
    window.$message?.warning('敬请期待');
  } else {
    myPush(link.url);
  }
};

// 公司信息
// 公司信息
const companyInfo = computed(() => {
  return [
    { icon: 'mdi:factory', text: 'company_info_name' },
    { icon: 'mdi:tag', text: 'company_info_address' },
    { icon: 'mdi:phone', text: 'company_info_hotline' },
  ];
});

// 法律信息
const legalInfo = computed(() => {
  return [
    'legal_info_miit_filing',
    // t('legal_info_public_security', {
    //   an_text: useSysBaseConfig('RUNXIN_SYS_BEIAN'),
    // }),
    useSysBaseConfig('RUNXIN_FOOTER_INFO'),
    useSysBaseConfig('RUNXIN_SYS_COPYRIGHT_URL'),
    'legal_info_copyright_ownership',
  ];
});

// 外联跳转
const openUrl = (str: string) => {
  if (str === 'legal_info_miit_filing') {
    window.open('https://beian.miit.gov.cn', '_blank');
  }
};
</script>

<style lang="scss" scoped>
/* 淡入动画 */
.animate-fade-in {
  animation: fadeIn 1s ease-in-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px) scale(0.95);
  }

  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
</style>
