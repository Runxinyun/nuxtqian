export default defineEventHandler((event) => {
  const cookieHeader = getHeader(event, 'cookie');
  const cookies = parseCookies(event);

  // 获取 cookie 中的语言
  const locale = cookies['i18n_redirected'] || 'zh'; // 默认语言

  // 设置 Nuxt 本地化语言
  event.context.locale = locale;
});
