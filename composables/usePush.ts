// composables/useLocaleRouter.ts
import { useRouter } from 'vue-router';
import type { RouteLocationRaw, NavigationFailure } from 'vue-router';

export function useLocaleRouter() {
  const router = useRouter();
  const localePath = useLocalePath();

  function myPush(
    to: string | RouteLocationRaw,
    options: { replace?: boolean } = {}
  ): Promise<void | NavigationFailure | undefined> {
    const { replace = false } = options;
    let resolvedPath: ReturnType<typeof localePath>;

    if (typeof to === 'string') {
      // 核心修复逻辑：检查字符串里是否有 '?'
      if (to.includes('?')) {
        // 如果有问号，手动拆分 path 和 query
        const [pathStr, queryStr] = to.split('?');
        const query = Object.fromEntries(new URLSearchParams(queryStr));

        // 传入对象给 localePath，这样它就能正确加上 /en 前缀并保留参数
        resolvedPath = localePath({ path: pathStr, query });
      } else {
        // 没有问号，正常处理
        resolvedPath = localePath(to);
      }
    } else {
      // 如果本来就是对象，直接处理
      resolvedPath = localePath(to);
    }

    console.log('跳转目标:', to);
    console.log('国际化解析后:', resolvedPath);

    return replace ? router.replace(resolvedPath) : router.push(resolvedPath);
  }

  return {
    myPush,
    router,
    // 把常用的方法也透传出去
    back: router.back,
    forward: router.forward,
    go: router.go,
  };
}
