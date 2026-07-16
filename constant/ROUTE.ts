export const NAV_DATA = [
  {
    icon: 'mdi:view-dashboard-outline', // 总览 - 优雅的仪表盘轮廓图标
    t: 'overview',
    path: '/console',
  },
  {
    icon: 'mdi:package-variant-closed', // 产品中心
    t: 'productCenter',
    list: [
      {
        icon: 'mdi:server-outline', // 云服务器
        t0: 'cloudServer',
        path: '/console/cloud-console',
        list1: [],
      },

      {
        icon: 'mdi:server-network', // 独立服务器
        t0: 'dedcloudServer',
        path: '/console/dedcloudServer',
        list1: [],
      },
      {
        icon: 'mdi:domain', // 域名产品（一级）
        t0: 'domainProduct',
        path: 'domain',
        list1: [
          {
            icon: 'mdi:format-list-bulleted',
            t1: 'domainList',
            path1: '/console/domain',
          },
          {
            icon: 'mdi:file-document-outline',
            t1: 'domainTemplateInfo',
            path1: '/console/domain-template-page',
          },
        ],
      },
      {
        icon: 'mdi:dns-outline',
        t0: 'dnsProduct',
        path: 'dns',
        list1: [
          {
            icon: 'mdi:format-list-bulleted',
            t1: 'dnsPackageInstance',
            path1: '/console/dns-package-instance',
          },
          {
            icon: 'mdi:earth',
            t1: 'dnsDomain',
            path1: '/console/dns-domain',
          },
        ],
      },
    ],
  },
  {
    icon: 'mdi:account-circle-outline', // 用户中心 - 优雅的用户轮廓图标
    t: 'userCenter',

    list: [
      {
        icon: 'mdi:cog-outline', // 账号设置 - 简洁的齿轮轮廓
        t0: 'accountSettings',
        path: '18',
        list1: [
          {
            icon: 'mdi:shield-key', // 安全设置 - 盾牌与钥匙组合
            t1: 'securitySettings',
            path1: '/console/safesetting',
          },
          {
            icon: 'mdi:card-account-details-outline', // 基本资料 - 用户卡片轮廓
            t1: 'basicInfo',
            path1: '/console/baseInfo',
          },
          {
            icon: 'mdi:account-check-outline', // 实名认证 - 用户验证轮廓
            t1: 'realNameAuth',
            path1: '/console/verified',
          },
          {
            icon: 'mdi:history', // 登录日志 - 操作历史图标
            t1: 'loginLog',
            path1: '/console/login-log',
          },
        ],
      },
      {
        icon: 'mdi:ticket-percent-outline', // 优惠券 - 用户权益相关
        t0: 'couponMarketing',
        path: '/console/coupon',
      },
    ],
  },
  {
    icon: 'mdi:wallet-outline', // 财务中心 - 一级目录
    t: 'financeCenter',
    list: [
      {
        icon: 'mdi:cash-plus', // 充值中心 - 带加号的现金图标
        t0: 'rechargeCenter',
        path: '/console/payment',
      },
      {
        icon: 'mdi:receipt-text', // 收支明细 - 详细的收据图标
        t0: 'transactionDetails',
        path: '/console/money',
      },
      {
        icon: 'mdi:cart-check', // 订单管理 - 购物车确认图标
        t0: 'orderManagement',
        path: '/console/order',
      },
      {
        icon: 'mdi:cash-refund', // 退款管理 - 退款回流图标
        t0: 'refundManagement',
        path: '/console/refund-management',
      },
      {
        icon: 'mdi:file-document-outline', // 退款记录 - 文档列表图标
        t0: 'refundRecord',
        path: '/console/refund-record',
      },
    ],
  },
  {
    icon: 'mdi:lifebuoy', // 支持与服务 - 救生圈，象征支持
    t: 'supportService',
    list: [
      {
        icon: 'mdi:ticket-confirmation-outline', // 工单管理 - 工单确认图标
        t0: 'ticketManagement',
        path: '14',
        list1: [
          {
            icon: 'mdi:ticket-account', // 工单列表 - 用户相关的工单图标
            t1: 'ticketList',
            path1: '/console/service',
          },
        ],
      },
      {
        icon: 'mdi:transfer', // 工单管理 - 工单确认图标
        t0: 'transferPlus',
        path: '/console/transferPlus',
      },
    ],
  },
];
