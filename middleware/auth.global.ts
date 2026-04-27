import { defineNuxtRouteMiddleware, navigateTo, useRequestHeaders } from '#app';

type ApiResponse<T = any> = {
  code?: number;
  data?: T;
  msg?: string;
};

export default defineNuxtRouteMiddleware(async (to, from) => {
  // =================================================================
  // 1. 初始化状态和获取 Token
  // =================================================================

  // 获取 Token (Cookie 中)
  const token = useCookie('token');
  const { saveAgentCode } = useAgentCode();
  saveAgentCode(to.query.agentCode);

  // 定义全局用户状态 (useState 会在服务端和客户端之间同步数据)
  // 默认值为 null，表示未登录或数据未加载
  const userInfo = useState('userInfo', () => null);

  // 定义全局系统配置状态
  const sysBaseConfig = useState<any[]>('sysBaseConfig', () => []);
  const backendUnavailable = useState('backendUnavailable', () => false);
  const backendUnavailableMessage = useState('backendUnavailableMessage', () => '');
  // =================================================================
  // 2. 核心修复：同步用户信息 (支持 SSR 服务端执行)
  // =================================================================

  // 逻辑：如果 Token 存在，但 userInfo 还是空的 (说明是 F5 刷新或服务端首屏渲染)
  if (token.value && !userInfo.value) {
    try {
      // 🔥【关键点】：服务端发请求必须手动带上 Cookie！
      // 浏览器发给 Nuxt 服务的 Headers，Nuxt 不会自动转发给后端 API。
      // 我们使用 useRequestHeaders(['cookie']) 把浏览器的 Cookie 拿出来。
      const headers = useRequestHeaders(['cookie']);

      // 发起请求
      const { data, error } = await useApiFetch<ApiResponse>('/auth/c/getLoginUser', {
        method: 'GET',
        timeout: import.meta.server ? 5000 : 10000,
        retry: 0,
        // 🔥 将获取到的 Headers (包含 Token) 透传给后端接口
        // 这样后端才能认出你是谁，否则后端会报 401
        headers: headers as any,
      });

      // 处理返回结果
      // 注意：假设 useApiFetch 返回的是 Ref，需要用 .value
      if (data?.code === 200) {
        userInfo.value = data.data;
        // console.log('✅ [Middleware] 用户信息同步成功');
      } else if (data && !error) {
        // 如果后端返回非 200 (比如 Token 过期)，清理脏状态
        token.value = null;
        userInfo.value = null;
      }
    } catch (error) {
      console.error('❌ [Middleware] 获取用户信息失败:', error);
      // 出错时为了安全，置空状态
      token.value = null;
      userInfo.value = null;
    }
  }

  // 如果没有 Token (用户已退出或未登录)，强制清空 userInfo
  // 防止这是从“已登录状态”退出后留下的残影
  if (!token.value) {
    userInfo.value = null;
  }

  // =================================================================
  // 3. 同步系统基础配置 (可选，看你是否需要鉴权)
  // =================================================================

  // 逻辑：如果配置为空，就去请求一次。
  // 注意：这里也建议加上 headers，万一你的配置接口也需要鉴权。
  if (sysBaseConfig.value.length === 0) {
    try {
      // 同样透传 headers，确保服务端请求畅通
      const headers = useRequestHeaders(['cookie']);

      const { data, error } = await useApiFetch<ApiResponse<any[]>>('/tools/config/sysBaseList', {
        method: 'GET',
        timeout: import.meta.server ? 5000 : 10000,
        retry: 0,
        headers: headers as any,
      });

      if (data?.code === 200) {
        sysBaseConfig.value = data.data ?? [];
        backendUnavailable.value = false;
        backendUnavailableMessage.value = '';
      } else if (error || !data) {
        backendUnavailable.value = true;
        backendUnavailableMessage.value = '当前无法连接后端服务，请检查接口服务是否正常后再刷新页面。';
      } else {
        backendUnavailable.value = false;
        backendUnavailableMessage.value = '';
      }
    } catch (error) {
      console.error('❌ [Middleware] 获取系统配置失败:', error);
      backendUnavailable.value = true;
      backendUnavailableMessage.value = '当前无法连接后端服务，请检查接口服务是否正常后再刷新页面。';
    }
  } else {
    backendUnavailable.value = false;
    backendUnavailableMessage.value = '';
  }

  // =================================================================
  // 4. 权限拦截 (路由守卫)
  // =================================================================

  // 检查目标路由是否需要登录权限 (比如包含 'console')
  const requiresAuth = to.path.includes('console');

  // 此时 userInfo 已经是最新状态了 (如果是 SSR，上面已经 await 请求完了)
  const isLoggedIn = !!token.value;

  // 如果去后台但没登录 -> 踢回登录页
  if (requiresAuth && !isLoggedIn) {
    if (process.client) {
      // 仅在客户端提示，防止服务端 log 刷屏
      // window.$message?.warning('请先登录');
    }
    return navigateTo('/login');
  }
});
