export type Pages =
  | 'index'
  | 'server'
  | 'products'
  | 'solutions'
  | 'services'
  | 'partnerships'
  | 'about'
  | 'login'
  | 'console'
  | 'cloudConsole'
  | 'wxloginbackup'
  | 'regist'
  | 'cloud_server'
  | 'cloud-server-buy'
  | 'forget-login'
  | 'server-admin'
  | 'order'
  | 'orderDetail'
  | 'payment'
  | 'money'
  | 'safesetting'
  | 'verified'
  | 'personal'
  | 'enterprise'
  | 'baseInfo'
  | 'service';

// 定义支持的模板名称
export type TemplateName = 'template1' | 'template2'; // 可以根据需要扩展

// 定义异步组件类型
export type AsyncComponent = ReturnType<typeof defineAsyncComponent>;
