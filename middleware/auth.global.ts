// middleware/auth.global.ts
import { defineNuxtRouteMiddleware, navigateTo } from 'nuxt/app';

export default defineNuxtRouteMiddleware(async (to, from) => {
  // 获取 token 从 Cookie
  const token = useCookie('token');
  const isLoggedIn = !!token.value; // 检查是否有 token
  // 检查目标路由是否包含 'console'
  const requiresAuth = to.path.includes('console');

  // 如果需要权限且未登录
  if (requiresAuth && !isLoggedIn) {
    return navigateTo('/login');
  }
});
