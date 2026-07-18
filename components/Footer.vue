<template>
  <footer class="footer-shell animate-fade-in">
    <!-- 第二部分: 导航链接 - 手机端横向排列，桌面端纵向 -->
    <div class="footer-inner footer-nav-grid">
      <div v-for="(nav, index) in navigation" :key="index" class="footer-nav-group">
        <h4 class="footer-nav-title">
          {{ nav.title === useSysBaseConfig('RUNXIN_SYS_NAME') ? nav.title : $t(nav.title as any) }}
        </h4>
        <ul class="footer-nav-list">
          <NuxtLink
            v-for="(link, linkIndex) in nav.links"
            :key="linkIndex"
            class="footer-nav-link group"
            :to="localePath(link.url)"
          >
            <icon :name="link.icon" class="footer-nav-icon" />
            <span>{{ $t(link.text) }}</span>
          </NuxtLink>
        </ul>
      </div>
    </div>

    <!-- 第三部分: 公司信息与法律 -->
    <div class="footer-inner footer-meta">
      <div class="footer-meta-grid">
        <!-- 公司信息 -->
        <div class="footer-meta-block">
          <h5 class="footer-meta-title">公司信息</h5>
          <div class="footer-info-list">
            <p
              v-for="(info, index) in companyInfo"
              :key="index"
              class="footer-info-item"
            >
              <icon :name="info.icon" class="footer-info-icon" />
              <span>{{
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
        <div class="footer-meta-block footer-meta-block--right">
          <h5 class="footer-meta-title">法律信息</h5>
          <div class="footer-legal-list">
            <template
              v-for="(item, index) in legalInfo"
              :key="index"
            >
              <a
                v-if="item.url"
                :href="item.url"
                target="_blank"
                rel="noopener noreferrer"
                class="footer-legal-item footer-legal-link"
              >
                {{ item.text }}
              </a>
              <p v-else class="footer-legal-item">
                {{ item.text }}
              </p>
            </template>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
const { t } = useI18n();
const localePath = useLocalePath();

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
        { icon: 'mdi:file-document', text: 'nav1_link3_text', url: '/' },
        { icon: 'mdi:shield-lock', text: 'nav1_link4_text', url: '/' },
        { icon: 'mdi:trophy', text: 'nav1_link5_text', url: '/' },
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

// 公司信息
const companyInfo = computed(() => {
  return [
    { icon: 'mdi:factory', text: 'company_info_name' },
    { icon: 'mdi:tag', text: 'company_info_address' },
    { icon: 'mdi:phone', text: 'company_info_hotline' },
  ];
});

// 法律信息
// 法律信息
const legalInfo = computed(() => {
  return [
    {
      text: t('legal_info_miit_filing', {
        RUNXIN_SYS_BEIAN: useSysBaseConfig('RUNXIN_SYS_BEIAN') || '',
      }),
      url: 'https://beian.miit.gov.cn',
    },
    { text: useSysBaseConfig('RUNXIN_FOOTER_INFO') || '' },
    { text: useSysBaseConfig('RUNXIN_SYS_COPYRIGHT_URL') || '' },
    {
      text: t('legal_info_copyright_ownership', {
        RUNXIN_SYS_NAME: useSysBaseConfig('RUNXIN_SYS_NAME') || '',
      }),
    },
  ].filter((item) => item.text);
});
</script>

<style lang="scss" scoped>
.footer-shell {
  margin-top: auto;
  border-top: 1px solid #e5e7eb;
  background: #fff;
  color: #333;
}

.footer-inner {
  width: 100%;
  margin: 0 auto;
  padding-inline: clamp(32px, 5vw, 80px);
}

.footer-nav-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 28px;
  padding-top: 18px;
  padding-bottom: 18px;
}

.footer-nav-group {
  min-width: 0;
}

.footer-nav-title {
  margin: 0 0 10px;
  padding-bottom: 8px;
  border-bottom: 1px solid #eef2f7;
  color: #0158fd;
  font-size: 14px;
  font-weight: 700;
  line-height: 20px;
}

.footer-nav-list {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.footer-nav-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  width: fit-content;
  max-width: 100%;
  color: #4e4e4e;
  font-size: 13px;
  line-height: 18px;
  transition: color 0.15s ease;
}

.footer-nav-link:hover {
  color: #0158fd;
}

.footer-nav-icon {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
  color: #0158fd;
}

.footer-meta {
  border-top: 1px solid #e5e7eb;
  padding-top: 14px;
  padding-bottom: 14px;
}

.footer-meta-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(320px, 1.2fr);
  gap: 28px;
  align-items: start;
}

.footer-meta-block {
  min-width: 0;
}

.footer-meta-block--right {
  text-align: right;
}

.footer-meta-title {
  margin: 0 0 8px;
  color: #0158fd;
  font-size: 14px;
  font-weight: 700;
  line-height: 20px;
}

.footer-info-list,
.footer-legal-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.footer-info-item {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  color: #4e4e4e;
  font-size: 13px;
  line-height: 18px;
}

.footer-info-icon {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
  color: #0158fd;
}

.footer-legal-item {
  margin: 0;
  color: #4e4e4e;
  font-size: 13px;
  line-height: 18px;
  cursor: default;
}

.footer-legal-link {
  display: block;
  text-decoration: none;
  cursor: pointer;
}

.footer-legal-item:hover {
  color: #0158fd;
}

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

@media (max-width: 1024px) {
  .footer-nav-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .footer-meta-grid {
    grid-template-columns: 1fr;
  }

  .footer-meta-block--right {
    text-align: left;
  }
}

@media (max-width: 768px) {
  .footer-inner {
    padding-inline: 16px;
  }

  .footer-nav-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
    padding-top: 14px;
    padding-bottom: 14px;
  }

  .footer-nav-title {
    margin-bottom: 7px;
    padding-bottom: 6px;
    font-size: 13px;
    line-height: 18px;
  }

  .footer-nav-list {
    gap: 5px;
  }

  .footer-nav-link,
  .footer-info-item,
  .footer-legal-item {
    font-size: 12px;
    line-height: 17px;
  }

  .footer-nav-link {
    gap: 6px;
  }

  .footer-nav-icon,
  .footer-info-icon {
    width: 13px;
    height: 13px;
  }

  .footer-meta {
    padding-top: 10px;
    padding-bottom: 10px;
  }

  .footer-meta-grid {
    gap: 10px;
  }

  .footer-meta-title {
    margin-bottom: 6px;
    font-size: 13px;
    line-height: 18px;
  }

  .footer-info-list,
  .footer-legal-list {
    gap: 4px;
  }
}

@media (max-width: 520px) {
  .footer-nav-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px 12px;
  }

  .footer-nav-title {
    margin-bottom: 5px;
    padding-bottom: 0;
    border-bottom: 0;
  }

  .footer-nav-list {
    gap: 4px;
  }

  .footer-nav-link {
    width: 100%;
  }

  .footer-nav-link span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .footer-meta-grid {
    gap: 8px;
  }

  .footer-info-list,
  .footer-legal-list {
    display: grid;
    grid-template-columns: 1fr;
    gap: 3px;
  }
}
</style>
