export const menuData = [
  {
    name: 'activity',
    path: '/activity',
    description: 'activity_description',
  },
  {
    name: 'home', // 翻译键
    path: '/',
    description: 'home_description', // 翻译键
  },

  {
    name: 'products', // 翻译键
    path: '/products',
    description: 'products_description', // 翻译键
    children: [
      {
        name: 'cloud_server',
        path: '/products/cloud-server',
        description: 'cloud_server_description', // 翻译键
      },
      {
        name: 'dedicatedCloudServer',
        path: '/products/dedicatedCloudServer',
        description: 'bare_metal_server_description', // 翻译键
      },
      {
        name: 'domain_register',
        path: '/domain',
        description: 'domain_register_description', // 翻译键
      },
      {
        name: 'dns_product',
        path: '/products/dns',
        description: 'dns_product_description', // 翻译键
      },
    ],
  },
  {
    name: 'solutions',
    path: '/solutions',
    description: 'solutions_description', // 翻译键
    children: [
      {
        name: 'web_solutions',
        path: '/solutions/web',
        description: 'web_solutions_description', // 翻译键
      },
      {
        name: 'finance_solutions',
        path: '/solutions/finance',
        description: 'finance_solutions_description', // 翻译键
      },
      {
        name: 'ecommerce_solutions',
        path: '/solutions/ecommerce',
        description: 'ecommerce_solutions_description', // 翻译键
      },
      {
        name: 'mobile_solutions',
        path: '/solutions/mobile',
        description: 'mobile_solutions_description', // 翻译键
      },
      {
        name: 'gaming_solutions',
        path: '/solutions/gaming',
        description: 'gaming_solutions_description', // 翻译键
      },
    ],
  },
  {
    name: 'services',
    path: '/services',
    description: 'services_description', // 翻译键
    children: [
      {
        name: 'support',
        path: '/services/support',
        description: 'support_description', // 翻译键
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
        name: 'announcements',
        path: '/services/announcements',
        description: 'announcements_description', // 翻译键
      },
    ],
  },
  {
    name: 'partnerships',
    path: '/partnerships',
    description: 'partnerships_description', // 翻译键
    children: [
      {
        name: 'cps',
        path: '/partnerships/cps',
        description: 'cps_description', // 翻译键
      },
      {
        name: 'agents',
        path: '/partnerships/agent',
        description: 'agents_description', // 翻译键
      },
    ],
  },
  {
    name: 'about',
    path: '/about',
    description: 'about_description', // 翻译键
    children: [
      {
        name: 'intro',
        path: '/about/intro',
        description: 'intro_description', // 翻译键
      },
      {
        name: 'contact',
        path: '/about/contact',
        description: 'contact_description', // 翻译键
      },
      {
        name: 'links',
        path: '/about/links',
        description: 'links_description', // 翻译键
      },
      {
        name: 'service_agreement',
        path: '/about/agreement',
        description: 'service_agreement_description', // 翻译键
      },
    ],
  },
];
