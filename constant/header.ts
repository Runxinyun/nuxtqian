// export const menuData = [
//   {
//     name: 'home', // 翻译键
//     path: '/index',
//   },
//   {
//     name: 'products', // 翻译键
//     path: '/products',
//     children: [{ name: 'cloud_server', path: '/products/cloud-server' }],
//   },
//   {
//     name: 'solutions',
//     path: '/solutions',
//     children: [
//       { name: 'web_solutions', path: '/solutions/web' },
//       { name: 'finance_solutions', path: '/solutions/finance' },
//       { name: 'ecommerce_solutions', path: '/solutions/ecommerce' },
//       { name: 'mobile_solutions', path: '/solutions/mobile' },
//       { name: 'gaming_solutions', path: '/solutions/gaming' },
//     ],
//   },
//   {
//     name: 'services',
//     path: '/services',
//     children: [
//       { name: 'support', path: '/services/support' },
//       { name: 'docs', path: '/services/docs' },
//       { name: 'tickets', path: '/services/tickets' },
//       { name: 'announcements', path: '/services/announcements' },
//     ],
//   },
//   {
//     name: 'partnerships',
//     path: '/partnerships',
//     children: [
//       { name: 'cps', path: '/partnerships/cps' },
//       { name: 'agents', path: '/partnerships/agents' },
//     ],
//   },
//   {
//     name: 'about',
//     path: '/about',
//     children: [
//       { name: 'intro', path: '/about/intro' },
//       { name: 'contact', path: '/about/contact' },
//       { name: 'links', path: '/about/links' },
//     ],
//   },
// ];
export const menuData = [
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
        description: 'cloud_server_description', // 翻译键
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
      {
        name: 'docs',
        path: '/services/docs',
        description: 'docs_description', // 翻译键
      },
      {
        name: 'tickets',
        path: '/services/tickets',
        description: 'tickets_description', // 翻译键
      },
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
    ],
  },
];
