// composables/useLocaleRouter.ts
import { useRouter } from 'vue-router';
import type { RouteLocationRaw, Router, NavigationFailure } from 'vue-router';

export function useLocaleRouter() {
  const router = useRouter();
  const localePath = useLocalePath(); // 使用 useLocalePath 获取函数

  function myPush(
    to: string | RouteLocationRaw,
    options: { replace?: boolean } = {}
  ): Promise<void | NavigationFailure | undefined> {
    const { replace = false } = options;

    if (typeof to === 'string') {
      const localizedPath = localePath(to);
      console.log('原始路径:', to);
      console.log('国际化路径:', localizedPath);
      return replace ? router.replace(localizedPath) : router.push(localizedPath);
    }

    const resolvedPath = localePath(to);
    console.log('原始对象:', to);
    console.log('国际化路径:', resolvedPath);
    return replace ? router.replace(resolvedPath) : router.push(resolvedPath);
  }

  return {
    myPush,
    router,
    push: router.push,
    replace: router.replace,
    back: router.back,
    forward: router.forward,
    go: router.go,
    currentRoute: router.currentRoute,
  };
}
